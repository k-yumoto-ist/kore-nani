import { readdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const conceptsDir = resolve('src/data/concepts')
const reportPath = resolve('scripts/dictionary-image-report.json')
const outputPath = resolve('src/data/concepts/verifiedImages.ts')
const ignored = new Set(['index.ts', 'types.ts', 'helpers.ts', 'normalize.ts', 'dictionaryQuality.test.ts', 'verifiedImages.ts', 'manualVerifiedImages.ts'])

const files = (await readdir(conceptsDir)).filter((file) => file.endsWith('.ts') && !ignored.has(file))
const entries = []
for (const file of files) {
  const source = await readFile(resolve(conceptsDir, file), 'utf8')
  const catalogs = source.matchAll(/catalog\('([^']+)',\s*`([\s\S]*?)`\)/g)
  for (const [, category, body] of catalogs) {
    for (const line of body.split(/\r?\n/).map((value) => value.trim()).filter(Boolean)) {
      const [word, label, title] = line.split('|')
      if (word && title) entries.push({ word, label, title, category, file })
    }
  }
}

const canonicalTitle = (value) => value.replaceAll('_', ' ').trim().toLocaleLowerCase('en')
const delay = (milliseconds) => new Promise((resolveDelay) => setTimeout(resolveDelay, milliseconds))

async function fetchBatch(batch, attempt = 1) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', redirects: '1', prop: 'pageimages|info|pageprops',
    piprop: 'thumbnail|name', pithumbsize: '800', inprop: 'url', ppprop: 'wikibase_item', titles: batch.map(({ title }) => title).join('|'),
  })
  const response = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, {
    headers: { 'Api-User-Agent': 'kore-nani-dictionary-validator/1.0 (https://github.com/k-yumoto-ist/kore-nani)' },
  })
  if (response.status === 429 && attempt <= 6) {
    const retryAfter = Number(response.headers.get('retry-after') ?? 0)
    await delay(Math.max(retryAfter * 1000, 2000 * attempt))
    return fetchBatch(batch, attempt + 1)
  }
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const data = await response.json()
  const aliases = new Map()
  for (const item of [...(data.query?.normalized ?? []), ...(data.query?.redirects ?? [])]) aliases.set(canonicalTitle(item.from), item.to)
  const pages = Object.values(data.query?.pages ?? {})
  const pageByTitle = new Map(pages.map((page) => [canonicalTitle(page.title ?? ''), page]))
  const qids = pages.filter((page) => !page.pageimage && page.pageprops?.wikibase_item).map((page) => page.pageprops.wikibase_item)
  const wikidataImages = new Map()
  if (qids.length > 0) {
    const wikidataParams = new URLSearchParams({ action: 'wbgetentities', format: 'json', origin: '*', props: 'claims', ids: qids.join('|') })
    const wikidataResponse = await fetch(`https://www.wikidata.org/w/api.php?${wikidataParams}`, {
      headers: { 'Api-User-Agent': 'kore-nani-dictionary-validator/1.0 (https://github.com/k-yumoto-ist/kore-nani)' },
    })
    if (wikidataResponse.ok) {
      const wikidata = await wikidataResponse.json()
      for (const [qid, entity] of Object.entries(wikidata.entities ?? {})) {
        const fileName = entity?.claims?.P18?.[0]?.mainsnak?.datavalue?.value
        if (typeof fileName === 'string') wikidataImages.set(qid, fileName)
      }
    }
  }

  return batch.map((entry) => {
    let resolved = entry.title
    const visited = new Set()
    while (aliases.has(canonicalTitle(resolved)) && !visited.has(canonicalTitle(resolved))) {
      visited.add(canonicalTitle(resolved))
      resolved = aliases.get(canonicalTitle(resolved))
    }
    const page = pageByTitle.get(canonicalTitle(resolved)) ?? pageByTitle.get(canonicalTitle(entry.title))
    const wikidataFile = page?.pageprops?.wikibase_item ? wikidataImages.get(page.pageprops.wikibase_item) : ''
    const fileName = page?.pageimage ?? wikidataFile
    return {
      ...entry,
      resolvedTitle: page?.title ?? '',
      fileTitle: fileName ? `File:${fileName}` : '',
      thumbnailUrl: page?.thumbnail?.source ?? '',
      sourceUrl: page?.fullurl ?? '',
      ok: Boolean(fileName),
    }
  })
}

const results = []
for (let index = 0; index < entries.length; index += 40) {
  const batch = entries.slice(index, index + 40)
  try {
    results.push(...await fetchBatch(batch))
  } catch (error) {
    results.push(...batch.map((entry) => ({ ...entry, ok: false, error: String(error), fileTitle: '', thumbnailUrl: '', sourceUrl: '', resolvedTitle: '' })))
  }
  process.stdout.write(`\r${Math.min(index + batch.length, entries.length)} / ${entries.length}`)
  await delay(1200)
}

const badFilePattern = /kanji|stroke|writing|calligraphy|character|漢字|書き順|筆順|習字|文字/i
const reviewedResults = results.map((result) => result.ok && badFilePattern.test(result.fileTitle)
  ? { ...result, ok: false, error: 'forbidden metadata keyword' }
  : result)
const verified = reviewedResults.filter((result) => result.ok)
const failed = reviewedResults.filter((result) => !result.ok)
const report = { checkedAt: new Date().toISOString(), total: results.length, passed: verified.length, failed: failed.length, failures: failed }
await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8')
const verifiedByTitle = new Map(verified.map((result) => [result.title, result]))
const rows = [...verifiedByTitle.values()].map((result) => `  ${JSON.stringify(result.title)}: { fileTitle: ${JSON.stringify(result.fileTitle)}, sourceUrl: ${JSON.stringify(result.sourceUrl)} },`)
const generated = `// Generated by scripts/validateDictionaryImages.mjs. Review at #/dev/dictionary.\nexport const VERIFIED_IMAGES: Record<string, { fileTitle: string; sourceUrl: string }> = {\n${rows.join('\n')}\n}\n`
await writeFile(outputPath, generated, 'utf8')
console.log(`\n${verified.length}件を固定、${failed.length}件は要修正。report: ${reportPath}`)
const minimumVerified = Math.round(entries.length * 0.95)
if (verified.length < minimumVerified) process.exitCode = 2

import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const getArg = (name, fallback) => {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : fallback
}

const inputPath = resolve(getArg('--input', 'scripts/dictionary-input.txt'))
const outputPath = resolve(getArg('--output', 'scripts/generatedConcepts.json'))
const words = (await readFile(inputPath, 'utf8'))
  .split(/\r?\n/)
  .map((word) => word.trim())
  .filter(Boolean)

async function suggestWikipediaPages(word) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', list: 'search',
    srsearch: word, srlimit: '5', srnamespace: '0',
  })
  const response = await fetch(`https://ja.wikipedia.org/w/api.php?${params}`)
  if (!response.ok) throw new Error(`Wikipedia request failed: ${response.status}`)
  const data = await response.json()
  return (data.query?.search ?? []).map(({ title, pageid }) => ({ title, pageid }))
}

const generated = []
for (const word of words) {
  try {
    generated.push({
      word,
      wikipediaCandidates: await suggestWikipediaPages(word),
      reviewStatus: 'pending',
      note: '候補を目視確認してから concepts データへ転記してください',
    })
  } catch (error) {
    generated.push({ word, wikipediaCandidates: [], reviewStatus: 'error', error: String(error) })
  }
}

await writeFile(outputPath, `${JSON.stringify(generated, null, 2)}\n`, 'utf8')
console.log(`${generated.length}語の確認候補を ${outputPath} に出力しました`)

import { resolveConcept, type Concept } from '../lib/words'
import { getFallbackIllustrationUrl } from './fallbackIllustrations'
import { hasLikelyVisualSubject } from './imageVisualFilter'

export type ImageKind = 'representative' | 'photo' | 'illustration' | 'fallback'

export type SearchImage = {
  url: string
  sourceUrl: string
  alt: string
  kind: ImageKind
  fallbackUrl: string
}

type Candidate = SearchImage & {
  title: string
  description: string
  width?: number
  height?: number
}

type WikipediaResponse = {
  query?: { pages?: Record<string, {
    title?: string
    pageimage?: string
    thumbnail?: { source?: string; width?: number; height?: number }
  }> }
}

type CommonsResponse = {
  query?: { pages?: Record<string, {
    title?: string
    imageinfo?: Array<{
      thumburl?: string
      descriptionurl?: string
      mime?: string
      thumbwidth?: number
      thumbheight?: number
      extmetadata?: { ImageDescription?: { value?: string } }
    }>
  }> }
}

const COMMONS_ENDPOINT = 'https://commons.wikimedia.org/w/api.php'
const NEGATIVE_QUERY = '-kanji -stroke -writing -calligraphy -漢字 -書き順 -筆順 -習字 -文字'

async function getJson<T>(url: string, timeout = 7000): Promise<T> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeout)
  try {
    const response = await fetch(url, { signal: controller.signal })
    if (!response.ok) throw new Error('image service unavailable')
    return await response.json() as T
  } finally {
    window.clearTimeout(timer)
  }
}

function plainText(value = ''): string {
  const element = typeof document === 'undefined' ? null : document.createElement('div')
  if (!element) return value.replace(/<[^>]+>/g, ' ')
  element.innerHTML = value
  return element.textContent ?? ''
}

export function isBadCandidate(candidate: Pick<Candidate, 'title' | 'description' | 'url' | 'width' | 'height'>, concept: Concept): boolean {
  const searchable = `${candidate.title} ${candidate.description} ${decodeURIComponent(candidate.url)}`
    .normalize('NFKC').toLowerCase()
  if (concept.excludeKeywords.some((keyword) => searchable.includes(keyword.toLowerCase()))) return true

  const width = candidate.width ?? 0
  const height = candidate.height ?? 0
  if (width > 0 && height > 0) {
    const aspect = width / height
    if (width < 180 || height < 180 || aspect < 0.42 || aspect > 2.35) return true
  }
  return false
}

export async function fetchRepresentativeImage(concept: Concept): Promise<Candidate | null> {
  if (concept.representativeFile) {
    const params = new URLSearchParams({
      action: 'query', format: 'json', origin: '*', prop: 'imageinfo',
      titles: concept.representativeFile, iiprop: 'url|mime|size', iiurlwidth: '1100',
    })
    const data = await getJson<CommonsResponse>(`${COMMONS_ENDPOINT}?${params}`)
    const page = Object.values(data.query?.pages ?? {})[0]
    const info = page?.imageinfo?.[0]
    if (!info?.thumburl) return null
    const fallbackUrl = getFallbackIllustrationUrl(concept)
    const candidate: Candidate = {
      url: info.thumburl,
      sourceUrl: info.descriptionurl ?? '',
      alt: `${concept.name}の しゃしん`,
      kind: 'representative',
      fallbackUrl,
      title: page.title ?? concept.representativeFile,
      description: '',
      width: info.thumbwidth,
      height: info.thumbheight,
    }
    return isBadCandidate(candidate, concept) ? null : candidate
  }

  if (!concept.representativePage) return null
  const { language, title } = concept.representativePage
  const params = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', prop: 'pageimages',
    piprop: 'thumbnail|name', pithumbsize: '1100', titles: title,
  })
  const data = await getJson<WikipediaResponse>(`https://${language}.wikipedia.org/w/api.php?${params}`)
  const page = Object.values(data.query?.pages ?? {})[0]
  const thumbnail = page?.thumbnail
  if (!thumbnail?.source) return null

  const fallbackUrl = getFallbackIllustrationUrl(concept)
  const candidate: Candidate = {
    url: thumbnail.source,
    sourceUrl: `https://${language}.wikipedia.org/wiki/${encodeURIComponent(page.title ?? title).replace(/%20/g, '_')}`,
    alt: `${concept.name}の しゃしん`,
    kind: 'representative',
    fallbackUrl,
    title: page.pageimage ?? page.title ?? title,
    description: page.title ?? title,
    width: thumbnail.width,
    height: thumbnail.height,
  }
  return isBadCandidate(candidate, concept) ? null : candidate
}

export async function fetchImageCandidates(
  concept: Concept,
  query: string,
  kind: 'photo' | 'illustration',
  limit = 7,
): Promise<Candidate[]> {
  const params = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', generator: 'search',
    gsrsearch: `${query} ${NEGATIVE_QUERY}`, gsrnamespace: '6', gsrlimit: String(limit),
    prop: 'imageinfo', iiprop: 'url|mime|size|extmetadata', iiurlwidth: '1000',
    iiextmetadatafilter: 'ImageDescription', iiextmetadatalanguage: 'en',
  })
  const data = await getJson<CommonsResponse>(`${COMMONS_ENDPOINT}?${params}`)
  const fallbackUrl = getFallbackIllustrationUrl(concept)

  return Object.values(data.query?.pages ?? {}).flatMap((page) => {
    const info = page.imageinfo?.[0]
    if (!info?.thumburl || !info.mime?.startsWith('image/')) return []
    const candidate: Candidate = {
      url: info.thumburl,
      sourceUrl: info.descriptionurl ?? '',
      alt: `${concept.name}の ${kind === 'photo' ? 'しゃしん' : 'え'}`,
      kind,
      fallbackUrl,
      title: page.title?.replace(/^File:/, '') ?? query,
      description: plainText(info.extmetadata?.ImageDescription?.value),
      width: info.thumbwidth,
      height: info.thumbheight,
    }
    return isBadCandidate(candidate, concept) ? [] : [candidate]
  })
}

export function filterBadCandidates(candidates: Candidate[], concept: Concept): Candidate[] {
  return candidates.filter((candidate) => !isBadCandidate(candidate, concept))
}

export function selectBestImages(candidates: Candidate[], limit = 3): SearchImage[] {
  const priority: Record<ImageKind, number> = { representative: 0, photo: 1, illustration: 2, fallback: 3 }
  const seen = new Set<string>()
  return [...candidates]
    .sort((left, right) => priority[left.kind] - priority[right.kind])
    .filter((candidate) => {
      const key = candidate.url.replace(/\/\d+px-[^/]+$/, '').toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .slice(0, limit)
    .map(({ title: _title, description: _description, width: _width, height: _height, ...image }) => image)
}

export function getFallbackIllustration(concept: Concept): SearchImage {
  const url = getFallbackIllustrationUrl(concept)
  return {
    url,
    sourceUrl: '',
    alt: `${concept.name}の わかりやすい え`,
    kind: 'fallback',
    fallbackUrl: url,
  }
}

async function keepVisualCandidates(candidates: Candidate[]): Promise<Candidate[]> {
  const checks = await Promise.all(candidates.slice(0, 8).map(async (candidate) => ({
    candidate,
    keep: candidate.kind === 'representative' || await hasLikelyVisualSubject(candidate.url),
  })))
  return checks.filter(({ keep }) => keep).map(({ candidate }) => candidate)
}

// UIはこの関数だけを呼びます。外部取得がすべて失敗しても必ず1枚返します。
export async function getDisplayImages(inputWord: string): Promise<{ concept: Concept; images: SearchImage[] }> {
  const concept = resolveConcept(inputWord)
  const candidates: Candidate[] = []

  try {
    const representative = await fetchRepresentativeImage(concept)
    // 信頼できる項目の代表画像が取れたら、質を優先してその1枚だけを使います。
    if (representative) {
      return { concept, images: selectBestImages([representative], 1) }
    }
  } catch {
    // 次の意味付き画像検索へ進みます。
  }

  for (const query of concept.imageSearchQueries) {
    try {
      candidates.push(...await fetchImageCandidates(concept, query, 'photo'))
      if (candidates.length >= 8) break
    } catch {
      // 別の写真クエリを試します。
    }
  }

  let visualCandidates = await keepVisualCandidates(filterBadCandidates(candidates, concept))

  if (visualCandidates.length < 3) {
    for (const query of concept.illustrationQueries) {
      try {
        const illustrations = await fetchImageCandidates(concept, query, 'illustration', 5)
        visualCandidates.push(...await keepVisualCandidates(illustrations))
        if (visualCandidates.length >= 3) break
      } catch {
        // 最後は内蔵イラストへ進みます。
      }
    }
  }

  const selected = selectBestImages(visualCandidates)
  return { concept, images: selected.length > 0 ? selected : [getFallbackIllustration(concept)] }
}

// 既存の呼び出しとの互換用。新規コードでは getDisplayImages() を使います。
export async function searchImages(keyword: string): Promise<SearchImage[]> {
  return (await getDisplayImages(keyword)).images
}

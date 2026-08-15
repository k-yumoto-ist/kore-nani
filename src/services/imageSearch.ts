import { resolveConcept, type Concept, type ConceptImage } from '../lib/words'
import { getFallbackIllustrationUrl } from './fallbackIllustrations'
import { hasLikelyVisualSubject } from './imageVisualFilter'

export type ImageKind = 'representative' | 'photo' | 'illustration' | 'fallback'
export type ImageRole = 'primary' | 'secondary' | 'illustration' | 'discovered'

export type SearchImage = {
  url: string
  sourceUrl: string
  alt: string
  kind: ImageKind
  role: ImageRole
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
    index?: number
    title?: string
    pageimage?: string
    fullurl?: string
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
  const timer = globalThis.setTimeout(() => controller.abort(), timeout)
  try {
    const response = await fetch(url, { signal: controller.signal })
    if (!response.ok) throw new Error('image service unavailable')
    return await response.json() as T
  } finally {
    globalThis.clearTimeout(timer)
  }
}

function plainText(value = ''): string {
  const element = typeof document === 'undefined' ? null : document.createElement('div')
  if (!element) return value.replace(/<[^>]+>/g, ' ')
  element.innerHTML = value
  return element.textContent ?? ''
}

export function isBadCandidate(candidate: Pick<Candidate, 'title' | 'description' | 'url' | 'width' | 'height'>, concept: Concept): boolean {
  let decodedUrl = candidate.url
  try { decodedUrl = decodeURIComponent(candidate.url) } catch { /* malformed URL is checked as-is */ }
  const searchable = `${candidate.title} ${candidate.description} ${decodedUrl}`.normalize('NFKC').toLowerCase()
  if (concept.excludeKeywords.some((keyword) => searchable.includes(keyword.toLowerCase()))) return true
  const width = candidate.width ?? 0
  const height = candidate.height ?? 0
  if (width > 0 && height > 0) {
    const aspect = width / height
    if (width < 180 || height < 180 || aspect < 0.42 || aspect > 2.35) return true
  }
  return false
}

function wikipediaSourceUrl(language: 'en' | 'ja', title: string): string {
  return `https://${language}.wikipedia.org/wiki/${encodeURIComponent(title).replace(/%20/g, '_')}`
}

async function fetchWikipediaPageImage(
  concept: Concept,
  language: 'en' | 'ja',
  title: string,
  role: ImageRole,
): Promise<Candidate | null> {
  const params = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', prop: 'pageimages|info', inprop: 'url',
    piprop: 'thumbnail|name', pithumbsize: '1100', titles: title,
  })
  const data = await getJson<WikipediaResponse>(`https://${language}.wikipedia.org/w/api.php?${params}`)
  const page = Object.values(data.query?.pages ?? {})[0]
  const thumbnail = page?.thumbnail
  if (!thumbnail?.source) return null
  const fallbackUrl = getFallbackIllustrationUrl(concept)
  const candidate: Candidate = {
    url: thumbnail.source,
    sourceUrl: page.fullurl ?? wikipediaSourceUrl(language, page.title ?? title),
    alt: `${concept.name}の しゃしん`,
    kind: 'representative', role, fallbackUrl,
    title: page.pageimage ?? page.title ?? title,
    description: page.title ?? title,
    width: thumbnail.width, height: thumbnail.height,
  }
  return isBadCandidate(candidate, concept) ? null : candidate
}

async function fetchCommonsFileImage(
  concept: Concept,
  fileTitle: string,
  role: ImageRole,
): Promise<Candidate | null> {
  const params = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', prop: 'imageinfo',
    titles: fileTitle, iiprop: 'url|mime|size', iiurlwidth: '1100',
  })
  const data = await getJson<CommonsResponse>(`${COMMONS_ENDPOINT}?${params}`)
  const page = Object.values(data.query?.pages ?? {})[0]
  const info = page?.imageinfo?.[0]
  if (!info?.thumburl) return null
  const fallbackUrl = getFallbackIllustrationUrl(concept)
  const candidate: Candidate = {
    url: info.thumburl, sourceUrl: info.descriptionurl ?? '',
    alt: `${concept.name}の しゃしん`, kind: 'representative', role, fallbackUrl,
    title: page.title ?? fileTitle, description: '',
    width: info.thumbwidth, height: info.thumbheight,
  }
  return isBadCandidate(candidate, concept) ? null : candidate
}

export function getFallbackIllustration(concept: Concept): SearchImage {
  const url = getFallbackIllustrationUrl(concept)
  return {
    url, sourceUrl: '', alt: `${concept.name}の わかりやすい え`,
    kind: 'fallback', role: 'illustration', fallbackUrl: url,
  }
}

export async function resolveConfiguredImage(concept: Concept, image: ConceptImage): Promise<SearchImage | null> {
  try {
    if (image.kind === 'builtin-illustration') return { ...getFallbackIllustration(concept), kind: 'illustration' }
    if (image.kind === 'commons-file') return await fetchCommonsFileImage(concept, image.fileTitle, image.role)
    return await fetchWikipediaPageImage(concept, image.language, image.title, image.role)
  } catch {
    return null
  }
}

export async function getDictionaryImages(concept: Concept): Promise<SearchImage[]> {
  const resolved = await Promise.all(concept.images.map((image) => resolveConfiguredImage(concept, image)))
  const available = resolved.filter((image): image is SearchImage => Boolean(image))
  const fallback = getFallbackIllustration(concept)
  if (available.length === 0) available.push(fallback)
  return available.filter((image, index, images) => images.findIndex((candidate) => candidate.url === image.url) === index).slice(0, 3)
}

export async function fetchWikipediaConceptImage(concept: Concept): Promise<Candidate | null> {
  const params = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', generator: 'search',
    gsrsearch: concept.name, gsrnamespace: '0', gsrlimit: '5',
    prop: 'pageimages|info', inprop: 'url', piprop: 'thumbnail|name', pithumbsize: '1100',
  })
  const data = await getJson<WikipediaResponse>(`https://ja.wikipedia.org/w/api.php?${params}`)
  const pages = Object.values(data.query?.pages ?? {}).sort((left, right) => (left.index ?? 999) - (right.index ?? 999))
  for (const page of pages) {
    if (!page.thumbnail?.source || page.title?.includes('曖昧さ回避')) continue
    const fallbackUrl = getFallbackIllustrationUrl(concept)
    const candidate: Candidate = {
      url: page.thumbnail.source,
      sourceUrl: page.fullurl ?? wikipediaSourceUrl('ja', page.title ?? concept.name),
      alt: `${concept.name}の しゃしん`, kind: 'representative', role: 'discovered', fallbackUrl,
      title: page.pageimage ?? page.title ?? concept.name,
      description: page.title ?? '', width: page.thumbnail.width, height: page.thumbnail.height,
    }
    if (!isBadCandidate(candidate, concept)) return candidate
  }
  return null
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
      url: info.thumburl, sourceUrl: info.descriptionurl ?? '',
      alt: `${concept.name}の ${kind === 'photo' ? 'しゃしん' : 'え'}`,
      kind, role: 'discovered', fallbackUrl,
      title: page.title?.replace(/^File:/, '') ?? query,
      description: plainText(info.extmetadata?.ImageDescription?.value),
      width: info.thumbwidth, height: info.thumbheight,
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

async function keepVisualCandidates(candidates: Candidate[]): Promise<Candidate[]> {
  const checks = await Promise.all(candidates.slice(0, 8).map(async (candidate) => ({
    candidate, keep: candidate.kind === 'representative' || await hasLikelyVisualSubject(candidate.url),
  })))
  return checks.filter(({ keep }) => keep).map(({ candidate }) => candidate)
}

async function getUnknownWordImages(concept: Concept): Promise<SearchImage[]> {
  try {
    const wikipedia = await fetchWikipediaConceptImage(concept)
    if (wikipedia) return [wikipedia, getFallbackIllustration(concept)]
  } catch { /* Commonsへ進む */ }

  const candidates: Candidate[] = []
  for (const query of concept.imageSearchQueries) {
    try {
      candidates.push(...await fetchImageCandidates(concept, query, 'photo'))
      if (candidates.length >= 8) break
    } catch { /* 別クエリへ進む */ }
  }
  let visualCandidates = await keepVisualCandidates(filterBadCandidates(candidates, concept))
  if (visualCandidates.length < 2) {
    for (const query of concept.illustrationQueries) {
      try {
        visualCandidates.push(...await keepVisualCandidates(await fetchImageCandidates(concept, query, 'illustration', 5)))
        if (visualCandidates.length >= 2) break
      } catch { /* 内蔵イラストへ進む */ }
    }
  }
  const selected = selectBestImages(visualCandidates, 2)
  return selected.length > 0 ? [...selected, getFallbackIllustration(concept)].slice(0, 3) : [getFallbackIllustration(concept)]
}

export async function getDisplayImagesForConcept(concept: Concept): Promise<SearchImage[]> {
  return concept.registered ? getDictionaryImages(concept) : getUnknownWordImages(concept)
}

export async function getDisplayImages(inputWord: string): Promise<{ concept: Concept; images: SearchImage[] }> {
  const concept = resolveConcept(inputWord)
  return { concept, images: await getDisplayImagesForConcept(concept) }
}

export async function searchImages(keyword: string): Promise<SearchImage[]> {
  return (await getDisplayImages(keyword)).images
}

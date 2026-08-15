export type SearchImage = {
  url: string
  sourceUrl: string
  alt: string
}

type CommonsResponse = {
  query?: {
    pages?: Record<string, {
      title?: string
      imageinfo?: Array<{ thumburl?: string; descriptionurl?: string }>
    }>
  }
}

const ENDPOINT = 'https://commons.wikimedia.org/w/api.php'

// 画像サービスを替えるときは、この関数の中だけを差し替えます。
export async function searchImages(keyword: string, limit = 3): Promise<SearchImage[]> {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    generator: 'search',
    gsrsearch: keyword,
    gsrnamespace: '6',
    gsrlimit: String(limit + 2),
    prop: 'imageinfo',
    iiprop: 'url',
    iiurlwidth: '900',
  })

  const response = await fetch(`${ENDPOINT}?${params.toString()}`, { signal: AbortSignal.timeout(8000) })
  if (!response.ok) throw new Error('image service unavailable')

  const data = (await response.json()) as CommonsResponse
  return Object.values(data.query?.pages ?? {})
    .flatMap((page) => {
      const info = page.imageinfo?.[0]
      return info?.thumburl
        ? [{ url: info.thumburl, sourceUrl: info.descriptionurl ?? '', alt: page.title?.replace(/^File:/, '') ?? keyword }]
        : []
    })
    .slice(0, limit)
}

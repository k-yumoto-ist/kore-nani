import { afterEach, describe, expect, it, vi } from 'vitest'
import { resolveConcept } from '../lib/words'
import { getDisplayImages, isBadCandidate, selectBestImages } from './imageSearch'

afterEach(() => vi.restoreAllMocks())

describe('image candidate filtering', () => {
  const dog = resolveConcept('犬')

  it.each([
    'Kanji inu stroke order.png',
    '犬の書き順.svg',
    'Japanese character writing practice.jpg',
    '習字 犬.png',
  ])('文字画像らしい候補「%s」を除外する', (title) => {
    expect(isBadCandidate({ title, description: '', url: `https://example.com/${title}`, width: 800, height: 800 }, dog)).toBe(true)
  })

  it('犬そのものの写真候補は残す', () => {
    expect(isBadCandidate({ title: 'Golden retriever dog.jpg', description: 'A dog running outdoors', url: 'https://example.com/dog.jpg', width: 900, height: 700 }, dog)).toBe(false)
  })

  it('代表画像、写真、イラストの順で最大3枚を選ぶ', () => {
    const base = { sourceUrl: '', alt: 'いぬ', fallbackUrl: 'fallback', role: 'discovered' as const }
    const images = selectBestImages([
      { ...base, url: 'illustration', kind: 'illustration', title: 'ill', description: '' },
      { ...base, url: 'photo', kind: 'photo', title: 'photo', description: '' },
      { ...base, url: 'representative', kind: 'representative', title: 'rep', description: '' },
      { ...base, url: 'fallback', kind: 'fallback', title: 'fallback', description: '' },
    ])
    expect(images.map((image) => image.kind)).toEqual(['representative', 'photo', 'illustration'])
  })
})

describe('getDisplayImages fallback', () => {
  it('外部取得がすべて失敗しても単語別の内蔵イラストを1枚返す', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    const result = await getDisplayImages('犬')
    expect(result.concept.normalizedWord).toBe('いぬ')
    expect(result.images).toHaveLength(1)
    expect(result.images[0].kind).toBe('illustration')
    expect(result.images[0].url).toMatch(/^data:image\/svg\+xml/)
  })

  it('登録語は検証済みCommonsファイルだけを引き、画像検索をしない', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        query: { pages: { '1': {
          title: 'File:Huskiesatrest.jpg',
          imageinfo: [{
            thumburl: 'https://upload.wikimedia.org/dog.jpg',
            descriptionurl: 'https://commons.wikimedia.org/wiki/File:Huskiesatrest.jpg',
            mime: 'image/jpeg', thumbwidth: 900, thumbheight: 700,
          }],
        } } },
      }),
    })
    vi.stubGlobal('fetch', fetchMock)
    const result = await getDisplayImages('犬')
    expect(result.images.map((image) => image.role)).toEqual(['primary', 'illustration'])
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const requestedUrl = String(fetchMock.mock.calls[0][0])
    expect(requestedUrl).toContain('commons.wikimedia.org')
    expect(requestedUrl).toContain('Huskiesatrest.jpg')
    expect(requestedUrl).not.toContain('generator=search')
  })
})

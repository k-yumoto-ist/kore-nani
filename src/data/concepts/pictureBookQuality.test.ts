import { describe, expect, it } from 'vitest'
import { normalizeWord, resolveWord } from '../../lib/words'

export const PICTURE_BOOK_REPRESENTATIVE_WORDS = [
  'ドラゴン', 'ようせい', 'ゴブリン', 'おうじさま', 'おひめさま',
  'いとぐるま', 'ゴブレット', 'たいほう', 'いかり', 'リール',
  'びっくりばこ', 'ベル', 'バレリーナ', 'まきげ', 'あしあと',
  'かげ', 'ハイヒール', 'ロブスター', 'しゅもくざめ', 'たつのおとしご',
] as const

export const PICTURE_BOOK_SAMPLE_WORDS = [
  'かめ', 'りす', 'うさぎ', 'どんぐり', 'かご', 'はちみつ', 'ポット', 'あしあと', 'ボタン', 'こうもり',
  'とんぼ', 'なべ', 'ぼうし', 'つりざお', 'ベッド', 'まきげ', 'ドラゴン', 'かげ', 'いとぐるま', 'せんす',
  'ハイヒール', 'ゴブレット', 'ブーツ', 'かえる', 'ようせい', 'おうじさま', 'おひめさま', 'しゅもくざめ', 'ハンマー', 'はさみ',
  'はんせん', 'かびん', 'たつのおとしご', 'ロブスター', 'たいほう', 'リール', 'ひとで', 'いかり', 'くし', 'ゴブリン',
  'ねずみ', 'びっくりばこ', 'がちょう', 'ベル', 'たいこ', 'ろば', 'おおかみ', 'へいたい', 'バレリーナ',
] as const

const VARIANTS: Array<[input: string, expected: string]> = [
  ['ごぶれっと', 'ごぶれっと'], ['はいひーる', 'はいひーる'], ['ばれりーな', 'ばれりーな'],
  ['錨', 'いかり'], ['大砲', 'たいほう'], ['糸車', 'いとぐるま'],
  ['巻き毛', 'まきげ'], ['足跡', 'あしあと'], ['足あと', 'あしあと'], ['影', 'かげ'],
]

describe('picture-book representative words', () => {
  it.each(PICTURE_BOOK_SAMPLE_WORDS)('%s is available from the picture-book sample list', (word) => {
    expect(resolveWord(word).kind).toBe('exact')
  })

  it.each(PICTURE_BOOK_REPRESENTATIVE_WORDS)('%s resolves exactly to a priority visual concept', (word) => {
    const resolution = resolveWord(word)
    expect(resolution.kind).toBe('exact')
    if (resolution.kind !== 'exact') return
    const primary = resolution.concept.images.find((image) => image.role === 'primary')
    expect(resolution.concept.pictureBookPriority).toBe(true)
    expect(primary).toBeDefined()
    expect(primary?.kind).toBe('commons-file')
  })

  it.each(VARIANTS)('%s is normalized as %s', (input, expected) => {
    const resolution = resolveWord(input)
    expect(resolution.kind).toBe('exact')
    if (resolution.kind === 'exact') expect(resolution.concept.normalizedWord).toBe(normalizeWord(expected))
  })

  it.each([
    ['きんいろの まきげ', 'まきげ'],
    ['くまの あしあと', 'あしあと'],
    ['ドラゴンの かげ', 'かげ'],
    ['おおきな たいほう', 'たいほう'],
    ['みどりの くし', 'くし'],
  ])('%s extracts the core word %s', (input, expected) => {
    const resolution = resolveWord(input)
    expect(resolution.kind).toBe('exact')
    if (resolution.kind === 'exact') expect(resolution.concept.normalizedWord).toBe(expected)
  })
})

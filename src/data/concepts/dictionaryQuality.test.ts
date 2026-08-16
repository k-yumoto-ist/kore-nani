import { describe, expect, it } from 'vitest'
import { CONCEPT_DEFINITIONS, conceptDictionaryStats } from '.'
import { findSimilarConcepts, resolveWord } from '../../lib/words'
import { VERIFIED_IMAGES } from './verifiedImages'

const REPRESENTATIVE_WORDS = [
  'いぬ', 'ねこ', 'ぞう', 'きりん', 'うさぎ', 'らいおん', 'ぱんだ',
  'かぶとむし', 'ちょう', 'とんぼ', 'あり', 'てんとうむし',
  'さかな', 'たこあげ', 'いか', 'くらげ', 'かに', 'いるか', 'くじら',
  'じょうろ', 'かなづち', 'はさみ', 'のこぎり', 'すこっぷ',
  'りんご', 'ばなな', 'いちご', 'にんじん', 'とまと', 'たまご',
  'くるま', 'でんしゃ', 'しょうぼうしゃ', 'ひこうき', 'じてんしゃ',
  'えんぴつ', 'けしごむ', 'のーと', 'くれよん', 'ものさし',
  'いす', 'つくえ', 'とけい', 'かさ', 'れいぞうこ',
  'なべ', 'ふらいぱん', 'さら', 'こっぷ', 'すぷーん',
  'くつ', 'ぼうし', 'しゃつ', 'くつした', 'めがね',
  'ひまわり', 'ちゅーりっぷ', 'さくら', 'たんぽぽ', 'どんぐり',
] as const

const BAD_IMAGE_WORDS = /kanji|stroke|writing|calligraphy|character|漢字|書き順|筆順|習字|文字/i

describe('60 representative dictionary words', () => {
  it.each(REPRESENTATIVE_WORDS)('%s resolves to a curated concept with a primary visual', (word) => {
    const resolution = resolveWord(word)
    expect(resolution.kind).toBe('exact')
    if (resolution.kind !== 'exact') return
    const primary = resolution.concept.images.find((image) => image.role === 'primary')
    expect(primary).toBeDefined()
    expect(primary?.kind).toBe('commons-file')
    const sourceName = primary?.kind === 'wikipedia-page' ? primary.title
      : primary?.kind === 'commons-file' ? primary.fileTitle : ''
    expect(sourceName).not.toMatch(BAD_IMAGE_WORDS)
  })
})

describe('whole visual dictionary quality', () => {
  it('keeps hundreds of live-verified representative images as fixed Commons files', () => {
    expect(Object.keys(VERIFIED_IMAGES).length).toBeGreaterThanOrEqual(690)
    for (const { fileTitle } of Object.values(VERIFIED_IMAGES)) {
      expect(fileTitle).toMatch(/^File:/)
      expect(fileTitle).not.toMatch(BAD_IMAGE_WORDS)
    }
  })

  it('contains 750–850 balanced concrete nouns with unique ids', () => {
    expect(conceptDictionaryStats.count).toBeGreaterThanOrEqual(750)
    expect(conceptDictionaryStats.count).toBeLessThanOrEqual(850)
    expect(Object.keys(conceptDictionaryStats.categories).length).toBeGreaterThanOrEqual(20)
    expect(conceptDictionaryStats.duplicateIds).toEqual([])
    expect(new Set(conceptDictionaryStats.duplicateNormalizedWords)).toEqual(new Set(['はし', 'あめ', 'きり']))
  })

  it('gives every word a primary visual, alternate illustration, and child-facing description', () => {
    const fixedCount = CONCEPT_DEFINITIONS.filter((concept) => concept.images.some((image) => image.role === 'primary' && image.kind === 'commons-file')).length
    expect(fixedCount).toBeGreaterThanOrEqual(Math.round(CONCEPT_DEFINITIONS.length * 0.95))
    for (const concept of CONCEPT_DEFINITIONS) {
      expect(concept.images.some((image) => image.role === 'primary'), concept.id).toBe(true)
      expect(concept.images.some((image) => image.role === 'illustration'), concept.id).toBe(true)
      expect(concept.description.length, concept.id).toBeGreaterThan(3)
      expect(concept.description.length, concept.id).toBeLessThanOrEqual(50)
      expect(concept.fallbackIcon.length, concept.id).toBeGreaterThan(0)
    }
  })

  it('keeps はし ambiguous instead of guessing', () => {
    const resolution = resolveWord('はし')
    expect(resolution.kind).toBe('ambiguous')
    if (resolution.kind === 'ambiguous') {
      expect(new Set(resolution.concepts.map((concept) => concept.id))).toEqual(new Set(['chopsticks', 'bridge']))
    }
  })

  it('also asks before choosing between an octopus and a kite', () => {
    const resolution = resolveWord('たこ')
    expect(resolution.kind).toBe('ambiguous')
    if (resolution.kind === 'ambiguous') {
      expect(resolution.concepts.map((concept) => concept.canonicalLabel)).toEqual(expect.arrayContaining(['たこ']))
      expect(resolution.concepts.some((concept) => concept.id.startsWith('kite'))).toBe(true)
    }
  })

  it('can suggest close dictionary words without forcing unrelated words', () => {
    expect(findSimilarConcepts('しょうぼしゃ').some((concept) => concept.name === 'しょうぼうしゃ')).toBe(true)
    expect(findSimilarConcepts('あいうえお').length).toBe(0)
  })
})

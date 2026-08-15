import { describe, expect, it } from 'vitest'
import { normalizeWord, resolveConcept } from './words'

describe('normalizeWord / resolveConcept', () => {
  it.each(['じょうろ', 'ジョウロ', 'じょーろ', ' じょうろ。 '])('「%s」を じょうろにそろえる', (input) => {
    expect(normalizeWord(input)).toBe('じょうろ')
  })

  it.each(['犬', 'いぬ', 'イヌ', 'わんちゃん', 'ワンちゃん'])('「%s」を いぬの概念に解決する', (input) => {
    const result = resolveConcept(input)
    expect(result.normalizedWord).toBe('いぬ')
    expect(result.canonicalLabel).toBe('犬')
    expect(result.category).toBe('どうぶつ')
    expect(result.imageSearchQueries[0].toLowerCase()).toContain('dog')
  })

  it('別の呼び方も見つける', () => {
    expect(resolveConcept('トンカチ').name).toBe('かなづち')
    expect(resolveConcept('蝋燭').name).toBe('ろうそく')
  })
})

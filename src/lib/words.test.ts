import { describe, expect, it } from 'vitest'
import { findWord, normalizeKeyword } from './words'

describe('normalizeKeyword', () => {
  it.each(['じょうろ', 'ジョウロ', 'じょーろ', ' じょうろ。 '])('「%s」を じょうろにそろえる', (input) => {
    expect(normalizeKeyword(input)).toBe('じょうろ')
  })

  it('べつの よびかたも みつける', () => {
    expect(findWord('トンカチ').name).toBe('かなづち')
  })
})

import { describe, expect, it } from 'vitest'
import { editDistance, isCloseWord } from './similarity'

describe('word similarity', () => {
  it('counts small speech recognition differences', () => {
    expect(editDistance('しょうぼうしゃ', 'しょうぼしゃ')).toBe(1)
    expect(isCloseWord('しょうぼうしゃ', 'しょうぼしゃ')).toBe(true)
  })

  it('does not force unrelated short words together', () => {
    expect(isCloseWord('いぬ', 'ぞう')).toBe(false)
  })
})

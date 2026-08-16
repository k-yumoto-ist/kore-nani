import { describe, expect, it } from 'vitest'
import { isVoiceServiceUnavailable } from './speechRecognition'

describe('voice recognition fallback', () => {
  it.each(['network', 'service-not-allowed', 'language-not-supported', 'bad-grammar'])('%s guides the child to typing instead of retrying', (error) => {
    expect(isVoiceServiceUnavailable(error)).toBe(true)
  })

  it.each(['no-speech', 'not-allowed', 'audio-capture', 'aborted', undefined])('%s remains a retryable voice error', (error) => {
    expect(isVoiceServiceUnavailable(error)).toBe(false)
  })
})

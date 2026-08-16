import { FormEvent, useEffect, useRef, useState } from 'react'
import { resolveWord, type WordEntry } from './lib/words'
import { getDisplayImagesForConcept, getFallbackIllustration, type SearchImage } from './services/imageSearch'
import DevDictionary from './components/DevDictionary'
import { isVoiceServiceUnavailable } from './lib/speechRecognition'

type Screen = 'home' | 'input' | 'listening' | 'loading' | 'result' | 'voice-error' | 'voice-unavailable' | 'choices'

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [input, setInput] = useState('')
  const [word, setWord] = useState<WordEntry | null>(null)
  const [images, setImages] = useState<SearchImage[]>([])
  const [imageIndex, setImageIndex] = useState(0)
  const [choices, setChoices] = useState<WordEntry[]>([])
  const [choiceTitle, setChoiceTitle] = useState('どっちかな？')
  const [voiceUnavailable, setVoiceUnavailable] = useState(false)
  const [locationHash, setLocationHash] = useState(() => window.location.hash)
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => () => recognitionRef.current?.abort(), [])
  useEffect(() => {
    const updateHash = () => setLocationHash(window.location.hash)
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  const loadConcept = async (concept: WordEntry) => {
    setWord(concept)
    setImages([])
    setImageIndex(0)
    setScreen('loading')
    try {
      setImages(await getDisplayImagesForConcept(concept))
    } catch {
      setImages([getFallbackIllustration(concept)])
    }
    setScreen('result')
  }

  const runSearch = async (rawKeyword: string, offerVoiceSuggestions = false) => {
    if (!rawKeyword.trim()) return
    const resolution = resolveWord(rawKeyword)
    if (resolution.kind === 'ambiguous') {
      setChoices(resolution.concepts)
      setChoiceTitle('どっちかな？')
      setScreen('choices')
      return
    }
    if (resolution.kind === 'unknown' && offerVoiceSuggestions && resolution.suggestions.length > 0) {
      setChoices(resolution.suggestions)
      setChoiceTitle('これかな？')
      setScreen('choices')
      return
    }
    await loadConcept(resolution.concept)
  }

  const startVoiceSearch = () => {
    const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition
    if (!Recognition) {
      setVoiceUnavailable(true)
      setScreen('voice-unavailable')
      return
    }

    const recognition = new Recognition()
    recognitionRef.current = recognition
    recognition.lang = 'ja-JP'
    recognition.interimResults = false
    recognition.continuous = false
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? ''
      if (transcript) void runSearch(transcript, true)
      else setScreen('voice-error')
    }
    recognition.onerror = (event) => {
      if (event.error === 'aborted') return
      if (isVoiceServiceUnavailable(event.error)) {
        setVoiceUnavailable(true)
        setScreen('voice-unavailable')
        return
      }
      setScreen('voice-error')
    }
    recognition.onend = () => { recognitionRef.current = null }
    setScreen('listening')
    try { recognition.start() } catch {
      setVoiceUnavailable(true)
      setScreen('voice-unavailable')
    }
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (input.trim()) void runSearch(input)
  }

  const speak = () => {
    if (!word || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const message = new SpeechSynthesisUtterance(`${word.name}。${word.description.replace(/\n/g, '。')}`)
    message.lang = 'ja-JP'
    message.rate = 0.82
    message.pitch = 1.08
    window.speechSynthesis.speak(message)
  }

  const goHome = () => {
    recognitionRef.current?.abort()
    window.speechSynthesis?.cancel()
    setInput('')
    setChoices([])
    setImageIndex(0)
    setScreen('home')
  }

  if (locationHash === '#/dev/dictionary') return <DevDictionary />

  const activeImage = images[imageIndex] ?? images[0]

  const choiceLabel = (concept: WordEntry) => {
    if (concept.id === 'chopsticks') return 'たべる はし'
    if (concept.id === 'bridge') return 'わたる はし'
    if (concept.id === 'candy') return 'たべる あめ'
    if (concept.id === 'rain') return 'そらからの あめ'
    if (concept.id === 'bradawl') return 'どうぐの きり'
    if (concept.id === 'fog') return 'もやの きり'
    return concept.name
  }

  return (
    <main className="app-shell">
      <div className="sun sun-one" aria-hidden="true" />
      <div className="sun sun-two" aria-hidden="true" />

      {screen === 'home' && (
        <section className="screen home-screen" aria-labelledby="home-title">
          <div className="brand">これなに？</div>
          <div className="mascot" aria-hidden="true"><span>?</span></div>
          <h1 id="home-title">なにを<br />さがす？</h1>
          <div className="home-actions">
            <button className="choice-button voice-button" onClick={startVoiceSearch}>
              <span className="button-icon" aria-hidden="true">🎤</span>
              <span>しゃべって<br />さがす</span>
            </button>
            <button className="choice-button type-button" onClick={() => setScreen('input')}>
              <span className="button-icon" aria-hidden="true">⌨️</span>
              <span>ひらがなで<br />さがす</span>
            </button>
          </div>
        </section>
      )}

      {screen === 'input' && (
        <section className="screen input-screen" aria-labelledby="input-title">
          <button className="back-button" onClick={goHome} aria-label="おうちに もどる">‹</button>
          <div className="small-icon" aria-hidden="true">⌨️</div>
          <h1 id="input-title">なまえを<br />いれてね</h1>
          {voiceUnavailable || (!window.SpeechRecognition && !window.webkitSpeechRecognition) && (
            <p className="hint">こえが つかえないから<br />ここに いれてね</p>
          )}
          <form onSubmit={submit} className="search-form">
            <label className="sr-only" htmlFor="keyword">さがすものの なまえ</label>
            <input
              ref={inputRef}
              id="keyword"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="じょうろ"
              autoComplete="off"
              enterKeyHint="search"
              autoCapitalize="none"
            />
            <button className="search-button" disabled={!input.trim()} type="submit">🔍&nbsp; さがす</button>
          </form>
        </section>
      )}

      {screen === 'listening' && (
        <section className="screen center-screen" aria-live="polite">
          <div className="listening-orbit"><span>🎤</span><i /><i /><i /></div>
          <h1>きいてるよ！</h1>
          <p className="prompt">なまえを おしえてね</p>
          <button className="quiet-button" onClick={goHome}>やめる</button>
        </section>
      )}

      {screen === 'loading' && (
        <section className="screen center-screen" aria-live="polite">
          <div className="bouncing-search" aria-hidden="true">🔍</div>
          <h1>さがしてるよ</h1>
          <p className="prompt">ちょっと まってね</p>
        </section>
      )}

      {screen === 'voice-error' && (
        <section className="screen center-screen" aria-labelledby="error-title">
          <div className="small-icon" aria-hidden="true">👂</div>
          <h1 id="error-title">もういちど<br />おしえてね</h1>
          <p className="prompt">うまく きこえなかったよ</p>
          <button className="search-button retry-button" onClick={startVoiceSearch}>🎤&nbsp; もういちど</button>
          <button className="text-link-button" onClick={() => setScreen('input')}>⌨️ ひらがなで さがす</button>
        </section>
      )}

      {screen === 'voice-unavailable' && (
        <section className="screen center-screen" aria-labelledby="voice-unavailable-title">
          <div className="small-icon" aria-hidden="true">⌨️</div>
          <h1 id="voice-unavailable-title">こえが つかえないよ</h1>
          <p className="prompt">ここに いれて<br />さがしてね</p>
          <button className="search-button retry-button" onClick={() => {
            setScreen('input')
            window.setTimeout(() => inputRef.current?.focus(), 100)
          }}>⌨️&nbsp; ひらがなで さがす</button>
          <button className="text-link-button" onClick={goHome}>おうちに もどる</button>
        </section>
      )}

      {screen === 'choices' && (
        <section className="screen choices-screen" aria-labelledby="choices-title">
          <button className="back-button" onClick={goHome} aria-label="おうちに もどる">‹</button>
          <h1 id="choices-title">{choiceTitle}</h1>
          <div className="choice-cards">
            {choices.map((concept) => {
              const preview = getFallbackIllustration(concept)
              return (
                <button key={concept.id} className="concept-choice-card" onClick={() => void loadConcept(concept)}>
                  <img src={preview.url} alt="" />
                  <span>{choiceLabel(concept)}</span>
                </button>
              )
            })}
          </div>
          <button className="text-link-button" onClick={() => setScreen('input')}>⌨️ いれなおす</button>
        </section>
      )}

      {screen === 'result' && word && (
        <section className="screen result-screen" aria-labelledby="result-title">
          <div className="result-topline"><span>みつけた！</span><span aria-hidden="true">✨</span></div>
          <h1 id="result-title">{word.name}</h1>

          {activeImage && (
            <div className="image-grid image-count-1">
                <figure className="main-image">
                  <img
                    key={activeImage.url}
                    src={activeImage.url}
                    alt={activeImage.alt}
                    onError={(event) => {
                      if (event.currentTarget.dataset.fallbackApplied !== 'true') {
                        event.currentTarget.dataset.fallbackApplied = 'true'
                        event.currentTarget.src = activeImage.fallbackUrl
                      }
                    }}
                  />
                  {activeImage.sourceUrl && <a href={activeImage.sourceUrl} target="_blank" rel="noreferrer" aria-label="しゃしんの じょうほう">ⓘ</a>}
                </figure>
            </div>
          )}

          <div className={`result-actions ${images.length > 1 ? '' : 'result-actions-single'}`}>
            {images.length > 1 && (
              <button className="change-image-button" onClick={() => setImageIndex((current) => (current + 1) % images.length)}>
                🔄&nbsp; ちがう えをみる
              </button>
            )}
            <button className="speak-button" onClick={speak}>🔊&nbsp; きいてみる</button>
          </div>
          <p className="description">{word.description}</p>
          <button className="home-button" onClick={goHome}>🏠&nbsp; もういちど さがす</button>
        </section>
      )}
    </main>
  )
}

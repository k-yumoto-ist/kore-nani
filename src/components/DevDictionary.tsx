import { useEffect, useMemo, useRef, useState } from 'react'
import { CONCEPTS, normalizeWord, type Concept, type ConceptImage } from '../lib/words'
import { getFallbackIllustration, resolveConfiguredImage, type SearchImage } from '../services/imageSearch'

function ImagePreview({ concept, configured }: { concept: Concept; configured: ConceptImage }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [image, setImage] = useState<SearchImage>(() => getFallbackIllustration(concept))
  const [status, setStatus] = useState<'waiting' | 'loading' | 'ready' | 'fallback'>('waiting')

  useEffect(() => {
    const element = frameRef.current
    if (!element) return
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      observer.disconnect()
      setStatus('loading')
      void resolveConfiguredImage(concept, configured).then((resolved) => {
        if (resolved) { setImage(resolved); setStatus(configured.kind === 'builtin-illustration' ? 'fallback' : 'ready') }
        else setStatus('fallback')
      })
    }, { rootMargin: '300px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [concept, configured])

  const label = configured.role === 'primary' ? '主画像' : configured.role === 'secondary' ? '別画像' : '内蔵イラスト'
  return (
    <div className="dictionary-image-wrap" ref={frameRef}>
      <img src={image.url} alt={`${concept.name}の ${label}`} loading="lazy" />
      <span className={`review-status status-${status}`}>{status === 'ready' ? label : status === 'fallback' ? '代替表示' : '読込中'}</span>
      {image.sourceUrl && <a href={image.sourceUrl} target="_blank" rel="noreferrer" aria-label={`${concept.name}の画像出典`}>出典 ↗</a>}
    </div>
  )
}

function DictionaryCard({ concept }: { concept: Concept }) {
  const primary = concept.images.find((image) => image.role === 'primary')
  const fixed = primary?.kind === 'commons-file'
  return (
    <article className="dictionary-card">
      <div className="dictionary-image-list">
        {concept.images.map((image, index) => <ImagePreview key={`${image.kind}-${index}`} concept={concept} configured={image} />)}
      </div>
      <h2>{concept.name} <small>{concept.canonicalLabel}</small></h2>
      <p className="dictionary-category">{concept.category} ・ {concept.id}</p>
      <p>{concept.description.replace(/\n/g, ' ')}</p>
      <p className="dictionary-meta">候補 {concept.images.length}件 ・ 別名 {concept.synonyms.length}件 ・ {fixed ? '固定画像' : '要目視確認'}</p>
    </article>
  )
}

export default function DevDictionary() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('すべて')
  const [pictureBookOnly, setPictureBookOnly] = useState(false)
  const [page, setPage] = useState(0)
  const pageSize = 60
  const categories = useMemo(() => ['すべて', ...new Set(CONCEPTS.map((concept) => concept.category))], [])
  const fixedCount = useMemo(() => CONCEPTS.filter((concept) => concept.images.some((image) => image.role === 'primary' && image.kind === 'commons-file')).length, [])
  const visibleConcepts = useMemo(() => {
    const normalized = normalizeWord(query)
    return CONCEPTS.filter((concept) =>
      (category === 'すべて' || concept.category === category)
      && (!pictureBookOnly || concept.pictureBookPriority)
      && (!normalized || [concept.name, concept.canonicalLabel, ...concept.synonyms]
        .some((value) => normalizeWord(value).includes(normalized))),
    )
  }, [category, pictureBookOnly, query])
  const pageCount = Math.max(1, Math.ceil(visibleConcepts.length / pageSize))
  const pageConcepts = visibleConcepts.slice(page * pageSize, (page + 1) * pageSize)

  return (
    <main className="dictionary-review">
      <header className="dictionary-review-header">
        <div>
          <strong>これなに？ 辞書レビュー</strong>
          <span>{visibleConcepts.length} / {CONCEPTS.length}語　固定 {fixedCount}語　要確認 {CONCEPTS.length - fixedCount}語</span>
        </div>
        <a href="./">アプリへ戻る</a>
      </header>
      <div className="dictionary-filters">
        <input value={query} onChange={(event) => { setQuery(event.target.value); setPage(0) }} placeholder="単語・別名で絞り込み" />
        <select value={category} onChange={(event) => { setCategory(event.target.value); setPage(0) }}>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <label className="dictionary-priority-filter">
          <input type="checkbox" checked={pictureBookOnly} onChange={(event) => { setPictureBookOnly(event.target.checked); setPage(0) }} />
          絵本の重要語だけ
        </label>
      </div>
      <section className="dictionary-grid">
        {pageConcepts.map((concept) => <DictionaryCard key={concept.id} concept={concept} />)}
      </section>
      <nav className="dictionary-pagination" aria-label="辞書のページ">
        <button disabled={page === 0} onClick={() => setPage((current) => Math.max(0, current - 1))}>← まえ</button>
        <span>{page + 1} / {pageCount} ページ</span>
        <button disabled={page + 1 >= pageCount} onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}>つぎ →</button>
      </nav>
    </main>
  )
}

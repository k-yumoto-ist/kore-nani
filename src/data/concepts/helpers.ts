import type { ConceptDefinition, ConceptImage, ConceptCategory } from './types'

export type ConceptSeed = [word: string, label: string, title: string, icon: string, description?: string, synonyms?: string[], pictureBookPriority?: boolean]

const hira = (s: string) => s.normalize('NFKC').toLowerCase()
  .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
  .replace(/[ーｰ]/g, '')

export function makeConcept(category: ConceptCategory, seed: ConceptSeed): ConceptDefinition {
  const [word, label, title, icon, description, synonyms = [], pictureBookPriority] = seed
  const normalizedWord = hira(word)
  const images: ConceptImage[] = [
    { kind: 'wikipedia-page', role: 'primary', language: 'en', title },
    { kind: 'builtin-illustration', role: 'illustration' },
  ]
  return {
    id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || normalizedWord,
    normalizedWord,
    canonicalLabel: label,
    category,
    synonyms: Array.from(new Set([word, label, ...synonyms])),
    description: description || `${label}の ことだよ`,
    images,
    imageSearchQueries: [`${title} object photo`, `${title} clear photo`],
    illustrationQueries: [`${title} simple illustration`],
    fallbackIcon: icon,
    ...(pictureBookPriority ? { pictureBookPriority: true } : {}),
  }
}

export function makeCategory(category: ConceptCategory, seeds: ConceptSeed[]) {
  return seeds.map((seed) => makeConcept(category, seed))
}

/** Compact catalog format: normalized/label/title/icon/description/synonyms */
export function catalog(category: ConceptCategory, text: string) {
  const seeds: ConceptSeed[] = text.trim().split('\n').filter(Boolean).map((line) => {
    const [word, label, title, icon, description = `${label}の ことだよ`, synonymText = '', priority = ''] = line.split('|')
    return [word, label, title, icon, description, synonymText ? synonymText.split(',') : [], priority === 'priority']
  })
  return makeCategory(category, seeds)
}

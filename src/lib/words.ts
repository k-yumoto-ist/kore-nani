import {
  CONCEPT_DEFINITIONS,
  normalizeConceptInput,
  type ConceptDefinition,
  type ConceptCategory,
  type ConceptImage,
} from '../data/concepts'
import { editDistance, isCloseWord } from './similarity'

const COMMON_EXCLUDES = [
  'kanji', 'stroke', 'stroke order', 'writing', 'character', 'calligraphy',
  '漢字', '書き順', '筆順', '習字', '文字', '辞書', '練習帳',
]

export type Concept = ConceptDefinition & {
  name: string
  registered: boolean
  excludeKeywords: string[]
}

export type WordEntry = Concept
export type { ConceptCategory, ConceptImage }

export function toHiraganaDisplay(value: string): string {
  return value.normalize('NFKC').trim()
    .replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/[\s　。、，．・!！?？]/g, '')
}

function hydrateConcept(definition: ConceptDefinition): Concept {
  return {
    ...definition,
    normalizedWord: normalizeConceptInput(definition.normalizedWord),
    name: toHiraganaDisplay(definition.synonyms[0] ?? definition.normalizedWord),
    registered: true,
    excludeKeywords: COMMON_EXCLUDES,
  }
}

export const CONCEPTS: Concept[] = CONCEPT_DEFINITIONS.map(hydrateConcept)

export const normalizeWord = normalizeConceptInput
export const normalizeKeyword = normalizeConceptInput

function aliasesFor(concept: Concept): string[] {
  return [concept.normalizedWord, concept.canonicalLabel, ...concept.synonyms]
    .map(normalizeConceptInput)
    .filter(Boolean)
}

export function findConceptMatches(value: string): Concept[] {
  const normalized = normalizeConceptInput(value)
  return CONCEPTS.filter((concept) => aliasesFor(concept).includes(normalized))
}

/**
 * 「くまの あしあと」「きんいろの まきげ」のような探し絵の言い方から、
 * 文末にある具体名詞を安全に拾う。複数の意味に当たる場合は呼び出し側で選ばせる。
 */
export function findCoreConceptMatches(value: string): Concept[] {
  const normalized = normalizeConceptInput(value)
  if (!normalized) return []
  const matches = CONCEPTS.flatMap((concept) => aliasesFor(concept)
    .filter((alias) => alias.length >= 2 && normalized.endsWith(alias))
    .map((alias) => ({ concept, alias })))
  const longest = Math.max(0, ...matches.map(({ alias }) => alias.length))
  return matches
    .filter(({ alias }) => alias.length === longest)
    .map(({ concept }) => concept)
    .filter((concept, index, all) => all.findIndex((item) => item.id === concept.id) === index)
}

export function findSimilarConcepts(value: string, limit = 3): Concept[] {
  const normalized = normalizeConceptInput(value)
  if (!normalized) return []
  return CONCEPTS
    .map((concept) => ({
      concept,
      distance: Math.min(...aliasesFor(concept).map((alias) => editDistance(normalized, alias))),
      close: aliasesFor(concept).some((alias) => isCloseWord(normalized, alias)),
    }))
    .filter(({ close }) => close)
    .sort((left, right) => left.distance - right.distance || left.concept.name.localeCompare(right.concept.name, 'ja'))
    .filter(({ concept }, index, all) => all.findIndex((item) => item.concept.id === concept.id) === index)
    .slice(0, limit)
    .map(({ concept }) => concept)
}

function createUnknownConcept(value: string): Concept {
  const normalized = normalizeConceptInput(value)
  const displayName = toHiraganaDisplay(value)
  return {
    id: `unknown-${encodeURIComponent(normalized)}`,
    normalizedWord: normalized,
    name: displayName,
    canonicalLabel: displayName,
    category: 'みとうろく',
    description: `これが「${displayName}」だよ`,
    synonyms: [],
    images: [],
    imageSearchQueries: [`${displayName} object photo`, `${displayName} もの 写真`],
    illustrationQueries: [`${displayName} object illustration`, `${displayName} イラスト`],
    fallbackIcon: '🧩',
    registered: false,
    excludeKeywords: COMMON_EXCLUDES,
  }
}

export type WordResolution =
  | { kind: 'exact'; concept: Concept }
  | { kind: 'ambiguous'; concepts: Concept[] }
  | { kind: 'unknown'; concept: Concept; suggestions: Concept[] }

export function resolveWord(value: string): WordResolution {
  const matches = findConceptMatches(value)
  if (matches.length === 1) return { kind: 'exact', concept: matches[0] }
  if (matches.length > 1) return { kind: 'ambiguous', concepts: matches }
  const coreMatches = findCoreConceptMatches(value)
  if (coreMatches.length === 1) return { kind: 'exact', concept: coreMatches[0] }
  if (coreMatches.length > 1) return { kind: 'ambiguous', concepts: coreMatches }
  return { kind: 'unknown', concept: createUnknownConcept(value), suggestions: findSimilarConcepts(value) }
}

// 既存コードとの互換用。曖昧語を扱うUIでは resolveWord() を使います。
export function resolveConcept(value: string): Concept {
  const resolution = resolveWord(value)
  return resolution.kind === 'exact' ? resolution.concept : resolution.kind === 'ambiguous'
    ? resolution.concepts[0]
    : resolution.concept
}

export const findWord = resolveConcept

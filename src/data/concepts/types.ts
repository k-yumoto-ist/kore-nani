export type ConceptImage =
  | { kind: 'wikipedia-page'; role: 'primary' | 'secondary'; language: 'en' | 'ja'; title: string }
  | { kind: 'commons-file'; role: 'primary' | 'secondary'; fileTitle: string }
  | { kind: 'builtin-illustration'; role: 'illustration' }

export type ConceptCategory = string

export type ConceptDefinition = {
  id: string
  normalizedWord: string
  canonicalLabel: string
  category: ConceptCategory
  synonyms: string[]
  description: string
  images: ConceptImage[]
  imageSearchQueries: string[]
  illustrationQueries: string[]
  fallbackIcon: string
  pictureBookPriority?: boolean
}

import { animals } from './animals'
import { insects } from './insects'
import { seaCreatures } from './seaCreatures'
import { foods } from './foods'
import { vegetables } from './vegetables'
import { tools } from './tools'
import { stationery } from './stationery'
import { vehicles } from './vehicles'
import { household } from './household'
import { kitchen } from './kitchen'
import { clothes } from './clothes'
import { outdoors } from './outdoors'
import { plants } from './plants'
import { people } from './people'
import { buildings } from './buildings'
import { nature } from './nature'
import { toys } from './toys'
import { pictureBook } from './pictureBook'
import type { ConceptDefinition } from './types'
import { VERIFIED_IMAGES } from './verifiedImages'
import { MANUAL_VERIFIED_IMAGES } from './manualVerifiedImages'

const rawConceptDefinitions: ConceptDefinition[] = [
  ...animals, ...insects, ...seaCreatures, ...foods, ...vegetables,
  ...tools, ...stationery, ...vehicles, ...household, ...kitchen,
  ...clothes, ...outdoors, ...plants, ...people, ...buildings, ...nature, ...toys, ...pictureBook,
]

const PICTURE_BOOK_WORDS = new Set(['かめ','りす','うさぎ','どんぐり','かご','はちみつ','ぽっと','あしあと','ぼたん','こうもり','とんぼ','なべ','ぼうし','つりざお','べっど','まきげ','かえる','ようせい','おうじさま','おひめさま','しゅもくざめ','はんまー','はさみ','はんせん','かびん','たつのおとしご','ろぶすたー','たいほう','りーる','ひとで','いかり','くし','ごぶりん','ねずみ','びっくりばこ','がちょう','べる','たいこ','ろば','おおかみ','へいたい','ばれりーな','いと'])

const usedIds = new Set<string>()
export const CONCEPT_DEFINITIONS: ConceptDefinition[] = rawConceptDefinitions.map((sourceConcept) => {
  const concept = {
    ...sourceConcept,
    ...(PICTURE_BOOK_WORDS.has(sourceConcept.normalizedWord) ? { pictureBookPriority: true } : {}),
    images: sourceConcept.images.map((image) => {
      if (image.kind !== 'wikipedia-page') return image
      const verified = MANUAL_VERIFIED_IMAGES[image.title] ?? VERIFIED_IMAGES[image.title]
      return verified
        ? { kind: 'commons-file' as const, role: image.role, fileTitle: verified.fileTitle }
        : image
    }),
  }
  if (!usedIds.has(concept.id)) {
    usedIds.add(concept.id)
    return concept
  }
  const uniqueId = `${concept.id}-${encodeURIComponent(concept.normalizedWord)}`
  usedIds.add(uniqueId)
  return { ...concept, id: uniqueId }
})

export const conceptDictionaryStats = (() => {
  const ids = new Set<string>()
  const normalized = new Set<string>()
  const categories: Record<string, number> = {}
  const duplicateIds: string[] = []
  const duplicateNormalizedWords: string[] = []
  for (const concept of CONCEPT_DEFINITIONS) {
    if (ids.has(concept.id)) duplicateIds.push(concept.id)
    if (normalized.has(concept.normalizedWord)) duplicateNormalizedWords.push(concept.normalizedWord)
    ids.add(concept.id); normalized.add(concept.normalizedWord)
    categories[concept.category] = (categories[concept.category] || 0) + 1
  }
  return { count: CONCEPT_DEFINITIONS.length, categories, duplicateIds, duplicateNormalizedWords }
})()

export type { ConceptDefinition, ConceptImage, ConceptCategory } from './types'
export { normalizeConceptInput } from './normalize'

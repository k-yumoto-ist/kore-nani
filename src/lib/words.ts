export type ConceptCategory =
  | 'どうぶつ' | 'たべもの' | 'どうぐ' | 'のりもの' | 'しょくぶつ'
  | 'ひとに かかわる もの' | 'いえに ある もの'

export type Concept = {
  normalizedWord: string
  name: string
  canonicalLabel: string
  category: ConceptCategory
  description: string
  synonyms: string[]
  representativePage?: { language: 'ja' | 'en'; title: string }
  representativeFile?: string
  imageSearchQueries: string[]
  illustrationQueries: string[]
  excludeKeywords: string[]
  fallbackIcon: string
}

export type WordEntry = Concept

const COMMON_EXCLUDES = [
  'kanji', 'stroke', 'stroke order', 'writing', 'character', 'calligraphy',
  '漢字', '書き順', '筆順', '習字', '文字', '辞書', '練習帳',
]

const concept = (
  normalizedWord: string,
  canonicalLabel: string,
  category: ConceptCategory,
  description: string,
  synonyms: string[],
  representativeTitle: string,
  photoQueries: string[],
  fallbackIcon: string,
  representativeFile?: string,
): Concept => ({
  normalizedWord,
  name: normalizedWord,
  canonicalLabel,
  category,
  description,
  synonyms,
  representativePage: { language: 'en', title: representativeTitle },
  representativeFile,
  imageSearchQueries: photoQueries,
  illustrationQueries: [`${photoQueries[0]} illustration`, `${canonicalLabel} イラスト`],
  excludeKeywords: COMMON_EXCLUDES,
  fallbackIcon,
})

export const CONCEPTS: Concept[] = [
  concept('いぬ', '犬', 'どうぶつ', 'ひとと いっしょに くらす\nわんわん なく どうぶつだよ', ['犬', 'イヌ', 'わんちゃん', 'ワンちゃん', 'わんこ'], 'Dog', ['dog animal photo', 'domestic dog outdoors photo'], '🐕'),
  concept('ねこ', '猫', 'どうぶつ', 'ひとと いっしょに くらす\nにゃーと なく どうぶつだよ', ['猫', 'ネコ', 'ねこちゃん', 'ニャンコ'], 'Cat', ['cat animal photo', 'domestic cat photo'], '🐈'),
  concept('きりん', 'キリン', 'どうぶつ', 'くびが とても ながい\nどうぶつだよ', ['キリン', '麒麟'], 'Giraffe', ['giraffe animal photo', 'giraffe full body photo'], '🦒'),
  concept('ぞう', '象', 'どうぶつ', 'ながい はなと\nおおきな みみの どうぶつだよ', ['象', 'ゾウ'], 'Elephant', ['elephant animal photo', 'elephant full body photo'], '🐘'),
  concept('りんご', 'りんご', 'たべもの', 'あかや みどりの\nまるい くだものだよ', ['リンゴ', '林檎'], 'Apple', ['red apple fruit photo', 'apple fruit isolated photo'], '🍎'),
  concept('ばなな', 'バナナ', 'たべもの', 'きいろくて ながい\nくだものだよ', ['バナナ'], 'Banana', ['banana fruit photo', 'yellow banana photo'], '🍌'),
  concept('ぱん', 'パン', 'たべもの', 'こむぎこを やいてつくる\nたべものだよ', ['パン'], 'Bread', ['bread food photo', 'loaf of bread photo'], '🍞'),
  concept('じょうろ', 'じょうろ', 'どうぐ', 'おはなや やさいに\nみずを あげる どうぐだよ', ['ジョウロ', 'じょーろ', '如雨露'], 'Watering can', ['watering can garden tool photo', 'watering can object photo'], '🪴'),
  concept('かなづち', 'かなづち', 'どうぐ', 'くぎを トントンする\nどうぐだよ', ['金槌', 'トンカチ', 'とんかち', 'ハンマー'], 'Claw hammer', ['claw hammer hand tool photo', 'hammer tool isolated photo'], '🔨', 'File:Hammer hand tool.jpg'),
  concept('はさみ', 'はさみ', 'どうぐ', 'かみなどを\nちょきちょき きる どうぐだよ', ['ハサミ', '鋏'], 'Scissors', ['scissors tool photo', 'scissors object photo'], '✂️'),
  concept('えんぴつ', 'えんぴつ', 'どうぐ', 'もじや えを\nかく どうぐだよ', ['エンピツ', '鉛筆'], 'Pencil', ['wooden pencil object photo', 'pencil stationery photo'], '✏️'),
  concept('くるま', '車', 'のりもの', 'みちを はしって\nひとや ものを はこぶよ', ['車', 'クルマ', '自動車', 'じどうしゃ'], 'Car', ['car vehicle photo', 'passenger car side view photo'], '🚗'),
  concept('でんしゃ', '電車', 'のりもの', 'せんろの うえを はしる\nながい のりものだよ', ['電車', 'デンシャ'], 'Train', ['passenger train photo', 'electric train vehicle photo'], '🚆'),
  concept('しょうぼうしゃ', '消防車', 'のりもの', 'かじを けしにいく\nあかい くるまだよ', ['消防車', 'ショウボウシャ'], 'Fire engine', ['fire engine vehicle photo', 'red fire truck photo'], '🚒'),
  concept('ひこうき', '飛行機', 'のりもの', 'そらを とんで\nひとを はこぶ のりものだよ', ['飛行機', 'ヒコウキ'], 'Airplane', ['airplane aircraft photo', 'passenger airplane photo'], '✈️'),
  concept('ひまわり', 'ひまわり', 'しょくぶつ', 'きいろくて おおきな\nなつの おはなだよ', ['ヒマワリ', '向日葵'], 'Sunflower', ['sunflower plant photo', 'sunflower flower photo'], '🌻'),
  concept('ちゅーりっぷ', 'チューリップ', 'しょくぶつ', 'はるに さく\nカップのような おはなだよ', ['チューリップ'], 'Tulip', ['tulip flower photo', 'tulip plant photo'], '🌷'),
  concept('くつ', '靴', 'ひとに かかわる もの', 'あしに はいて\nおでかけする ものだよ', ['靴', 'クツ', 'シューズ'], 'Shoe', ['children shoes object photo', 'sneaker shoe photo'], '👟'),
  concept('ぼうし', '帽子', 'ひとに かかわる もの', 'あたまに かぶる\nものだよ', ['帽子', 'ボウシ', 'キャップ'], 'Hat', ['hat object photo', 'cap clothing photo'], '🧢'),
  concept('かさ', '傘', 'ひとに かかわる もの', 'あめに ぬれないように\nさす ものだよ', ['傘', 'カサ'], 'Umbrella', ['umbrella object photo', 'open umbrella photo'], '☂️'),
  concept('ろうそく', 'ろうそく', 'いえに ある もの', 'ひを つけて\nあかるく するものだよ', ['蝋燭', 'ロウソク', 'キャンドル'], 'Candle', ['candle object photo', 'lit candle photo'], '🕯️'),
  concept('とけい', '時計', 'いえに ある もの', 'いまの じかんを\nおしえてくれる ものだよ', ['時計', 'トケイ'], 'Clock', ['clock object photo', 'wall clock photo'], '🕒'),
]

export function normalizeWord(value: string): string {
  return value.normalize('NFKC').trim().toLowerCase()
    .replace(/[\s　。、！？!?「」『』]/g, '')
    .replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/ー/g, 'う')
}

export const normalizeKeyword = normalizeWord

export function resolveConcept(value: string): Concept {
  const normalized = normalizeWord(value)
  const found = CONCEPTS.find((item) =>
    [item.normalizedWord, item.canonicalLabel, ...item.synonyms]
      .some((alias) => normalizeWord(alias) === normalized),
  )
  if (found) return found

  return {
    normalizedWord: normalized,
    name: normalized,
    canonicalLabel: normalized,
    category: 'いえに ある もの',
    description: `これが「${normalized}」だよ`,
    synonyms: [],
    imageSearchQueries: [`${normalized} object photo`, `${normalized} もの 写真`],
    illustrationQueries: [`${normalized} object illustration`, `${normalized} イラスト`],
    excludeKeywords: COMMON_EXCLUDES,
    fallbackIcon: '🧩',
  }
}

export const findWord = resolveConcept

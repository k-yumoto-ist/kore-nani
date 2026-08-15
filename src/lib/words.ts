export type WordEntry = {
  name: string
  description: string
  imageQuery: string
  aliases?: string[]
}

const words: WordEntry[] = [
  { name: 'じょうろ', description: 'おはなや やさいに\nみずを あげる どうぐだよ', imageQuery: 'watering can', aliases: ['じょーろ', '如雨露'] },
  { name: 'かなづち', description: 'くぎを トントンする\nどうぐだよ', imageQuery: 'hammer tool', aliases: ['金槌', 'とんかち', 'ハンマー'] },
  { name: 'ろうそく', description: 'ひを つけて\nあかるく するものだよ', imageQuery: 'candle', aliases: ['蝋燭', 'キャンドル'] },
  { name: 'はさみ', description: 'かみなどを\nちょきちょき きる どうぐだよ', imageQuery: 'scissors', aliases: ['鋏'] },
  { name: 'えんぴつ', description: 'もじや えを\nかく どうぐだよ', imageQuery: 'pencil', aliases: ['鉛筆'] },
  { name: 'かさ', description: 'あめに ぬれないように\nさす ものだよ', imageQuery: 'umbrella', aliases: ['傘'] },
  { name: 'きりん', description: 'くびが とても ながい\nどうぶつだよ', imageQuery: 'giraffe', aliases: ['キリン', '麒麟'] },
  { name: 'しょうぼうしゃ', description: 'かじを けしにいく\nあかい くるまだよ', imageQuery: 'fire engine', aliases: ['消防車'] },
]

export function normalizeKeyword(value: string): string {
  return value
    .normalize('NFKC')
    .trim()
    .replace(/[\s　。、！？!?]/g, '')
    .replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/ー/g, 'う')
}

export function findWord(value: string): WordEntry {
  const normalized = normalizeKeyword(value)
  const found = words.find((word) =>
    [word.name, ...(word.aliases ?? [])].some((alias) => normalizeKeyword(alias) === normalized),
  )

  return found ?? {
    name: normalized,
    description: `これが「${normalized}」だよ`,
    imageQuery: normalized,
  }
}

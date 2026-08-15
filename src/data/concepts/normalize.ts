export function normalizeConceptInput(value: string): string {
  return value.normalize('NFKC').trim().toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/じょーろ/g, 'じょうろ')
    .replace(/[ーｰ]/g, '')
    .replace(/[\s　。、，．・!！?？]/g, '')
}

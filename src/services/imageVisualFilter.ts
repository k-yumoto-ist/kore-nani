const ANALYSIS_SIZE = 40

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = url
  })
}

// 白地に黒い字だけの画像を保守的に検出します。判定不能なら候補を残します。
export async function hasLikelyVisualSubject(url: string): Promise<boolean> {
  if (typeof document === 'undefined' || url.startsWith('data:')) return true

  try {
    const image = await Promise.race([
      loadImage(url),
      new Promise<never>((_, reject) => window.setTimeout(() => reject(new Error('timeout')), 2500)),
    ])
    const canvas = document.createElement('canvas')
    canvas.width = ANALYSIS_SIZE
    canvas.height = ANALYSIS_SIZE
    const context = canvas.getContext('2d', { willReadFrequently: true })
    if (!context) return true
    context.drawImage(image, 0, 0, ANALYSIS_SIZE, ANALYSIS_SIZE)
    const pixels = context.getImageData(0, 0, ANALYSIS_SIZE, ANALYSIS_SIZE).data

    let white = 0
    let dark = 0
    let colorful = 0
    for (let index = 0; index < pixels.length; index += 4) {
      const r = pixels[index]
      const g = pixels[index + 1]
      const b = pixels[index + 2]
      if (r > 235 && g > 235 && b > 235) white += 1
      if (r < 85 && g < 85 && b < 85) dark += 1
      if (Math.max(r, g, b) - Math.min(r, g, b) > 45) colorful += 1
    }

    const total = ANALYSIS_SIZE * ANALYSIS_SIZE
    const looksLikeBlackTextOnPaper = white / total > 0.78
      && dark / total > 0.015
      && dark / total < 0.24
      && colorful / total < 0.025
    return !looksLikeBlackTextOnPaper
  } catch {
    return true
  }
}

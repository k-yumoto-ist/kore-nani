import type { Concept, ConceptCategory } from '../lib/words'

const COLORS: Partial<Record<ConceptCategory, [string, string]>> = {
  'どうぶつ': ['#dff3e8', '#55ad84'],
  'たべもの': ['#fff0cf', '#f2ad3d'],
  'どうぐ': ['#e2f1fa', '#45a4c8'],
  'のりもの': ['#e7e8ff', '#7075d8'],
  'しょくぶつ': ['#e8f6d7', '#79b84d'],
  'ひとに かかわる もの': ['#ffe7eb', '#e8788d'],
  'いえに ある もの': ['#f0e8ff', '#9a78c7'],
}

const DEFAULT_COLORS: [string, string] = ['#edf1f5', '#7d91a5']

const wateringCan = `
  <g transform="translate(86 95)" fill="none" stroke="#206b82" stroke-width="15" stroke-linejoin="round" stroke-linecap="round">
    <path fill="#55b7d0" d="M55 84h174v112c0 36-28 60-65 60h-45c-38 0-64-24-64-60z"/>
    <path d="M228 112c65-10 93 20 91 67-2 43-34 65-89 56"/>
    <path d="M56 128L-6 91l-54 7 101 82"/>
    <path fill="#55b7d0" d="M-75 70l66-4 16 44-71 12z"/>
    <path d="M95 82c0-55 95-55 95 0"/>
  </g>`

function svgFor(concept: Concept): string {
  const [background, accent] = COLORS[concept.category] ?? DEFAULT_COLORS
  const subject = concept.normalizedWord === 'じょうろ'
    ? wateringCan
    : `<text x="200" y="258" text-anchor="middle" font-size="185" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif">${concept.fallbackIcon}</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img">
    <rect width="400" height="400" rx="52" fill="${background}"/>
    <circle cx="328" cy="67" r="45" fill="${accent}" opacity=".18"/>
    <circle cx="62" cy="333" r="72" fill="${accent}" opacity=".13"/>
    ${subject}
  </svg>`
}

export function getFallbackIllustrationUrl(concept: Concept): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgFor(concept))}`
}

export function editDistance(left: string, right: string): number {
  const previous = Array.from({ length: right.length + 1 }, (_, index) => index)
  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    let diagonal = previous[0]
    previous[0] = leftIndex
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      const above = previous[rightIndex]
      const cost = left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1
      previous[rightIndex] = Math.min(
        previous[rightIndex] + 1,
        previous[rightIndex - 1] + 1,
        diagonal + cost,
      )
      diagonal = above
    }
  }
  return previous[right.length]
}

export function isCloseWord(left: string, right: string): boolean {
  const longest = Math.max(left.length, right.length)
  if (longest < 2) return false
  const allowed = longest >= 6 ? 2 : 1
  return editDistance(left, right) <= allowed
}

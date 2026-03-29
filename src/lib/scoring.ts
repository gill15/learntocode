export function positionalClosenessPercent(
  currentOrder: string[],
  solution: string[],
): number {
  if (solution.length === 0) return 0

  const total = solution.length
  const n = Math.min(currentOrder.length, total)

  let matches = 0
  for (let i = 0; i < n; i++) {
    if (currentOrder[i] === solution[i]) matches++
  }

  return Math.round((matches / total) * 100)
}


import type { Exercise } from './types'

type LineSpec = { id: string; text: string }

/**
 * Build an exercise from correctly ordered lines and a shuffled starter order (line ids permuted).
 */
export function exercise(
  id: string,
  moduleId: string,
  moduleTitle: string,
  title: string,
  prompt: string,
  hint: string | undefined,
  orderedLines: LineSpec[],
  starterPermutation: number[],
): Exercise {
  const solution = orderedLines.map((l) => l.id)
  const starterOrder = starterPermutation.map((i) => orderedLines[i].id)
  return {
    id,
    moduleId,
    moduleTitle,
    title,
    prompt,
    language: 'python',
    hint,
    lines: orderedLines,
    solution,
    starterOrder,
  }
}

/** Shorthand: lines are l1, l2, ... in order of strings */
export function lines(...texts: string[]): LineSpec[] {
  return texts.map((text, i) => ({ id: `l${i + 1}`, text }))
}

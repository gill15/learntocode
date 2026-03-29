import type { CodeLine, Exercise } from '../data/types'
import { AI_GENERATED_EXERCISE_ID } from './aiExerciseStorage'

const MIN_LINES = 2
const MAX_LINES = 18

function hashSeed(seedStr: string): number {
  let h = 0
  for (let i = 0; i < seedStr.length; i++) {
    h = (Math.imul(31, h) + seedStr.charCodeAt(i)) | 0
  }
  return Math.abs(h) || 1
}

/** Reproducible shuffle of indices 0..length-1 */
function shuffleIndices(length: number, seedStr: string): number[] {
  const indices = Array.from({ length }, (_, i) => i)
  let state = hashSeed(seedStr) >>> 0
  const rnd = () => {
    state = (state * 1103515245 + 12345) >>> 0
    return state / 4294967296
  }
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices
}

function ensureNotAlreadySolved(starterOrder: string[], solution: string[]): string[] {
  const dirty = starterOrder.some((id, i) => id !== solution[i])
  if (dirty) return starterOrder
  if (starterOrder.length < 2) return starterOrder
  const copy = [...starterOrder]
  ;[copy[0], copy[1]] = [copy[1], copy[0]]
  return copy
}

/**
 * Turn a multi-line Python snippet into a drag-to-order exercise.
 * Drops fully empty lines; enforces min/max length.
 */
export function codeStringToExercise(
  code: string,
  meta: { title: string; prompt: string; hint?: string; shuffleSeed?: string },
): Exercise {
  const linesRaw = code.replace(/\r\n/g, '\n').split('\n')
  const nonEmpty = linesRaw.map((l) => l.replace(/\s+$/, '')).filter((l) => l.length > 0)

  if (nonEmpty.length < MIN_LINES) {
    throw new Error(`Need at least ${MIN_LINES} non-empty lines of code.`)
  }

  const trimmed = nonEmpty.slice(0, MAX_LINES)
  const codeLines: CodeLine[] = trimmed.map((text, i) => ({
    id: `l${i + 1}`,
    text,
  }))

  const solution = codeLines.map((l) => l.id)
  const seed = meta.shuffleSeed ?? String(Date.now())
  const perm = shuffleIndices(codeLines.length, `${seed}|${solution.join(',')}`)
  const starterOrder = ensureNotAlreadySolved(
    perm.map((i) => codeLines[i].id),
    solution,
  )

  return {
    id: AI_GENERATED_EXERCISE_ID,
    title: meta.title,
    prompt: meta.prompt,
    language: 'python',
    hint: meta.hint,
    lines: codeLines,
    solution,
    starterOrder,
    moduleId: 'ai',
    moduleTitle: 'AI Lab',
  }
}

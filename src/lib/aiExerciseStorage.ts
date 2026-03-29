import type { Exercise } from '../data/types'

export const AI_GENERATED_EXERCISE_ID = 'ai-generated'
const STORAGE_KEY = 'ltc_ai_exercise_v1'

export function persistAiExercise(exercise: Exercise): void {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(exercise))
}

export function loadAiExerciseFromStorage(): Exercise | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Exercise
    if (!parsed?.lines?.length || parsed.id !== AI_GENERATED_EXERCISE_ID) return null
    return parsed
  } catch {
    return null
  }
}

export function clearAiExerciseFromStorage(): void {
  sessionStorage.removeItem(STORAGE_KEY)
}

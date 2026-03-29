import type { CourseModule, Exercise } from './types'
import { pythonModulesA } from './modules/modulesA'
import { pythonModulesB } from './modules/modulesB'

/** Full Python drag-to-order course (modules in teaching order). */
export const pythonCourse: CourseModule[] = [...pythonModulesA, ...pythonModulesB]

export const allExercises: Exercise[] = pythonCourse.flatMap((m) => m.exercises)

export function getExerciseById(id: string): Exercise | undefined {
  return allExercises.find((e) => e.id === id)
}

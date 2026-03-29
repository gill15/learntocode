export type CodeLine = {
  id: string
  text: string
}

export type Exercise = {
  id: string
  title: string
  prompt: string
  language: 'python'
  hint?: string
  lines: CodeLine[]
  solution: string[]
  starterOrder: string[]
  /** Parent module id for breadcrumbs */
  moduleId: string
  moduleTitle: string
}

export type CourseModule = {
  id: string
  title: string
  description: string
  exercises: Exercise[]
}

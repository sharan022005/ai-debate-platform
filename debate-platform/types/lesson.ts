import type { DifficultyLevel, GradeLevel } from "./debate"

export type LessonType = "content" | "interactive" | "video" | "quiz"

export type ContentBlock = {
  text: string
  keyPoints?: string[]
  examples?: string[]
}

export type QuizQuestion = {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export type Lesson = {
  id: string
  title: string
  type: LessonType
  difficulty: DifficultyLevel
  gradeLevel: GradeLevel
  duration: number // in minutes
  xpReward: number
  content?: ContentBlock
  questions?: QuizQuestion[]
  videoUrl?: string
}

export type Module = {
  id: string
  title: string
  description: string
  icon: string
  difficulty: DifficultyLevel
  gradeLevel: GradeLevel
  lessons: Lesson[]
  requiredModules?: string[]
  totalLessons: number
  totalXP: number
}

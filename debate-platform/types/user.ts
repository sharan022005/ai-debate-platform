import type { DifficultyLevel, GradeLevel } from "./debate"

export type UserLevel = "Novice" | "Apprentice" | "Debater" | "Advanced" | "Expert" | "Master"

export type UserProgress = {
  completedLessons: string[]
  completedModules: string[]
  currentModule?: string
  currentLesson?: string
}

export type Achievement = {
  id: string
  title: string
  description: string
  icon: string
  earned: boolean
  points: number
  rarity: "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary"
  progress?: number
}

export type UserProfile = {
  id: string
  username: string
  email: string
  level: UserLevel
  xp: number
  totalPoints: number
  gradeLevel: GradeLevel
  progress: UserProgress
  achievements: Achievement[]
  preferredDifficulty: DifficultyLevel
  joinDate: string
  lastActive: string
}

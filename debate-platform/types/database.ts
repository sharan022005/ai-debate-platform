import type { Database } from "@/lib/supabase"

// Export database types
export type User = Database["public"]["Tables"]["users"]["Row"]
export type UserInsert = Database["public"]["Tables"]["users"]["Insert"]
export type UserUpdate = Database["public"]["Tables"]["users"]["Update"]

export type Module = Database["public"]["Tables"]["modules"]["Row"]
export type Lesson = Database["public"]["Tables"]["lessons"]["Row"]
export type UserProgress = Database["public"]["Tables"]["user_progress"]["Row"]
export type Achievement = Database["public"]["Tables"]["achievements"]["Row"]
export type UserAchievement = Database["public"]["Tables"]["user_achievements"]["Row"]
export type DebateSession = Database["public"]["Tables"]["debate_sessions"]["Row"]

// Extended types for UI components
export type ModuleWithProgress = Module & {
  progress: number
  completedLessons: number
  isLocked: boolean
}

export type LessonWithProgress = Lesson & {
  progress: number
  isCompleted: boolean
  isLocked: boolean
}

export type AchievementWithProgress = Achievement & {
  progress: number
  isEarned: boolean
  earnedAt?: string
}

export type UserStats = {
  completedLessons: number
  totalLessons: number
  averageScore: number
  completionRate: number
  currentStreak: number
  totalDebates: number
  winRate: number
}

export type LeaderboardEntry = {
  id: string
  username: string
  fullName: string
  userLevel: string
  totalXp: number
  totalPoints: number
  totalAchievements: number
  rank: number
}

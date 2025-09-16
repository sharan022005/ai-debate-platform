import { supabase } from "./supabase"
import type { Database } from "./supabase"

type User = Database["public"]["Tables"]["users"]["Row"]
type UserInsert = Database["public"]["Tables"]["users"]["Insert"]
type UserUpdate = Database["public"]["Tables"]["users"]["Update"]
type Module = Database["public"]["Tables"]["modules"]["Row"]
type Lesson = Database["public"]["Tables"]["lessons"]["Row"]
type UserProgress = Database["public"]["Tables"]["user_progress"]["Row"]
type UserProgressInsert = Database["public"]["Tables"]["user_progress"]["Insert"]

// User operations
export const userService = {
  async getUser(userId: string): Promise<User | null> {
    const { data, error } = await supabase.from("users").select("*").eq("id", userId).single()

    if (error) {
      console.error("Error fetching user:", error)
      return null
    }

    return data
  },

  async createUser(userData: UserInsert): Promise<User | null> {
    const { data, error } = await supabase.from("users").insert(userData).select().single()

    if (error) {
      console.error("Error creating user:", error)
      return null
    }

    return data
  },

  async updateUser(userId: string, updates: UserUpdate): Promise<User | null> {
    const { data, error } = await supabase
      .from("users")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", userId)
      .select()
      .single()

    if (error) {
      console.error("Error updating user:", error)
      return null
    }

    return data
  },

  async getUserStats(userId: string) {
    const { data, error } = await supabase
      .from("user_progress")
      .select("status, score, lesson_id, module_id")
      .eq("user_id", userId)

    if (error) {
      console.error("Error fetching user stats:", error)
      return null
    }

    const completedLessons = data.filter((p) => p.status === "completed").length
    const totalScore = data.reduce((sum, p) => sum + (p.score || 0), 0)
    const averageScore = data.length > 0 ? totalScore / data.length : 0

    return {
      completedLessons,
      totalLessons: data.length,
      averageScore,
      completionRate: data.length > 0 ? (completedLessons / data.length) * 100 : 0,
    }
  },
}

// Module operations
export const moduleService = {
  async getAllModules(): Promise<Module[]> {
    const { data, error } = await supabase.from("modules").select("*").eq("is_active", true).order("order_index")

    if (error) {
      console.error("Error fetching modules:", error)
      return []
    }

    return data
  },

  async getModule(moduleId: string): Promise<Module | null> {
    const { data, error } = await supabase.from("modules").select("*").eq("id", moduleId).single()

    if (error) {
      console.error("Error fetching module:", error)
      return null
    }

    return data
  },
}

// Lesson operations
export const lessonService = {
  async getLessonsByModule(moduleId: string): Promise<Lesson[]> {
    const { data, error } = await supabase
      .from("lessons")
      .select("*")
      .eq("module_id", moduleId)
      .eq("is_active", true)
      .order("order_index")

    if (error) {
      console.error("Error fetching lessons:", error)
      return []
    }

    return data
  },

  async getLesson(lessonId: string): Promise<Lesson | null> {
    const { data, error } = await supabase.from("lessons").select("*").eq("id", lessonId).single()

    if (error) {
      console.error("Error fetching lesson:", error)
      return null
    }

    return data
  },
}

// Progress operations
export const progressService = {
  async getUserProgress(userId: string, moduleId?: string): Promise<UserProgress[]> {
    let query = supabase.from("user_progress").select("*").eq("user_id", userId)

    if (moduleId) {
      query = query.eq("module_id", moduleId)
    }

    const { data, error } = await query

    if (error) {
      console.error("Error fetching user progress:", error)
      return []
    }

    return data
  },

  async updateProgress(progressData: UserProgressInsert): Promise<UserProgress | null> {
    const { data, error } = await supabase
      .from("user_progress")
      .upsert({
        ...progressData,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) {
      console.error("Error updating progress:", error)
      return null
    }

    return data
  },

  async completeLesson(userId: string, lessonId: string, moduleId: string, score: number): Promise<boolean> {
    const { error } = await supabase.from("user_progress").upsert({
      user_id: userId,
      lesson_id: lessonId,
      module_id: moduleId,
      status: "completed",
      score,
      completed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })

    if (error) {
      console.error("Error completing lesson:", error)
      return false
    }

    // Update user XP and points
    const lesson = await lessonService.getLesson(lessonId)
    if (lesson) {
      await supabase.rpc("increment_user_xp", {
        user_id: userId,
        xp_amount: lesson.xp_reward,
      })
    }

    return true
  },
}

// Achievement operations
export const achievementService = {
  async getUserAchievements(userId: string) {
    const { data, error } = await supabase
      .from("user_achievements")
      .select(`
        *,
        achievements (*)
      `)
      .eq("user_id", userId)

    if (error) {
      console.error("Error fetching user achievements:", error)
      return []
    }

    return data
  },

  async checkAndAwardAchievements(userId: string) {
    // This would contain logic to check if user has earned new achievements
    // Based on their progress, debate sessions, etc.
    // Implementation depends on specific achievement criteria
  },
}

// Debate session operations
export const debateService = {
  async createDebateSession(userId: string, topic: string, position: "for" | "against", difficulty: string) {
    const { data, error } = await supabase
      .from("debate_sessions")
      .insert({
        user_id: userId,
        topic,
        position,
        difficulty,
        status: "active",
      })
      .select()
      .single()

    if (error) {
      console.error("Error creating debate session:", error)
      return null
    }

    return data
  },

  async updateDebateSession(sessionId: string, updates: any) {
    const { data, error } = await supabase.from("debate_sessions").update(updates).eq("id", sessionId).select().single()

    if (error) {
      console.error("Error updating debate session:", error)
      return null
    }

    return data
  },

  async getUserDebateSessions(userId: string) {
    const { data, error } = await supabase
      .from("debate_sessions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching debate sessions:", error)
      return []
    }

    return data
  },
}

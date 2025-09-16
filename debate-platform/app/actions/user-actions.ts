"use server"

import { progressService, userService, achievementService } from "@/lib/database"
import { revalidatePath } from "next/cache"

export async function completeLesson(userId: string, lessonId: string, moduleId: string, score: number) {
  try {
    const success = await progressService.completeLesson(userId, lessonId, moduleId, score)

    if (success) {
      // Check for new achievements
      await achievementService.checkAndAwardAchievements(userId)

      // Revalidate relevant pages
      revalidatePath("/learn")
      revalidatePath("/profile")
      revalidatePath("/")

      return { success: true }
    }

    return { success: false, error: "Failed to complete lesson" }
  } catch (error) {
    console.error("Error in completeLesson action:", error)
    return { success: false, error: "Internal server error" }
  }
}

export async function updateUserProfile(userId: string, updates: any) {
  try {
    const user = await userService.updateUser(userId, updates)

    if (user) {
      revalidatePath("/profile")
      return { success: true, user }
    }

    return { success: false, error: "Failed to update profile" }
  } catch (error) {
    console.error("Error in updateUserProfile action:", error)
    return { success: false, error: "Internal server error" }
  }
}

import { supabase } from "./supabase"
import { userService } from "./database"

export const authService = {
  async signUp(email: string, password: string, username: string, fullName: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
          full_name: fullName,
        },
      },
    })

    if (error) {
      console.error("Error signing up:", error)
      return { user: null, error }
    }

    // Create user profile in database
    if (data.user) {
      await userService.createUser({
        id: data.user.id,
        email,
        username,
        full_name: fullName,
      })
    }

    return { user: data.user, error: null }
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      console.error("Error signing in:", error)
      return { user: null, error }
    }

    return { user: data.user, error: null }
  },

  async signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error("Error signing out:", error)
    }
    return { error }
  },

  async getCurrentUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return user
  },

  onAuthStateChange(callback: (user: any) => void) {
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(session?.user || null)
    })
  },
}

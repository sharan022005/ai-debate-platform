import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Client-side Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side Supabase client (for server actions)
export const createServerClient = () => {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
}

// Database types (auto-generated from your schema)
export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          username: string
          full_name: string | null
          grade_level: string
          user_level: string
          total_xp: number
          total_points: number
          preferred_difficulty: string
          avatar_url: string | null
          created_at: string
          updated_at: string
          last_active: string
        }
        Insert: {
          id?: string
          email: string
          username: string
          full_name?: string | null
          grade_level?: string
          user_level?: string
          total_xp?: number
          total_points?: number
          preferred_difficulty?: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
          last_active?: string
        }
        Update: {
          id?: string
          email?: string
          username?: string
          full_name?: string | null
          grade_level?: string
          user_level?: string
          total_xp?: number
          total_points?: number
          preferred_difficulty?: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
          last_active?: string
        }
      }
      modules: {
        Row: {
          id: string
          title: string
          description: string | null
          difficulty: string
          grade_level: string
          total_lessons: number
          total_xp: number
          icon: string | null
          order_index: number
          is_active: boolean
          created_at: string
        }
      }
      lessons: {
        Row: {
          id: string
          module_id: string
          title: string
          type: string
          difficulty: string
          grade_level: string
          duration: number
          xp_reward: number
          content: any
          order_index: number
          is_active: boolean
          created_at: string
        }
      }
      user_progress: {
        Row: {
          id: string
          user_id: string
          module_id: string
          lesson_id: string
          status: string
          score: number | null
          attempts: number
          time_spent: number
          completed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          module_id: string
          lesson_id: string
          status?: string
          score?: number | null
          attempts?: number
          time_spent?: number
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          module_id?: string
          lesson_id?: string
          status?: string
          score?: number | null
          attempts?: number
          time_spent?: number
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

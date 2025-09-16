export type DebateFormat = "BP" | "AP" | "PF" | "LD" | "Policy"

export type SpeakerRole =
  | "Prime Minister"
  | "Leader of Opposition"
  | "Deputy Prime Minister"
  | "Deputy Leader of Opposition"
  | "Member of Government"
  | "Member of Opposition"
  | "Government Whip"
  | "Opposition Whip"
  | "First Affirmative"
  | "First Negative"
  | "Second Affirmative"
  | "Second Negative"

export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced" | "Expert"

export type GradeLevel = "Elementary" | "Middle School" | "High School" | "College"

export type LogicalFallacy = {
  id: string
  name: string
  description: string
  example: string
  detection: string[]
}

export type DebateMotion = {
  id: string
  text: string
  infoslide?: string
  difficulty: DifficultyLevel
  gradeLevel: GradeLevel
  category: string[]
}

export type FeedbackItem = {
  type: "positive" | "negative" | "suggestion"
  category: "structure" | "content" | "delivery" | "fallacy"
  message: string
  severity?: "low" | "medium" | "high"
}

export type DebateFeedback = {
  score: number
  matter: number
  manner: number
  method: number
  strengths: string[]
  improvements: string[]
  fallacies: {
    type: string
    detected: boolean
    explanation: string
  }[]
  points: number
}

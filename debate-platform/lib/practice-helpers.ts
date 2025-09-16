import type { DebateFeedback } from "@/types/debate"

export interface PracticeSession {
  id: string
  userId: string
  topic: string
  position: "for" | "against"
  difficulty: string
  startTime: Date
  endTime?: Date
  arguments: string[]
  aiResponses: string[]
  feedback?: DebateFeedback
  status: "active" | "completed" | "abandoned"
}

export const practiceSessionService = {
  // Create a new practice session
  createSession: (userId: string, topic: string, position: "for" | "against", difficulty: string): PracticeSession => {
    return {
      id: `session_${Date.now()}`,
      userId,
      topic,
      position,
      difficulty,
      startTime: new Date(),
      arguments: [],
      aiResponses: [],
      status: "active",
    }
  },

  // Save session to localStorage (in a real app, this would go to a database)
  saveSession: (session: PracticeSession) => {
    const sessions = practiceSessionService.getSessions()
    const existingIndex = sessions.findIndex((s) => s.id === session.id)

    if (existingIndex >= 0) {
      sessions[existingIndex] = session
    } else {
      sessions.push(session)
    }

    localStorage.setItem("practice_sessions", JSON.stringify(sessions))
  },

  // Get all sessions for a user
  getSessions: (): PracticeSession[] => {
    if (typeof window === "undefined") return []

    const stored = localStorage.getItem("practice_sessions")
    return stored ? JSON.parse(stored) : []
  },

  // Get user's session history
  getUserSessions: (userId: string): PracticeSession[] => {
    return practiceSessionService.getSessions().filter((s) => s.userId === userId)
  },

  // Complete a session
  completeSession: (sessionId: string, feedback: DebateFeedback) => {
    const sessions = practiceSessionService.getSessions()
    const session = sessions.find((s) => s.id === sessionId)

    if (session) {
      session.status = "completed"
      session.endTime = new Date()
      session.feedback = feedback
      practiceSessionService.saveSession(session)
    }
  },
}

export const debateTopics = {
  beginner: [
    {
      id: "social-media-teens",
      title: "Social Media and Teenagers",
      description: "Social media platforms should have age restrictions for users under 16",
      category: "Technology & Society",
    },
    {
      id: "school-uniforms",
      title: "School Uniforms",
      description: "All schools should require students to wear uniforms",
      category: "Education",
    },
    {
      id: "homework-limits",
      title: "Homework Limits",
      description: "Schools should limit homework to 1 hour per night for elementary students",
      category: "Education",
    },
  ],
  intermediate: [
    {
      id: "renewable-energy",
      title: "Renewable Energy Transition",
      description: "Governments should ban fossil fuel vehicles by 2035",
      category: "Environment & Policy",
    },
    {
      id: "universal-healthcare",
      title: "Universal Healthcare",
      description: "All countries should provide free healthcare to their citizens",
      category: "Healthcare & Policy",
    },
    {
      id: "ai-regulation",
      title: "AI Regulation",
      description: "Artificial intelligence development should be heavily regulated by governments",
      category: "Technology & Ethics",
    },
  ],
  advanced: [
    {
      id: "genetic-engineering",
      title: "Human Genetic Engineering",
      description: "Genetic modification of human embryos should be permitted for medical purposes",
      category: "Science & Ethics",
    },
    {
      id: "wealth-inequality",
      title: "Wealth Redistribution",
      description: "Governments should implement maximum wealth caps to reduce inequality",
      category: "Economics & Society",
    },
    {
      id: "space-exploration",
      title: "Space Exploration Funding",
      description: "Space exploration budgets should be redirected to solving Earth's problems",
      category: "Science & Policy",
    },
  ],
}

export const getTopicsByDifficulty = (difficulty: string) => {
  switch (difficulty.toLowerCase()) {
    case "beginner":
      return debateTopics.beginner
    case "intermediate":
      return debateTopics.intermediate
    case "advanced":
      return debateTopics.advanced
    default:
      return debateTopics.beginner
  }
}

export const generateAIPersonality = (difficulty: string) => {
  const personalities = {
    beginner: {
      style: "encouraging",
      complexity: "simple",
      fallbackRate: 0.1, // 10% chance of pointing out fallacies
      responseLength: "medium",
    },
    intermediate: {
      style: "challenging",
      complexity: "moderate",
      fallbackRate: 0.3, // 30% chance of pointing out fallacies
      responseLength: "long",
    },
    advanced: {
      style: "rigorous",
      complexity: "complex",
      fallbackRate: 0.5, // 50% chance of pointing out fallacies
      responseLength: "detailed",
    },
  }

  return personalities[difficulty.toLowerCase() as keyof typeof personalities] || personalities.beginner
}

import type { DebateFeedback, FeedbackItem } from "@/types/debate"
import { getFallacies } from "./debate-content"

// Simple rule-based feedback for fallacy detection
export function detectFallacies(text: string): FeedbackItem[] {
  const fallacies = getFallacies()
  const feedback: FeedbackItem[] = []

  fallacies.forEach((fallacy) => {
    const detectionTerms = fallacy.detection
    const lowerText = text.toLowerCase()

    for (const term of detectionTerms) {
      if (lowerText.includes(term.toLowerCase())) {
        feedback.push({
          type: "negative",
          category: "fallacy",
          message: `Possible ${fallacy.name} fallacy detected: ${fallacy.description}`,
          severity: "medium",
        })
        break
      }
    }
  })

  return feedback
}

// Simple rule-based structure feedback
export function analyzeStructure(text: string): FeedbackItem[] {
  const feedback: FeedbackItem[] = []

  // Check for introduction
  if (!text.toLowerCase().includes("introduction") && text.split(" ").length > 50) {
    feedback.push({
      type: "suggestion",
      category: "structure",
      message: "Consider adding a clear introduction to your argument.",
      severity: "medium",
    })
  }

  // Check for conclusion
  if (
    !text.toLowerCase().includes("conclusion") &&
    !text.toLowerCase().includes("therefore") &&
    text.split(" ").length > 50
  ) {
    feedback.push({
      type: "suggestion",
      category: "structure",
      message: "Your argument would benefit from a strong conclusion.",
      severity: "medium",
    })
  }

  // Check for evidence
  if (
    !text.toLowerCase().includes("according to") &&
    !text.toLowerCase().includes("evidence") &&
    !text.toLowerCase().includes("research") &&
    !text.toLowerCase().includes("study")
  ) {
    feedback.push({
      type: "negative",
      category: "content",
      message: "Your argument lacks specific evidence or citations.",
      severity: "high",
    })
  }

  return feedback
}

// Generate mock feedback for the debate platform
export function generateMockFeedback(userArgument: string): DebateFeedback {
  // Detect fallacies
  const fallacyFeedback = detectFallacies(userArgument)
  const structureFeedback = analyzeStructure(userArgument)

  // Calculate mock scores
  const matterScore = Math.floor(Math.random() * 30) + 60 // 60-90
  const mannerScore = Math.floor(Math.random() * 20) + 70 // 70-90
  const methodScore = Math.floor(Math.random() * 25) + 65 // 65-90

  const totalScore = Math.floor((matterScore + mannerScore + methodScore) / 3)

  // Generate strengths and improvements
  const strengths = ["Clear position statement", "Good use of logical structure", "Addressed counterarguments"]

  const improvements = [
    "Provide more specific evidence",
    "Strengthen your rebuttals",
    "Consider opposing viewpoints more thoroughly",
  ]

  // Generate fallacy analysis
  const fallacies = [
    {
      type: "Ad Hominem",
      detected: fallacyFeedback.some((f) => f.message.includes("Ad Hominem")),
      explanation: fallacyFeedback.some((f) => f.message.includes("Ad Hominem"))
        ? "You attacked the character of the opponent rather than their argument."
        : "Good job avoiding personal attacks!",
    },
    {
      type: "Straw Man",
      detected: fallacyFeedback.some((f) => f.message.includes("Straw Man")),
      explanation: fallacyFeedback.some((f) => f.message.includes("Straw Man"))
        ? "You misrepresented the opposing argument to make it easier to attack."
        : "You accurately represented the opposing viewpoint.",
    },
  ]

  return {
    score: totalScore,
    matter: matterScore,
    manner: mannerScore,
    method: methodScore,
    strengths,
    improvements,
    fallacies,
    points: Math.floor(totalScore / 5) * 5, // Points based on score
  }
}

// AI-powered feedback (to be implemented with OpenAI)
export async function generateAIFeedback(userArgument: string): Promise<DebateFeedback> {
  try {
    // This would be implemented with the AI SDK in a production environment
    // For now, return mock feedback
    return generateMockFeedback(userArgument)

    /* 
    // Example of how to implement with AI SDK:
    const { text } = await generateText({
      model: openai('gpt-4'),
      prompt: `Analyze this debate argument and provide structured feedback:
      
      ${userArgument}
      
      Provide feedback in the following JSON format:
      {
        "score": [overall score from 0-100],
        "matter": [score for content quality from 0-100],
        "manner": [score for delivery from 0-100],
        "method": [score for structure from 0-100],
        "strengths": ["strength1", "strength2", "strength3"],
        "improvements": ["improvement1", "improvement2", "improvement3"],
        "fallacies": [
          {
            "type": "fallacy name",
            "detected": true/false,
            "explanation": "explanation"
          }
        ],
        "points": [points earned]
      }`
    });
    
    return JSON.parse(text);
    */
  } catch (error) {
    console.error("Error generating AI feedback:", error)
    return generateMockFeedback(userArgument)
  }
}

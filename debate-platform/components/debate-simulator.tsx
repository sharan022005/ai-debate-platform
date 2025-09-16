"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Bot, User, AlertTriangle, CheckCircle, X } from "lucide-react"
import { generateMockFeedback } from "@/lib/ai-feedback"
import type { DebateFeedback } from "@/types/debate"

interface DebateSimulatorProps {
  topic: string
  position: "for" | "against"
}

export function DebateSimulator({ topic, position }: DebateSimulatorProps) {
  const [userArgument, setUserArgument] = useState("")
  const [debateHistory, setDebateHistory] = useState<{ speaker: "user" | "ai" | "system"; message: string }[]>([
    {
      speaker: "system",
      message: `You'll be arguing ${position.toUpperCase()} the motion: "${topic}". The AI will argue ${position === "for" ? "against" : "for"} your position. Start with your opening argument.`,
    },
  ])
  const [feedback, setFeedback] = useState<DebateFeedback | null>(null)
  const [currentStage, setCurrentStage] = useState<"debate" | "feedback">("debate")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submitArgument = () => {
    if (!userArgument.trim() || isSubmitting) return

    setIsSubmitting(true)

    const newHistory = [...debateHistory, { speaker: "user", message: userArgument }]

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = generateAIResponse(userArgument)
      const finalHistory = [...newHistory, { speaker: "ai", message: aiResponse }]

      setDebateHistory(finalHistory)
      setUserArgument("")
      setIsSubmitting(false)

      // Generate feedback after a few exchanges
      if (finalHistory.filter((h) => h.speaker === "user").length >= 2) {
        setTimeout(() => {
          const generatedFeedback = generateMockFeedback(
            finalHistory
              .filter((h) => h.speaker === "user")
              .map((h) => h.message)
              .join(" "),
          )
          setFeedback(generatedFeedback)
          setCurrentStage("feedback")
        }, 1000)
      }
    }, 1500)
  }

  const generateAIResponse = (userArg: string) => {
    // Simplified AI response simulation
    const responses = [
      "While your point is valid, consider that regulation might infringe on free speech rights. How would you address the balance between protection and freedom?",
      "That's an interesting perspective, but studies show that the benefits often outweigh the risks. What evidence supports your claim?",
      "Your argument lacks specific evidence. Can you provide concrete examples or statistics to support your position?",
      "I understand your concern, but have you considered the economic implications of your proposal? Many experts argue that this would lead to significant job losses.",
      "Your point about social impact is compelling, but it fails to address the long-term sustainability issues that are central to this debate.",
    ]

    return responses[Math.floor(Math.random() * responses.length)]
  }

  const resetDebate = () => {
    setDebateHistory([
      {
        speaker: "system",
        message: `You'll be arguing ${position.toUpperCase()} the motion: "${topic}". The AI will argue ${position === "for" ? "against" : "for"} your position. Start with your opening argument.`,
      },
    ])
    setFeedback(null)
    setCurrentStage("debate")
    setUserArgument("")
  }

  if (currentStage === "feedback" && feedback) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Debate Feedback</CardTitle>
          <CardDescription>Analysis of your debate performance</CardDescription>
          <div className="flex items-center space-x-4 mt-2">
            <Badge variant="secondary" className="bg-green-100 text-green-800 text-lg px-3 py-1">
              Score: {feedback.score}/100
            </Badge>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-lg px-3 py-1">
              +{feedback.points} Points Earned
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg text-center">
              <div className="text-sm text-blue-600 mb-1">Matter</div>
              <div className="text-2xl font-bold">{feedback.matter}/100</div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg text-center">
              <div className="text-sm text-purple-600 mb-1">Manner</div>
              <div className="text-2xl font-bold">{feedback.manner}/100</div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg text-center">
              <div className="text-sm text-green-600 mb-1">Method</div>
              <div className="text-2xl font-bold">{feedback.method}/100</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-medium mb-2 flex items-center">
                <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                Strengths
              </h3>
              <ul className="space-y-1">
                {feedback.strengths.map((strength, index) => (
                  <li key={index} className="text-sm flex items-start">
                    <CheckCircle className="h-3 w-3 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-medium mb-2 flex items-center">
                <AlertTriangle className="h-4 w-4 text-orange-600 mr-2" />
                Areas for Improvement
              </h3>
              <ul className="space-y-1">
                {feedback.improvements.map((improvement, index) => (
                  <li key={index} className="text-sm flex items-start">
                    <AlertTriangle className="h-3 w-3 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-medium mb-2">Logical Fallacy Analysis</h3>
            <div className="space-y-3">
              {feedback.fallacies.map((fallacy, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border ${
                    fallacy.detected
                      ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                      : "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    {fallacy.detected ? (
                      <X className="h-4 w-4 text-red-600" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    )}
                    <span className="font-medium">{fallacy.type}</span>
                  </div>
                  <p className="text-sm">{fallacy.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          <Button onClick={resetDebate} className="w-full">
            Practice Again
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Debate Simulation</CardTitle>
        <CardDescription>
          Topic: {topic} (You are arguing {position})
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-96 overflow-y-auto mb-4">
          {debateHistory.map((entry, index) => (
            <div key={index} className={`flex ${entry.speaker === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  entry.speaker === "user"
                    ? "bg-blue-600 text-white"
                    : entry.speaker === "ai"
                      ? "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
                      : "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200"
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  {entry.speaker === "user" ? (
                    <User className="h-4 w-4" />
                  ) : entry.speaker === "ai" ? (
                    <Bot className="h-4 w-4" />
                  ) : null}
                  <span className="text-sm font-medium">
                    {entry.speaker === "user" ? "You" : entry.speaker === "ai" ? "AI Opponent" : "System"}
                  </span>
                </div>
                <p className="text-sm">{entry.message}</p>
              </div>
            </div>
          ))}
        </div>

        <Textarea
          value={userArgument}
          onChange={(e) => setUserArgument(e.target.value)}
          placeholder="Type your argument here..."
          className="min-h-[120px] mb-4"
        />

        <Button onClick={submitArgument} disabled={!userArgument.trim() || isSubmitting} className="w-full">
          {isSubmitting ? "Submitting..." : "Submit Argument"}
        </Button>
      </CardContent>
    </Card>
  )
}

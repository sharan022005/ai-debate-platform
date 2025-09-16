"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Bot, User, CheckCircle, X, Clock, Target, Trophy, Star } from "lucide-react"
import Link from "next/link"
import { generateMockFeedback } from "@/lib/ai-feedback"
import { getDebateMotions } from "@/lib/debate-content"
import type { DebateFeedback } from "@/types/debate"

interface DebateMessage {
  speaker: "user" | "ai" | "system"
  message: string
  timestamp: Date
}

export default function PracticePage() {
  const [currentStage, setCurrentStage] = useState<"topic-selection" | "debate" | "feedback">("topic-selection")
  const [selectedTopic, setSelectedTopic] = useState("")
  const [selectedPosition, setSelectedPosition] = useState<"for" | "against">("for")
  const [userArgument, setUserArgument] = useState("")
  const [debateHistory, setDebateHistory] = useState<DebateMessage[]>([])
  const [feedback, setFeedback] = useState<DebateFeedback | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [argumentCount, setArgumentCount] = useState(0)
  const [difficulty, setDifficulty] = useState("Beginner")

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (currentStage === "debate") {
      interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [currentStage])

  const topics = getDebateMotions(difficulty, "High School").map((motion) => ({
    id: motion.id,
    title: motion.text.replace("This House believes that ", "").replace("This House would ", ""),
    description: motion.text,
    difficulty: motion.difficulty,
    category: motion.category.join(", "),
  }))

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const startDebate = () => {
    if (selectedTopic) {
      setCurrentStage("debate")
      setTimeElapsed(0)
      setArgumentCount(0)
      const topic = topics.find((t) => t.id === selectedTopic)
      setDebateHistory([
        {
          speaker: "system",
          message: `Great! You'll be arguing ${selectedPosition.toUpperCase()} the position: "${topic?.description}". The AI will argue ${selectedPosition === "for" ? "against" : "for"} your position. Start with your opening argument.`,
          timestamp: new Date(),
        },
      ])
    }
  }

  const submitArgument = async () => {
    if (!userArgument.trim() || isSubmitting) return

    setIsSubmitting(true)
    const newHistory: DebateMessage[] = [
      ...debateHistory,
      {
        speaker: "user",
        message: userArgument,
        timestamp: new Date(),
      },
    ]

    // Simulate AI response delay
    setTimeout(
      () => {
        const aiResponse = generateAIResponse(userArgument, argumentCount)
        const finalHistory: DebateMessage[] = [
          ...newHistory,
          {
            speaker: "ai",
            message: aiResponse,
            timestamp: new Date(),
          },
        ]

        setDebateHistory(finalHistory)
        setUserArgument("")
        setIsSubmitting(false)
        setArgumentCount((prev) => prev + 1)

        // Generate feedback after 3 exchanges
        if (argumentCount >= 2) {
          setTimeout(() => {
            const userArguments = finalHistory
              .filter((h) => h.speaker === "user")
              .map((h) => h.message)
              .join(" ")

            const generatedFeedback = generateMockFeedback(userArguments)
            setFeedback(generatedFeedback)
            setCurrentStage("feedback")
          }, 1500)
        }
      },
      Math.random() * 2000 + 1000,
    ) // Random delay between 1-3 seconds
  }

  const generateAIResponse = (userArg: string, round: number): string => {
    const responses = [
      // Opening responses
      [
        "While your opening argument presents an interesting perspective, I must challenge the fundamental assumption you've made. Consider that...",
        "Your initial point raises valid concerns, but you've overlooked several critical counterarguments that significantly weaken your position...",
        "I appreciate the structure of your argument, however, the evidence you've presented is insufficient to support such a broad claim...",
      ],
      // Middle responses
      [
        "Your rebuttal attempts to address my concerns, but it fails to account for the economic implications that are central to this debate...",
        "While you've provided some examples, they represent isolated cases rather than systemic evidence. The broader data suggests...",
        "I notice you've shifted your argument slightly, which suggests uncertainty in your original position. Let me address your new points...",
      ],
      // Final responses
      [
        "As we conclude this exchange, it's clear that while both sides have merit, the weight of evidence and logical consistency favors my position because...",
        "Your arguments throughout this debate have shown passion but lack the empirical support necessary for such significant policy changes...",
        "I commend your effort in this debate, but the fundamental flaws in your reasoning cannot be overlooked...",
      ],
    ]

    const responseSet = responses[Math.min(round, responses.length - 1)]
    return responseSet[Math.floor(Math.random() * responseSet.length)]
  }

  const resetPractice = () => {
    setCurrentStage("topic-selection")
    setSelectedTopic("")
    setSelectedPosition("for")
    setDebateHistory([])
    setFeedback(null)
    setUserArgument("")
    setTimeElapsed(0)
    setArgumentCount(0)
  }

  // Topic Selection Stage
  if (currentStage === "topic-selection") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <header className="bg-white dark:bg-gray-900 shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Practice Arena</h1>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Choose Your Debate Challenge</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Select a topic and position to practice your debate skills with our AI opponent.
            </p>
          </div>

          {/* Difficulty Selection */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Select Difficulty Level</CardTitle>
              <CardDescription>Choose the complexity level for your practice session</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={difficulty} onValueChange={setDifficulty} className="flex space-x-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Beginner" id="beginner" />
                  <Label htmlFor="beginner">Beginner</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Intermediate" id="intermediate" />
                  <Label htmlFor="intermediate">Intermediate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Advanced" id="advanced" />
                  <Label htmlFor="advanced">Advanced</Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Topic Selection */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Select Topic</CardTitle>
              <CardDescription>Choose a debate topic that interests you</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedTopic} onValueChange={setSelectedTopic} className="space-y-4">
                {topics.map((topic) => (
                  <Card
                    key={topic.id}
                    className={`cursor-pointer transition-all ${
                      selectedTopic === topic.id ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20" : ""
                    }`}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value={topic.id} id={topic.id} />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">{topic.title}</CardTitle>
                            <div className="flex space-x-2">
                              <Badge variant="outline">{topic.difficulty}</Badge>
                              <Badge variant="secondary">{topic.category}</Badge>
                            </div>
                          </div>
                          <CardDescription className="mt-2">{topic.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Position Selection */}
          {selectedTopic && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Choose Your Position</CardTitle>
                <CardDescription>Select which side of the debate you want to argue</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedPosition} onValueChange={setSelectedPosition} className="flex space-x-8">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="for" id="for" />
                    <Label htmlFor="for" className="cursor-pointer">
                      <div className="p-4 border rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20">
                        <div className="font-medium text-green-700 dark:text-green-300">Argue FOR</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Support the motion</div>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="against" id="against" />
                    <Label htmlFor="against" className="cursor-pointer">
                      <div className="p-4 border rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20">
                        <div className="font-medium text-red-700 dark:text-red-300">Argue AGAINST</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Oppose the motion</div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          )}

          <div className="mt-8">
            <Button onClick={startDebate} disabled={!selectedTopic} className="w-full" size="lg">
              Start Debate Practice
            </Button>
          </div>
        </main>
      </div>
    )
  }

  // Feedback Stage
  if (currentStage === "feedback" && feedback) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <header className="bg-white dark:bg-gray-900 shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Debate Feedback</h1>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Excellent Work! 🎉</h2>
            <div className="flex flex-wrap items-center gap-4">
              <Badge variant="secondary" className="bg-green-100 text-green-800 text-lg px-4 py-2">
                <Trophy className="h-5 w-5 mr-2" />
                Score: {feedback.score}/100
              </Badge>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-lg px-4 py-2">
                <Star className="h-5 w-5 mr-2" />+{feedback.points} Points Earned
              </Badge>
              <Badge variant="outline" className="text-lg px-4 py-2">
                <Clock className="h-4 w-4 mr-2" />
                Time: {formatTime(timeElapsed)}
              </Badge>
            </div>
          </div>

          {/* Score Breakdown */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Score Breakdown</CardTitle>
              <CardDescription>Your performance across different debate criteria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{feedback.matter}/100</div>
                  <div className="text-sm font-medium text-blue-800 mb-2">Matter</div>
                  <Progress value={feedback.matter} className="h-2" />
                  <p className="text-xs text-gray-600 mt-1">Content & Arguments</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">{feedback.manner}/100</div>
                  <div className="text-sm font-medium text-purple-800 mb-2">Manner</div>
                  <Progress value={feedback.manner} className="h-2" />
                  <p className="text-xs text-gray-600 mt-1">Style & Delivery</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">{feedback.method}/100</div>
                  <div className="text-sm font-medium text-green-800 mb-2">Method</div>
                  <Progress value={feedback.method} className="h-2" />
                  <p className="text-xs text-gray-600 mt-1">Structure & Logic</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Strengths */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-green-700">
                  <CheckCircle className="h-5 w-5" />
                  <span>Strengths</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {feedback.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{strength}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Areas for Improvement */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-orange-700">
                  <Target className="h-5 w-5" />
                  <span>Areas for Improvement</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {feedback.improvements.map((improvement, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Target className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Logical Fallacy Analysis */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Logical Fallacy Analysis</CardTitle>
              <CardDescription>Our AI analyzed your arguments for common logical fallacies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {feedback.fallacies.map((fallacy, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border ${
                      fallacy.detected
                        ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                        : "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      {fallacy.detected ? (
                        <X className="h-5 w-5 text-red-600" />
                      ) : (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      )}
                      <span className="font-semibold">{fallacy.type}</span>
                      <Badge variant={fallacy.detected ? "destructive" : "secondary"}>
                        {fallacy.detected ? "Detected" : "Clear"}
                      </Badge>
                    </div>
                    <p className="text-sm">{fallacy.explanation}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={resetPractice} className="flex-1">
              Practice Again
            </Button>
            <Link href="/learn/fundamentals" className="flex-1">
              <Button variant="outline" className="w-full">
                Continue Learning
              </Button>
            </Link>
            <Link href="/" className="flex-1">
              <Button variant="secondary" className="w-full">
                Return to Dashboard
              </Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  // Debate Stage
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <header className="bg-white dark:bg-gray-900 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Live Debate</h1>
            <div className="flex items-center space-x-4">
              <Badge variant="outline">
                <Clock className="h-4 w-4 mr-1" />
                {formatTime(timeElapsed)}
              </Badge>
              <Badge variant="secondary">Round {argumentCount + 1}/3</Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Topic Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Debate in Progress</span>
              <Badge variant={selectedPosition === "for" ? "secondary" : "destructive"}>
                You are arguing {selectedPosition.toUpperCase()}
              </Badge>
            </CardTitle>
            <CardDescription>Topic: {topics.find((t) => t.id === selectedTopic)?.description}</CardDescription>
          </CardHeader>
        </Card>

        {/* Debate History */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Debate Exchange</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {debateHistory.map((entry, index) => (
                <div key={index} className={`flex ${entry.speaker === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] p-4 rounded-lg ${
                      entry.speaker === "user"
                        ? "bg-blue-600 text-white"
                        : entry.speaker === "ai"
                          ? "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
                          : "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200"
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      {entry.speaker === "user" ? (
                        <User className="h-4 w-4" />
                      ) : entry.speaker === "ai" ? (
                        <Bot className="h-4 w-4" />
                      ) : null}
                      <span className="text-sm font-medium">
                        {entry.speaker === "user" ? "You" : entry.speaker === "ai" ? "AI Opponent" : "System"}
                      </span>
                      <span className="text-xs opacity-75">{entry.timestamp.toLocaleTimeString()}</span>
                    </div>
                    <p className="text-sm leading-relaxed">{entry.message}</p>
                  </div>
                </div>
              ))}
              {isSubmitting && (
                <div className="flex justify-start">
                  <div className="bg-gray-200 dark:bg-gray-700 p-4 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Bot className="h-4 w-4" />
                      <span className="text-sm font-medium">AI Opponent</span>
                    </div>
                    <div className="flex items-center space-x-1 mt-2">
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* User Input */}
        <Card>
          <CardHeader>
            <CardTitle>Your Response</CardTitle>
            <CardDescription>
              {argumentCount === 0
                ? "Present your opening argument"
                : argumentCount === 1
                  ? "Provide your rebuttal"
                  : "Make your closing statement"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={userArgument}
              onChange={(e) => setUserArgument(e.target.value)}
              placeholder={
                argumentCount === 0
                  ? "Start with a clear position statement and your main arguments..."
                  : argumentCount === 1
                    ? "Address the AI's points and strengthen your position..."
                    : "Summarize your key points and make a compelling final argument..."
              }
              className="min-h-[120px] mb-4"
              disabled={isSubmitting}
            />
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">{userArgument.length}/1000 characters</div>
              <Button
                onClick={submitArgument}
                disabled={!userArgument.trim() || isSubmitting}
                className="min-w-[120px]"
              >
                {isSubmitting ? "Submitting..." : "Submit Argument"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

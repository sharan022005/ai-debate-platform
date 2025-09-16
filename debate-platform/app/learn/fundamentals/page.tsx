"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CheckCircle, Circle, ArrowLeft, ArrowRight, BookOpen, Lightbulb } from "lucide-react"
import Link from "next/link"
import { modules } from "@/lib/debate-content"

export default function FundamentalsPage() {
  const [currentLesson, setCurrentLesson] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState("")
  const [showFeedback, setShowFeedback] = useState(false)
  const [score, setScore] = useState(0)

  const module = modules.find((m) => m.id === "fundamentals")
  const lessons = module?.lessons || []
  const currentLessonData = lessons[currentLesson]

  const handleAnswerSubmit = () => {
    if (currentLessonData?.type === "interactive" && currentLessonData.questions) {
      setShowFeedback(true)
      if (Number.parseInt(selectedAnswer) === currentLessonData.questions[0].correct) {
        setScore(score + 10)
      }
    }
  }

  const nextLesson = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1)
      setSelectedAnswer("")
      setShowFeedback(false)
    }
  }

  const prevLesson = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1)
      setSelectedAnswer("")
      setShowFeedback(false)
    }
  }

  if (!currentLessonData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Lesson Not Found</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">The requested lesson could not be loaded.</p>
          <Link href="/">
            <Button>Return to Dashboard</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Score: {score}
              </Badge>
              <Badge variant="outline">
                Lesson {currentLesson + 1} of {lessons.length}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Debate Fundamentals</h1>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {Math.round(((currentLesson + 1) / lessons.length) * 100)}% Complete
            </span>
          </div>
          <Progress value={((currentLesson + 1) / lessons.length) * 100} />
        </div>

        {/* Lesson Content */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center space-x-2">
              {currentLessonData.type === "content" ? (
                <BookOpen className="h-6 w-6 text-blue-600" />
              ) : (
                <Lightbulb className="h-6 w-6 text-yellow-600" />
              )}
              <CardTitle>{currentLessonData.title}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {currentLessonData.type === "content" && currentLessonData.content ? (
              <div className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{currentLessonData.content.text}</p>
                {currentLessonData.content.keyPoints && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Key Points:</h4>
                    <ul className="space-y-2">
                      {currentLessonData.content.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-blue-800 dark:text-blue-200">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : currentLessonData.type === "interactive" && currentLessonData.questions ? (
              <div className="space-y-6">
                <p className="text-lg font-medium text-gray-900 dark:text-white">
                  {currentLessonData.questions[0].question}
                </p>
                <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer} className="space-y-3">
                  {currentLessonData.questions[0].options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                {!showFeedback && (
                  <Button onClick={handleAnswerSubmit} disabled={!selectedAnswer} className="w-full">
                    Submit Answer
                  </Button>
                )}

                {showFeedback && (
                  <div
                    className={`p-4 rounded-lg ${
                      Number.parseInt(selectedAnswer) === currentLessonData.questions[0].correct
                        ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                        : "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      {Number.parseInt(selectedAnswer) === currentLessonData.questions[0].correct ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <Circle className="h-5 w-5 text-red-600" />
                      )}
                      <span
                        className={`font-semibold ${
                          Number.parseInt(selectedAnswer) === currentLessonData.questions[0].correct
                            ? "text-green-800 dark:text-green-200"
                            : "text-red-800 dark:text-red-200"
                        }`}
                      >
                        {Number.parseInt(selectedAnswer) === currentLessonData.questions[0].correct
                          ? "Correct!"
                          : "Incorrect"}
                      </span>
                    </div>
                    <p
                      className={`${
                        Number.parseInt(selectedAnswer) === currentLessonData.questions[0].correct
                          ? "text-green-700 dark:text-green-300"
                          : "text-red-700 dark:text-red-300"
                      }`}
                    >
                      {currentLessonData.questions[0].explanation}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500 dark:text-gray-400">Content not available for this lesson type.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button
            onClick={prevLesson}
            disabled={currentLesson === 0}
            variant="outline"
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </Button>

          <div className="flex items-center space-x-2">
            {lessons.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentLesson
                    ? "bg-blue-600"
                    : index < currentLesson
                      ? "bg-green-600"
                      : "bg-gray-300 dark:bg-gray-600"
                }`}
              />
            ))}
          </div>

          {currentLesson === lessons.length - 1 ? (
            <Link href="/">
              <Button className="flex items-center space-x-2">
                <span>Complete Module</span>
                <CheckCircle className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <Button
              onClick={nextLesson}
              disabled={currentLessonData.type === "interactive" && !showFeedback}
              className="flex items-center space-x-2"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </main>
    </div>
  )
}

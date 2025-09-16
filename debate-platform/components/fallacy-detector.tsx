"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { AlertTriangle, CheckCircle, X } from "lucide-react"
import { detectFallacies, analyzeStructure } from "@/lib/ai-feedback"
import type { FeedbackItem } from "@/types/debate"

export function FallacyDetector() {
  const [text, setText] = useState("")
  const [feedback, setFeedback] = useState<FeedbackItem[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = () => {
    if (!text.trim()) return

    setIsAnalyzing(true)

    // Simulate API delay
    setTimeout(() => {
      const fallacyFeedback = detectFallacies(text)
      const structureFeedback = analyzeStructure(text)
      setFeedback([...fallacyFeedback, ...structureFeedback])
      setIsAnalyzing(false)
    }, 1000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fallacy & Structure Detector</CardTitle>
        <CardDescription>Enter your argument to check for logical fallacies and structural issues</CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your argument here..."
          className="min-h-[150px] mb-4"
        />

        <Button onClick={handleAnalyze} disabled={!text.trim() || isAnalyzing} className="w-full mb-4">
          {isAnalyzing ? "Analyzing..." : "Analyze Argument"}
        </Button>

        {feedback.length > 0 && (
          <div className="space-y-3 mt-4">
            <h3 className="font-medium">Analysis Results:</h3>
            {feedback.map((item, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border ${
                  item.type === "negative"
                    ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                    : item.type === "positive"
                      ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                      : "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  {item.type === "negative" ? (
                    <X className="h-4 w-4 text-red-600" />
                  ) : item.type === "positive" ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-blue-600" />
                  )}
                  <span className="font-medium">{item.category.charAt(0).toUpperCase() + item.category.slice(1)}</span>
                </div>
                <p className="text-sm">{item.message}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

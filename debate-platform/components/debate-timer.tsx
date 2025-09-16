"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Play, Pause, RotateCcw } from "lucide-react"

interface DebateTimerProps {
  initialTime?: number // in seconds
  onTimeUp?: () => void
  isActive?: boolean
}

export function DebateTimer({ initialTime = 300, onTimeUp, isActive = false }: DebateTimerProps) {
  const [timeLeft, setTimeLeft] = useState(initialTime)
  const [isRunning, setIsRunning] = useState(isActive)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false)
            onTimeUp?.()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isRunning, timeLeft, onTimeUp])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const toggleTimer = () => {
    setIsRunning(!isRunning)
  }

  const resetTimer = () => {
    setTimeLeft(initialTime)
    setIsRunning(false)
  }

  const getTimerColor = () => {
    if (timeLeft <= 30) return "text-red-600"
    if (timeLeft <= 60) return "text-orange-600"
    return "text-green-600"
  }

  return (
    <Card className="w-fit">
      <CardContent className="p-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-gray-500" />
            <span className={`text-2xl font-mono font-bold ${getTimerColor()}`}>{formatTime(timeLeft)}</span>
          </div>

          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={toggleTimer} disabled={timeLeft === 0}>
              {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>

            <Button variant="outline" size="sm" onClick={resetTimer}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {timeLeft === 0 && (
          <div className="mt-2 text-center">
            <span className="text-sm font-medium text-red-600">Time's up!</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

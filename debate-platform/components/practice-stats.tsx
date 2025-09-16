"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Trophy, Target, Clock, TrendingUp } from "lucide-react"

interface PracticeStatsProps {
  totalSessions: number
  averageScore: number
  totalTimeSpent: number // in minutes
  improvementRate: number // percentage
  favoriteTopics: string[]
  winRate: number
}

export function PracticeStats({
  totalSessions,
  averageScore,
  totalTimeSpent,
  improvementRate,
  favoriteTopics,
  winRate,
}: PracticeStatsProps) {
  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center">
            <Trophy className="h-4 w-4 mr-2 text-yellow-600" />
            Total Sessions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalSessions}</div>
          <p className="text-xs text-muted-foreground">Practice debates completed</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center">
            <Target className="h-4 w-4 mr-2 text-blue-600" />
            Average Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{averageScore}/100</div>
          <Progress value={averageScore} className="mt-2" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center">
            <Clock className="h-4 w-4 mr-2 text-green-600" />
            Time Practiced
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatTime(totalTimeSpent)}</div>
          <p className="text-xs text-muted-foreground">Total practice time</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center">
            <TrendingUp className="h-4 w-4 mr-2 text-purple-600" />
            Improvement
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+{improvementRate}%</div>
          <p className="text-xs text-muted-foreground">Score improvement</p>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Star, BookOpen, Users, Target, Award } from "lucide-react"
import Link from "next/link"
import { modules } from "@/lib/debate-content"

export default function HomePage() {
  const [userLevel] = useState("Apprentice")
  const [totalPoints] = useState(1250)
  const [completedLessons] = useState(8)
  const [totalLessons] = useState(24)

  const progressPercentage = (completedLessons / totalLessons) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">DebateMaster</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                <Trophy className="h-4 w-4 mr-1" />
                {totalPoints} Points
              </Badge>
              <Badge variant="outline">{userLevel}</Badge>
              <Link href="/profile">
                <Button variant="ghost" size="sm" className="rounded-full h-8 w-8 p-0">
                  <span className="sr-only">Profile</span>
                  <div className="h-8 w-8 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-800 font-medium">
                    U
                  </div>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome back, Debater! 🎯</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Continue your journey to becoming a master debater through interactive learning and practice.
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Your Progress</span>
            </CardTitle>
            <CardDescription>
              You've completed {completedLessons} out of {totalLessons} lessons
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={progressPercentage} className="mb-2" />
            <p className="text-sm text-gray-600 dark:text-gray-400">{Math.round(progressPercentage)}% Complete</p>
          </CardContent>
        </Card>

        {/* Learning Paths */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Learning Paths</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {modules.map((module, index) => {
            const Icon =
              module.icon === "BookOpen"
                ? BookOpen
                : module.icon === "Target"
                  ? Target
                  : module.icon === "AlertTriangle"
                    ? Award
                    : BookOpen

            const progress = index === 0 ? 75 : index === 1 ? 20 : 0
            const lessonsCompleted = index === 0 ? 6 : index === 1 ? 2 : 0

            return (
              <Card key={module.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Icon
                      className={`h-8 w-8 ${
                        index === 0 ? "text-blue-600" : index === 1 ? "text-green-600" : "text-purple-600"
                      }`}
                    />
                    <Badge variant="secondary">{module.difficulty}</Badge>
                  </div>
                  <CardTitle>{module.title}</CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>
                        {lessonsCompleted}/{module.totalLessons} lessons
                      </span>
                    </div>
                    <Progress value={progress} />
                    <Link href={`/learn/${module.id}`}>
                      <Button
                        className="w-full mt-4"
                        variant={index === 2 ? "outline" : "default"}
                        disabled={index === 2}
                      >
                        {index === 0 ? "Continue Learning" : index === 1 ? "Start Module" : "Locked"}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Actions */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <span>Practice Arena</span>
              </CardTitle>
              <CardDescription>Test your skills with AI-powered debate simulations</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/practice">
                <Button className="w-full">Start Practice Session</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="h-5 w-5 text-orange-500" />
                <span>Achievements</span>
              </CardTitle>
              <CardDescription>View your badges and track your accomplishments</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/achievements">
                <Button variant="outline" className="w-full">
                  View Achievements
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

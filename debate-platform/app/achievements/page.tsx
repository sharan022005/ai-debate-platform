"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Trophy, Star, Target, Award, BookOpen, Users } from "lucide-react"
import Link from "next/link"

export default function AchievementsPage() {
  const achievements = [
    {
      id: "first-debate",
      title: "First Steps",
      description: "Complete your first debate practice session",
      icon: BookOpen,
      earned: true,
      points: 50,
      rarity: "Common",
    },
    {
      id: "perfect-score",
      title: "Perfect Debater",
      description: "Score 100% on a practice session",
      icon: Star,
      earned: false,
      points: 200,
      rarity: "Rare",
      progress: 85,
    },
    {
      id: "fallacy-hunter",
      title: "Fallacy Hunter",
      description: "Identify 10 logical fallacies in opponent arguments",
      icon: Target,
      earned: true,
      points: 100,
      rarity: "Uncommon",
    },
    {
      id: "master-debater",
      title: "Master Debater",
      description: "Complete all learning modules",
      icon: Award,
      earned: false,
      points: 500,
      rarity: "Legendary",
      progress: 33,
    },
    {
      id: "social-butterfly",
      title: "Social Butterfly",
      description: "Participate in 5 group debates",
      icon: Users,
      earned: false,
      points: 150,
      rarity: "Uncommon",
      progress: 60,
    },
    {
      id: "champion",
      title: "Debate Champion",
      description: "Win 10 competitive debates",
      icon: Trophy,
      earned: false,
      points: 300,
      rarity: "Epic",
      progress: 20,
    },
  ]

  const earnedAchievements = achievements.filter((a) => a.earned)
  const totalPoints = earnedAchievements.reduce((sum, a) => sum + a.points, 0)

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case "Common":
        return "bg-gray-100 text-gray-800"
      case "Uncommon":
        return "bg-green-100 text-green-800"
      case "Rare":
        return "bg-blue-100 text-blue-800"
      case "Epic":
        return "bg-purple-100 text-purple-800"
      case "Legendary":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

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
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Achievements</h1>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Total Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {earnedAchievements.length}/{achievements.length}
              </div>
              <Progress value={(earnedAchievements.length / achievements.length) * 100} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Achievement Points</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{totalPoints}</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Points earned from achievements</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Completion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">
                {Math.round((earnedAchievements.length / achievements.length) * 100)}%
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Of all achievements unlocked</p>
            </CardContent>
          </Card>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement) => {
            const IconComponent = achievement.icon
            return (
              <Card
                key={achievement.id}
                className={`relative ${
                  achievement.earned
                    ? "bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-200 dark:border-yellow-800"
                    : "opacity-75"
                }`}
              >
                {achievement.earned && (
                  <div className="absolute top-2 right-2">
                    <Trophy className="h-6 w-6 text-yellow-600" />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div
                      className={`p-2 rounded-lg ${
                        achievement.earned ? "bg-yellow-100 dark:bg-yellow-900/30" : "bg-gray-100 dark:bg-gray-800"
                      }`}
                    >
                      <IconComponent
                        className={`h-6 w-6 ${achievement.earned ? "text-yellow-600" : "text-gray-400"}`}
                      />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{achievement.title}</CardTitle>
                      <Badge variant="secondary" className={getRarityColor(achievement.rarity)}>
                        {achievement.rarity}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-3">{achievement.description}</CardDescription>

                  {!achievement.earned && achievement.progress !== undefined && (
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{achievement.progress}%</span>
                      </div>
                      <Progress value={achievement.progress} />
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <Badge variant="outline" className="text-blue-600 border-blue-200">
                      {achievement.points} points
                    </Badge>
                    {achievement.earned && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        Unlocked
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}

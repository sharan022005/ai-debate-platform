import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, BookOpen, Star, Target, Award, Users } from "lucide-react"
import type { Achievement } from "@/types/user"

interface AchievementCardProps {
  achievement: Achievement
}

export function AchievementCard({ achievement }: AchievementCardProps) {
  const getIcon = () => {
    switch (achievement.icon) {
      case "BookOpen":
        return <BookOpen className={`h-6 w-6 ${achievement.earned ? "text-yellow-600" : "text-gray-400"}`} />
      case "Star":
        return <Star className={`h-6 w-6 ${achievement.earned ? "text-yellow-600" : "text-gray-400"}`} />
      case "Target":
        return <Target className={`h-6 w-6 ${achievement.earned ? "text-yellow-600" : "text-gray-400"}`} />
      case "Award":
        return <Award className={`h-6 w-6 ${achievement.earned ? "text-yellow-600" : "text-gray-400"}`} />
      case "Users":
        return <Users className={`h-6 w-6 ${achievement.earned ? "text-yellow-600" : "text-gray-400"}`} />
      case "Trophy":
      default:
        return <Trophy className={`h-6 w-6 ${achievement.earned ? "text-yellow-600" : "text-gray-400"}`} />
    }
  }

  const getRarityColor = (rarity: string) => {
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
    <Card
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
            {getIcon()}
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
}

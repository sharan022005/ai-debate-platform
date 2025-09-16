import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { BookOpen, Video, MessageSquare, HelpCircle } from "lucide-react"
import Link from "next/link"
import type { Lesson } from "@/types/lesson"

interface LessonCardProps {
  lesson: Lesson
  progress?: number
  isCompleted?: boolean
  isLocked?: boolean
  module: string
}

export function LessonCard({ lesson, progress = 0, isCompleted = false, isLocked = false, module }: LessonCardProps) {
  const getIcon = () => {
    switch (lesson.type) {
      case "video":
        return <Video className="h-5 w-5 text-blue-600" />
      case "interactive":
        return <MessageSquare className="h-5 w-5 text-green-600" />
      case "quiz":
        return <HelpCircle className="h-5 w-5 text-purple-600" />
      case "content":
      default:
        return <BookOpen className="h-5 w-5 text-indigo-600" />
    }
  }

  return (
    <Card className={`hover:shadow-md transition-shadow ${isLocked ? "opacity-75" : ""}`}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {getIcon()}
            <Badge
              variant={isCompleted ? "secondary" : "outline"}
              className={isCompleted ? "bg-green-100 text-green-800" : ""}
            >
              {lesson.type.charAt(0).toUpperCase() + lesson.type.slice(1)}
            </Badge>
          </div>
          <Badge variant="outline">{lesson.duration} min</Badge>
        </div>
        <CardTitle className="text-lg mt-2">{lesson.title}</CardTitle>
        <CardDescription>
          {lesson.difficulty} • {lesson.xpReward} XP
        </CardDescription>
      </CardHeader>
      <CardContent>
        {progress > 0 && progress < 100 && (
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
        )}

        {isCompleted ? (
          <Link href={`/learn/${module}/${lesson.id}`}>
            <Button variant="outline" className="w-full">
              Review Lesson
            </Button>
          </Link>
        ) : isLocked ? (
          <Button disabled className="w-full">
            Locked
          </Button>
        ) : (
          <Link href={`/learn/${module}/${lesson.id}`}>
            <Button className="w-full">{progress > 0 ? "Continue" : "Start"} Lesson</Button>
          </Link>
        )}
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Target, Code, TrendingUp, Calendar, Award, Star, BarChart3, FileCode } from "lucide-react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip } from "@/components/ui/chart"

const mockUserData = {
  username: "Kartik Developer",
  joinDate: "January 2024",
  totalScore: 8750,
  level: "Advanced",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
}

const completedExercises = [
  { id: 1, title: "Two Sum Problem", category: "DSA", difficulty: "Easy", score: 100, date: "2024-11-20" },
  { id: 2, title: "Interactive Todo List", category: "Web", difficulty: "Medium", score: 85, date: "2024-11-19" },
  { id: 3, title: "Binary Tree Traversal", category: "DSA", difficulty: "Medium", score: 90, date: "2024-11-18" },
  { id: 4, title: "Responsive Navigation", category: "Web", difficulty: "Easy", score: 95, date: "2024-11-17" },
  { id: 5, title: "Valid Parentheses", category: "DSA", difficulty: "Easy", score: 100, date: "2024-11-16" },
  { id: 6, title: "CSS Grid Gallery", category: "Web", difficulty: "Medium", score: 88, date: "2024-11-15" },
  { id: 7, title: "Merge Sort", category: "DSA", difficulty: "Hard", score: 75, date: "2024-11-14" },
  { id: 8, title: "Landing Page", category: "Web", difficulty: "Easy", score: 92, date: "2024-11-13" },
]

const progressData = [
  { week: "Week 1", score: 450, exercises: 2 },
  { week: "Week 2", score: 680, exercises: 4 },
  { week: "Week 3", score: 920, exercises: 5 },
  { week: "Week 4", score: 1250, exercises: 7 },
  { week: "Week 5", score: 1580, exercises: 8 },
  { week: "Week 6", score: 2100, exercises: 11 },
  { week: "Week 7", score: 2850, exercises: 14 },
  { week: "Week 8", score: 3520, exercises: 18 },
]

const categoryStats = [
  { category: "DSA", completed: 12, inProgress: 3, score: 5200 },
  { category: "Web Dev", completed: 8, inProgress: 2, score: 3550 },
]

export default function ProfilePage({ params }: { params: { username: string } }) {
  const [activeTab, setActiveTab] = useState("overview")
  const decodedUsername = decodeURIComponent(params.username)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Hard":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const webDevCompleted = completedExercises.filter((ex) => ex.category === "Web").length
  const dsaCompleted = completedExercises.filter((ex) => ex.category === "DSA").length

  return (
    <div className="flex min-h-screen flex-col bg-blue-50">
      <main className="flex-1 container py-12">
        <div className="mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-blue-200 flex items-center justify-center overflow-hidden border-4 border-blue-600">
                <img
                  src={mockUserData.avatar || "/placeholder.svg"}
                  alt={mockUserData.username}
                  className="w-full h-full"
                />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-blue-900 mb-2">{decodedUsername}</h1>
                <div className="flex items-center gap-4">
                  <Badge className="bg-blue-600 hover:bg-blue-700 text-white">{mockUserData.level}</Badge>
                  <span className="text-gray-600 flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Joined {mockUserData.joinDate}
                  </span>
                </div>
              </div>
            </div>
            <Link href="/dashboard">
              <Button variant="outline" className="border-blue-300 bg-transparent">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="border-blue-200 bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Score</p>
                  <p className="text-3xl font-bold text-blue-900 mt-2">{mockUserData.totalScore}</p>
                </div>
                <Trophy className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Exercises Completed</p>
                  <p className="text-3xl font-bold text-blue-900 mt-2">{completedExercises.length}</p>
                </div>
                <Target className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">DSA Problems</p>
                  <p className="text-3xl font-bold text-blue-900 mt-2">{dsaCompleted}</p>
                </div>
                <Code className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Web Dev Projects</p>
                  <p className="text-3xl font-bold text-blue-900 mt-2">{webDevCompleted}</p>
                </div>
                <FileCode className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6 bg-blue-100">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Progress
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              Achievements
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="border-blue-200">
              <CardHeader className="bg-blue-50 border-b border-blue-100">
                <CardTitle className="text-blue-900">Category Performance</CardTitle>
                <CardDescription>Performance breakdown by category</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {categoryStats.map((stat, idx) => (
                    <Card key={idx} className="border-blue-100 bg-blue-50">
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-blue-900 mb-4">{stat.category}</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600 text-sm">Completed</span>
                            <span className="font-bold text-blue-900">{stat.completed}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600 text-sm">In Progress</span>
                            <span className="font-bold text-yellow-600">{stat.inProgress}</span>
                          </div>
                          <div className="flex justify-between items-center pt-3 border-t border-blue-200">
                            <span className="text-gray-600 text-sm">Total Score</span>
                            <span className="font-bold text-green-600">{stat.score}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardHeader className="bg-blue-50 border-b border-blue-100">
                <CardTitle className="text-blue-900">Recent Achievements</CardTitle>
                <CardDescription>Your latest completed exercises</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {completedExercises.slice(0, 5).map((exercise) => (
                    <div
                      key={exercise.id}
                      className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-100"
                    >
                      <div className="flex-1">
                        <h4 className="font-semibold text-blue-900">{exercise.title}</h4>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className={getDifficultyColor(exercise.difficulty)}>{exercise.difficulty}</Badge>
                          <Badge variant="outline" className="text-xs">
                            {exercise.category}
                          </Badge>
                          <span className="text-xs text-gray-500">{exercise.date}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">{exercise.score}</p>
                        <p className="text-xs text-gray-500">Score</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <Card className="border-blue-200">
              <CardHeader className="bg-blue-50 border-b border-blue-100">
                <CardTitle className="text-blue-900">Score Progression</CardTitle>
                <CardDescription>Your score growth over the past 8 weeks</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ChartContainer
                  config={{
                    score: {
                      label: "Total Score",
                      color: "hsl(210 100% 50%)",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={progressData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
                      <XAxis dataKey="week" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <ChartTooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #e0e7ff",
                          borderRadius: "0.5rem",
                        }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#0066ff"
                        strokeWidth={2}
                        dot={{ fill: "#0066ff" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardHeader className="bg-blue-50 border-b border-blue-100">
                <CardTitle className="text-blue-900">Exercises Completed Per Week</CardTitle>
                <CardDescription>Your activity level over time</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ChartContainer
                  config={{
                    exercises: {
                      label: "Exercises",
                      color: "hsl(120 100% 40%)",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={progressData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
                      <XAxis dataKey="week" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <ChartTooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #e0e7ff",
                          borderRadius: "0.5rem",
                        }}
                      />
                      <Bar dataKey="exercises" fill="#22c55e" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <Card className="border-blue-200">
              <CardHeader className="bg-blue-50 border-b border-blue-100">
                <CardTitle className="text-blue-900">All Completed Exercises</CardTitle>
                <CardDescription>Your complete exercise history</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  {completedExercises.map((exercise) => (
                    <div
                      key={exercise.id}
                      className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-100 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100">
                          <Star className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-blue-900">{exercise.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className={getDifficultyColor(exercise.difficulty)} className="text-xs">
                              {exercise.difficulty}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {exercise.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-green-600">{exercise.score}</p>
                        <p className="text-xs text-gray-500">{exercise.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-900">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  Milestones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-100">
                    <Award className="h-6 w-6 text-yellow-500" />
                    <div>
                      <p className="font-semibold text-blue-900">5000+ Points</p>
                      <p className="text-sm text-gray-600">Achieved!</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-100">
                    <Trophy className="h-6 w-6 text-purple-500" />
                    <div>
                      <p className="font-semibold text-blue-900">10 Exercises</p>
                      <p className="text-sm text-gray-600">Completed!</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

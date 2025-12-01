"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, FileCode, Clock, Trophy, Star, ChevronRight, Target, BookOpen, User } from "lucide-react"

// Sample exercises data
const webExercises = [
  {
    id: 1,
    title: "Create a Responsive Navigation Bar",
    difficulty: "Easy",
    timeEstimate: "30 min",
    description:
      "Build a responsive navigation bar with a hamburger menu for mobile devices using HTML, CSS, and JavaScript.",
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    completed: false,
  },
  {
    id: 2,
    title: "Interactive Todo List",
    difficulty: "Medium",
    timeEstimate: "45 min",
    description:
      "Create a fully functional todo list with add, delete, and mark complete features using vanilla JavaScript.",
    skills: ["HTML", "CSS", "JavaScript", "DOM Manipulation"],
    completed: true,
  },
  {
    id: 3,
    title: "CSS Grid Photo Gallery",
    difficulty: "Medium",
    timeEstimate: "40 min",
    description: "Design a responsive photo gallery using CSS Grid with hover effects and lightbox functionality.",
    skills: ["HTML", "CSS", "CSS Grid", "Animations"],
    completed: false,
  },
  {
    id: 4,
    title: "Weather Dashboard",
    difficulty: "Hard",
    timeEstimate: "60 min",
    description:
      "Build a weather dashboard that fetches data from an API and displays current weather with a 5-day forecast.",
    skills: ["HTML", "CSS", "JavaScript", "API Integration"],
    completed: false,
  },
  {
    id: 5,
    title: "Landing Page with Animations",
    difficulty: "Easy",
    timeEstimate: "35 min",
    description: "Create an attractive landing page with smooth scroll animations and CSS transitions.",
    skills: ["HTML", "CSS", "Animations", "UI/UX"],
    completed: false,
  },
]

const dsaExercises = [
  {
    id: 1,
    title: "Two Sum Problem",
    difficulty: "Easy",
    timeEstimate: "20 min",
    description: "Given an array of integers and a target sum, find two numbers that add up to the target.",
    skills: ["Arrays", "Hash Tables", "Problem Solving"],
    completed: true,
  },
  {
    id: 2,
    title: "Binary Tree Traversal",
    difficulty: "Medium",
    timeEstimate: "35 min",
    description: "Implement inorder, preorder, and postorder traversal of a binary tree using recursion and iteration.",
    skills: ["Trees", "Recursion", "Data Structures"],
    completed: false,
  },
  {
    id: 3,
    title: "Merge Sort Implementation",
    difficulty: "Medium",
    timeEstimate: "40 min",
    description: "Implement the merge sort algorithm and analyze its time and space complexity.",
    skills: ["Sorting", "Divide & Conquer", "Algorithms"],
    completed: false,
  },
  {
    id: 4,
    title: "Longest Palindromic Substring",
    difficulty: "Hard",
    timeEstimate: "50 min",
    description: "Find the longest palindromic substring in a given string using dynamic programming.",
    skills: ["Dynamic Programming", "Strings", "Optimization"],
    completed: false,
  },
  {
    id: 5,
    title: "Valid Parentheses",
    difficulty: "Easy",
    timeEstimate: "15 min",
    description: "Check if a string containing parentheses, brackets, and braces is valid using a stack.",
    skills: ["Stack", "String Processing", "Data Structures"],
    completed: false,
  },
  {
    id: 6,
    title: "Graph BFS and DFS",
    difficulty: "Hard",
    timeEstimate: "55 min",
    description: "Implement breadth-first search and depth-first search algorithms for graph traversal.",
    skills: ["Graphs", "BFS", "DFS", "Algorithms"],
    completed: false,
  },
]

export default function DashboardPage() {
  const [username] = useState("Kartik Developer")

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800 border-green-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Hard":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getCompletedCount = (exercises: typeof webExercises) => {
    return exercises.filter((ex) => ex.completed).length
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 container py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-blue-800">Welcome, {username}</h1>
          <Link href={`/profile/${encodeURIComponent(username)}`}>
            <Button className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2">
              <User className="h-4 w-4" />
              View Profile
            </Button>
          </Link>
        </div>

        {/* Compiler Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="border-blue-200 shadow-md">
            <CardHeader className="bg-blue-50 border-b border-blue-100">
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <FileCode className="h-5 w-5 text-blue-600" />
                Web Development
              </CardTitle>
              <CardDescription className="text-blue-600">
                HTML, CSS, and JavaScript compiler with live preview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="mb-6 text-gray-700">
                Write and test your front-end code with our interactive web compiler. See your changes in real-time as
                you build your web projects.
              </p>
              <Link href="/compiler/web">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Launch Web Compiler</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-blue-200 shadow-md">
            <CardHeader className="bg-blue-50 border-b border-blue-100">
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <Code className="h-5 w-5 text-blue-600" />
                DSA Practice
              </CardTitle>
              <CardDescription className="text-blue-600">
                C++, Java, and Python compiler for algorithm practice
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="mb-6 text-gray-700">
                Practice data structures and algorithms with our DSA compiler. Choose from C++, Java, or Python to solve
                coding challenges.
              </p>
              <Link href="/compiler/dsa">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Launch DSA Compiler</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Practice Exercises Section */}
        <Card className="border-blue-200 shadow-md">
          <CardHeader className="bg-blue-50 border-b border-blue-100">
            <CardTitle className="flex items-center gap-2 text-blue-800">
              <BookOpen className="h-5 w-5 text-blue-600" />
              Practice Exercises
            </CardTitle>
            <CardDescription className="text-blue-600">
              Sharpen your skills with curated exercises and challenges
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Tabs defaultValue="web" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="web" className="flex items-center gap-2">
                  <FileCode className="h-4 w-4" />
                  Web Development
                  <Badge variant="secondary" className="ml-2">
                    {getCompletedCount(webExercises)}/{webExercises.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="dsa" className="flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  DSA Practice
                  <Badge variant="secondary" className="ml-2">
                    {getCompletedCount(dsaExercises)}/{dsaExercises.length}
                  </Badge>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="web" className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-blue-800">Web Development Challenges</h3>
                  <div className="flex items-center gap-2 text-sm text-blue-600">
                    <Trophy className="h-4 w-4" />
                    {getCompletedCount(webExercises)} completed
                  </div>
                </div>
                <div className="grid gap-4">
                  {webExercises.map((exercise) => (
                    <Card
                      key={exercise.id}
                      className={`border transition-all hover:shadow-md ${exercise.completed ? "bg-green-50 border-green-200" : "hover:border-blue-300"}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-gray-900">{exercise.title}</h4>
                              {exercise.completed && (
                                <Badge className="bg-green-100 text-green-800 border-green-200">
                                  <Star className="h-3 w-3 mr-1" />
                                  Completed
                                </Badge>
                              )}
                            </div>
                            <p className="text-gray-600 text-sm mb-3">{exercise.description}</p>
                            <div className="flex items-center gap-4 mb-3">
                              <Badge className={getDifficultyColor(exercise.difficulty)}>{exercise.difficulty}</Badge>
                              <div className="flex items-center gap-1 text-sm text-gray-500">
                                <Clock className="h-4 w-4" />
                                {exercise.timeEstimate}
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {exercise.skills.map((skill) => (
                                <Badge key={skill} variant="outline" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <Link href={`/compiler/web?exercise=${encodeURIComponent(exercise.title)}`}>
                            <Button size="sm" variant="outline" className="ml-4 bg-transparent">
                              <Target className="h-4 w-4 mr-2" />
                              Start
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="dsa" className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-blue-800">DSA Challenges</h3>
                  <div className="flex items-center gap-2 text-sm text-blue-600">
                    <Trophy className="h-4 w-4" />
                    {getCompletedCount(dsaExercises)} completed
                  </div>
                </div>
                <div className="grid gap-4">
                  {dsaExercises.map((exercise) => (
                    <Card
                      key={exercise.id}
                      className={`border transition-all hover:shadow-md ${exercise.completed ? "bg-green-50 border-green-200" : "hover:border-blue-300"}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-gray-900">{exercise.title}</h4>
                              {exercise.completed && (
                                <Badge className="bg-green-100 text-green-800 border-green-200">
                                  <Star className="h-3 w-3 mr-1" />
                                  Completed
                                </Badge>
                              )}
                            </div>
                            <p className="text-gray-600 text-sm mb-3">{exercise.description}</p>
                            <div className="flex items-center gap-4 mb-3">
                              <Badge className={getDifficultyColor(exercise.difficulty)}>{exercise.difficulty}</Badge>
                              <div className="flex items-center gap-1 text-sm text-gray-500">
                                <Clock className="h-4 w-4" />
                                {exercise.timeEstimate}
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {exercise.skills.map((skill) => (
                                <Badge key={skill} variant="outline" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <Link href={`/compiler/dsa?exercise=${encodeURIComponent(exercise.title)}`}>
                            <Button size="sm" variant="outline" className="ml-4 bg-transparent">
                              <Target className="h-4 w-4 mr-2" />
                              Start
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

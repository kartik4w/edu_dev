"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUp, Users, Award, TrendingUp, LogOut, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

const mockStudents = [
  {
    id: 1,
    name: "Rahul Kumar",
    email: "rahul@example.com",
    level: "Advanced",
    joinDate: "2024-01-15",
    totalScore: 850,
    webDevCompleted: 8,
    webDevTotal: 10,
    dsaCompleted: 6,
    dsaTotal: 10,
    averageScore: 85,
    lastActive: "2 hours ago",
    coursesEnrolled: 3,
  },
  {
    id: 2,
    name: "Priya Singh",
    email: "priya@example.com",
    level: "Intermediate",
    joinDate: "2024-02-10",
    totalScore: 720,
    webDevCompleted: 6,
    webDevTotal: 10,
    dsaCompleted: 4,
    dsaTotal: 10,
    averageScore: 72,
    lastActive: "5 hours ago",
    coursesEnrolled: 2,
  },
  {
    id: 3,
    name: "Arjun Patel",
    email: "arjun@example.com",
    level: "Beginner",
    joinDate: "2024-03-01",
    totalScore: 580,
    webDevCompleted: 4,
    webDevTotal: 10,
    dsaCompleted: 3,
    dsaTotal: 10,
    averageScore: 58,
    lastActive: "1 day ago",
    coursesEnrolled: 1,
  },
  {
    id: 4,
    name: "Neha Sharma",
    email: "neha@example.com",
    level: "Advanced",
    joinDate: "2024-01-20",
    totalScore: 920,
    webDevCompleted: 9,
    webDevTotal: 10,
    dsaCompleted: 8,
    dsaTotal: 10,
    averageScore: 92,
    lastActive: "30 mins ago",
    coursesEnrolled: 4,
  },
  {
    id: 5,
    name: "Vikram Desai",
    email: "vikram@example.com",
    level: "Intermediate",
    joinDate: "2024-02-15",
    totalScore: 650,
    webDevCompleted: 5,
    webDevTotal: 10,
    dsaCompleted: 4,
    dsaTotal: 10,
    averageScore: 65,
    lastActive: "4 hours ago",
    coursesEnrolled: 2,
  },
]

const performanceData = [
  { name: "Week 1", average: 65, completed: 12 },
  { name: "Week 2", average: 68, completed: 18 },
  { name: "Week 3", average: 72, completed: 25 },
  { name: "Week 4", average: 75, completed: 32 },
  { name: "Week 5", average: 78, completed: 38 },
  { name: "Week 6", average: 82, completed: 45 },
  { name: "Week 7", average: 85, completed: 52 },
  { name: "Week 8", average: 88, completed: 58 },
]

const skillDistribution = [
  { name: "Web Development", value: 42, color: "#3b82f6" },
  { name: "DSA", value: 35, color: "#8b5cf6" },
  { name: "Database", value: 15, color: "#ec4899" },
  { name: "Other", value: 8, color: "#f59e0b" },
]

export default function AdminDashboard() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStudent, setSelectedStudent] = useState(null)

  useEffect(() => {
    const adminUser = sessionStorage.getItem("adminUser")
    if (!adminUser || adminUser !== "admin") {
      router.push("/admin/login")
    } else {
      setIsAuthorized(true)
    }
  }, [router])

  const filteredStudents = mockStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleLogout = () => {
    sessionStorage.removeItem("adminUser")
    router.push("/admin/login")
  }

  if (!isAuthorized) {
    return null
  }

  const totalStudents = mockStudents.length
  const avgClassScore = Math.round(mockStudents.reduce((sum, s) => sum + s.averageScore, 0) / mockStudents.length)
  const totalExercisesCompleted = mockStudents.reduce((sum, s) => sum + s.webDevCompleted + s.dsaCompleted, 0)
  const advancedStudents = mockStudents.filter((s) => s.level === "Advanced").length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="Logo" width={120} height={40} />
            <div>
              <h1 className="text-sm font-semibold text-gray-900">Teacher Dashboard</h1>
              <p className="text-xs text-gray-500">Class Progress Monitor</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2 bg-transparent">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStudents}</div>
              <p className="text-xs text-gray-500">Active students</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgClassScore}%</div>
              <p className="text-xs text-gray-500">Class average</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Exercises Done</CardTitle>
              <Award className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalExercisesCompleted}</div>
              <p className="text-xs text-gray-500">Total completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Advanced</CardTitle>
              <ArrowUp className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{advancedStudents}</div>
              <p className="text-xs text-gray-500">Students at advanced level</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Performance Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Class Performance Trend</CardTitle>
              <CardDescription>Average score over past 8 weeks</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="average" stroke="#3b82f6" strokeWidth={2} name="Avg Score" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Exercises Completed Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Exercises Completed</CardTitle>
              <CardDescription>Cumulative exercises by week</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="completed" fill="#8b5cf6" name="Exercises" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Skill Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Skill Distribution</CardTitle>
              <CardDescription>Focus areas of the class</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={skillDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {skillDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Student Level Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Student Levels</CardTitle>
              <CardDescription>Distribution by proficiency level</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    {
                      name: "Level",
                      Beginner: mockStudents.filter((s) => s.level === "Beginner").length,
                      Intermediate: mockStudents.filter((s) => s.level === "Intermediate").length,
                      Advanced: mockStudents.filter((s) => s.level === "Advanced").length,
                    },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Beginner" stackId="a" fill="#10b981" />
                  <Bar dataKey="Intermediate" stackId="a" fill="#f59e0b" />
                  <Bar dataKey="Advanced" stackId="a" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Student List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Student Progress</CardTitle>
                <CardDescription>Individual student statistics and performance</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b bg-gray-50">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">Name</th>
                    <th className="text-left py-3 px-4 font-semibold">Level</th>
                    <th className="text-left py-3 px-4 font-semibold">Score</th>
                    <th className="text-left py-3 px-4 font-semibold">Web Dev</th>
                    <th className="text-left py-3 px-4 font-semibold">DSA</th>
                    <th className="text-left py-3 px-4 font-semibold">Total</th>
                    <th className="text-left py-3 px-4 font-semibold">Last Active</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr
                      key={student.id}
                      className="border-b hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedStudent(student)}
                    >
                      <td className="py-3 px-4 font-medium">{student.name}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
                            student.level === "Advanced"
                              ? "bg-red-100 text-red-800"
                              : student.level === "Intermediate"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                          }`}
                        >
                          {student.level}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold text-blue-600">{student.averageScore}%</td>
                      <td className="py-3 px-4">
                        {student.webDevCompleted}/{student.webDevTotal}
                      </td>
                      <td className="py-3 px-4">
                        {student.dsaCompleted}/{student.dsaTotal}
                      </td>
                      <td className="py-3 px-4 font-semibold">{student.webDevCompleted + student.dsaCompleted}</td>
                      <td className="py-3 px-4 text-gray-500">{student.lastActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Student Detail Modal */}
        {selectedStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl max-h-96 overflow-y-auto">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle>{selectedStudent.name}</CardTitle>
                  <CardDescription>{selectedStudent.email}</CardDescription>
                </div>
                <Button variant="ghost" onClick={() => setSelectedStudent(null)}>
                  ✕
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Level</p>
                    <p className="text-lg font-bold">{selectedStudent.level}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Average Score</p>
                    <p className="text-lg font-bold text-blue-600">{selectedStudent.averageScore}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Score</p>
                    <p className="text-lg font-bold">{selectedStudent.totalScore}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Courses Enrolled</p>
                    <p className="text-lg font-bold">{selectedStudent.coursesEnrolled}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Web Dev Progress</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${(selectedStudent.webDevCompleted / selectedStudent.webDevTotal) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {selectedStudent.webDevCompleted}/{selectedStudent.webDevTotal}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">DSA Progress</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-purple-600 h-2 rounded-full"
                        style={{ width: `${(selectedStudent.dsaCompleted / selectedStudent.dsaTotal) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {selectedStudent.dsaCompleted}/{selectedStudent.dsaTotal}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}

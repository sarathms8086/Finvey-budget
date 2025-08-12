"use client"

import { DropdownMenuItem } from "@/components/ui/dropdown-menu"

import { DialogDescription } from "@/components/ui/dialog"

import { DialogTitle } from "@/components/ui/dialog"

import { DialogHeader } from "@/components/ui/dialog"

import { DialogContent } from "@/components/ui/dialog"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"
import {
  Plus,
  TrendingUp,
  TrendingDown,
  Users,
  Calendar,
  Bell,
  CreditCard,
  Zap,
  Car,
  ShoppingCart,
  Gamepad2,
  Target,
  AlertTriangle,
  DollarSign,
  User,
  LogOut,
  LayoutDashboard,
  Banknote,
  Scan,
  Camera,
  Utensils,
} from "lucide-react"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Dialog, DialogFooter, DialogClose, DialogOverlay, DialogPortal } from "@/components/ui/dialog" // Import Dialog component
import { calendarEvents } from "@/lib/calendar-data" // Import the shared calendar data

const expenseData = [
  { name: "Food", value: 2400, color: "#8884d8" }, // Purple
  { name: "Transport", value: 1200, color: "#82ca9d" }, // Green
  { name: "Utilities", value: 800, color: "#ffc658" }, // Yellow
  { name: "Entertainment", value: 600, color: "#ff7300" }, // Orange
  { name: "Others", value: 400, color: "#00ff88" }, // Light Green
]

const monthlyTrend = [
  { month: "Jan", income: 5000, expenses: 3800 },
  { month: "Feb", income: 5200, expenses: 4100 },
  { month: "Mar", income: 4800, expenses: 3900 },
  { month: "Apr", income: 5500, expenses: 4200 },
  { month: "May", income: 5300, expenses: 4400 },
  { month: "Jun", income: 5600, expenses: 4300 },
]

const memberContributions = [
  { id: 1, name: "John", amount: 5200, avatar: "/placeholder-user.jpg", initials: "JS" },
  { id: 2, name: "Sarah", amount: 4300, avatar: "/placeholder-user.jpg", initials: "SS" },
  { id: 3, name: "Mike", amount: 3300, avatar: "/placeholder-user.jpg", initials: "MS" },
]

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("this-month") // Changed default tab
  const [isMemberDetailsOpen, setIsMemberDetailsOpen] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)
  const [isScanningQR, setIsScanningQR] = useState(false) // State for QR scanning

  const currentUserUpiId = "johnsmith@fivey" // Dummy UPI ID for the current user

  const recentExpenses = [
    {
      id: 1,
      description: "Grocery Shopping",
      amount: 120,
      category: "Food",
      date: "2024-01-15",
      member: "Sarah",
      icon: ShoppingCart,
    },
    {
      id: 2,
      description: "Electricity Bill",
      amount: 85,
      category: "Utilities",
      date: "2024-01-14",
      member: "John",
      icon: Zap,
    },
    {
      id: 3,
      description: "Gas Station",
      amount: 45,
      category: "Transport",
      date: "2024-01-13",
      member: "Mike",
      icon: Car,
    },
    {
      id: 4,
      description: "Restaurant Dinner",
      amount: 75,
      category: "Food",
      date: "2024-01-12",
      member: "Sarah",
      icon: Utensils,
    },
    {
      id: 5,
      description: "Movie Tickets",
      amount: 60,
      category: "Entertainment",
      date: "2024-01-11",
      member: "John",
      icon: Gamepad2,
    },
    {
      id: 6,
      description: "Online Course",
      amount: 200,
      category: "Education",
      date: "2024-01-10",
      member: "Sarah",
      icon: LayoutDashboard, // Placeholder icon
    },
    {
      id: 7,
      description: "New Shoes",
      amount: 90,
      category: "Shopping",
      date: "2024-01-09",
      member: "Mike",
      icon: ShoppingCart,
    },
  ]

  // Filter calendarEvents to get upcoming bills for the dashboard
  const upcomingBills = calendarEvents
    .filter((event) => event.status === "pending" || event.status === "overdue")
    .slice(0, 3) // Show top 3 upcoming bills
  const totalGroupBudget = 15000 // Example total budget
  const totalMemberContributions = memberContributions.reduce((sum, member) => sum + member.amount, 0)

  const handleMemberClick = (member) => {
    setSelectedMember(member)
    setIsMemberDetailsOpen(true)
  }

  const filteredMemberExpenses = selectedMember
    ? recentExpenses.filter((expense) => expense.member === selectedMember.name)
    : []

  const handleScanQR = () => {
    setIsScanningQR(true)
    // Simulate QR scan process
    setTimeout(() => {
      alert("QR Code Scanned! (Simulated)")
      setIsScanningQR(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-300 via-teal-400 to-blue-400">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">FY</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Fivey</h1>
                <p className="text-sm text-white/80">The Smith Family</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Link href="/notifications">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <Bell className="w-5 h-5" />
                </Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full overflow-hidden p-0">
                    <Avatar>
                      <AvatarImage src="/placeholder-user.jpg" />
                      <AvatarFallback>JS</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/settings">
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/groups">
                      <Users className="mr-2 h-4 w-4" />
                      <span>Members</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/notifications">
                      <Bell className="mr-2 h-4 w-4" />
                      <span>Notifications</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      <span>Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/add-expense">
                      <Plus className="mr-2 h-4 w-4" />
                      <span>Add Expense</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/bills">
                      <CreditCard className="mr-2 h-4 w-4" />
                      <span>Manage Bills</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/payments">
                      {" "}
                      {/* Added link to payments page */}
                      <Banknote className="mr-2 h-4 w-4" />
                      <span>Payments</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => (window.location.href = "/")}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Income</p>
                  <p className="text-2xl font-bold text-green-600">₹5,600</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-xs text-gray-500 mt-2">+12% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Spent</p>
                  <p className="text-2xl font-bold text-red-600">₹4,300</p>
                </div>
                <TrendingDown className="w-8 h-8 text-red-600" />
              </div>
              <p className="text-xs text-gray-500 mt-2">+5% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Remaining</p>
                  <p className="text-2xl font-bold text-blue-600">₹1,300</p>
                </div>
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-xs text-gray-500 mt-2">23% of income</p>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Budget Used</p>
                  <p className="text-2xl font-bold text-orange-600">86%</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-orange-600" />
              </div>
              <Progress value={86} className="mt-2 h-2 bg-gray-200 [&>*]:bg-orange-600" />
            </CardContent>
          </Card>
        </div>

        {/* Scan & Pay Card - Moved to top and made smaller/prettier */}
        <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0 mb-8 max-w-[280px] mx-auto p-4">
          <CardHeader className="pb-3 text-center">
            <CardTitle className="flex items-center justify-center space-x-2 text-lg font-semibold text-gray-800">
              <Scan className="w-5 h-5" />
              <span>Scan & Pay</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <Button
              className="w-full h-14 text-base flex-col space-y-1 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 shadow-lg transition-all duration-200 ease-in-out transform hover:scale-105"
              onClick={handleScanQR}
              disabled={isScanningQR}
            >
              {isScanningQR ? (
                "Scanning..."
              ) : (
                <>
                  <Camera className="w-5 h-5" />
                  <span>Scan QR</span>
                </>
              )}
            </Button>
            <div className="pt-2 space-y-1">
              <h4 className="font-medium text-gray-700">Your UPI ID</h4>
              <p className="text-base font-bold text-teal-700">{currentUserUpiId}</p>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Family Contributions & Tabs */}
          <div className="lg:col-span-2 space-y-6">
            {/* Family Member Contributions */}
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
              <CardHeader>
                <CardTitle>Family Contributions & Budget</CardTitle>
                <CardDescription>Individual spending towards the group budget</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-4">
                  {memberContributions.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => handleMemberClick(member)}
                    >
                      <div className="flex items-center space-x-3">
                        {/* This AvatarImage src will dynamically update if `member.avatar` changes from a backend */}
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={member.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{member.initials}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-gray-900">{member.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">₹{member.amount.toLocaleString()}</p>
                        <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-800">
                          Spent this month
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-teal-50 border border-teal-200">
                  <div className="flex items-center space-x-3">
                    <DollarSign className="w-6 h-6 text-teal-600" />
                    <span className="font-semibold text-teal-800">Total Group Budget</span>
                  </div>
                  <span className="text-xl font-bold text-teal-800">₹{totalGroupBudget.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 border border-blue-200 mt-2">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                    <span className="font-semibold text-blue-800">Total Family Spending</span>
                  </div>
                  <span className="text-xl font-bold text-blue-800">₹{totalMemberContributions.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            {/* Expense Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 bg-white/90 backdrop-blur-sm shadow-lg border-0">
                <TabsTrigger
                  value="this-month"
                  className="data-[state=active]:bg-teal-500 data-[state=active]:text-white"
                >
                  This Month's Expenses
                </TabsTrigger>
                <TabsTrigger
                  value="breakdown-analysis"
                  className="data-[state=active]:bg-teal-500 data-[state=active]:text-white"
                >
                  Expense Breakdown & Analysis
                </TabsTrigger>
                <TabsTrigger
                  value="bills-recharges"
                  className="data-[state=active]:bg-teal-500 data-[state=active]:text-white"
                >
                  Bills & Recharges
                </TabsTrigger>
                {/* Removed Bills & Recharges tab from here */}
              </TabsList>

              {/* This Month's Expenses Tab */}
              <TabsContent value="this-month" className="space-y-6">
                <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Recent Expenses</CardTitle>
                      <CardDescription>Latest transactions from your group</CardDescription>
                    </div>
                    <Link href="/add-expense">
                      <Button className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Expense
                      </Button>
                    </Link>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentExpenses.map((expense) => (
                        <div
                          key={expense.id}
                          className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                              <expense.icon className="w-5 h-5 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{expense.description}</p>
                              <p className="text-sm text-gray-600">
                                {expense.member} • {expense.date}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">₹{expense.amount}</p>
                            <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-800">
                              {expense.category}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Expense Breakdown & Analysis Tab */}
              <TabsContent value="breakdown-analysis" className="space-y-6">
                {/* Expense Breakdown */}
                <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
                  <CardHeader>
                    <CardTitle>Expense Breakdown</CardTitle>
                    <CardDescription>Category-wise spending for this month</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={expenseData}
                              cx="50%"
                              cy="50%"
                              innerRadius={40}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {expenseData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(value) => [`₹${value}`, "Amount"]} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="space-y-3">
                        {expenseData.map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                              <span className="text-sm font-medium text-gray-800">{item.name}</span>
                            </div>
                            <span className="text-sm font-bold text-gray-900">₹{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Monthly Trend */}
                <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
                  <CardHeader>
                    <CardTitle>Monthly Trend</CardTitle>
                    <CardDescription>Income vs Expenses over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyTrend}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                          <XAxis dataKey="month" stroke="#6b7280" />
                          <YAxis stroke="#6b7280" />
                          <Tooltip formatter={(value) => [`₹${value}`, ""]} />
                          <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} />
                          <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Upcoming Bills, Quick Actions, AI Insights */}
          <div className="space-y-6">
            {/* Upcoming Bills */}
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
              <CardHeader>
                <CardTitle>Upcoming Bills</CardTitle>
                <CardDescription>Bills due this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingBills.map((bill) => (
                    <div
                      key={bill.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{bill.name}</p>
                        <p className="text-sm text-gray-600">Due: {bill.dueDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">₹{bill.amount}</p>
                        <Badge
                          variant={bill.status === "overdue" ? "destructive" : "secondary"}
                          className={`text-xs ${bill.status === "overdue" ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-800"}`}
                        >
                          {bill.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/add-expense">
                  <Button className="w-full justify-start bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Expense
                  </Button>
                </Link>
                <Link href="/bills">
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-gray-100 border-gray-300 text-gray-800 hover:bg-gray-200"
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Manage Bills
                  </Button>
                </Link>
                <Link href="/calendar">
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-gray-100 border-gray-300 text-gray-800 hover:bg-gray-200"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    View Calendar
                  </Button>
                </Link>
                <Link href="/groups">
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-gray-100 border-gray-300 text-gray-800 hover:bg-gray-200"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Manage Group
                  </Button>
                </Link>
                <Link href="/payments">
                  {" "}
                  {/* Added Quick Action for Payments */}
                  <Button className="w-full justify-start bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md">
                    <Banknote className="w-4 h-4 mr-2" />
                    Make Payment
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
              <CardHeader>
                <CardTitle>AI Insights</CardTitle>
                <CardDescription>Personalized recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    💡 You spent 15% more on food this month. Consider meal planning to save ₹300.
                  </p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">🎯 Great job! You're on track to save ₹500 this month.</p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg">
                  <p className="text-sm text-orange-800">
                    ⚡ Your electricity bill is 20% higher than usual. Check for energy-saving opportunities.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Member Details Dialog */}
      <Dialog open={isMemberDetailsOpen} onOpenChange={setIsMemberDetailsOpen}>
        <DialogPortal>
          <DialogOverlay />
          <DialogContent className="sm:max-w-[425px] bg-white/90 backdrop-blur-sm shadow-lg border-0">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                {selectedMember && (
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={selectedMember.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{selectedMember.initials}</AvatarFallback>
                  </Avatar>
                )}
                <span>
                  {selectedMember ? selectedMember.name + "'s Monthly Activity" : "Member's Monthly Activity"}
                </span>
              </DialogTitle>
              <DialogDescription>
                {selectedMember
                  ? "Overview of " + selectedMember.name + "'s contributions and expenses this month."
                  : "Overview of member's contributions and expenses this month."}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-teal-50 border border-teal-200">
                <div className="flex items-center space-x-3">
                  <DollarSign className="w-5 h-5 text-teal-600" />
                  <span className="font-semibold text-teal-800">Monthly Contribution</span>
                </div>
                <span className="text-lg font-bold text-teal-800">
                  ₹{selectedMember ? selectedMember.amount.toLocaleString() : "0"}
                </span>
              </div>

              <h4 className="font-semibold text-gray-900 mt-6 mb-3">Recent Expenses</h4>
              {filteredMemberExpenses.length > 0 ? (
                <div className="space-y-3">
                  {filteredMemberExpenses.map((expense) => (
                    <div
                      key={expense.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                          <expense.icon className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{expense.description}</p>
                          <p className="text-sm text-gray-600">{expense.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">₹{expense.amount}</p>
                        <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-800">
                          {expense.category}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-600">No expenses recorded for this member this month.</p>
              )}
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Close</Button>
                </DialogClose>
              </DialogFooter>
            </div>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </div>
  )
}

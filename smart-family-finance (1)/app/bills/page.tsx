"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  Plus,
  Zap,
  Droplets,
  Wifi,
  Phone,
  Car,
  Home,
  CreditCard,
  Calendar,
  Bell,
  CheckCircle,
  AlertTriangle,
  Clock,
  LinkIcon,
  Trash2,
  Edit,
  MoreHorizontal,
} from "lucide-react"
import Link from "next/link"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function BillsPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isAddingBill, setIsAddingBill] = useState(false)
  const [filterStatus, setFilterStatus] = useState("all") // New state for filtering history

  const linkedBills = [
    {
      id: 1,
      name: "Electricity Bill",
      provider: "State Electricity Board",
      accountNumber: "****1234",
      amount: 850,
      dueDate: "2024-01-20",
      status: "pending",
      icon: Zap,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100 dark:bg-yellow-900/20",
      autoFetch: true,
    },
    {
      id: 2,
      name: "Water Bill",
      provider: "Municipal Corporation",
      accountNumber: "****5678",
      amount: 350,
      dueDate: "2024-01-22",
      status: "pending",
      icon: Droplets,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
      autoFetch: true,
    },
    {
      id: 3,
      name: "Internet Bill",
      provider: "Fiber Net",
      accountNumber: "****9012",
      amount: 599,
      dueDate: "2024-01-15",
      status: "paid",
      icon: Wifi,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
      autoFetch: true,
    },
    {
      id: 4,
      name: "Mobile Bill",
      provider: "Telecom Plus",
      accountNumber: "****3456",
      amount: 299,
      dueDate: "2024-01-25",
      status: "overdue",
      icon: Phone,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20",
      autoFetch: false,
    },
  ]

  const billHistory = [
    { id: 1, name: "Electricity Bill", amount: 820, date: "2023-12-20", status: "paid" },
    { id: 2, name: "Water Bill", amount: 340, date: "2023-12-22", status: "paid" },
    { id: 3, name: "Internet Bill", amount: 599, date: "2023-12-15", status: "paid" },
    { id: 4, name: "Mobile Bill", amount: 299, date: "2023-12-25", status: "paid" },
  ]

  const availableProviders = [
    { value: "electricity", label: "Electricity Board", icon: Zap },
    { value: "water", label: "Water Department", icon: Droplets },
    { value: "internet", label: "Internet Provider", icon: Wifi },
    { value: "mobile", label: "Mobile Operator", icon: Phone },
    { value: "mobile", label: "Mobile Operator", icon: Phone },
    { value: "gas", label: "Gas Company", icon: Home },
    { value: "insurance", label: "Insurance", icon: CreditCard },
    { value: "loan", label: "Loan/EMI", icon: Car },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200"
      case "overdue":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="w-4 h-4" />
      case "pending":
        return <Clock className="w-4 h-4" />
      case "overdue":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Fivey Bills & Payments</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Manage your recurring bills</p>
              </div>
            </div>
            <Dialog open={isAddingBill} onOpenChange={setIsAddingBill}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Link Bill
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Link New Bill</DialogTitle>
                  <DialogDescription>Connect your utility accounts for automatic bill tracking</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="provider">Service Provider</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select provider type" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableProviders.map((provider) => (
                          <SelectItem key={provider.value} value={provider.value}>
                            <div className="flex items-center space-x-2">
                              <provider.icon className="w-4 h-4" />
                              <span>{provider.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accountNumber">Account/Consumer Number</Label>
                    <Input id="accountNumber" placeholder="Enter your account number" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="billName">Bill Name</Label>
                    <Input id="billName" placeholder="e.g., Home Electricity" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="autoFetch">Auto-fetch bills</Label>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Automatically retrieve bill amounts and due dates
                      </p>
                    </div>
                    <Switch id="autoFetch" />
                  </div>
                  <div className="flex space-x-3">
                    <Button variant="outline" onClick={() => setIsAddingBill(false)} className="flex-1">
                      Cancel
                    </Button>
                    <Button onClick={() => setIsAddingBill(false)} className="flex-1">
                      Link Bill
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="linked">Linked Bills</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Due</p>
                      <p className="text-2xl font-bold text-red-600">₹1,499</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">3 bills pending</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300">This Month</p>
                      <p className="text-2xl font-bold text-blue-600">₹2,098</p>
                    </div>
                    <Calendar className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">4 bills total</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Auto-linked</p>
                      <p className="text-2xl font-bold text-green-600">3/4</p>
                    </div>
                    <LinkIcon className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Bills connected</p>
                </CardContent>
              </Card>
            </div>

            {/* Upcoming Bills */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Bills</CardTitle>
                <CardDescription>Bills due in the next 7 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {linkedBills
                    .filter((bill) => bill.status !== "paid")
                    .map((bill) => (
                      <div key={bill.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${bill.bgColor}`}>
                            <bill.icon className={`w-6 h-6 ${bill.color}`} />
                          </div>
                          <div>
                            <h3 className="font-semibold">{bill.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              {bill.provider} • Due: {bill.dueDate}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold">₹{bill.amount}</p>
                          <Badge className={getStatusColor(bill.status)}>
                            {getStatusIcon(bill.status)}
                            <span className="ml-1 capitalize">{bill.status}</span>
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link href="/notifications" className="w-full">
                <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent w-full">
                  <Bell className="w-6 h-6" />
                  <span className="text-sm">Set Reminders</span>
                </Button>
              </Link>
              <Link href="/payments" className="w-full">
                <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent w-full">
                  <CreditCard className="w-6 h-6" />
                  <span className="text-sm">Pay Bills</span>
                </Button>
              </Link>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent w-full">
                  <LinkIcon className="w-6 h-6" />
                  <span className="text-sm">Link Account</span>
                </Button>
              </DialogTrigger>
              <Link href="/calendar" className="w-full">
                <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent w-full">
                  <Calendar className="w-6 h-6" />
                  <span className="text-sm">View Calendar</span>
                </Button>
              </Link>
            </div>
          </TabsContent>

          {/* Linked Bills Tab */}
          <TabsContent value="linked" className="space-y-6">
            <div className="grid gap-6">
              {linkedBills.map((bill) => (
                <Card key={bill.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${bill.bgColor}`}>
                          <bill.icon className={`w-6 h-6 ${bill.color}`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">{bill.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {bill.provider} • Account: {bill.accountNumber}
                          </p>
                          <div className="flex items-center space-x-4 mt-2">
                            <Badge className={getStatusColor(bill.status)}>
                              {getStatusIcon(bill.status)}
                              <span className="ml-1 capitalize">{bill.status}</span>
                            </Badge>
                            {bill.autoFetch && (
                              <Badge variant="outline">
                                <LinkIcon className="w-3 h-3 mr-1" />
                                Auto-fetch
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex items-center space-x-2">
                        <div>
                          <p className="text-2xl font-bold">₹{bill.amount}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Due: {bill.dueDate}</p>
                        </div>
                        <Button size="sm" className="ml-4">
                          Pay Now
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              <span>Edit</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              <span>Delete</span>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>Your recent bill payments</CardDescription>
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {billHistory
                    .filter((bill) => filterStatus === "all" || bill.status === filterStatus)
                    .map((bill) => (
                      <div key={bill.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-semibold">{bill.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Paid on {bill.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">₹{bill.amount}</p>
                          <Badge className={getStatusColor(bill.status)}>
                            {getStatusIcon(bill.status)}
                            <span className="ml-1 capitalize">{bill.status}</span>
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Camera, Upload, Mic, Users, Calendar, DollarSign, FileText, Scan, Volume2 } from "lucide-react"
import Link from "next/link"

export default function AddExpensePage() {
  const [expense, setExpense] = useState({
    amount: "",
    category: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
    isPrivate: false,
    receipt: null,
    splitMembers: [],
  })

  const [isRecording, setIsRecording] = useState(false)
  const [activeTab, setActiveTab] = useState("manual")
  const [isDragOver, setIsDragOver] = useState(false) // New state for drag over
  const fileInputRef = useRef(null) // New ref for file input

  const categories = [
    { value: "food", label: "Food & Dining", icon: "🍽️" },
    { value: "transport", label: "Transportation", icon: "🚗" },
    { value: "utilities", label: "Utilities", icon: "⚡" },
    { value: "entertainment", label: "Entertainment", icon: "🎬" },
    { value: "healthcare", label: "Healthcare", icon: "🏥" },
    { value: "education", label: "Education", icon: "📚" },
    { value: "shopping", label: "Shopping", icon: "🛍️" },
    { value: "rent", label: "Rent/Mortgage", icon: "🏠" },
    { value: "other", label: "Other", icon: "📝" },
  ]

  const familyMembers = [
    { id: 1, name: "John Smith", avatar: "/placeholder-user.jpg", initials: "JS" },
    { id: 2, name: "Sarah Smith", avatar: "/placeholder-user.jpg", initials: "SS" },
    { id: 3, name: "Mike Smith", avatar: "/placeholder-user.jpg", initials: "MS" },
  ]

  const handleVoiceInput = () => {
    setIsRecording(!isRecording)
    // Voice recognition logic would go here
  }

  const handleReceiptUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setExpense({ ...expense, receipt: file })
      // OCR processing would happen here
    }
  }

  const handleSplitToggle = (memberId) => {
    const updatedSplit = expense.splitMembers.includes(memberId)
      ? expense.splitMembers.filter((id) => id !== memberId)
      : [...expense.splitMembers, memberId]
    setExpense({ ...expense, splitMembers: updatedSplit })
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
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Add Expense - Fivey</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Track your spending</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="manual">Manual Entry</TabsTrigger>
            <TabsTrigger value="scan">Scan Receipt</TabsTrigger>
            <TabsTrigger value="voice">Voice Input</TabsTrigger>
          </TabsList>

          {/* Manual Entry */}
          <TabsContent value="manual">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Enter Expense Details</span>
                </CardTitle>
                <CardDescription>Fill in the expense information manually</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Amount */}
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount *</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0.00"
                      className="pl-10 text-lg font-semibold"
                      value={expense.amount}
                      onChange={(e) => setExpense({ ...expense, amount: e.target.value })}
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={expense.category}
                    onValueChange={(value) => setExpense({ ...expense, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          <div className="flex items-center space-x-2">
                            <span>{category.icon}</span>
                            <span>{category.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Input
                    id="description"
                    placeholder="What did you spend on?"
                    value={expense.description}
                    onChange={(e) => setExpense({ ...expense, description: e.target.value })}
                  />
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="date"
                      type="date"
                      className="pl-10"
                      value={expense.date}
                      onChange={(e) => setExpense({ ...expense, date: e.target.value })}
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Add any additional notes..."
                    value={expense.notes}
                    onChange={(e) => setExpense({ ...expense, notes: e.target.value })}
                  />
                </div>

                {/* Receipt Upload */}
                <div className="space-y-2">
                  <Label>Receipt (Optional)</Label>
                  <div
                    className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                      isDragOver
                        ? "border-teal-500 bg-teal-50 dark:bg-teal-900/20"
                        : "border-gray-300 dark:border-gray-600"
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setIsDragOver(true)
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault()
                      setIsDragOver(false)
                      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                        handleReceiptUpload({ target: { files: [e.dataTransfer.files[0]] } })
                      }
                    }}
                  >
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleReceiptUpload}
                      className="hidden"
                      id="receipt-upload"
                      ref={fileInputRef}
                    />
                    <label htmlFor="receipt-upload" className="cursor-pointer block">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Click to upload receipt or drag and drop
                      </p>
                      <p className="text-xs text-gray-500 mt-1">PNG, JPG, PDF up to 10MB</p>
                    </label>
                    {expense.receipt && (
                      <p className="text-sm text-gray-700 mt-2">File selected: {expense.receipt.name}</p>
                    )}
                  </div>
                </div>

                {/* Privacy Toggle */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Private Expense</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Only you can see this expense</p>
                    </div>
                  </div>
                  <Switch
                    checked={expense.isPrivate}
                    onCheckedChange={(checked) => setExpense({ ...expense, isPrivate: checked })}
                  />
                </div>

                {/* Split Between Members */}
                {!expense.isPrivate && (
                  <div className="space-y-3">
                    <Label>Split Between Members (Optional)</Label>
                    <div className="space-y-2">
                      {familyMembers.map((member) => (
                        <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={member.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{member.initials}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{member.name}</span>
                          </div>
                          <Switch
                            checked={expense.splitMembers.includes(member.id)}
                            onCheckedChange={() => handleSplitToggle(member.id)}
                          />
                        </div>
                      ))}
                    </div>
                    {expense.splitMembers.length > 0 && (
                      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          Split equally between {expense.splitMembers.length + 1} members:
                          <span className="font-bold ml-1">
                            ₹
                            {expense.amount
                              ? (Number.parseFloat(expense.amount) / (expense.splitMembers.length + 1)).toFixed(2)
                              : "0.00"}{" "}
                            each
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Scan Receipt */}
          <TabsContent value="scan">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Scan className="w-5 h-5" />
                  <span>Scan Receipt</span>
                </CardTitle>
                <CardDescription>Upload a photo of your receipt for automatic data extraction</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Scan Your Receipt</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Take a photo or upload an image of your receipt
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button>
                      <Camera className="w-4 h-4 mr-2" />
                      Take Photo
                    </Button>
                    <Button variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Image
                    </Button>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">OCR Features:</h4>
                  <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                    <li>• Automatically extract amount and date</li>
                    <li>• Identify merchant and category</li>
                    <li>• Parse itemized expenses</li>
                    <li>• Support for multiple languages</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Voice Input */}
          <TabsContent value="voice">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Volume2 className="w-5 h-5" />
                  <span>Voice Input</span>
                </CardTitle>
                <CardDescription>Add expenses using voice commands</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center space-y-6">
                  <div
                    className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center transition-colors ${
                      isRecording ? "bg-red-100 dark:bg-red-900/20" : "bg-blue-100 dark:bg-blue-900/20"
                    }`}
                  >
                    <Button
                      size="lg"
                      variant={isRecording ? "destructive" : "default"}
                      className="w-16 h-16 rounded-full"
                      onClick={handleVoiceInput}
                    >
                      <Mic className="w-6 h-6" />
                    </Button>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      {isRecording ? "Listening..." : "Tap to Start Recording"}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {isRecording
                        ? "Speak clearly and mention the amount, category, and description"
                        : 'Say something like "I spent 50 rupees on groceries at the supermarket"'}
                    </p>
                  </div>

                  {isRecording && (
                    <div className="flex justify-center">
                      <div className="flex space-x-1">
                        <div className="w-2 h-8 bg-red-500 rounded animate-pulse"></div>
                        <div
                          className="w-2 h-6 bg-red-400 rounded animate-pulse"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-10 bg-red-500 rounded animate-pulse"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                        <div
                          className="w-2 h-4 bg-red-400 rounded animate-pulse"
                          style={{ animationDelay: "0.3s" }}
                        ></div>
                        <div
                          className="w-2 h-7 bg-red-500 rounded animate-pulse"
                          style={{ animationDelay: "0.4s" }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Voice Commands:</h4>
                  <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
                    <li>• "I spent [amount] on [category]"</li>
                    <li>• "Add [amount] rupees for [description]"</li>
                    <li>• "Grocery shopping for 500 rupees"</li>
                    <li>• "Split 200 rupees taxi fare with family"</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex space-x-3 mt-6">
          <Link href="/dashboard" className="flex-1">
            <Button variant="outline" className="w-full bg-transparent">
              Cancel
            </Button>
          </Link>
          <Button className="flex-1" disabled={!expense.amount || !expense.category || !expense.description}>
            Add Expense
          </Button>
        </div>
      </div>
    </div>
  )
}

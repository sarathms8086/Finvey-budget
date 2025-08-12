"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  ArrowLeft,
  Shield,
  Palette,
  Download,
  Upload,
  Moon,
  Sun,
  Smartphone,
  Mail,
  Lock,
  Camera,
  Trash2,
  LogOut,
  Banknote,
  Wallet,
  Plus,
  MoreHorizontal,
  Edit,
} from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState({
    expenseAlerts: true,
    billReminders: true,
    budgetWarnings: true,
    weeklyReports: false,
    emailNotifications: true,
    pushNotifications: true,
  })

  const [userProfile, setUserProfile] = useState({
    name: "John Smith",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    avatar: "/placeholder-user.jpg", // This would be updated by a backend for real image uploads
    initials: "JS",
    role: "Admin",
    joinDate: "2024-01-01",
    language: "en",
    currency: "INR",
    timezone: "Asia/Kolkata",
  })

  const [bankAccounts, setBankAccounts] = useState([
    {
      id: 1,
      bankName: "State Bank of India",
      accountNumber: "XXXX XXXX XXXX 1234",
      ifsc: "SBIN0001234",
      type: "Savings",
    },
  ])

  const handleAddBankAccount = (e) => {
    e.preventDefault()
    // In a real app, this would send data to a backend and fetch a real account ID
    const newAccount = {
      id: bankAccounts.length + 1,
      bankName: e.target.bankName.value,
      accountNumber: e.target.accountNumber.value,
      ifsc: e.target.ifscCode.value,
      type: e.target.accountType.value,
    }
    setBankAccounts([...bankAccounts, newAccount])
    e.target.reset() // Clear form
  }

  const handleSaveChanges = () => {
    // In a real application, this would send userProfile to a backend
    alert("Profile changes saved!") // Simple feedback
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-300 via-teal-400 to-blue-400">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-white">Fivey Settings</h1>
                <p className="text-sm text-white/80">Manage your account and preferences</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            {" "}
            {/* Increased grid-cols to 6 */}
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
            <TabsTrigger value="bank-details">Bank Details</TabsTrigger> {/* New Tab */}
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Update your personal information and profile settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Profile Picture */}
                <div className="flex items-center space-x-6">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={userProfile.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-2xl">{userProfile.initials}</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button>
                      <Camera className="w-4 h-4 mr-2" />
                      Change Photo
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </div>

                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      value={userProfile.name}
                      onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={userProfile.email}
                      onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={userProfile.phone}
                      onChange={(e) => setUserProfile({ ...userProfile, phone: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Input id="role" value={userProfile.role} disabled />
                  </div>
                </div>

                {/* Regional Settings */}
                <div className="border-t pt-6">
                  <h4 className="font-semibold mb-4">Regional Settings</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <Select
                        value={userProfile.language}
                        onValueChange={(value) => setUserProfile({ ...userProfile, language: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="hi">Hindi</SelectItem>
                          <SelectItem value="ml">Malayalam</SelectItem>
                          <SelectItem value="ta">Tamil</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Select
                        value={userProfile.currency}
                        onValueChange={(value) => setUserProfile({ ...userProfile, currency: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="INR">₹ Indian Rupee</SelectItem>
                          <SelectItem value="USD">$ US Dollar</SelectItem>
                          <SelectItem value="EUR">€ Euro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select
                        value={userProfile.timezone}
                        onValueChange={(value) => setUserProfile({ ...userProfile, timezone: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Asia/Kolkata">Asia/Kolkata</SelectItem>
                          <SelectItem value="America/New_York">America/New_York</SelectItem>
                          <SelectItem value="Europe/London">Europe/London</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md"
                    onClick={handleSaveChanges}
                  >
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose how you want to be notified about important events</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Expense Notifications */}
                <div className="space-y-4">
                  <h4 className="font-semibold">Expense Notifications</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Large Expense Alerts</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Get notified when someone adds an expense over ₹1,000
                        </p>
                      </div>
                      <Switch
                        checked={notifications.expenseAlerts}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, expenseAlerts: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Budget Warnings</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Alert when approaching monthly budget limits
                        </p>
                      </div>
                      <Switch
                        checked={notifications.budgetWarnings}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, budgetWarnings: checked })}
                      />
                    </div>
                  </div>
                </div>

                {/* Bill Notifications */}
                <div className="space-y-4 border-t pt-6">
                  <h4 className="font-semibold">Bill Notifications</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Bill Reminders</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Remind me 3 days before bills are due
                        </p>
                      </div>
                      <Switch
                        checked={notifications.billReminders}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, billReminders: checked })}
                      />
                    </div>
                  </div>
                </div>

                {/* Report Notifications */}
                <div className="space-y-4 border-t pt-6">
                  <h4 className="font-semibold">Reports</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Weekly Reports</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Receive weekly spending summaries</p>
                      </div>
                      <Switch
                        checked={notifications.weeklyReports}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, weeklyReports: checked })}
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Methods */}
                <div className="space-y-4 border-t pt-6">
                  <h4 className="font-semibold">Delivery Methods</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium">Email Notifications</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Receive notifications via email</p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.emailNotifications}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, emailNotifications: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Smartphone className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="font-medium">Push Notifications</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            Receive push notifications on your device
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.pushNotifications}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, pushNotifications: checked })
                        }
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Privacy Tab */}
          <TabsContent value="privacy" className="space-y-6">
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
              <CardHeader>
                <CardTitle>Privacy & Security</CardTitle>
                <CardDescription>Manage your privacy settings and account security</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Account Security */}
                <div className="space-y-4">
                  <h4 className="font-semibold">Account Security</h4>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Lock className="w-4 h-4 mr-2" />
                      Change Password
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Shield className="w-4 h-4 mr-2" />
                      Enable Two-Factor Authentication
                    </Button>
                  </div>
                </div>

                {/* Data Privacy */}
                <div className="space-y-4 border-t pt-6">
                  <h4 className="font-semibold">Data Privacy</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Analytics & Insights</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Allow AI to analyze your spending patterns for insights
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Usage Data</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Help improve the app by sharing anonymous usage data
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>

                {/* Connected Accounts */}
                <div className="space-y-4 border-t pt-6">
                  <h4 className="font-semibold">Connected Accounts</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
                          <Mail className="w-4 h-4 text-red-600" />
                        </div>
                        <div>
                          <p className="font-medium">Google Account</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Connected for sign-in</p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm"
                      >
                        Disconnect
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appearance Tab */}
          <TabsContent value="appearance" className="space-y-6">
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>Customize how the app looks and feels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Theme */}
                <div className="space-y-4">
                  <h4 className="font-semibold">Theme</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <Card className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-white/90 backdrop-blur-sm shadow-lg border-0">
                      <CardContent className="p-4 text-center">
                        <Sun className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                        <p className="font-medium">Light</p>
                      </CardContent>
                    </Card>

                    <Card className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-white/90 backdrop-blur-sm shadow-lg border-0">
                      <CardContent className="p-4 text-center">
                        <Moon className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                        <p className="font-medium">Dark</p>
                      </CardContent>
                    </Card>

                    <Card className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-white/90 backdrop-blur-sm shadow-lg border-0">
                      <CardContent className="p-4 text-center">
                        <Palette className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                        <p className="font-medium">System</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Display Options */}
                <div className="space-y-4 border-t pt-6">
                  <h4 className="font-semibold">Display Options</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Compact Mode</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Show more information in less space</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Show Animations</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Enable smooth transitions and animations
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Data Tab */}
          <TabsContent value="data" className="space-y-6">
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
              <CardHeader>
                <CardTitle>Data Management</CardTitle>
                <CardDescription>Export, backup, and manage your financial data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Export Data */}
                <div className="space-y-4">
                  <h4 className="font-semibold">Export Data</h4>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Download className="w-4 h-4 mr-2" />
                      Export All Data (JSON)
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Download className="w-4 h-4 mr-2" />
                      Export Expenses (CSV)
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Download className="w-4 h-4 mr-2" />
                      Generate Monthly Report (PDF)
                    </Button>
                  </div>
                </div>

                {/* Backup & Restore */}
                <div className="space-y-4 border-t pt-6">
                  <h4 className="font-semibold">Backup & Restore</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div>
                        <p className="font-medium text-green-900 dark:text-green-100">Auto Backup</p>
                        <p className="text-sm text-green-700 dark:text-green-200">Last backup: Today at 2:30 PM</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200">
                        Active
                      </Badge>
                    </div>

                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Upload className="w-4 h-4 mr-2" />
                      Restore from Backup
                    </Button>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="space-y-4 border-t pt-6">
                  <h4 className="font-semibold text-red-600">Danger Zone</h4>
                  <div className="space-y-3">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full text-red-600 border-red-200 hover:bg-red-50 bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete All Data
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete all your financial data,
                            including expenses, bills, and group information.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction className="bg-red-600 hover:bg-red-700">Delete All Data</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" className="w-full">
                          <LogOut className="w-4 h-4 mr-2" />
                          Delete Account
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete your account and remove your data
                            from our servers.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction className="bg-red-600 hover:bg-red-700">Delete Account</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* New Bank Details Tab */}
          <TabsContent value="bank-details" className="space-y-6">
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <Banknote className="w-5 h-5" />
                    <span>Your Bank Details</span>
                  </CardTitle>
                  <CardDescription>Manage your linked bank accounts for payments and transfers.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <h4 className="font-semibold mb-4">Linked Accounts</h4>
                {bankAccounts.length === 0 ? (
                  <div className="text-center py-4 text-gray-600">
                    <Wallet className="w-10 h-10 mx-auto mb-3 text-gray-400" />
                    <p className="text-md font-medium">No bank accounts linked yet.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {bankAccounts.map((account) => (
                      <div
                        key={account.id}
                        className="flex items-center justify-between p-4 rounded-lg border border-gray-200 bg-white"
                      >
                        <div className="flex items-center space-x-3">
                          <Banknote className="w-6 h-6 text-teal-600" />
                          <div>
                            <h3 className="font-semibold text-gray-900">{account.bankName}</h3>
                            <p className="text-sm text-gray-600">{account.accountNumber}</p>
                            <p className="text-xs text-gray-500">IFSC: {account.ifsc}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className="bg-gray-100 text-gray-800">
                            {account.type}
                          </Badge>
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
                                <span>Remove</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-t pt-6 mt-6">
                  <h4 className="font-semibold mb-4">Add New Bank Account</h4>
                  <form onSubmit={handleAddBankAccount} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="newBankName">Bank Name</Label>
                      <Input id="newBankName" name="bankName" placeholder="e.g., Axis Bank" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newAccountNumber">Account Number</Label>
                      <Input
                        id="newAccountNumber"
                        name="accountNumber"
                        placeholder="Enter full account number"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newIfscCode">IFSC Code</Label>
                      <Input id="newIfscCode" name="ifscCode" placeholder="e.g., AXIS0001234" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newAccountType">Account Type</Label>
                      <Select name="accountType" defaultValue="savings">
                        <SelectTrigger id="newAccountType">
                          <SelectValue placeholder="Select account type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="savings">Savings</SelectItem>
                          <SelectItem value="current">Current</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Account
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

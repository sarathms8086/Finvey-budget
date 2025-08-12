"use client"

import { DropdownMenuItem } from "@/components/ui/dropdown-menu"

import { DropdownMenuContent } from "@/components/ui/dropdown-menu"

import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

import { DropdownMenu } from "@/components/ui/dropdown-menu"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  QrCode,
  Banknote,
  CreditCard,
  Plus,
  Copy,
  MoreHorizontal,
  Trash2,
  Edit,
  Landmark,
  Camera,
} from "lucide-react"
import Link from "next/link"

export default function PaymentsPage() {
  const [activeTab, setActiveTab] = useState("make-payment")
  const [isAddingBank, setIsAddingBank] = useState(false)
  const [isScanningQR, setIsScanningQR] = useState(false)

  const dummyBankAccounts = [
    {
      id: 1,
      bankName: "State Bank of India",
      accountNumber: "XXXX XXXX XXXX 1234",
      ifsc: "SBIN0001234",
      type: "Savings",
    },
    { id: 2, bankName: "HDFC Bank", accountNumber: "XXXX XXXX XXXX 5678", ifsc: "HDFC0005678", type: "Current" },
  ]

  const handleScanQR = () => {
    setIsScanningQR(true)
    // Simulate QR scan process
    setTimeout(() => {
      alert("QR Code Scanned! (Simulated)")
      setIsScanningQR(false)
    }, 2000)
  }

  const handleCopyUpiId = () => {
    navigator.clipboard.writeText("yourupiid@bank")
    alert("UPI ID copied to clipboard!")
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
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Payments</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Manage your transactions</p>
              </div>
            </div>
            <Button onClick={() => setActiveTab("make-payment")}>
              <Banknote className="w-4 h-4 mr-2" />
              New Payment
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            {" "}
            {/* Adjusted to grid-cols-3 */}
            <TabsTrigger value="make-payment">Make Payment</TabsTrigger>
            <TabsTrigger value="receive-money">Receive Money</TabsTrigger>
            <TabsTrigger value="bank-accounts">Bank Accounts</TabsTrigger>
          </TabsList>

          {/* Make Payment Tab */}
          <TabsContent value="make-payment" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Pay</CardTitle>
                <CardDescription>Choose a method to make a payment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  className="w-full h-16 text-lg flex-col space-y-1 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md"
                  onClick={handleScanQR}
                  disabled={isScanningQR}
                >
                  {isScanningQR ? (
                    "Scanning..."
                  ) : (
                    <>
                      <Camera className="w-6 h-6" />
                      <span>Scan QR Code</span>
                    </>
                  )}
                </Button>
                <Button variant="outline" className="w-full h-16 text-lg flex-col space-y-1 bg-transparent">
                  <Banknote className="w-6 h-6" />
                  <span>Pay to UPI ID</span>
                </Button>
                <Button variant="outline" className="w-full h-16 text-lg flex-col space-y-1 bg-transparent">
                  <CreditCard className="w-6 h-6" />
                  <span>Pay to Bank Account</span>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Your latest payments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <p className="font-medium">Coffee Shop</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Paid via UPI • Jan 10, 2024</p>
                    </div>
                    <p className="font-bold text-right">₹150</p>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <p className="font-medium">Online Store</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Paid via Card • Jan 08, 2024</p>
                    </div>
                    <p className="font-bold text-right">₹1,200</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Receive Money Tab */}
          <TabsContent value="receive-money" className="space-y-6">
            <Card className="text-center">
              <CardHeader>
                <CardTitle>Receive Money</CardTitle>
                <CardDescription>Share your QR code or UPI ID to receive payments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center justify-center p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <QrCode className="w-32 h-32 text-gray-600 dark:text-gray-300" />
                  <p className="text-lg font-semibold mt-4">yourupiid@bank</p>
                  <Button variant="outline" className="mt-4 bg-transparent" onClick={handleCopyUpiId}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy UPI ID
                  </Button>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Scan this QR code or share your UPI ID to receive payments instantly.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Requests</CardTitle>
                <CardDescription>Incoming requests for money</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <p className="font-medium">Sarah Smith</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Requested ₹250 for groceries</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm">Pay</Button>
                      <Button size="sm" variant="outline">
                        Decline
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bank Accounts Tab */}
          <TabsContent value="bank-accounts" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Your Bank Accounts</CardTitle>
                  <CardDescription>Manage linked bank accounts</CardDescription>
                </div>
                <Dialog open={isAddingBank} onOpenChange={setIsAddingBank}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Bank
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Bank Account</DialogTitle>
                      <DialogDescription>Link your bank account for seamless payments and transfers.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="bankName">Bank Name</Label>
                        <Input id="bankName" placeholder="e.g., State Bank of India" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="accountNumber">Account Number</Label>
                        <Input id="accountNumber" placeholder="Enter account number" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ifscCode">IFSC Code</Label>
                        <Input id="ifscCode" placeholder="Enter IFSC code" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="accountType">Account Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select account type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="savings">Savings</SelectItem>
                            <SelectItem value="current">Current</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsAddingBank(false)}>
                        Cancel
                      </Button>
                      <Button onClick={() => setIsAddingBank(false)}>Add Account</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dummyBankAccounts.map((account) => (
                    <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                          <Landmark className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{account.bankName}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {account.accountNumber} • {account.type}
                          </p>
                        </div>
                      </div>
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

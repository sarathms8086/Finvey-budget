'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Bell, CheckCircle, AlertTriangle, Info, DollarSign, Calendar, Users } from 'lucide-react'
import Link from "next/link"

export default function NotificationsPage() {
  const notifications = [
    {
      id: 1,
      type: 'expense',
      icon: DollarSign,
      title: 'Large Expense Alert',
      description: 'Sarah added a ₹1,200 expense for "New Gadget".',
      time: '2 hours ago',
      status: 'info',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 2,
      type: 'bill',
      icon: Calendar,
      title: 'Upcoming Bill Reminder',
      description: 'Your Internet Bill of ₹50 is due on 2024-01-20.',
      time: 'Yesterday',
      status: 'warning',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      id: 3,
      type: 'budget',
      icon: AlertTriangle,
      title: 'Budget Warning',
      description: 'You have used 85% of your monthly food budget.',
      time: '2 days ago',
      status: 'warning',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      id: 4,
      type: 'group',
      icon: Users,
      title: 'New Member Joined',
      description: 'Mike Smith has joined The Smith Family group.',
      time: '3 days ago',
      status: 'success',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 5,
      type: 'expense',
      icon: DollarSign,
      title: 'Expense Approved',
      description: 'Your "Home Renovation" expense has been approved by John.',
      time: '4 days ago',
      status: 'success',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-5 h-5" />
      case 'warning': return <AlertTriangle className="w-5 h-5" />
      case 'info': return <Info className="w-5 h-5" />
      default: return <Bell className="w-5 h-5" />
    }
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
                <h1 className="text-xl font-bold text-white">Fivey Notifications</h1>
                <p className="text-sm text-white/80">Stay updated with your family finances</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
          <CardHeader>
            <CardTitle>Your Recent Notifications</CardTitle>
            <CardDescription>Important updates and alerts from your Fivey account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {notifications.length === 0 ? (
              <div className="text-center py-8 text-gray-600">
                <Bell className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg font-medium">No new notifications</p>
                <p className="text-sm">You're all caught up!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`flex items-start space-x-4 p-4 rounded-lg border border-gray-200 ${notification.bgColor}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${notification.color}`}>
                      {getStatusIcon(notification.status)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{notification.title}</h3>
                      <p className="text-sm text-gray-700">{notification.description}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-900">
                      Dismiss
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

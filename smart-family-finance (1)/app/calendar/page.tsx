"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ChevronLeft, ChevronRight, CalendarIcon, DollarSign } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { calendarEvents } from "@/lib/calendar-data" // Import the shared data

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)

  // Use the imported calendarEvents directly
  const payments = useMemo(() => calendarEvents, [])

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate()
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay() // 0 for Sunday, 1 for Monday

  const renderCalendarDays = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const numDays = daysInMonth(year, month)
    const firstDay = firstDayOfMonth(year, month)
    const days = []

    // Fill leading empty days
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2" />)
    }

    // Fill days with dates
    for (let i = 1; i <= numDays; i++) {
      const day = i
      const fullDate = `${year}-${(month + 1).toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`
      const hasPayments = payments.some((p) => p.date === fullDate)
      const isToday = new Date().toDateString() === new Date(year, month, day).toDateString()
      const isSelected = selectedDate && selectedDate.toDateString() === new Date(year, month, day).toDateString()

      days.push(
        <Button
          key={day}
          variant="ghost"
          className={`relative flex flex-col items-center justify-center h-20 p-2 rounded-lg transition-colors ${
            isToday ? "bg-teal-100 text-teal-800 font-bold" : ""
          } ${hasPayments ? "border-2 border-blue-500" : ""} ${
            isSelected ? "bg-blue-500 text-white hover:bg-blue-600" : "hover:bg-gray-100 dark:hover:bg-gray-700"
          }`}
          onClick={() => setSelectedDate(new Date(year, month, day))}
        >
          <span className={`text-lg font-semibold ${isSelected ? "text-white" : "text-gray-900 dark:text-white"}`}>
            {day}
          </span>
          {hasPayments && (
            <div className="absolute bottom-1 flex space-x-1">
              {payments
                .filter((p) => p.date === fullDate)
                .map((p, idx) => (
                  <span
                    key={idx}
                    className={`w-2 h-2 rounded-full ${p.status === "overdue" ? "bg-red-500" : p.status === "paid" ? "bg-green-500" : "bg-blue-500"}`}
                  />
                ))}
            </div>
          )}
        </Button>,
      )
    }
    return days
  }

  const goToPreviousMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
    setSelectedDate(null)
  }

  const goToNextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
    setSelectedDate(null)
  }

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const paymentsForSelectedDate = selectedDate
    ? payments.filter((p) => p.date === selectedDate.toISOString().split("T")[0])
    : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-300 via-teal-400 to-blue-400">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-white">Payment Calendar</h1>
              <p className="text-sm text-white/80">Track your upcoming bills and payments</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <Button variant="ghost" size="icon" onClick={goToPreviousMonth}>
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <CardTitle className="text-2xl font-bold">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </CardTitle>
              <Button variant="ghost" size="icon" onClick={goToNextMonth}>
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
            <div className="grid grid-cols-7 text-center font-semibold text-gray-600 dark:text-gray-300">
              {daysOfWeek.map((day) => (
                <div key={day} className="p-2">
                  {day}
                </div>
              ))}
            </div>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid grid-cols-7 gap-2">{renderCalendarDays()}</div>
          </CardContent>
        </Card>

        {selectedDate && (
          <Card className="mt-6 bg-white/90 backdrop-blur-sm shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CalendarIcon className="w-5 h-5" />
                <span>Payments on {selectedDate.toDateString()}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {paymentsForSelectedDate.length > 0 ? (
                paymentsForSelectedDate.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-gray-50"
                  >
                    <div className="flex items-center space-x-3">
                      <DollarSign className="w-5 h-5 text-teal-600" />
                      <div>
                        <p className="font-medium text-gray-900">{payment.description}</p>
                        <p className="text-sm text-gray-600">Amount: ₹{payment.amount}</p>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className={`text-xs ${
                        payment.status === "overdue"
                          ? "bg-red-100 text-red-800"
                          : payment.status === "paid"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {payment.status}
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-600">No payments scheduled for this date.</p>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

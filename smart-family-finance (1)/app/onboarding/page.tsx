'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, PieChart, Calendar, Bell, ArrowRight, Upload, Camera } from 'lucide-react'
import Link from "next/link"

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [profile, setProfile] = useState({
    name: '',
    role: '',
    photo: null
  })

  const features = [
    {
      icon: Users,
      title: "Group Management",
      description: "Create and manage family groups with different member roles"
    },
    {
      icon: PieChart,
      title: "Smart Analytics",
      description: "Get AI-powered insights and spending predictions"
    },
    {
      icon: Calendar,
      title: "Expense Calendar",
      description: "View all expenses in an intuitive calendar format"
    },
    {
      icon: Bell,
      title: "Bill Reminders",
      description: "Never miss a payment with smart notifications"
    }
  ]

  const nextStep = () => {
    if (step < 4) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-300 via-teal-400 to-blue-400 p-4">
      <div className="container mx-auto max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Welcome to Fivey</h1>
          <p className="text-white/90">Let's set up your account in a few simple steps</p>
          <Progress value={(step / 4) * 100} className="mt-4 h-2 bg-white/30 [&>*]:bg-white" />
          <p className="text-sm text-white/80 mt-2">Step {step} of 4</p>
        </div>

        {/* Step 1: Features Overview */}
        {step === 1 && (
          <Card className="bg-white/95 backdrop-blur-xl shadow-lg">
            <CardHeader className="text-center">
              <CardTitle>Discover Key Features</CardTitle>
              <CardDescription>Here's what you can do with Fivey</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                    <feature.icon className="w-6 h-6 text-teal-600 mt-1" />
                    <div>
                      <h3 className="font-semibold">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button onClick={nextStep} className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-lg">
                Get Started <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Profile Setup */}
        {step === 2 && (
          <Card className="bg-white/95 backdrop-blur-xl shadow-lg">
            <CardHeader className="text-center">
              <CardTitle>Set Up Your Profile</CardTitle>
              <CardDescription>Tell us a bit about yourself</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src="/placeholder-user.jpg" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <Button size="sm" variant="outline" className="absolute -bottom-2 -right-2 rounded-full p-2 bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm">
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input 
                    id="fullName" 
                    placeholder="Enter your full name"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    className="border-gray-200 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="role">Your Role</Label>
                  <Select value={profile.role} onValueChange={(value) => setProfile({...profile, role: value})}>
                    <SelectTrigger className="border-gray-200 focus:border-teal-500 focus:ring-teal-500">
                      <SelectValue placeholder="Select your role in the family" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="parent">Parent</SelectItem>
                      <SelectItem value="spouse">Spouse/Partner</SelectItem>
                      <SelectItem value="child">Child</SelectItem>
                      <SelectItem value="roommate">Roommate</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button variant="outline" onClick={prevStep} className="flex-1 bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm">Back</Button>
                <Button onClick={nextStep} className="flex-1 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-lg" disabled={!profile.name || !profile.role}>
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Group Setup */}
        {step === 3 && (
          <Card className="bg-white/95 backdrop-blur-xl shadow-lg">
            <CardHeader className="text-center">
              <CardTitle>Create or Join a Group</CardTitle>
              <CardDescription>Groups help you manage shared expenses with family or roommates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                <Card className="cursor-pointer hover:bg-gray-50 transition-colors border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">Create New Group</h3>
                        <p className="text-sm text-gray-600">Start a new family or roommate group</p>
                      </div>
                      <Badge variant="secondary">Recommended</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:bg-gray-50 transition-colors border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <ArrowRight className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">Join Existing Group</h3>
                        <p className="text-sm text-gray-600">Use an invitation code or link</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:bg-gray-50 transition-colors border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <PieChart className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">Use Solo</h3>
                        <p className="text-sm text-gray-600">Track personal expenses only</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex space-x-3">
                <Button variant="outline" onClick={prevStep} className="flex-1 bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm">Back</Button>
                <Button onClick={nextStep} className="flex-1 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-lg">Continue</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Completion */}
        {step === 4 && (
          <Card className="bg-white/95 backdrop-blur-xl shadow-lg">
            <CardHeader className="text-center">
              <CardTitle>You're All Set! 🎉</CardTitle>
              <CardDescription>Welcome to Fivey - Your Family Finance Partner</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <PieChart className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Ready to Start Managing Finances</h3>
                  <p className="text-gray-600">
                    Your account has been created successfully. You can now start tracking expenses, managing bills, and collaborating with your family.
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Quick Tips:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Add your first expense to get started</li>
                  <li>• Link your utility bills for automatic tracking</li>
                  <li>• Invite family members to join your group</li>
                  <li>• Set up budget goals for better financial planning</li>
                </ul>
              </div>

              <Link href="/dashboard">
                <Button className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-lg">
                  Go to Dashboard <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

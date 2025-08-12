"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  isAuthenticated,
  authenticateUser,
  setCurrentUser,
  authenticateWithGoogle,
  authenticateWithPhone,
} from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Phone,
  Mail,
  Chrome,
  TrendingUp,
  ArrowUpRight,
  Menu,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowLeft,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function LandingPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [isPhoneLoading, setIsPhoneLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [showPhoneAuth, setShowPhoneAuth] = useState(false)
  const [forgotPasswordStep, setForgotPasswordStep] = useState<"email" | "code" | "reset">("email")
  const [resetToken, setResetToken] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const router = useRouter()

  // Form states
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  })

  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const [forgotPasswordData, setForgotPasswordData] = useState({
    email: "",
    resetCode: "",
    newPassword: "",
    confirmPassword: "",
  })

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/dashboard")
    }
  }, [router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Basic validation
    if (!loginData.username || !loginData.password) {
      setError("Please enter both username and password")
      setIsLoading(false)
      return
    }

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const user = authenticateUser(loginData.username, loginData.password)

      if (user) {
        setCurrentUser(user)
        setSuccess("Login successful! Redirecting...")

        // Redirect to dashboard after a short delay
        setTimeout(() => {
          router.push("/dashboard")
        }, 1000)
      } else {
        setError("Invalid username or password. Please try again.")
      }
    } catch (err) {
      setError("An error occurred during login. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleAuth = async () => {
    setIsGoogleLoading(true)
    setError("")

    try {
      const result = await authenticateWithGoogle()

      if (result.success && result.user) {
        setCurrentUser(result.user)
        setSuccess("Google login successful! Redirecting...")

        setTimeout(() => {
          router.push("/dashboard")
        }, 1000)
      } else {
        setError(result.error || "Google authentication failed")
      }
    } catch (err) {
      setError("Google authentication failed. Please try again.")
    } finally {
      setIsGoogleLoading(false)
    }
  }

  const handlePhoneAuth = async () => {
    if (!phoneNumber) {
      setError("Please enter your phone number")
      return
    }

    setIsPhoneLoading(true)
    setError("")

    try {
      const result = await authenticateWithPhone(phoneNumber)

      if (result.success && result.user) {
        setCurrentUser(result.user)
        setSuccess("Phone login successful! Redirecting...")
        setShowPhoneAuth(false)

        setTimeout(() => {
          router.push("/dashboard")
        }, 1000)
      } else {
        setError(result.error || "Phone authentication failed")
      }
    } catch (err) {
      setError("Phone authentication failed. Please try again.")
    } finally {
      setIsPhoneLoading(false)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Basic validation
    if (!signupData.firstName || !signupData.lastName || !signupData.email || !signupData.password) {
      setError("Please fill in all fields")
      setIsLoading(false)
      return
    }

    if (signupData.password !== signupData.confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    if (signupData.password.length < 6) {
      setError("Password must be at least 6 characters long")
      setIsLoading(false)
      return
    }

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // In a real app, you would create the user account here
      setSuccess("Account created successfully! Please login with your credentials.")

      // Switch to login tab and clear signup form
      setIsLogin(true)
      setSignupData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
      })
    } catch (err) {
      setError("An error occurred during registration. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleForgotPasswordEmail = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (!forgotPasswordData.email) {
      setError("Please enter your email address")
      setIsLoading(false)
      return
    }

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Simulate sending reset email
      const mockResetToken = Math.random().toString(36).substring(2, 8).toUpperCase()
      setResetToken(mockResetToken)

      setSuccess(
        `Reset code sent to ${forgotPasswordData.email}! Check your email for the 6-digit code. (Demo code: ${mockResetToken})`,
      )
      setForgotPasswordStep("code")
    } catch (err) {
      setError("Failed to send reset email. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyResetCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (!forgotPasswordData.resetCode) {
      setError("Please enter the reset code")
      setIsLoading(false)
      return
    }

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Verify reset code (in demo, compare with generated token)
      if (forgotPasswordData.resetCode.toUpperCase() === resetToken) {
        setSuccess("Code verified! Please enter your new password.")
        setForgotPasswordStep("reset")
      } else {
        setError("Invalid reset code. Please check your email and try again.")
      }
    } catch (err) {
      setError("Failed to verify code. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (!forgotPasswordData.newPassword || !forgotPasswordData.confirmPassword) {
      setError("Please fill in both password fields")
      setIsLoading(false)
      return
    }

    if (forgotPasswordData.newPassword !== forgotPasswordData.confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    if (forgotPasswordData.newPassword.length < 6) {
      setError("Password must be at least 6 characters long")
      setIsLoading(false)
      return
    }

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // In a real app, you would update the password in the database
      setSuccess("Password reset successfully! You can now login with your new password.")

      // Reset the forgot password flow
      setShowForgotPassword(false)
      setForgotPasswordStep("email")
      setForgotPasswordData({
        email: "",
        resetCode: "",
        newPassword: "",
        confirmPassword: "",
      })
      setResetToken("")
    } catch (err) {
      setError("Failed to reset password. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string, isSignup = false) => {
    setError("") // Clear error when user starts typing
    setSuccess("") // Clear success message when user starts typing

    if (isSignup) {
      setSignupData((prev) => ({ ...prev, [field]: value }))
    } else {
      setLoginData((prev) => ({ ...prev, [field]: value }))
    }
  }

  const handleForgotPasswordInputChange = (field: string, value: string) => {
    setError("")
    setSuccess("")
    setForgotPasswordData((prev) => ({ ...prev, [field]: value }))
  }

  const resetForgotPasswordFlow = () => {
    setShowForgotPassword(false)
    setForgotPasswordStep("email")
    setForgotPasswordData({
      email: "",
      resetCode: "",
      newPassword: "",
      confirmPassword: "",
    })
    setResetToken("")
    setError("")
    setSuccess("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 to-teal-500">
      {/* Header */}
      <header className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-teal-600 font-bold text-sm">FY</span>
              </div>
              <span className="text-white font-semibold text-lg">Fivey</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="#" className="text-white/90 hover:text-white text-sm">
                Home
              </Link>
              <Link href="#" className="text-white/90 hover:text-white text-sm">
                About
              </Link>
              <Link href="#" className="text-white/90 hover:text-white text-sm">
                Services
              </Link>
              <Link href="#" className="text-white/90 hover:text-white text-sm">
                Blog
              </Link>
              <Link href="#" className="text-white/90 hover:text-white text-sm">
                Contact
              </Link>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm"
            >
              Learn more
            </Button>
            <Button className="md:hidden" variant="ghost" size="icon">
              <Menu className="w-5 h-5 text-white" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
          {/* Left Side - Content */}
          <div className="space-y-8">
            {/* Monthly Savings Card */}
            <Card className="w-fit bg-white shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between space-x-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Monthly Savings</p>
                    <p className="text-2xl font-bold text-gray-900">₹12,450</p>
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <TrendingUp className="w-5 h-5" />
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Main Heading */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="text-white">Fivey Budget</span>
                  <br />
                  <span className="text-blue-900">Money financing</span>
                </h1>

                <p className="text-lg text-white/90 max-w-md leading-relaxed">
                  Control your online and offline transactions and expenses. As a result, you can easily manage your
                  budget and save money for the future.
                </p>
              </div>

              <Button size="lg" className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-full">
                Credit Report Access
              </Button>
            </div>

            {/* Demo Credentials Info */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 max-w-md">
              <CardContent className="p-4">
                <h4 className="text-white font-semibold mb-2">Demo Credentials:</h4>
                <div className="text-white/90 text-sm space-y-1">
                  <p>
                    <strong>Username:</strong> demo_user
                  </p>
                  <p>
                    <strong>Password:</strong> demo123
                  </p>
                  <p className="text-xs text-white/70 mt-2">Or try: john_smith / password123</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Login & Family Illustration */}
          <div className="relative">
            <Image
              src="/images/fivey-hero-cover.png"
              alt="Fivey Family Finance"
              width={600}
              height={500}
              className="w-full h-auto"
              priority
            />

            <Card className="absolute top-1/2 right-4 w-80 bg-white shadow-xl -translate-y-1/2 z-10">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {isLogin ? "Welcome Back" : "Get Started"}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {isLogin ? "Sign in to your account" : "Create your account today"}
                    </p>
                  </div>

                  {/* Error/Success Messages */}
                  {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  {success && (
                    <Alert className="border-green-200 bg-green-50">
                      <AlertCircle className="h-4 w-4 text-green-600" />
                      <AlertDescription className="text-green-800">{success}</AlertDescription>
                    </Alert>
                  )}

                  <Tabs value={isLogin ? "login" : "signup"} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-4">
                      <TabsTrigger value="login" onClick={() => setIsLogin(true)}>
                        Login
                      </TabsTrigger>
                      <TabsTrigger value="signup" onClick={() => setIsLogin(false)}>
                        Sign Up
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="login" className="space-y-3">
                      <form onSubmit={handleLogin} className="space-y-3">
                        <div className="space-y-2">
                          <Label htmlFor="username" className="text-sm">
                            Username
                          </Label>
                          <Input
                            id="username"
                            type="text"
                            placeholder="Enter your username"
                            className="h-10"
                            value={loginData.username}
                            onChange={(e) => handleInputChange("username", e.target.value)}
                            disabled={isLoading}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="password" className="text-sm">
                            Password
                          </Label>
                          <div className="relative">
                            <Input
                              id="password"
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter your password"
                              className="h-10 pr-10"
                              value={loginData.password}
                              onChange={(e) => handleInputChange("password", e.target.value)}
                              disabled={isLoading}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="absolute right-0 top-0 h-10 w-10 hover:bg-transparent"
                              onClick={() => setShowPassword(!showPassword)}
                              disabled={isLoading}
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4 text-gray-500" />
                              ) : (
                                <Eye className="h-4 w-4 text-gray-500" />
                              )}
                            </Button>
                          </div>
                        </div>

                        {/* Forgot Password Link */}
                        <div className="text-right">
                          <Button
                            type="button"
                            variant="link"
                            className="text-xs text-teal-600 hover:text-teal-700 p-0 h-auto"
                            onClick={() => setShowForgotPassword(true)}
                            disabled={isLoading}
                          >
                            Forgot Password?
                          </Button>
                        </div>

                        <Button
                          type="submit"
                          className="w-full bg-teal-600 hover:bg-teal-700 h-10"
                          disabled={isLoading}
                        >
                          {isLoading ? "Signing In..." : "Sign In"}
                        </Button>
                      </form>
                    </TabsContent>

                    <TabsContent value="signup" className="space-y-3">
                      <form onSubmit={handleSignup} className="space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-2">
                            <Label htmlFor="firstName" className="text-sm">
                              First Name
                            </Label>
                            <Input
                              id="firstName"
                              placeholder="John"
                              className="h-10"
                              value={signupData.firstName}
                              onChange={(e) => handleInputChange("firstName", e.target.value, true)}
                              disabled={isLoading}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName" className="text-sm">
                              Last Name
                            </Label>
                            <Input
                              id="lastName"
                              placeholder="Doe"
                              className="h-10"
                              value={signupData.lastName}
                              onChange={(e) => handleInputChange("lastName", e.target.value, true)}
                              disabled={isLoading}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="signupEmail" className="text-sm">
                            Email
                          </Label>
                          <Input
                            id="signupEmail"
                            type="email"
                            placeholder="john@example.com"
                            className="h-10"
                            value={signupData.email}
                            onChange={(e) => handleInputChange("email", e.target.value, true)}
                            disabled={isLoading}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="signupPassword" className="text-sm">
                            Password
                          </Label>
                          <Input
                            id="signupPassword"
                            type="password"
                            placeholder="Create password"
                            className="h-10"
                            value={signupData.password}
                            onChange={(e) => handleInputChange("password", e.target.value, true)}
                            disabled={isLoading}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirmPassword" className="text-sm">
                            Confirm Password
                          </Label>
                          <Input
                            id="confirmPassword"
                            type="password"
                            placeholder="Confirm password"
                            className="h-10"
                            value={signupData.confirmPassword}
                            onChange={(e) => handleInputChange("confirmPassword", e.target.value, true)}
                            disabled={isLoading}
                          />
                        </div>
                        <Button
                          type="submit"
                          className="w-full bg-teal-600 hover:bg-teal-700 h-10"
                          disabled={isLoading}
                        >
                          {isLoading ? "Creating Account..." : "Create Account"}
                        </Button>
                      </form>
                    </TabsContent>
                  </Tabs>

                  <div className="relative my-4">
                    <Separator />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs text-gray-500">
                      OR
                    </span>
                  </div>

                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      className="w-full h-10 bg-transparent"
                      disabled={isLoading || isGoogleLoading}
                      onClick={handleGoogleAuth}
                    >
                      {isGoogleLoading ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Chrome className="w-4 h-4 mr-2" />
                      )}
                      {isGoogleLoading ? "Connecting..." : "Google"}
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full h-10 bg-transparent"
                      disabled={isLoading || isPhoneLoading}
                      onClick={() => setShowPhoneAuth(true)}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Phone
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="absolute bottom-4 left-4 z-10">
              <Badge className="bg-white text-gray-900 px-3 py-1">Family Budget</Badge>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">Smart Tracking</h3>
              <p className="text-white/80 text-sm">Automatically categorize and track all your family expenses</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">Mobile First</h3>
              <p className="text-white/80 text-sm">Manage your finances on the go with our mobile app</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">Smart Alerts</h3>
              <p className="text-white/80 text-sm">Get notified about important financial events and milestones</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Forgot Password Dialog */}
      <Dialog open={showForgotPassword} onOpenChange={setShowForgotPassword}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {forgotPasswordStep !== "email" && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => {
                    if (forgotPasswordStep === "code") {
                      setForgotPasswordStep("email")
                    } else if (forgotPasswordStep === "reset") {
                      setForgotPasswordStep("code")
                    }
                    setError("")
                    setSuccess("")
                  }}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              )}
              {forgotPasswordStep === "email" && "Reset Password"}
              {forgotPasswordStep === "code" && "Enter Reset Code"}
              {forgotPasswordStep === "reset" && "Create New Password"}
            </DialogTitle>
            <DialogDescription>
              {forgotPasswordStep === "email" && "Enter your email address and we'll send you a reset code."}
              {forgotPasswordStep === "code" && "Enter the 6-digit code sent to your email address."}
              {forgotPasswordStep === "reset" && "Enter your new password below."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Error/Success Messages */}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="border-green-200 bg-green-50">
                <AlertCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">{success}</AlertDescription>
              </Alert>
            )}

            {/* Step 1: Email Input */}
            {forgotPasswordStep === "email" && (
              <form onSubmit={handleForgotPasswordEmail} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="resetEmail">Email Address</Label>
                  <Input
                    id="resetEmail"
                    type="email"
                    placeholder="Enter your email address"
                    value={forgotPasswordData.email}
                    onChange={(e) => handleForgotPasswordInputChange("email", e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={resetForgotPasswordFlow}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1" disabled={isLoading}>
                    {isLoading ? "Sending..." : "Send Reset Code"}
                  </Button>
                </div>
              </form>
            )}

            {/* Step 2: Code Verification */}
            {forgotPasswordStep === "code" && (
              <form onSubmit={handleVerifyResetCode} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="resetCode">Reset Code</Label>
                  <Input
                    id="resetCode"
                    type="text"
                    placeholder="Enter 6-digit code"
                    maxLength={6}
                    value={forgotPasswordData.resetCode}
                    onChange={(e) => handleForgotPasswordInputChange("resetCode", e.target.value.toUpperCase())}
                    disabled={isLoading}
                    className="text-center text-lg tracking-widest"
                  />
                  <p className="text-xs text-gray-500">
                    Check your email for the reset code. It may take a few minutes to arrive.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={() => handleForgotPasswordEmail(new Event("submit") as any)}
                    disabled={isLoading}
                  >
                    Resend Code
                  </Button>
                  <Button type="submit" className="flex-1" disabled={isLoading}>
                    {isLoading ? "Verifying..." : "Verify Code"}
                  </Button>
                </div>
              </form>
            )}

            {/* Step 3: Password Reset */}
            {forgotPasswordStep === "reset" && (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="Enter new password"
                    value={forgotPasswordData.newPassword}
                    onChange={(e) => handleForgotPasswordInputChange("newPassword", e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
                  <Input
                    id="confirmNewPassword"
                    type="password"
                    placeholder="Confirm new password"
                    value={forgotPasswordData.confirmPassword}
                    onChange={(e) => handleForgotPasswordInputChange("confirmPassword", e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={resetForgotPasswordFlow}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1" disabled={isLoading}>
                    {isLoading ? "Resetting..." : "Reset Password"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Phone Authentication Dialog */}
      <Dialog open={showPhoneAuth} onOpenChange={setShowPhoneAuth}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Phone Authentication</DialogTitle>
            <DialogDescription>Enter your phone number to receive a verification code.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Error/Success Messages */}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value)
                  setError("")
                }}
                disabled={isPhoneLoading}
              />
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => {
                  setShowPhoneAuth(false)
                  setPhoneNumber("")
                  setError("")
                }}
                disabled={isPhoneLoading}
              >
                Cancel
              </Button>
              <Button onClick={handlePhoneAuth} className="flex-1" disabled={isPhoneLoading}>
                {isPhoneLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Send Code"
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

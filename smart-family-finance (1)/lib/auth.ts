// Mock authentication functions for demo purposes
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  provider: "local" | "google" | "phone"
}

// Mock users database
const mockUsers: User[] = [
  {
    id: "1",
    name: "Demo User",
    email: "demo@example.com",
    provider: "local",
  },
  {
    id: "2",
    name: "John Smith",
    email: "john@example.com",
    provider: "local",
  },
]

let currentUser: User | null = null

export const authenticateUser = (username: string, password: string): User | null => {
  console.log("Attempting to authenticate:", { username, password })

  // Mock authentication logic
  if (
    (username === "demo_user" && password === "demo123") ||
    (username === "john_smith" && password === "password123")
  ) {
    const user = mockUsers.find((u) => u.email.includes(username.split("_")[0])) || mockUsers[0]
    console.log("Authentication successful:", user)
    return user
  }

  console.log("Authentication failed")
  return null
}

export const authenticateWithGoogle = async (): Promise<{ success: boolean; user?: User; error?: string }> => {
  // Simulate Google OAuth flow
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Mock successful Google authentication
  const googleUser: User = {
    id: "google_" + Date.now(),
    name: "Google User",
    email: "user@gmail.com",
    avatar: "/placeholder.svg?height=40&width=40",
    provider: "google",
  }

  return { success: true, user: googleUser }
}

export const authenticateWithPhone = async (
  phoneNumber: string,
): Promise<{ success: boolean; user?: User; error?: string }> => {
  // Simulate phone verification
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Mock successful phone authentication
  const phoneUser: User = {
    id: "phone_" + Date.now(),
    name: "Phone User",
    email: phoneNumber + "@phone.local",
    provider: "phone",
  }

  return { success: true, user: phoneUser }
}

export const setCurrentUser = (user: User) => {
  currentUser = user
  if (typeof window !== "undefined") {
    localStorage.setItem("currentUser", JSON.stringify(user))
  }
}

export const getCurrentUser = (): User | null => {
  if (currentUser) return currentUser

  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("currentUser")
    if (stored) {
      currentUser = JSON.parse(stored)
      return currentUser
    }
  }

  return null
}

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null
}

export const logout = () => {
  currentUser = null
  if (typeof window !== "undefined") {
    localStorage.removeItem("currentUser")
  }
}

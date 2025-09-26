// Mock authentication system for demo purposes
// In a real application, this would integrate with a proper auth service

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: "user" | "admin"
  createdAt: Date
}

// Mock users database
const mockUsers: User[] = [
  {
    id: "1",
    name: "Demo User",
    email: "demo@breedvision.com",
    role: "user",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    name: "Admin User",
    email: "admin@breedvision.com",
    role: "admin",
    createdAt: new Date("2024-01-01"),
  },
]

// Mock authentication functions
export const authService = {
  async login(email: string, password: string): Promise<User> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Demo credentials
    if (email === "demo@breedvision.com" && password === "demo123") {
      return mockUsers[0]
    }
    if (email === "admin@breedvision.com" && password === "admin123") {
      return mockUsers[1]
    }

    throw new Error("Invalid credentials")
  },

  async logout(): Promise<void> {
    // Clear any stored auth tokens
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_user")
    }
  },

  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null

    const stored = localStorage.getItem("auth_user")
    if (!stored) return null

    try {
      return JSON.parse(stored)
    } catch {
      return null
    }
  },

  setCurrentUser(user: User): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_user", JSON.stringify(user))
    }
  },
}

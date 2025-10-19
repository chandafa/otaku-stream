"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  email: string
  username: string
  bookmarks: string[]
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, username: string, password: string) => Promise<void>
  logout: () => void
  addBookmark: (animeId: string) => void
  removeBookmark: (animeId: string) => void
  isBookmarked: (animeId: string) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("otaku_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Mock login - replace with actual API call
    const mockUser: User = {
      id: "1",
      email,
      username: email.split("@")[0],
      bookmarks: [],
    }
    setUser(mockUser)
    localStorage.setItem("otaku_user", JSON.stringify(mockUser))
  }

  const signup = async (email: string, username: string, password: string) => {
    // Mock signup - replace with actual API call
    const mockUser: User = {
      id: Math.random().toString(),
      email,
      username,
      bookmarks: [],
    }
    setUser(mockUser)
    localStorage.setItem("otaku_user", JSON.stringify(mockUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("otaku_user")
  }

  const addBookmark = (animeId: string) => {
    if (user) {
      const updated = {
        ...user,
        bookmarks: [...new Set([...user.bookmarks, animeId])],
      }
      setUser(updated)
      localStorage.setItem("otaku_user", JSON.stringify(updated))
    }
  }

  const removeBookmark = (animeId: string) => {
    if (user) {
      const updated = {
        ...user,
        bookmarks: user.bookmarks.filter((id) => id !== animeId),
      }
      setUser(updated)
      localStorage.setItem("otaku_user", JSON.stringify(updated))
    }
  }

  const isBookmarked = (animeId: string) => {
    return user?.bookmarks.includes(animeId) ?? false
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, addBookmark, removeBookmark, isBookmarked }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

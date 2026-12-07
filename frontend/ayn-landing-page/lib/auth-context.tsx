"use client"
/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { api } from "./api"
import { log } from "./logger"
import type { User } from "./types"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: {
    name: string
    email: string
    password: string
  }) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

function getInitialAuthSnapshot() {
  if (typeof window === "undefined") {
    return { user: null as User | null, isLoading: true, hasToken: false }
  }

  const storedUser = localStorage.getItem("user")
  if (!storedUser) {
    return { user: null as User | null, isLoading: false, hasToken: false }
  }

  try {
    return {
      user: JSON.parse(storedUser) as User,
      // We can render immediately from cached auth and verify in the background.
      isLoading: false,
      hasToken: true,
    }
  } catch {
    localStorage.removeItem("user")
    return { user: null as User | null, isLoading: false, hasToken: false }
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // Start from the same state the server rendered. Reading localStorage during
  // the first render makes the client's HTML disagree with the server's, which
  // is what React reports as a hydration mismatch and re-renders the whole tree
  // to fix — the flicker. The effect below loads the cached user immediately.
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem("user")

    if (storedUser) {
      let parsedUser: User | null = null
      try {
        parsedUser = JSON.parse(storedUser)
      } catch {
        console.error('[AuthContext] Failed to parse stored user, clearing localStorage')
        localStorage.removeItem("user")
        setIsLoading(false)
        return
      }
      if (!parsedUser) {
        setIsLoading(false)
        return
      }
      setUser((currentUser) => currentUser ?? parsedUser)
      log('[AuthContext] User loaded from localStorage:', parsedUser.email)

      // Then verify token is still valid in the background
      api
        .getCurrentUser()
        .then((freshUser) => {
          setUser(freshUser)
          localStorage.setItem("user", JSON.stringify(freshUser))
          log('[AuthContext] User verified with backend:', freshUser.email)
        })
        .catch((error) => {
          console.error('[AuthContext] Token verification failed:', error)
          localStorage.removeItem("user")
          setUser(null)
        })
        .finally(() => setIsLoading(false))
    } else {
      log('[AuthContext] No user in localStorage')
      setIsLoading(false)
    }
  }, [])

  const login = async (email: string, password: string) => {
    const response = await api.login(email, password)
    setUser(response.user)
  }

  const register = async (data: {
    name: string
    email: string
    password: string
  }) => {
    const response = await api.register(data)
    setUser(response.user)
  }

  const logout = async () => {
    await api.logout()
    setUser(null)
  }

  const refreshUser = async () => {
    const freshUser = await api.getCurrentUser()
    setUser(freshUser)
    localStorage.setItem("user", JSON.stringify(freshUser))
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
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

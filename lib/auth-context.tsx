'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { apiClient } from './api-client'
import type { User, UserRole } from './types'

interface AuthContextType {
    user: User | null
    loading: boolean
    login: (email: string, password: string) => Promise<{ success: boolean; user?: User; error?: string }>
    logout: () => void
    isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        // Check for stored user session
        const initAuth = async () => {
            const storedUser = localStorage.getItem('user')
            const storedToken = localStorage.getItem('token')

            if (storedUser && storedToken) {
                apiClient.setToken(storedToken)
                setUser(JSON.parse(storedUser))

                // Refresh user data from server to catch status updates
                try {
                    const response = await apiClient.getMe()
                    if (response.success && response.data) {
                        setUser(response.data)
                        localStorage.setItem('user', JSON.stringify(response.data))
                    } else if (response.error === 'Unauthorized') {
                        // Token might be expired
                        logout()
                    }
                } catch (error) {
                    console.error('Failed to refresh user data:', error)
                }
            }
            setLoading(false)
        }

        initAuth()
    }, [])

    const login = async (email: string, password: string) => {
        try {
            const response = await apiClient.login({ email, password })

            if (response.success && response.data) {
                const { user: userData, token } = response.data
                setUser(userData)
                apiClient.setToken(token)
                localStorage.setItem('user', JSON.stringify(userData))
                localStorage.setItem('token', token)

                return { success: true, user: userData }
            }

            return { success: false, error: response.error || 'Login failed' }
        } catch (error) {
            return { success: false, error: 'Network error' }
        }
    }

    const logout = () => {
        setUser(null)
        apiClient.clearToken()
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        router.push('/')
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                isAuthenticated: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

// Protected route wrapper
export function ProtectedRoute({
    children,
    allowedRoles,
}: {
    children: React.ReactNode
    allowedRoles?: UserRole[]
}) {
    const { user, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!loading && !user) {
            router.push('/auth/login')
        } else if (user && allowedRoles && !allowedRoles.includes(user.role)) {
            router.push('/')
        }
    }, [user, loading, allowedRoles, router])

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        )
    }

    if (!user || (allowedRoles && !allowedRoles.includes(user.role))) {
        return null
    }

    return <>{children}</>
}

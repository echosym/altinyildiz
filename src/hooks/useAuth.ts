'use client'

import { useEffect } from 'react'
import { useAuthStore } from '@/stores/authStore'
// Prisma client'ı client-side'da kullanmıyoruz
import type { User } from '@prisma/client'

export function useAuth() {
    const {
        user,
        loading,
        isAuthenticated,
        isSuperAdmin,
        isAdmin,
        setUser,
        setLoading,
        signOut: storeSignOut,
        updateAuth
    } = useAuthStore()

    useEffect(() => {
        // Check if user is logged in from localStorage
        const checkAuth = () => {
            // Client-side'da çalıştığından emin ol
            if (typeof window === 'undefined') return

            const storedUser = localStorage.getItem('auth-storage')
            if (storedUser) {
                try {
                    const parsed = JSON.parse(storedUser)
                    if (parsed.state?.user) {
                        updateAuth(parsed.state.user)
                    }
                } catch (error) {
                    console.error('Error parsing stored auth:', error)
                    storeSignOut()
                }
            }
            setLoading(false)
        }

        checkAuth()
    }, [updateAuth, setLoading, storeSignOut])

    const signIn = async (email: string, password: string) => {
        setLoading(true)
        try {
            const response = await fetch('/api/auth/signin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            })

            const data = await response.json()
            console.log('SignIn API response:', data)

            if (!response.ok) {
                throw new Error(data.error || 'Giriş yapılamadı')
            }

            updateAuth(data.user)
            console.log('Auth updated, returning data:', { data, error: null })
            return { data, error: null }
        } catch (error) {
            console.error('Sign in error:', error)
            return { data: null, error }
        } finally {
            setLoading(false)
        }
    }

    const signUp = async (email: string, password: string, fullName?: string) => {
        setLoading(true)
        try {
            const response = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password, fullName }),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || 'Kayıt olunamadı')
            }

            return { data, error: null }
        } catch (error) {
            console.error('Sign up error:', error)
            return { data: null, error }
        } finally {
            setLoading(false)
        }
    }

    const signOut = async () => {
        setLoading(true)
        try {
            storeSignOut()
            return { error: null }
        } catch (error) {
            console.error('Sign out error:', error)
            return { error }
        } finally {
            setLoading(false)
        }
    }

    return {
        user,
        loading,
        isAuthenticated,
        isSuperAdmin,
        isAdmin,
        signIn,
        signUp,
        signOut
    }
}

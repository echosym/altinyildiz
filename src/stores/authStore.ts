import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, UserRole, UserStatus } from '@prisma/client'

interface AuthState {
    user: User | null
    loading: boolean
    isAuthenticated: boolean
    isSuperAdmin: boolean
    isAdmin: boolean
}

interface AuthActions {
    setUser: (user: User | null) => void
    setLoading: (loading: boolean) => void
    signOut: () => void
    updateAuth: (user: User | null) => void
    checkPermissions: (user: User | null) => void
}

type AuthStore = AuthState & AuthActions

export const useAuthStore = create<AuthStore>()(
    persist(
        (set, get) => ({
            // State
            user: null,
            loading: true,
            isAuthenticated: false,
            isSuperAdmin: false,
            isAdmin: false,

            // Actions
            setUser: (user) => {
                const isSuperAdmin = user?.role === 'SUPERADMIN'
                const isAdmin = user?.role === 'ADMIN' || isSuperAdmin
                
                set({
                    user,
                    isAuthenticated: !!user,
                    isSuperAdmin,
                    isAdmin
                })
            },

            setLoading: (loading) => {
                set({ loading })
            },

            signOut: () => {
                set({
                    user: null,
                    isAuthenticated: false,
                    isSuperAdmin: false,
                    isAdmin: false,
                    loading: false
                })
            },

            updateAuth: (user) => {
                const isSuperAdmin = user?.role === 'SUPERADMIN'
                const isAdmin = user?.role === 'ADMIN' || isSuperAdmin
                
                set({
                    user,
                    isAuthenticated: !!user,
                    isSuperAdmin,
                    isAdmin,
                    loading: false
                })
            },

            checkPermissions: (user) => {
                const isSuperAdmin = user?.role === 'SUPERADMIN'
                const isAdmin = user?.role === 'ADMIN' || isSuperAdmin
                
                set({
                    isSuperAdmin,
                    isAdmin
                })
            }
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
                isSuperAdmin: state.isSuperAdmin,
                isAdmin: state.isAdmin
            })
        }
    )
)
'use client'

import { useEffect } from 'react'
import { useUIStore } from '@/stores/uiStore'

export function useUI() {
    const {
        theme,
        language,
        sidebarOpen,
        loading,
        setTheme,
        setLanguage,
        toggleSidebar,
        setSidebarOpen,
        setLoading,
        toggleTheme
    } = useUIStore()

    // Initialize theme on mount
    useEffect(() => {
        const { setTheme } = useUIStore.getState()
        setTheme(theme)
    }, [theme])

    // Initialize language on mount
    useEffect(() => {
        const { setLanguage } = useUIStore.getState()
        setLanguage(language)
    }, [language])

    // Listen for system theme changes
    useEffect(() => {
        if (theme === 'system') {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

            const handleChange = () => {
                const { setTheme } = useUIStore.getState()
                setTheme('system')
            }

            mediaQuery.addEventListener('change', handleChange)
            return () => mediaQuery.removeEventListener('change', handleChange)
        }
    }, [theme])

    return {
        theme,
        language,
        sidebarOpen,
        loading,
        setTheme,
        setLanguage,
        toggleSidebar,
        setSidebarOpen,
        setLoading,
        toggleTheme
    }
}

'use client'

import { useEffect } from 'react'
import { useUIStore } from '@/stores/uiStore'

interface StoreProviderProps {
    children: React.ReactNode
}

export function StoreProvider({ children }: StoreProviderProps) {
    const { setTheme, setLanguage } = useUIStore()

    // Initialize theme and language on mount
    useEffect(() => {
        // Apply initial theme
        setTheme(useUIStore.getState().theme)

        // Apply initial language
        setLanguage(useUIStore.getState().language)
    }, [setTheme, setLanguage])

    return <>{children}</>
}

'use client'

import { useUI } from '@/hooks/useUI'
import { Button } from '@/components/ui/button'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
    const { theme, setTheme } = useUI()

    const handleThemeChange = () => {
        setTheme(theme === 'light' ? 'dark' : 'light')
    }

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={handleThemeChange}
            className="p-2 text-white hover:text-white hover:bg-white/10"
        >
            {theme === 'light' ? (
                <Moon className="h-4 w-4" />
            ) : (
                <Sun className="h-4 w-4" />
            )}
        </Button>
    )
}

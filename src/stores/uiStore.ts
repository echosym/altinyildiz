import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark' | 'system'
export type Language = 'tr' | 'en' | 'de' | 'ru' | 'ar'

interface UIState {
    theme: Theme
    language: Language
    sidebarOpen: boolean
    loading: boolean
}

interface UIActions {
    setTheme: (theme: Theme) => void
    setLanguage: (language: Language) => void
    toggleSidebar: () => void
    setSidebarOpen: (open: boolean) => void
    setLoading: (loading: boolean) => void
    toggleTheme: () => void
}

type UIStore = UIState & UIActions

export const useUIStore = create<UIStore>()(
    persist(
        (set, get) => ({
            // State
            theme: 'system',
            language: 'tr',
            sidebarOpen: true,
            loading: false,

            // Actions
            setTheme: (theme) => {
                set({ theme })
                // Apply theme to document
                if (typeof window !== 'undefined') {
                    const root = window.document.documentElement
                    root.classList.remove('light', 'dark')

                    if (theme === 'system') {
                        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
                        root.classList.add(systemTheme)
                    } else {
                        root.classList.add(theme)
                    }
                }
            },

            setLanguage: (language) => {
                set({ language })
                // Apply language to document
                if (typeof window !== 'undefined') {
                    document.documentElement.lang = language

                    // Set RTL for Arabic
                    if (language === 'ar') {
                        document.documentElement.dir = 'rtl'
                    } else {
                        document.documentElement.dir = 'ltr'
                    }
                }
            },

            toggleSidebar: () => {
                set((state) => ({ sidebarOpen: !state.sidebarOpen }))
            },

            setSidebarOpen: (open) => {
                set({ sidebarOpen: open })
            },

            setLoading: (loading) => {
                set({ loading })
            },

            toggleTheme: () => {
                const { theme } = get()
                const newTheme = theme === 'light' ? 'dark' : 'light'
                get().setTheme(newTheme)
            }
        }),
        {
            name: 'ui-storage',
            partialize: (state) => ({
                theme: state.theme,
                language: state.language,
                sidebarOpen: state.sidebarOpen
            })
        }
    )
)

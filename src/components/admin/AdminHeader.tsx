'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import {
    Bell,
    Search,
    User,
    LogOut,
    Menu,
    ChevronDown
} from 'lucide-react'

export function AdminHeader() {
    const [isProfileOpen, setIsProfileOpen] = useState(false)

    return (
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-border bg-background px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
            {/* Mobile menu button */}
            <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
            >
                <Menu className="h-5 w-5" />
            </Button>

            {/* Separator */}
            <div className="h-6 w-px bg-border lg:hidden" />

            <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                {/* Search */}
                <form className="relative flex flex-1" action="#" method="GET">
                    <label htmlFor="search-field" className="sr-only">
                        Arama
                    </label>
                    <Search className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-muted-foreground pl-3" />
                    <input
                        id="search-field"
                        className="block h-full w-full border-0 py-0 pl-10 pr-0 text-foreground placeholder:text-muted-foreground focus:ring-0 sm:text-sm bg-transparent"
                        placeholder="Ara..."
                        type="search"
                        name="search"
                    />
                </form>

                <div className="flex items-center gap-x-4 lg:gap-x-6">
                    {/* Notifications */}
                    <Button variant="ghost" size="sm" className="relative">
                        <Bell className="h-5 w-5" />
                        <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-primary text-xs"></span>
                    </Button>

                    {/* Separator */}
                    <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-border" />

                    {/* Profile dropdown */}
                    <div className="relative">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="flex items-center gap-x-2"
                        >
                            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                                <User className="h-4 w-4 text-primary-foreground" />
                            </div>
                            <span className="hidden lg:flex lg:items-center">
                                <span className="ml-4 text-sm font-semibold leading-6 text-foreground">
                                    Admin
                                </span>
                                <ChevronDown className="ml-2 h-5 w-5 text-muted-foreground" />
                            </span>
                        </Button>

                        {/* Dropdown menu */}
                        {isProfileOpen && (
                            <div className="absolute right-0 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-background py-2 shadow-lg ring-1 ring-border focus:outline-none">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="w-full justify-start"
                                    onClick={() => setIsProfileOpen(false)}
                                >
                                    <User className="mr-2 h-4 w-4" />
                                    Profil
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="w-full justify-start text-destructive hover:text-destructive"
                                    onClick={() => setIsProfileOpen(false)}
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Çıkış
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Theme Toggle */}
                    <ThemeToggle />
                </div>
            </div>
        </div>
    )
}

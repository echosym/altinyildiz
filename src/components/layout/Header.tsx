'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navigation = [
        { name: 'Ana Sayfa', href: '/' },
        { name: 'Hakkımızda', href: '/hakkimizda' },
        { name: 'Voleybol Okulu', href: '/voleybol-okulu' },
        { name: 'Takımlar', href: '/takimlar' },
        { name: 'Haberler', href: '/haberler' },
        { name: 'SSS', href: '/sss' },
        { name: 'İletişim', href: '/iletisim' },
    ]

    return (
        <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled
            ? 'bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60'
            : 'bg-slate-900'
            }`}>
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity cursor-pointer">
                        <div className="relative">
                            <Image
                                src="/images/logo-amblem.svg"
                                alt="Altınyıldız İstanbul Spor Kulübü"
                                width={48}
                                height={48}
                                className="w-12 h-12"
                                priority
                            />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white">
                                Altınyıldız İstanbul
                            </h1>
                            <p className="text-xs text-slate-300 font-medium">Spor Kulübü</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-sm font-semibold font-serif uppercase text-slate-300 hover:text-white transition-colors duration-200 cursor-pointer"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center space-x-3">
                        <Link href="/auth/login">
                            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md font-serif font-semibold uppercase">
                                Veli ve Öğrenci Portalı
                            </Button>
                        </Link>
                        <ThemeToggle />
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center space-x-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2"
                        >
                            {isMenuOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </Button>
                        <ThemeToggle />
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className={`md:hidden border-t transition-all duration-300 ${isScrolled
                        ? 'bg-slate-900/95 backdrop-blur'
                        : 'bg-slate-900'
                        }`}>
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="block px-3 py-2 text-base font-semibold font-serif uppercase text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors duration-200 cursor-pointer"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="pt-4 space-y-2">
                                <Link href="/auth/login">
                                    <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-md font-serif font-semibold uppercase">
                                        Veli ve Öğrenci Portalı
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}

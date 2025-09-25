'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
    LayoutDashboard,
    Users,
    BookOpen,
    Trophy,
    Newspaper,
    MessageSquare,
    Settings,
    BarChart3,
    UserCheck,
    Calendar,
    FileText,
    Shield
} from 'lucide-react'

export function AdminSidebar() {
    const pathname = usePathname()

    const navigation = [
        {
            name: 'Dashboard',
            href: '/admin',
            icon: LayoutDashboard,
        },
        {
            name: 'İçerik Yönetimi',
            href: '/admin/content',
            icon: FileText,
            children: [
                { name: 'Sayfalar', href: '/admin/content/pages' },
                { name: 'Haberler', href: '/admin/content/news' },
                { name: 'SSS', href: '/admin/content/faq' },
                { name: 'Slider', href: '/admin/content/slider' },
            ]
        },
        {
            name: 'Okul Yönetimi',
            href: '/admin/school',
            icon: BookOpen,
            children: [
                { name: 'Voleybol Okulu', href: '/admin/school/volleyball' },
                { name: 'Yaş Grupları', href: '/admin/school/age-groups' },
                { name: 'Programlar', href: '/admin/school/programs' },
                { name: 'Tesis Bilgileri', href: '/admin/school/facilities' },
            ]
        },
        {
            name: 'Takım Yönetimi',
            href: '/admin/teams',
            icon: Trophy,
            children: [
                { name: 'Takımlar', href: '/admin/teams/list' },
                { name: 'Sporcular', href: '/admin/teams/players' },
                { name: 'Antrenörler', href: '/admin/teams/coaches' },
                { name: 'Başarılar', href: '/admin/teams/achievements' },
            ]
        },
        {
            name: 'Kullanıcı Yönetimi',
            href: '/admin/users',
            icon: Users,
            children: [
                { name: 'Öğrenciler', href: '/admin/users/students' },
                { name: 'Veliler', href: '/admin/users/parents' },
                { name: 'Personel', href: '/admin/users/staff' },
                { name: 'Roller', href: '/admin/users/roles' },
            ]
        },
        {
            name: 'İletişim',
            href: '/admin/communication',
            icon: MessageSquare,
            children: [
                { name: 'Mesajlar', href: '/admin/communication/messages' },
                { name: 'İletişim Bilgileri', href: '/admin/communication/contact' },
                { name: 'Sosyal Medya', href: '/admin/communication/social' },
            ]
        },
        {
            name: 'Raporlar',
            href: '/admin/reports',
            icon: BarChart3,
            children: [
                { name: 'Genel Raporlar', href: '/admin/reports/general' },
                { name: 'Finansal Raporlar', href: '/admin/reports/financial' },
                { name: 'Sporcu Raporları', href: '/admin/reports/players' },
            ]
        },
        {
            name: 'Ayarlar',
            href: '/admin/settings',
            icon: Settings,
            children: [
                { name: 'Genel Ayarlar', href: '/admin/settings/general' },
                { name: 'Güvenlik', href: '/admin/settings/security' },
                { name: 'Yedekleme', href: '/admin/settings/backup' },
            ]
        },
    ]

    return (
        <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
            <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-slate-900 px-6 pb-4">
                {/* Logo */}
                <div className="flex h-16 shrink-0 items-center">
                    <Link href="/admin" className="flex items-center space-x-3">
                        <div className="relative">
                            <Image
                                src="/images/logo-amblem.svg"
                                alt="Altınyıldız İstanbul Spor Kulübü"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                            />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-white">Esen Admin</h1>
                            <p className="text-xs text-slate-400">Panel</p>
                        </div>
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex flex-1 flex-col">
                    <ul role="list" className="flex flex-1 flex-col gap-y-7">
                        <li>
                            <ul role="list" className="-mx-2 space-y-1">
                                {navigation.map((item) => {
                                    const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                                    const Icon = item.icon

                                    return (
                                        <li key={item.name}>
                                            <Link
                                                href={item.href}
                                                className={cn(
                                                    'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-colors',
                                                    isActive
                                                        ? 'bg-primary text-primary-foreground'
                                                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                                                )}
                                            >
                                                <Icon className="h-5 w-5 shrink-0" />
                                                {item.name}
                                            </Link>

                                            {/* Submenu */}
                                            {item.children && isActive && (
                                                <ul className="mt-2 space-y-1 ml-6">
                                                    {item.children.map((child) => {
                                                        const isChildActive = pathname === child.href
                                                        return (
                                                            <li key={child.name}>
                                                                <Link
                                                                    href={child.href}
                                                                    className={cn(
                                                                        'block rounded-md px-2 py-1 text-sm transition-colors',
                                                                        isChildActive
                                                                            ? 'text-primary bg-primary/10'
                                                                            : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                                                    )}
                                                                >
                                                                    {child.name}
                                                                </Link>
                                                            </li>
                                                        )
                                                    })}
                                                </ul>
                                            )}
                                        </li>
                                    )
                                })}
                            </ul>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}

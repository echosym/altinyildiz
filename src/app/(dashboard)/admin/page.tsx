'use client'

import {
    Users,
    BookOpen,
    Trophy,
    MessageSquare,
    BarChart3,
    TrendingUp,
    Calendar,
    FileText
} from 'lucide-react'
import { useUsers } from '@/hooks/api/useUsers'

export default function AdminDashboard() {
    const { data: users, isLoading, error } = useUsers()
    // Dinamik istatistikler
    const stats = [
        {
            name: 'Toplam Kullanıcı',
            value: users?.length || 0,
            change: '+12%',
            changeType: 'positive',
            icon: Users,
        },
        {
            name: 'Aktif Kullanıcılar',
            value: users?.filter(u => u.status === 'ACTIVE').length || 0,
            change: '+2',
            changeType: 'positive',
            icon: Trophy,
        },
        {
            name: 'Admin Kullanıcılar',
            value: users?.filter(u => u.role === 'ADMIN' || u.role === 'SUPERADMIN').length || 0,
            change: '+18%',
            changeType: 'positive',
            icon: TrendingUp,
        },
        {
            name: 'Bekleyen Kullanıcılar',
            value: users?.filter(u => u.status === 'PENDING').length || 0,
            change: '-4',
            changeType: 'negative',
            icon: MessageSquare,
        },
    ]

    const recentActivities = [
        {
            id: 1,
            type: 'registration',
            message: 'Yeni sporcu kaydı: Ayşe Yılmaz',
            time: '2 saat önce',
            icon: Users,
        },
        {
            id: 2,
            type: 'payment',
            message: 'Ödeme alındı: Mehmet Demir - 500₺',
            time: '4 saat önce',
            icon: TrendingUp,
        },
        {
            id: 3,
            type: 'message',
            message: 'Yeni mesaj: Veli sorusu',
            time: '6 saat önce',
            icon: MessageSquare,
        },
        {
            id: 4,
            type: 'training',
            message: 'Antrenman tamamlandı: U15 Takımı',
            time: '8 saat önce',
            icon: Trophy,
        },
    ]

    const quickActions = [
        {
            name: 'Yeni Sporcu Ekle',
            href: '/admin/users/students/new',
            icon: Users,
            color: 'bg-blue-500',
        },
        {
            name: 'Haber Ekle',
            href: '/admin/content/news/new',
            icon: FileText,
            color: 'bg-green-500',
        },
        {
            name: 'Antrenman Planla',
            href: '/admin/school/training/new',
            icon: Calendar,
            color: 'bg-purple-500',
        },
        {
            name: 'Rapor Görüntüle',
            href: '/admin/reports/general',
            icon: BarChart3,
            color: 'bg-orange-500',
        },
    ]

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Altınyıldız İstanbul Spor Kulübü yönetim paneline hoş geldiniz.
                    </p>
                </div>
                <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-muted-foreground">Yükleniyor...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Altınyıldız İstanbul Spor Kulübü yönetim paneline hoş geldiniz.
                    </p>
                </div>
                <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                        <p className="text-destructive">Veriler yüklenirken hata oluştu</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
                <p className="text-muted-foreground">
                    Altınyıldız İstanbul Spor Kulübü yönetim paneline hoş geldiniz.
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon
                    return (
                        <div
                            key={stat.name}
                            className="relative overflow-hidden rounded-lg bg-card px-4 py-5 shadow border border-border"
                        >
                            <dt>
                                <div className="absolute rounded-md bg-primary p-3">
                                    <Icon className="h-6 w-6 text-primary-foreground" />
                                </div>
                                <p className="ml-16 truncate text-sm font-medium text-muted-foreground">
                                    {stat.name}
                                </p>
                            </dt>
                            <dd className="ml-16 flex items-baseline">
                                <p className="text-2xl font-semibold text-foreground">
                                    {stat.value}
                                </p>
                                <p
                                    className={`ml-2 flex items-baseline text-sm font-semibold ${stat.changeType === 'positive'
                                        ? 'text-green-600'
                                        : 'text-red-600'
                                        }`}
                                >
                                    {stat.change}
                                </p>
                            </dd>
                        </div>
                    )
                })}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Recent Activities */}
                <div className="bg-card rounded-lg border border-border p-6">
                    <h3 className="text-lg font-medium text-foreground mb-4">
                        Son Aktiviteler
                    </h3>
                    <div className="space-y-4">
                        {recentActivities.map((activity) => {
                            const Icon = activity.icon
                            return (
                                <div key={activity.id} className="flex items-start space-x-3">
                                    <div className="flex-shrink-0">
                                        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                                            <Icon className="h-4 w-4 text-muted-foreground" />
                                        </div>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm text-foreground">{activity.message}</p>
                                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-card rounded-lg border border-border p-6">
                    <h3 className="text-lg font-medium text-foreground mb-4">
                        Hızlı İşlemler
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        {quickActions.map((action) => {
                            const Icon = action.icon
                            return (
                                <a
                                    key={action.name}
                                    href={action.href}
                                    className="group relative overflow-hidden rounded-lg border border-border p-4 hover:bg-muted transition-colors"
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className={`h-8 w-8 rounded-lg ${action.color} flex items-center justify-center`}>
                                            <Icon className="h-4 w-4 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-foreground group-hover:text-primary">
                                                {action.name}
                                            </p>
                                        </div>
                                    </div>
                                </a>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

'use client'

import { useState } from 'react'
import { useUsers, useDeleteUser } from '@/hooks/api/useUsers'
import { Button } from '@/components/ui/button'
import {
    Plus,
    Search,
    Filter,
    MoreHorizontal,
    Edit,
    Trash2,
    UserCheck,
    UserX
} from 'lucide-react'
import type { User, UserRole, UserStatus } from '@prisma/client'

export default function UsersPage() {
    const { data: users, isLoading, error } = useUsers()
    const deleteUserMutation = useDeleteUser()
    const [searchTerm, setSearchTerm] = useState('')
    const [roleFilter, setRoleFilter] = useState<UserRole | 'ALL'>('ALL')
    const [statusFilter, setStatusFilter] = useState<UserStatus | 'ALL'>('ALL')

    // Filtreleme
    const filteredUsers = users?.filter(user => {
        const matchesSearch = user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.fullName?.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesRole = roleFilter === 'ALL' || user.role === roleFilter
        const matchesStatus = statusFilter === 'ALL' || user.status === statusFilter

        return matchesSearch && matchesRole && matchesStatus
    }) || []

    const handleDeleteUser = async (id: string) => {
        if (confirm('Bu kullanıcıyı silmek istediğinizden emin misiniz?')) {
            try {
                await deleteUserMutation.mutateAsync(id)
            } catch (error) {
                console.error('Delete error:', error)
            }
        }
    }

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-muted-foreground">Kullanıcılar yükleniyor...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="space-y-6">
                <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                        <p className="text-destructive">Kullanıcılar yüklenirken hata oluştu</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Kullanıcı Yönetimi</h1>
                    <p className="text-muted-foreground">
                        Sistem kullanıcılarını yönetin ve düzenleyin.
                    </p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Plus className="w-4 h-4 mr-2" />
                    Yeni Kullanıcı
                </Button>
            </div>

            {/* Filters */}
            <div className="bg-card p-4 rounded-lg border border-border">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Email veya ad ile ara..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                        />
                    </div>

                    {/* Role Filter */}
                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value as UserRole | 'ALL')}
                        className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    >
                        <option value="ALL">Tüm Roller</option>
                        <option value="SUPERADMIN">Superadmin</option>
                        <option value="ADMIN">Admin</option>
                        <option value="COACH">Antrenör</option>
                        <option value="PARENT">Veli</option>
                        <option value="STUDENT">Öğrenci</option>
                    </select>

                    {/* Status Filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as UserStatus | 'ALL')}
                        className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    >
                        <option value="ALL">Tüm Durumlar</option>
                        <option value="ACTIVE">Aktif</option>
                        <option value="INACTIVE">Pasif</option>
                        <option value="PENDING">Beklemede</option>
                        <option value="SUSPENDED">Askıda</option>
                    </select>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-card rounded-lg border border-border">
                <div className="p-6">
                    <h2 className="text-lg font-semibold text-card-foreground mb-4">
                        Kullanıcılar ({filteredUsers.length})
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="text-left py-3 text-sm font-medium text-muted-foreground">
                                        Kullanıcı
                                    </th>
                                    <th className="text-left py-3 text-sm font-medium text-muted-foreground">
                                        Rol
                                    </th>
                                    <th className="text-left py-3 text-sm font-medium text-muted-foreground">
                                        Durum
                                    </th>
                                    <th className="text-left py-3 text-sm font-medium text-muted-foreground">
                                        Kayıt Tarihi
                                    </th>
                                    <th className="text-right py-3 text-sm font-medium text-muted-foreground">
                                        İşlemler
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.map((user) => (
                                    <tr key={user.id} className="border-b border-border hover:bg-muted/50">
                                        <td className="py-3">
                                            <div>
                                                <div className="font-medium text-foreground">{user.fullName || 'Ad belirtilmemiş'}</div>
                                                <div className="text-sm text-muted-foreground">{user.email}</div>
                                            </div>
                                        </td>
                                        <td className="py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.role === 'SUPERADMIN'
                                                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                    : user.role === 'ADMIN'
                                                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                                        : user.role === 'COACH'
                                                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.status === 'ACTIVE'
                                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                    : user.status === 'PENDING'
                                                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                                        : user.status === 'SUSPENDED'
                                                            ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                                }`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="py-3 text-sm text-muted-foreground">
                                            {new Date(user.createdAt).toLocaleDateString('tr-TR')}
                                        </td>
                                        <td className="py-3 text-right">
                                            <div className="flex items-center justify-end space-x-2">
                                                <Button variant="ghost" size="sm">
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDeleteUser(user.id)}
                                                    disabled={deleteUserMutation.isPending}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

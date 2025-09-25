'use client'

import { useState } from 'react'

export default function TestPage() {
    const [users, setUsers] = useState<any[]>([])
    const [loading, setLoading] = useState(false)

    const fetchUsers = async () => {
        setLoading(true)
        try {
            const response = await fetch('/api/test/users')
            const data = await response.json()
            setUsers(data.users || [])
        } catch (error) {
            console.error('Error fetching users:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">Test Sayfası</h1>

            <button
                onClick={fetchUsers}
                disabled={loading}
                className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
            >
                {loading ? 'Yükleniyor...' : 'Kullanıcıları Getir'}
            </button>

            <div className="space-y-4">
                <h2 className="text-xl font-semibold">Kullanıcılar ({users.length})</h2>
                {users.map((user) => (
                    <div key={user.id} className="border p-4 rounded">
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Ad:</strong> {user.fullName || 'Belirtilmemiş'}</p>
                        <p><strong>Rol:</strong> {user.role}</p>
                        <p><strong>Durum:</strong> {user.status}</p>
                        <p><strong>Kayıt:</strong> {new Date(user.createdAt).toLocaleString('tr-TR')}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

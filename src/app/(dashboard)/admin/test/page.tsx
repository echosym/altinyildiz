import { prisma } from '@/lib/prisma'

export default async function AdminTestPage() {
    // Test için kullanıcıları getir
    const users = await prisma.user.findMany({
        select: {
            id: true,
            email: true,
            fullName: true,
            role: true,
            status: true,
            createdAt: true,
        },
        orderBy: {
            createdAt: 'desc',
        },
    })

    const stats = await prisma.user.groupBy({
        by: ['role'],
        _count: {
            role: true,
        },
    })

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-foreground">Admin Test Sayfası</h1>
                <p className="text-muted-foreground">
                    Prisma ORM ve database bağlantısını test ediyoruz.
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <div key={stat.role} className="bg-card p-4 rounded-lg border border-border">
                        <h3 className="font-semibold text-card-foreground">{stat.role}</h3>
                        <p className="text-2xl font-bold text-primary">{stat._count.role}</p>
                    </div>
                ))}
            </div>

            {/* Users Table */}
            <div className="bg-card rounded-lg border border-border">
                <div className="p-6">
                    <h2 className="text-lg font-semibold text-card-foreground mb-4">
                        Kullanıcılar ({users.length})
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="text-left py-2 text-sm font-medium text-muted-foreground">
                                        Email
                                    </th>
                                    <th className="text-left py-2 text-sm font-medium text-muted-foreground">
                                        Ad
                                    </th>
                                    <th className="text-left py-2 text-sm font-medium text-muted-foreground">
                                        Rol
                                    </th>
                                    <th className="text-left py-2 text-sm font-medium text-muted-foreground">
                                        Durum
                                    </th>
                                    <th className="text-left py-2 text-sm font-medium text-muted-foreground">
                                        Kayıt Tarihi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id} className="border-b border-border">
                                        <td className="py-2 text-sm text-foreground">{user.email}</td>
                                        <td className="py-2 text-sm text-foreground">{user.fullName || '-'}</td>
                                        <td className="py-2 text-sm">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.role === 'SUPERADMIN'
                                                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                    : user.role === 'ADMIN'
                                                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                                        : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="py-2 text-sm">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.status === 'ACTIVE'
                                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                    : user.status === 'PENDING'
                                                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                                        : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                                }`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="py-2 text-sm text-muted-foreground">
                                            {new Date(user.createdAt).toLocaleDateString('tr-TR')}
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

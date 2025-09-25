import { AuthGuard } from '@/components/auth/AuthGuard'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'

function DashboardContent() {
    const { user, signOut } = useAuth()

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <header className="bg-white dark:bg-gray-800 shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                Dashboard
                            </h1>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Hoş geldiniz, {user?.email}
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <ThemeToggle />
                            <Button onClick={signOut} variant="outline">
                                Çıkış Yap
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="border-4 border-dashed border-gray-200 dark:border-gray-700 rounded-lg h-96 flex items-center justify-center">
                        <div className="text-center">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                Dashboard İçeriği
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                Burada dashboard içeriğiniz olacak
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default function DashboardPage() {
    return (
        <AuthGuard>
            <DashboardContent />
        </AuthGuard>
    )
}

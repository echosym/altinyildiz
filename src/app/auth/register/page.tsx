import { RegisterForm } from '@/components/auth/RegisterForm'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import Link from 'next/link'

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
            <div className="max-w-md w-full space-y-8 p-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
                            Kayıt Ol
                        </h2>
                        <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                            Yeni hesap oluşturun
                        </p>
                    </div>
                    <ThemeToggle />
                </div>

                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow">
                    <RegisterForm />

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Zaten hesabınız var mı?{' '}
                            <Link
                                href="/auth/login"
                                className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400"
                            >
                                Giriş yapın
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

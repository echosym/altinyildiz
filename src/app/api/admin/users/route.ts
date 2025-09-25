import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import type { UserRole } from '@prisma/client'

export async function GET(request: NextRequest) {
    try {
        // Admin yetkisi kontrolü (middleware'de yapılacak)
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                fullName: true,
                role: true,
                status: true,
                phone: true,
                address: true,
                birthDate: true,
                createdAt: true,
                updatedAt: true,
                // Şifreyi dahil etme
            },
            orderBy: {
                createdAt: 'desc',
            },
        })

        return NextResponse.json(users)
    } catch (error) {
        console.error('Users fetch error:', error)
        return NextResponse.json(
            { error: 'Kullanıcılar yüklenemedi' },
            { status: 500 }
        )
    }
}

export async function POST(request: NextRequest) {
    try {
        const { email, password, fullName, role, phone } = await request.json()

        if (!email || !password || !role) {
            return NextResponse.json(
                { error: 'Email, şifre ve rol gerekli' },
                { status: 400 }
            )
        }

        // Email formatını kontrol et
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Geçersiz email formatı' },
                { status: 400 }
            )
        }

        // Email zaten kullanılıyor mu kontrol et
        const existingUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return NextResponse.json(
                { error: 'Bu email adresi zaten kullanılıyor' },
                { status: 409 }
            )
        }

        // Şifreyi hashle
        const hashedPassword = await bcrypt.hash(password, 12)

        // Kullanıcıyı oluştur
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                fullName,
                role: role as UserRole,
                phone,
                status: 'ACTIVE', // Admin tarafından oluşturulan kullanıcılar aktif
            },
        })

        // Kullanıcı profili oluştur
        await prisma.userProfile.create({
            data: {
                userId: user.id,
                preferences: {
                    theme: 'light',
                    language: 'tr',
                    notifications: true,
                },
                settings: {
                    dashboard: {
                        widgets: ['stats', 'recent-activities'],
                    },
                },
            },
        })

        // Şifreyi response'dan çıkar
        const { password: _, ...userWithoutPassword } = user

        return NextResponse.json(userWithoutPassword, { status: 201 })
    } catch (error) {
        console.error('User creation error:', error)
        return NextResponse.json(
            { error: 'Kullanıcı oluşturulamadı' },
            { status: 500 }
        )
    }
}

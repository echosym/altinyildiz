import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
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

        return NextResponse.json({
            users,
            count: users.length,
        })
    } catch (error) {
        console.error('Test users error:', error)
        return NextResponse.json(
            { error: 'Kullanıcılar yüklenemedi' },
            { status: 500 }
        )
    }
}

import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    console.log('Login attempt:', { email, passwordLength: password?.length })

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email ve şifre gerekli' },
        { status: 400 }
      )
    }

    // Kullanıcıyı bul
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        profile: true,
      },
    })

    console.log('User found:', user ? { id: user.id, email: user.email, role: user.role, status: user.status } : 'No user found')

    if (!user) {
      return NextResponse.json(
        { error: 'Geçersiz email veya şifre' },
        { status: 401 }
      )
    }

    // Şifreyi kontrol et
    const isValidPassword = await bcrypt.compare(password, user.password)

    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Geçersiz email veya şifre' },
        { status: 401 }
      )
    }

    // Kullanıcı aktif mi kontrol et
    if (user.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Hesabınız aktif değil' },
        { status: 403 }
      )
    }

    // Şifreyi response'dan çıkar
    const { password: _, ...userWithoutPassword } = user

    // Aktivite kaydet
    await prisma.userActivity.create({
      data: {
        userId: user.id,
        action: 'LOGIN',
        details: {
          email: user.email,
          role: user.role,
        },
        ipAddress: request.ip || request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    })

    return NextResponse.json({
      user: userWithoutPassword,
      message: 'Giriş başarılı',
    })
  } catch (error) {
    console.error('Sign in error:', error)
    return NextResponse.json(
      { error: 'Sunucu hatası' },
      { status: 500 }
    )
  }
}

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Admin paneli rotaları
  if (pathname.startsWith('/admin')) {
    // Admin paneli için authentication kontrolü
    const authStorage = request.cookies.get('auth-storage')
    
    if (!authStorage) {
      // Eğer auth storage yoksa login sayfasına yönlendir
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    try {
      const authData = JSON.parse(authStorage.value)
      const user = authData.state?.user

      if (!user) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }

      // Superadmin ve Admin rolleri admin paneline erişebilir
      if (user.role !== 'SUPERADMIN' && user.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }

      // Kullanıcı aktif mi kontrol et
      if (user.status !== 'ACTIVE') {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }

    } catch (error) {
      console.error('Auth middleware error:', error)
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  // Dashboard rotaları (genel kullanıcılar için)
  if (pathname.startsWith('/dashboard')) {
    const authStorage = request.cookies.get('auth-storage')
    
    if (!authStorage) {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    try {
      const authData = JSON.parse(authStorage.value)
      const user = authData.state?.user

      if (!user) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }

      // Kullanıcı aktif mi kontrol et
      if (user.status !== 'ACTIVE') {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }

    } catch (error) {
      console.error('Auth middleware error:', error)
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/dashboard/:path*',
  ],
}
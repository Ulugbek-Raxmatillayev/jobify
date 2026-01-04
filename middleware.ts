import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Protected routes that require authentication
const protectedRoutes = [
  '/dashboard',
  '/workers',
  '/profile',
  '/ai-tutor',
  '/laws',
  '/worker',
  '/admin',
]

// Role-based route access
const roleRoutes: Record<string, string[]> = {
  USER: ['/dashboard', '/workers', '/profile', '/ai-tutor', '/laws'],
  WORKER: ['/worker/dashboard', '/worker/requests', '/worker/videos', '/worker/profile'],
  ADMIN: ['/admin/dashboard', '/admin/users', '/admin/workers', '/admin/requests'],
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if route is protected
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route))

  if (isProtected) {
    // Get token from cookies or headers
    const token = request.cookies.get('accessToken')?.value || 
                  request.headers.get('authorization')?.replace('Bearer ', '')

    // If no token, redirect to login (except for public pages)
    if (!token && !pathname.startsWith('/login') && !pathname.startsWith('/register')) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}


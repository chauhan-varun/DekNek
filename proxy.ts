import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'

const protectedRoutes = ['/dashboard', '/upload', '/profile']
const publicRoutes = ['/login', '/signup', '/']

export default async function proxy(req: NextRequest) {
  const session = await auth()
  const path = req.nextUrl.pathname
  
  const isProtectedRoute = protectedRoutes.some(route => path.startsWith(route))
  const isPublicOnlyRoute = ['/login', '/signup'].some(route => path.startsWith(route))

  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL('/login', req.nextUrl))
  }

  if (isPublicOnlyRoute && session) {
    return NextResponse.redirect(new URL('/dashboard', req.nextUrl))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}

import { NextRequest, NextResponse } from 'next/server'

const PUBLIC_PATHS = ['/login', '/register']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Ignorer les assets statiques
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // Lire les tokens dans les cookies (pour SSR) ou header
  // Note : avec localStorage, la protection est côté client.
  // Le middleware vérifie un cookie optionnel posé lors du login.
  const sessionCookie = request.cookies.get('auth_session')
  const isAuthenticated = !!sessionCookie?.value

  const isPublicPath = PUBLIC_PATHS.some((p) => pathname.startsWith(p))

  // Redirige vers login si non authentifié sur une route protégée
  if (!isAuthenticated && !isPublicPath) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('next', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Redirige vers l'app si déjà connecté et sur /login ou /register
  if (isAuthenticated && isPublicPath) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Protection des routes admin — rôle vérifié côté client aussi
  if (pathname.startsWith('/admin')) {
    const role = request.cookies.get('auth_role')?.value
    if (role !== 'SUPERADMIN') {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}

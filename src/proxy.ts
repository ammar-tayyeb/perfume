
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createProxy } from 'next-i18next/proxy' // ✅ نفس import الأصلي
import { decodeJwt } from 'jose'
import i18nConfig from 'i18n.config'

const i18nMiddleware = createProxy(i18nConfig) // ✅ نفس اللي كان عندك

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get('payload-token')?.value
    

    
    if (token) {
      try {
        const decoded = decodeJwt(token)
        if (decoded.role !== 'admin') {

          return NextResponse.redirect(new URL('/', request.url))
       


        }
      } catch {
        return NextResponse.redirect(new URL('/', request.url))
      }
    }

    return NextResponse.next()
  }


  return i18nMiddleware(request)
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|assets|favicon.ico|sw.js|site.webmanifest).*)'],
}
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ADMIN_COOKIE_NAME, ADMIN_SECRET_TOKEN } from '@/lib/auth-constants';

const NO_STORE_HEADERS = 'no-store, no-cache, must-revalidate, proxy-revalidate';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const isAuthed = sessionToken === ADMIN_SECRET_TOKEN;

  if (pathname === '/admin/login' || pathname.startsWith('/admin/login/')) {
    const response = NextResponse.next();
    response.headers.set('Cache-Control', NO_STORE_HEADERS);
    return response;
  }

  if (!isAuthed) {
    const loginUrl = new URL('/admin/login', request.url);
    const response = NextResponse.redirect(loginUrl);
    response.headers.set('Cache-Control', NO_STORE_HEADERS);
    return response;
  }

  const response = NextResponse.next();
  response.headers.set('Cache-Control', NO_STORE_HEADERS);
  return response;
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};

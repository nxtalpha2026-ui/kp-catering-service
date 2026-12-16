import { NextResponse } from 'next/server';
import { verifyCredentials, ADMIN_COOKIE_NAME, ADMIN_SECRET_TOKEN } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    if (!verifyCredentials(username, password)) {
      return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
    }

    const response = NextResponse.json({
      success: true,
      user: { username: 'admin', role: 'admin' },
    });

    response.cookies.set(ADMIN_COOKIE_NAME, ADMIN_SECRET_TOKEN, {
      httpOnly: true,
      secure: false, // Allow cookies on localhost and HTTP
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}

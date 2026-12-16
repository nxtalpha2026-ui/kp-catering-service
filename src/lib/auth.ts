import { cookies } from 'next/headers';

const ADMIN_COOKIE_NAME = 'kp_admin_session';
const ADMIN_SECRET_TOKEN = 'kp_catering_secret_admin_token_2026';

export const ADMIN_CREDENTIALS = {
  username: process.env.ADMIN_USERNAME || 'admin@kamalapriya.com',
  password: process.env.ADMIN_PASSWORD || 'kpcatering2026!',
};

export function verifyCredentials(user: string, pass: string): boolean {
  return (
    (user === ADMIN_CREDENTIALS.username || user === 'admin') &&
    pass === ADMIN_CREDENTIALS.password
  );
}

export async function isAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    return token === ADMIN_SECRET_TOKEN;
  } catch {
    return false;
  }
}

export { ADMIN_COOKIE_NAME, ADMIN_SECRET_TOKEN };

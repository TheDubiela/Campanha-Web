import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { apiOrNull, SESSION_COOKIE, sessionToken } from './api';
import type { Me } from './types';

/** Conta logada (uma consulta por requisição). Token expirado ou revogado vale como visitante. */
export const currentUser = cache(async (): Promise<Me | null> => {
  if (!(await sessionToken())) return null;
  return apiOrNull<Me>('/v1/me');
});

export async function saveSession(token: string) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 3600,
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

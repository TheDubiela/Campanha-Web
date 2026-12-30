import 'server-only';
import { cookies, headers } from 'next/headers';

/**
 * Toda conversa com a API acontece no servidor do site. O navegador nunca vê o endereço
 * da API nem o token: ele fica num cookie httpOnly que o JavaScript da página não lê.
 */
export const SESSION_COOKIE = 'sessao';

export function apiUrl(path: string) {
  const base = process.env.API_URL;
  if (!base) throw new Error('Defina API_URL nas variáveis de ambiente do site.');
  return base.replace(/\/$/, '') + path;
}

export async function sessionToken() {
  return (await cookies()).get(SESSION_COOKIE)?.value ?? null;
}

export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

/** IP do visitante (a Vercel preenche estes cabeçalhos), para a API limitar tentativas por pessoa. */
async function proxyHeaders(): Promise<Record<string, string>> {
  const secret = process.env.SITE_PROXY_SECRET;
  if (!secret) return {};
  const h = await headers();
  const ip = h.get('x-real-ip') ?? h.get('x-forwarded-for')?.split(',')[0]?.trim();
  return ip ? { 'x-site-proxy': secret, 'x-client-ip': ip.slice(0, 64) } : {};
}

type Opts = { method?: string; body?: unknown; token?: string | null; anon?: boolean };

export async function api<T>(path: string, opts: Opts = {}): Promise<T> {
  const token = opts.anon ? null : opts.token === undefined ? await sessionToken() : opts.token;
  const res = await fetch(apiUrl(path), {
    method: opts.method ?? (opts.body ? 'POST' : 'GET'),
    headers: {
      ...(await proxyHeaders()),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...(opts.body ? { 'content-type': 'application/json' } : {}),
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    cache: 'no-store',
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, (data as { error?: string }).error ?? 'erro na API');
  return data as T;
}

/** Igual a api(), mas devolve null em vez de erro quando o documento não existe ou é restrito. */
export async function apiOrNull<T>(path: string, opts?: Opts): Promise<T | null> {
  try {
    return await api<T>(path, opts);
  } catch (e) {
    if (e instanceof ApiError && (e.status === 404 || e.status === 401)) return null;
    throw e;
  }
}

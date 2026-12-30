import { apiUrl, sessionToken } from '@/lib/api';

/** Repassa a imagem da API com o login de quem pede; imagens restritas só saem para quem pode ver. */
export async function GET(_req: Request, ctx: { params: Promise<{ sha: string }> }) {
  const { sha } = await ctx.params;
  if (!/^[a-f0-9]{64}$/.test(sha)) return new Response('não encontrado', { status: 404 });
  const token = await sessionToken();
  const res = await fetch(apiUrl(`/v1/images/${sha}`), {
    headers: token ? { authorization: `Bearer ${token}` } : {},
    cache: 'no-store',
  });
  if (!res.ok) return new Response('não encontrado', { status: 404 });
  return new Response(res.body, {
    headers: {
      'content-type': res.headers.get('content-type') ?? 'image/webp',
      'cache-control': res.headers.get('cache-control') ?? 'private, max-age=3600',
      'x-content-type-options': 'nosniff',
      ...(token ? { vary: 'Cookie' } : {}),
    },
  });
}

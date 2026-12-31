'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { api, ApiError } from '@/lib/api';
import { clearSession, currentUser, saveSession } from '@/lib/session';

export type FormState = { error?: string; ok?: string } | undefined;

const field = (f: FormData, k: string) => String(f.get(k) ?? '').slice(0, 300);
const message = (e: unknown) => (e instanceof ApiError ? e.message : 'Não foi possível falar com o servidor. Tente de novo.');
/** Só aceita voltar para um caminho do próprio site. */
const safeNext = (v: string) => (/^\/(?!\/)[\w\-./%?=&]*$/.test(v) ? v : '/');

export async function login(_: FormState, f: FormData): Promise<FormState> {
  let token: string;
  try {
    ({ token } = await api<{ token: string }>('/v1/auth/login', { body: { username: field(f, 'username'), password: field(f, 'password') }, anon: true }));
  } catch (e) {
    return { error: message(e) };
  }
  await saveSession(token);
  redirect(safeNext(field(f, 'next')));
}

export async function logout() {
  await clearSession();
  redirect('/');
}

export async function inspectInvite(token: string) {
  try {
    return await api<{ valid: true; foundryUser: string }>('/v1/auth/invite/inspect', { body: { token }, anon: true });
  } catch (e) {
    return { valid: false as const, error: message(e) };
  }
}

export async function acceptInvite(_: FormState, f: FormData): Promise<FormState> {
  if (field(f, 'password') !== field(f, 'confirm')) return { error: 'As senhas não são iguais.' };
  let token: string;
  try {
    ({ token } = await api<{ token: string }>('/v1/auth/invite/accept', {
      body: { token: field(f, 'token'), username: field(f, 'username'), password: field(f, 'password') },
      anon: true,
    }));
  } catch (e) {
    return { error: message(e) };
  }
  await saveSession(token);
  redirect('/conta?bemvindo=1');
}

export async function changePassword(_: FormState, f: FormData): Promise<FormState> {
  if (field(f, 'next') !== field(f, 'confirm')) return { error: 'As senhas novas não são iguais.' };
  try {
    const { token } = await api<{ token: string }>('/v1/me/password', { body: { current: field(f, 'current'), next: field(f, 'next') } });
    await saveSession(token);
    return { ok: 'Senha trocada. Os outros aparelhos onde você estava logado foram desconectados.' };
  } catch (e) {
    return { error: message(e) };
  }
}

async function requireGm() {
  if ((await currentUser())?.role !== 'gm') throw new Error('só o mestre');
}

export async function createInvite(_: FormState, f: FormData): Promise<FormState> {
  await requireGm();
  try {
    const r = await api<{ player: string; url: string; expiresAt: string }>('/v1/admin/invites', { body: { foundryUserId: field(f, 'foundryUserId'), days: 7 } });
    return { ok: r.url };
  } catch (e) {
    return { error: message(e) };
  }
}

export async function revokeAccount(f: FormData) {
  await requireGm();
  await api(`/v1/admin/accounts/${encodeURIComponent(field(f, 'id'))}/revoke`, { method: 'POST', body: {} });
  revalidatePath('/mestre');
}

const DOC = /^(?:JournalEntry\.[A-Za-z0-9]{16}\.JournalEntryPage|Actor)\.[A-Za-z0-9]{16}$/;
const UUID = /^[0-9a-f-]{36}$/;
const refresh = () => revalidatePath('/doc/[id]', 'page');
/** Texto do comentário; o limite de verdade é da API, este só evita mandar um arquivo inteiro. */
const commentText = (f: FormData) => String(f.get('text') ?? '').replace(/\r\n/g, '\n').slice(0, 5000);

export async function addComment(_: FormState, f: FormData): Promise<FormState> {
  const doc = field(f, 'doc');
  if (!DOC.test(doc)) return { error: 'Página inválida.' };
  try {
    await api(`/v1/docs/${encodeURIComponent(doc)}/comments`, { body: { text: commentText(f) } });
  } catch (e) {
    return { error: e instanceof ApiError && e.status === 401 ? 'Sua sessão terminou. Entre de novo para comentar.' : message(e) };
  }
  refresh();
  return { ok: String(Date.now()) };
}

export async function editComment(_: FormState, f: FormData): Promise<FormState> {
  const id = field(f, 'id');
  if (!UUID.test(id)) return { error: 'Comentário inválido.' };
  try {
    await api(`/v1/comments/${id}`, { method: 'PATCH', body: { text: commentText(f) } });
  } catch (e) {
    return { error: message(e) };
  }
  refresh();
  return { ok: String(Date.now()) };
}

export async function deleteComment(id: string): Promise<FormState> {
  if (!UUID.test(id)) return { error: 'Comentário inválido.' };
  try {
    await api(`/v1/comments/${id}`, { method: 'DELETE' });
  } catch (e) {
    return { error: message(e) };
  }
  refresh();
  return { ok: '1' };
}

export async function saveJoinUrl(_: FormState, f: FormData): Promise<FormState> {
  await requireGm();
  try {
    await api('/v1/settings', { method: 'PUT', body: { characterJoinUrl: field(f, 'url').trim() } });
    return { ok: 'Link salvo.' };
  } catch (e) {
    return { error: message(e) };
  }
}

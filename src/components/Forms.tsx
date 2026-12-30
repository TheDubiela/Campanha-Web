'use client';

import { useActionState, useEffect, useState } from 'react';
import { acceptInvite, changePassword, createInvite, inspectInvite, login, saveJoinUrl, type FormState } from '@/app/actions';

function Status({ s }: { s: FormState }) {
  if (s?.error) return <p className="err" role="alert">{s.error}</p>;
  if (s?.ok) return <p className="ok" role="status">{s.ok}</p>;
  return null;
}

export function LoginForm({ next }: { next: string }) {
  const [s, act, busy] = useActionState(login, undefined);
  return (
    <form className="stack" action={act}>
      <input type="hidden" name="next" value={next} />
      <label>Usuário<input name="username" autoComplete="username" required autoCapitalize="none" /></label>
      <label>Senha<input name="password" type="password" autoComplete="current-password" required /></label>
      <Status s={s} />
      <button disabled={busy}>{busy ? 'Entrando...' : 'Entrar'}</button>
    </form>
  );
}

/** O token vem depois do # no link, que o navegador não envia a nenhum servidor nem grava em logs. */
export function InviteForm() {
  const [token, setToken] = useState<string | null>(null);
  const [info, setInfo] = useState<{ valid: boolean; foundryUser?: string; error?: string } | null>(null);
  const [s, act, busy] = useActionState(acceptInvite, undefined);
  useEffect(() => {
    const t = window.location.hash.slice(1);
    setToken(t);
    if (t) {
      history.replaceState(null, '', '/convite');
      inspectInvite(t).then(setInfo);
    }
  }, []);

  if (token === null) return null;
  if (!token) return <p className="err">Abra o link completo que o mestre enviou.</p>;
  if (!info) return <p className="muted">Conferindo o convite...</p>;
  if (!info.valid) return <p className="err">{info.error ?? 'Convite inválido ou expirado. Peça um novo ao mestre.'}</p>;
  return (
    <>
      <p>Convite para <b>{info.foundryUser}</b>. Escolha como vai entrar no site.</p>
      <form className="stack" action={act}>
        <input type="hidden" name="token" value={token} />
        <label>Nome de usuário<input name="username" autoComplete="username" required minLength={3} maxLength={32} pattern="[A-Za-z0-9_.\-]{3,32}" title="letras, números, ponto, hífen ou _ (sem espaço nem acento)" autoCapitalize="none" /></label>
        <p className="muted" style={{ margin: '-0.5rem 0 0', fontSize: '0.85rem' }}>Maiúsculas viram minúsculas: Dubiela entra como dubiela.</p>
        <label>Senha (mínimo 10 caracteres)<input name="password" type="password" autoComplete="new-password" required minLength={10} /></label>
        <label>Repita a senha<input name="confirm" type="password" autoComplete="new-password" required minLength={10} /></label>
        <Status s={s} />
        <button disabled={busy}>{busy ? 'Criando...' : 'Criar conta'}</button>
      </form>
    </>
  );
}

export function PasswordForm() {
  const [s, act, busy] = useActionState(changePassword, undefined);
  return (
    <form className="stack" action={act}>
      <label>Senha atual<input name="current" type="password" autoComplete="current-password" required /></label>
      <label>Senha nova (mínimo 10)<input name="next" type="password" autoComplete="new-password" required minLength={10} /></label>
      <label>Repita a senha nova<input name="confirm" type="password" autoComplete="new-password" required minLength={10} /></label>
      <Status s={s} />
      <button disabled={busy}>Trocar senha</button>
    </form>
  );
}

export function InviteButton({ foundryUserId, label }: { foundryUserId: string; label: string }) {
  const [s, act, busy] = useActionState(createInvite, undefined);
  const [copied, setCopied] = useState(false);
  return (
    <form action={act} style={{ display: 'grid', gap: '0.4rem' }}>
      <input type="hidden" name="foundryUserId" value={foundryUserId} />
      <button className="ghost" disabled={busy}>{busy ? 'Gerando...' : label}</button>
      {s?.ok && (
        <span className="ok">
          {s.ok}{' '}
          <button type="button" className="ghost" onClick={() => navigator.clipboard?.writeText(s.ok!).then(() => setCopied(true))}>
            {copied ? 'copiado' : 'copiar'}
          </button>
        </span>
      )}
      {s?.error && <span className="err">{s.error}</span>}
    </form>
  );
}

export function JoinUrlForm({ current }: { current: string }) {
  const [s, act, busy] = useActionState(saveJoinUrl, undefined);
  const [v, setV] = useState(current);
  return (
    <form action={act} className="stack" style={{ maxWidth: 560 }}>
      <label>Link de convite da campanha no D&amp;D Beyond
        <input name="url" type="url" value={v} onChange={(e) => setV(e.target.value)} placeholder="https://www.dndbeyond.com/campaigns/join/..." />
      </label>
      <Status s={s} />
      <span><button disabled={busy}>{busy ? 'Salvando...' : 'Salvar'}</button></span>
    </form>
  );
}

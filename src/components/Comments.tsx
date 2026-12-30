'use client';

import Link from 'next/link';
import { useActionState, useState, useTransition } from 'react';
import { addComment, deleteComment, editComment } from '@/app/actions';
import type { Comment } from '@/lib/types';

type Item = Comment & { when: string };
const MAX = 2000;

function Field({ initial = '', label }: { initial?: string; label: string }) {
  const [v, setV] = useState(initial);
  return (
    <>
      <textarea name="text" value={v} onChange={(e) => setV(e.target.value)} maxLength={MAX} required rows={3} aria-label={label} placeholder={label} />
      {v.length > MAX - 300 && <small className="muted">{MAX - v.length} caracteres restantes</small>}
    </>
  );
}

function NewComment({ doc, me }: { doc: string; me: string }) {
  const [s, act, busy] = useActionState(addComment, undefined);
  return (
    <form action={act} className="cm-form">
      <input type="hidden" name="doc" value={doc} />
      {/* A chave muda a cada envio que deu certo, e o campo volta vazio; com erro, o texto fica. */}
      <Field key={s?.ok ?? 'novo'} label={`Comentar como ${me}`} />
      {s?.error && <p className="err" role="alert">{s.error}</p>}
      <button disabled={busy}>{busy ? 'Enviando...' : 'Comentar'}</button>
    </form>
  );
}

function EditForm({ c, close }: { c: Item; close: () => void }) {
  const [s, act, busy] = useActionState(async (prev: Awaited<ReturnType<typeof editComment>>, f: FormData) => {
    const r = await editComment(prev, f);
    if (r?.ok) close();
    return r;
  }, undefined);
  return (
    <form action={act} className="cm-form">
      <input type="hidden" name="id" value={c.id} />
      <Field initial={c.text} label="Editar comentário" />
      {s?.error && <p className="err" role="alert">{s.error}</p>}
      <span className="cm-row"><button disabled={busy}>Salvar</button><button type="button" className="ghost" onClick={close}>Cancelar</button></span>
    </form>
  );
}

function One({ c }: { c: Item }) {
  const [mode, setMode] = useState<'view' | 'edit' | 'confirm'>('view');
  const [error, setError] = useState('');
  const [busy, start] = useTransition();
  const remove = () => start(async () => {
    const r = await deleteComment(c.id);
    if (r?.error) { setError(r.error); setMode('view'); }
  });
  return (
    <li className={c.authorIsGm ? 'cm gm' : 'cm'}>
      <span className="cm-av" aria-hidden>{c.author[0]?.toUpperCase()}</span>
      <div className="cm-main">
        <p className="cm-head"><b>{c.author}</b>{c.authorIsGm && <span className="badge gm">mestre</span>}<small>{c.when}{c.editedAt ? ' · editado' : ''}</small></p>
        {mode === 'edit' ? <EditForm c={c} close={() => setMode('view')} /> : <p className="cm-text">{c.text}</p>}
        {error && <p className="err" role="alert">{error}</p>}
        {mode === 'view' && (c.canEdit || c.canDelete) && (
          <span className="cm-row">
            {c.canEdit && <button type="button" className="link" onClick={() => setMode('edit')}>Editar</button>}
            {c.canDelete && <button type="button" className="link" onClick={() => setMode('confirm')}>Apagar</button>}
          </span>
        )}
        {mode === 'confirm' && (
          <span className="cm-row">
            Apagar de vez? <button type="button" className="link danger" disabled={busy} onClick={remove}>{busy ? 'Apagando...' : 'Sim, apagar'}</button>
            <button type="button" className="link" onClick={() => setMode('view')}>Não</button>
          </span>
        )}
      </div>
    </li>
  );
}

export function Comments({ doc, me, loginHref, restricted, items }: { doc: string; me: string | null; loginHref: string; restricted: boolean; items: Item[] }) {
  return (
    <section className="cms" aria-label="Comentários">
      <h2>Comentários{items.length > 0 && <span className="count">{items.length}</span>}</h2>
      {!me ? (
        <p className="muted"><Link href={loginHref}>Entre</Link> para ver e escrever comentários.</p>
      ) : (
        <>
          <p className="muted small">{restricted ? 'Só quem tem acesso a esta página e o mestre veem os comentários.' : 'Só jogadores logados veem os comentários.'}</p>
          {items.length > 0 && <ul className="cm-list">{items.map((c) => <One key={c.id} c={c} />)}</ul>}
          <NewComment doc={doc} me={me} />
        </>
      )}
    </section>
  );
}

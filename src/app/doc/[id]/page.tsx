import { cache } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { api, apiOrNull } from '@/lib/api';
import { currentUser } from '@/lib/session';
import { docHref, imgHref, type Comment, type Doc, type Sheet as SheetData, type Tree } from '@/lib/types';
import { itemsOf, siblings } from '@/lib/folders';
import { Sheet } from '@/components/Sheet';
import { Crumbs } from '@/components/Browse';
import { Comments } from '@/components/Comments';
import { Pages } from '@/components/Pages';
import { when } from '@/lib/when';
import { Prose } from '@/components/Prose';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

const load = cache(async (raw: string) => {
  let id: string;
  try { id = decodeURIComponent(raw); } catch { return null; }
  if (!/^[A-Za-z0-9.]{1,200}$/.test(id)) return null;
  return apiOrNull<Doc>(`/v1/docs/${encodeURIComponent(id)}`);
});
const short = (id: string) => id.split('.').pop()!;
/** O nome da página já aparece no seletor; só vira título quando o texto não começa com um. */
const startsWithTitle = (page: Doc) => /^\s*(?:<(?:section|div|article)[^>]*>\s*)*<h[1-4][\s>]/i.test(String(page.body.html ?? ''));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = await load((await params).id);
  // Documento restrito não vai para buscadores nem para a pré-visualização de links.
  return doc ? { title: doc.name, robots: doc.isPublic ? undefined : { index: false, follow: false } } : { title: 'Não encontrado' };
}

function PageBody({ page }: { page: Doc }) {
  const b = page.body;
  if (b.type === 'image') {
    return (
      <figure style={{ margin: 0 }}>
        {b.image ? <img src={imgHref(String(b.image))} alt={page.name} /> : null}
        {b.caption ? <figcaption className="muted">{String(b.caption)}</figcaption> : null}
      </figure>
    );
  }
  return <Prose html={String(b.html ?? '')} id={`t${short(page.id)}`} toc />;
}

type Near = { id: string; name: string; href?: string } | null;

function Neighbors({ prev, next, label }: { prev: Near; next: Near; label: string }) {
  if (!prev && !next) return null;
  return (
    <nav className="pager" aria-label={label}>
      {prev ? <Link href={prev.href ?? docHref(prev.id)} className="pg prev"><small>‹ anterior</small><span>{prev.name}</span></Link> : <span />}
      {next ? <Link href={next.href ?? docHref(next.id)} className="pg next"><small>próximo ›</small><span>{next.name}</span></Link> : <span />}
    </nav>
  );
}

export default async function DocPage({ params }: Props) {
  const doc = await load((await params).id);
  if (!doc) notFound();

  // Página avulsa abre dentro do diário dela, já selecionada.
  if (doc.kind === 'page' && doc.parent) redirect(`${docHref(doc.parent.id)}?p=${short(doc.id)}`);

  const [me, tree] = await Promise.all([currentUser(), api<Tree>('/v1/tree')]);
  const lock = !doc.isPublic && me ? <span className="badge lock">restrito</span> : null;
  const folder = (doc.body.folderPath as string[] | undefined) ?? [];

  // null: visitante, ou API ainda sem comentários para este tipo.
  const comments = me ? (await apiOrNull<{ comments: Comment[] }>(`/v1/docs/${encodeURIComponent(doc.id)}/comments`))?.comments ?? null : null;

  if (doc.kind === 'actor') {
    const sib = siblings(itemsOf(tree, 'f'), doc.id);
    return (
      <div className="sheet-page">
        <Crumbs kind="f" path={folder} />
        <p className="tags">{lock}{doc.isMine ? <span className="badge mine">sua ficha</span> : null}</p>
        <Sheet name={doc.name} img={(doc.body.img as string) ?? null} type={String(doc.body.type)} sheet={doc.body.sheet as SheetData} />
        {me && comments && (
          <Comments
            kind="anotacao"
            doc={doc.id}
            me={me.foundryUserName ?? me.username}
            loginHref="/entrar"
            restricted={!doc.isPublic}
            items={comments.map((c) => ({ ...c, when: when(c.createdAt) }))}
          />
        )}
        <Neighbors prev={sib.prev} next={sib.next} label="Outras fichas da pasta" />
      </div>
    );
  }

  if (doc.kind === 'page') {
    return (
      <article>
        <h1>{doc.name} {lock}</h1>
        <PageBody page={doc} />
      </article>
    );
  }

  const pages = doc.children;
  const sib = siblings(itemsOf(tree, 'd'), doc.id);

  return (
    <article className="reading">
      <Crumbs kind="d" path={folder} />
      <h1>{doc.name} {lock}</h1>

      {pages.length ? (
        <Pages tabs={pages.map((p) => ({ key: short(p.id), name: p.name, restricted: !p.isPublic && doc.isPublic && !!me }))}>
          {pages.map((p) => (
            <div key={p.id}>
              {pages.length > 1 && !startsWithTitle(p) && <h2 className="page-title">{p.name}</h2>}
              <PageBody page={p} />
              {(!me || comments) && (
                <Comments
                  doc={p.id}
                  me={me ? me.foundryUserName ?? me.username : null}
                  loginHref={`/entrar?next=${encodeURIComponent(`${docHref(doc.id)}?p=${short(p.id)}`)}`}
                  restricted={!p.isPublic}
                  items={(comments ?? []).filter((c) => c.docId === p.id).map((c) => ({ ...c, when: when(c.createdAt) }))}
                />
              )}
            </div>
          ))}
        </Pages>
      ) : (
        <p className="muted">Este diário não tem páginas que você possa ler.</p>
      )}

      {(sib.prev || sib.next) && <p className="eyebrow near-label">Na mesma pasta</p>}
      <Neighbors prev={sib.prev} next={sib.next} label="Diários da mesma pasta" />
    </article>
  );
}

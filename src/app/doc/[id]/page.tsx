import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { api, apiOrNull } from '@/lib/api';
import { currentUser } from '@/lib/session';
import { docHref, imgHref, type Doc, type Sheet as SheetData, type Tree } from '@/lib/types';
import { itemsOf, siblings } from '@/lib/folders';
import { Sheet } from '@/components/Sheet';
import { Crumbs } from '@/components/Browse';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ p?: string }> };

const load = async (raw: string) => {
  let id: string;
  try { id = decodeURIComponent(raw); } catch { return null; }
  if (!/^[A-Za-z0-9.]{1,200}$/.test(id)) return null;
  return apiOrNull<Doc>(`/v1/docs/${encodeURIComponent(id)}`);
};
const short = (id: string) => id.split('.').pop()!;
/** Muitas páginas já começam com um título igual ao nome; aí não repetimos. */
const startsWithTitle = (page: Doc) => {
  const m = /^\s*(?:<(?:section|div|article)[^>]*>\s*)*<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/i.exec(String(page.body.html ?? ''));
  const norm = (t: string) => t.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim().toLocaleLowerCase('pt-BR');
  return !!m && norm(m[1]!) === norm(page.name);
};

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
  return <div className="prose" dangerouslySetInnerHTML={{ __html: String(b.html ?? '') }} />;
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

export default async function DocPage({ params, searchParams }: Props) {
  const doc = await load((await params).id);
  if (!doc) notFound();

  // Página avulsa abre dentro do diário dela, já selecionada.
  if (doc.kind === 'page' && doc.parent) redirect(`${docHref(doc.parent.id)}?p=${short(doc.id)}`);

  const [me, tree] = await Promise.all([currentUser(), api<Tree>('/v1/tree')]);
  const lock = !doc.isPublic && me ? <span className="badge lock">restrito</span> : null;
  const folder = (doc.body.folderPath as string[] | undefined) ?? [];

  if (doc.kind === 'actor') {
    const sib = siblings(itemsOf(tree, 'f'), doc.id);
    return (
      <>
        <Crumbs kind="f" path={folder} />
        <p className="tags">{lock}{doc.isMine ? <span className="badge mine">sua ficha</span> : null}</p>
        <Sheet name={doc.name} img={(doc.body.img as string) ?? null} type={String(doc.body.type)} sheet={doc.body.sheet as SheetData} />
        <Neighbors prev={sib.prev} next={sib.next} label="Outras fichas da pasta" />
      </>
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
  const wanted = (await searchParams).p;
  const at = Math.max(0, pages.findIndex((p) => short(p.id) === wanted));
  const page = pages[at];
  const href = (i: number) => `${docHref(doc.id)}?p=${short(pages[i]!.id)}`;
  const sib = siblings(itemsOf(tree, 'd'), doc.id);

  return (
    <article>
      <Crumbs kind="d" path={folder} />
      <h1>{doc.name} {lock}</h1>

      {pages.length > 1 && (
        <nav className="tabs" aria-label="Páginas do diário">
          {pages.map((p, i) => (
            <Link key={p.id} href={href(i)} className={i === at ? 'tab on' : 'tab'} aria-current={i === at ? 'page' : undefined}>
              {p.name}{!p.isPublic && doc.isPublic && me ? ' · restrito' : ''}
            </Link>
          ))}
        </nav>
      )}

      {page ? (
        <section className="page">
          {pages.length > 1 && !startsWithTitle(page) && <h2 className="page-title">{page.name}</h2>}
          <PageBody page={page} />
        </section>
      ) : (
        <p className="muted">Este diário não tem páginas que você possa ler.</p>
      )}

      {pages.length > 1 && (
        <Neighbors
          label="Páginas"
          prev={at > 0 ? { id: pages[at - 1]!.id, name: pages[at - 1]!.name, href: href(at - 1) } : null}
          next={at < pages.length - 1 ? { id: pages[at + 1]!.id, name: pages[at + 1]!.name, href: href(at + 1) } : null}
        />
      )}
      {(sib.prev || sib.next) && <p className="eyebrow near-label">Na mesma pasta</p>}
      <Neighbors prev={sib.prev} next={sib.next} label="Diários da mesma pasta" />
    </article>
  );
}

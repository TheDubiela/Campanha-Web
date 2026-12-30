import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiOrNull } from '@/lib/api';
import { currentUser } from '@/lib/session';
import { docHref, imgHref, type Doc, type Sheet as SheetData } from '@/lib/types';
import { Sheet } from '@/components/Sheet';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

const load = async (raw: string) => {
  let id: string;
  try { id = decodeURIComponent(raw); } catch { return null; }
  if (!/^[A-Za-z0-9.]{1,200}$/.test(id)) return null;
  return apiOrNull<Doc>(`/v1/docs/${encodeURIComponent(id)}`);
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

export default async function DocPage({ params }: Props) {
  const doc = await load((await params).id);
  if (!doc) notFound();
  const me = await currentUser();
  const lock = !doc.isPublic && me ? <span className="badge lock">restrito</span> : null;

  if (doc.kind === 'actor') {
    return (
      <>
        <p className="crumbs"><Link href="/">Início</Link> {lock}{doc.isMine ? <span className="badge mine">sua ficha</span> : null}</p>
        <Sheet name={doc.name} img={(doc.body.img as string) ?? null} type={String(doc.body.type)} sheet={doc.body.sheet as SheetData} />
      </>
    );
  }

  if (doc.kind === 'page') {
    return (
      <article>
        <p className="crumbs">
          <Link href="/">Início</Link>
          {doc.parent ? <> › <Link href={docHref(doc.parent.id)}>{doc.parent.name}</Link></> : null}
        </p>
        <h1>{doc.name} {lock}</h1>
        <PageBody page={doc} />
      </article>
    );
  }

  const folder = (doc.body.folderPath as string[] | undefined) ?? [];
  return (
    <article>
      <p className="crumbs"><Link href="/">Início</Link>{folder.map((f) => <span key={f}> › {f}</span>)}</p>
      <h1>{doc.name} {lock}</h1>
      {doc.children.length > 1 && (
        <nav className="card toc" aria-label="Páginas">
          <b>Páginas</b>
          <ol>{doc.children.map((p) => <li key={p.id}><a href={`#p-${p.id.split('.').pop()}`}>{p.name}</a></li>)}</ol>
        </nav>
      )}
      {doc.children.map((p) => (
        <section key={p.id} id={`p-${p.id.split('.').pop()}`} className="page">
          <h2 className="page-title">
            <Link href={docHref(p.id)} style={{ color: 'inherit', textDecoration: 'none' }}>{p.name}</Link>
            {!p.isPublic && doc.isPublic && me ? <span className="badge lock">restrito</span> : null}
          </h2>
          <PageBody page={p} />
        </section>
      ))}
      {!doc.children.length && <p className="muted">Este diário não tem páginas que você possa ler.</p>}
    </article>
  );
}

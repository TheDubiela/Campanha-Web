import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@/lib/api';
import { currentUser } from '@/lib/session';
import { docHref, imgHref, type Tree } from '@/lib/types';
import { CreateGuide } from './CreateGuide';
import { FilterList } from './FilterList';
import { folderHref, folderView, itemsOf, type Item, type Kind, type SubFolder } from '@/lib/folders';

export const ROOT: Record<Kind, string> = { d: 'Diários', f: 'Fichas' };

export function Crumbs({ kind, path, last }: { kind: Kind; path: string[]; last?: React.ReactNode }) {
  return (
    <nav className="crumbs" aria-label="Caminho">
      <Link href="/">Início</Link>
      <span aria-hidden> › </span>
      <Link href={folderHref(kind, [])}>{ROOT[kind]}</Link>
      {path.map((p, i) => (
        <span key={i}><span aria-hidden> › </span><Link href={folderHref(kind, path.slice(0, i + 1))}>{p}</Link></span>
      ))}
      {last ? <><span aria-hidden> › </span><span>{last}</span></> : null}
    </nav>
  );
}

export function FolderCards({ kind, folders }: { kind: Kind; folders: SubFolder[] }) {
  if (!folders.length) return null;
  return (
    <div className="folders">
      {folders.map((f) => (
        <Link key={f.name} href={folderHref(kind, f.path)} className="folder">
          {f.cover ? <img src={imgHref(f.cover)} alt="" loading="lazy" /> : <span className="folder-ic" aria-hidden>{kind === 'd' ? '❦' : '⚔'}</span>}
          <span className="folder-name">{f.name}</span>
          <span className="folder-count">{f.count}</span>
        </Link>
      ))}
    </div>
  );
}

export function ItemList({ items, showLock }: { items: Item[]; showLock: boolean }) {
  if (!items.length) return null;
  return (
    <ul className="list">
      {items.map((i) => (
        <li key={i.id}>
          <Link href={docHref(i.id)} className="row">
            {i.img !== undefined && (i.img ? <img src={imgHref(i.img)} alt="" loading="lazy" className="av" /> : <span className="av ph">{i.name[0]}</span>)}
            <span className="row-name">{i.name}</span>
            {i.isMine && <span className="badge mine">sua</span>}
            {showLock && !i.isPublic && <span className="badge lock">restrito</span>}
            {i.pages && i.pages > 1 ? <span className="row-meta">{i.pages} págs.</span> : null}
            <span className="chev" aria-hidden>›</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export async function FolderPage({ kind, raw }: { kind: Kind; raw?: string[] }) {
  const path = (raw ?? []).map((p) => decodeURIComponent(p));
  const [tree, me] = await Promise.all([api<Tree>('/v1/tree'), currentUser()]);
  const { folders, items, total } = folderView(itemsOf(tree, kind), path);
  if (path.length && !total) notFound();
  // Na página de fichas: quem joga e ainda não tem ficha vê o guia; os demais, só um atalho.
  const root = kind === 'f' && !path.length;
  const needsSheet = root && me?.role === 'player' && !tree.actors.some((a) => a.isMine);
  return (
    <>
      <Crumbs kind={kind} path={path.slice(0, -1)} />
      <h1>{path.at(-1) ?? ROOT[kind]}</h1>
      {(total > 0 || !root) && <p className="muted">{total} {kind === 'd' ? (total === 1 ? 'diário' : 'diários') : (total === 1 ? 'ficha' : 'fichas')}</p>}
      {root && !me && <p className="card">Joga na campanha? <Link href="/entrar?next=/f">Entre</Link> para ver a sua ficha ou criar uma.</p>}
      {needsSheet && <CreateGuide />}
      {root && me && !needsSheet && <p><Link href="/criar">Como criar um personagem ›</Link></p>}
      <FolderCards kind={kind} folders={folders} />
      {folders.length > 0 && items.length > 0 && <h2>Nesta pasta</h2>}
      <FilterList count={items.length}><ItemList items={items} showLock={!!me} /></FilterList>
      {!total && !root && <p className="muted">Nada aqui ainda.</p>}
    </>
  );
}

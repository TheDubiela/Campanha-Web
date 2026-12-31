import Link from 'next/link';
import { api, apiOrNull } from '@/lib/api';
import { currentUser } from '@/lib/session';
import { docHref, imgHref, type RecentComment, type Tree } from '@/lib/types';
import { when } from '@/lib/when';
import { folderHref, folderView, itemsOf } from '@/lib/folders';
import { FolderCards, ItemList } from '@/components/Browse';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [me, tree] = await Promise.all([currentUser(), api<Tree>('/v1/tree')]);
  const recent = me ? (await apiOrNull<{ comments: RecentComment[] }>('/v1/comments/recent'))?.comments ?? [] : [];
  const mine = tree.actors.filter((a) => a.isMine);
  const diaries = folderView(itemsOf(tree, 'd'), []);
  const sheets = folderView(itemsOf(tree, 'f'), []);
  const others = tree.actors.length - mine.length;

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Campanha de D&amp;D 5e</p>
        <h1>A Hélade dos deuses e dos homens</h1>
        <p className="lede">
          Cidades, santuários e regras de um mundo inspirado na Grécia antiga, onde Atenas e Esparta disputam o favor dos deuses.
          {me ? '' : ' Jogadores da mesa entram para ver as próprias fichas e anotações.'}
        </p>
        <form className="search" action="/busca" role="search">
          <input name="q" placeholder="Buscar uma cidade, um deus, uma regra..." minLength={2} maxLength={80} aria-label="Buscar" />
          <button>Buscar</button>
        </form>
      </section>

      {me?.role === 'player' && !mine.length && (
        <Link href="/f" className="card tile">
          <span className="ph">+</span>
          <span><b>Você ainda não tem ficha</b><br /><span className="muted small">veja como criar seu personagem ›</span></span>
        </Link>
      )}

      {mine.length > 0 && (
        <section>
          <h2>Suas fichas</h2>
          <div className="grid">
            {mine.map((a) => (
              <Link key={a.id} href={docHref(a.id)} className="card tile">
                {a.img ? <img src={imgHref(a.img)} alt="" /> : <span className="ph">{a.name[0]}</span>}
                <span><b>{a.name}</b><br /><span className="muted small">abrir ficha ›</span></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="sec-head">
          <h2>Diários</h2>
          <Link href={folderHref('d', [])} className="more">ver tudo ›</Link>
        </div>
        <FolderCards kind="d" folders={diaries.folders} />
        <ItemList items={diaries.items} showLock={!!me} />
      </section>

      <section>
        <h2>Raças do mundo</h2>
        <Link href="/racas" className="card tile">
          <span className="ph">Λ</span>
          <span><b>Os povos da Hélade</b><br /><span className="muted small">quem são, onde e como vivem e o que sabem fazer ›</span></span>
        </Link>
      </section>

      {recent.length > 0 && (
        <section>
          <h2>Comentários e anotações recentes</h2>
          {recent.map((c) => (
            <Link key={c.id} href={docHref(c.docId)} className="recent">
              <span><b>{c.author}</b> em {c.journalName && c.journalName !== c.pageName ? `${c.journalName}, ${c.pageName}` : c.pageName}<small>{when(c.createdAt)}</small></span>
              <span className="recent-text">{c.text}</span>
            </Link>
          ))}
        </section>
      )}

      {others > 0 && (
        <section>
          <div className="sec-head">
            <h2>{me?.role === 'gm' ? 'Fichas e criaturas' : 'Personagens'}</h2>
            <Link href={folderHref('f', [])} className="more">ver tudo ›</Link>
          </div>
          <FolderCards kind="f" folders={sheets.folders} />
          <ItemList items={sheets.items.filter((i) => !i.isMine)} showLock={!!me} />
        </section>
      )}
    </>
  );
}

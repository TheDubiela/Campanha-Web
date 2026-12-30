import Link from 'next/link';
import { api } from '@/lib/api';
import { currentUser } from '@/lib/session';
import { docHref, imgHref, type Tree as TreeData } from '@/lib/types';
import { Tree } from '@/components/Tree';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const me = await currentUser();
  const tree = await api<TreeData>('/v1/tree');
  const mine = tree.actors.filter((a) => a.isMine);
  const isGm = me?.role === 'gm';

  return (
    <>
      <p className="eyebrow">Campanha de D&amp;D 5e</p>
      <h1>A Hélade dos deuses e dos homens</h1>
      <p className="lede">
        Cidades, santuários e regras de um mundo inspirado na Grécia antiga, onde Atenas e Esparta disputam o
        favor dos deuses. {me ? 'Você está vendo também o que foi liberado para você.' : 'Jogadores da mesa entram para ver as próprias fichas e anotações.'}
      </p>

      {mine.length > 0 && (
        <section>
          <h2>Suas fichas</h2>
          <div className="grid">
            {mine.map((a) => (
              <Link key={a.id} href={docHref(a.id)} className="card tile">
                {a.img ? <img src={imgHref(a.img)} alt="" /> : <span className="ph">{a.name[0]}</span>}
                <span><b>{a.name}</b></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2>Atlas e crônicas</h2>
        {tree.journals.length ? (
          <Tree leaves={tree.journals} showLock={!!me} rootLabel="Outros" />
        ) : (
          <p className="muted">Nada publicado ainda.</p>
        )}
      </section>

      {tree.actors.length > mine.length && (
        <section>
          <h2>{isGm ? 'Todas as fichas e criaturas' : 'Personagens'}</h2>
          <Tree
            leaves={tree.actors.filter((a) => !a.isMine)}
            showLock={!!me}
            rootLabel="Sem pasta"
          />
        </section>
      )}
    </>
  );
}

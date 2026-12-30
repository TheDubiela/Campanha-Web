import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@/lib/api';
import { docHref, type Tree } from '@/lib/types';
import { RACES, TIER_LABEL, raceBySlug, raceHref } from '@/lib/races';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const r = raceBySlug((await params).slug);
  return r ? { title: r.name, description: r.about[0] } : {};
}

/** Diários que o visitante pode abrir, por nome. Se a API não responder, a página sai sem os links. */
async function journalIds() {
  try {
    return new Map((await api<Tree>('/v1/tree')).journals.map((j) => [j.name, j.id]));
  } catch {
    return new Map<string, string>();
  }
}

export default async function Raca({ params }: Props) {
  const r = raceBySlug((await params).slug);
  if (!r) notFound();
  const ids = await journalIds();
  const at = RACES.indexOf(r);
  const [prev, next] = [RACES[at - 1], RACES[at + 1]];
  const how = r.tier === 'principal'
    ? 'Raça do livro, escolhida no D&D Beyond.'
    : r.main
      ? 'Estas são as habilidades de quem a usa como mistura. Quem a escolhe como principal usa a versão do D&D Beyond.'
      : 'Só entra como mistura, somada à raça principal.';
  return (
    <article className="reading">
      <nav className="crumbs"><Link href="/">Início</Link><span aria-hidden> › </span><Link href="/racas">Raças</Link></nav>
      <header className={`race-head ${r.tier}`}>
        <span className="race-seal" aria-hidden>{r.name[0]}</span>
        <div>
          <h1>{r.name}</h1>
          <p>{r.en !== r.name && <>{r.en} · </>}{TIER_LABEL[r.tier]}{r.tier === 'secundaria' && r.main && ', também pode ser principal'}</p>
        </div>
      </header>

      <div className="prose">
        {r.about.map((p) => <p key={p}>{p}</p>)}
        <h2>Onde vivem</h2>
      </div>
      <ul className="lives">
        {r.places.map(([place, note]) => {
          const label = place === 'Santuario de Apolo' ? 'Santuário de Apolo' : place;
          const id = ids.get(place);
          return <li key={place}>{id ? <Link href={docHref(id)}>{label}</Link> : <b>{label}</b>}<span>{note}</span></li>;
        })}
      </ul>
      <div className="prose">
        <h2>Como vivem</h2>
        {r.life.map((p) => <p key={p}>{p}</p>)}
        <h2>Habilidades</h2>
      </div>
      <p className="muted race-note">{how}</p>
      <dl className="traits race-traits">
        {r.traits.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}
      </dl>
      {r.variants && (
        <>
          <h3>{r.variants.title}</h3>
          <div className="table-wrap">
            <table>
              <thead><tr>{r.variants.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{r.variants.rows.map((row) => <tr key={row[0]}>{row.map((c, i) => <td key={i}>{i ? c : <b>{c}</b>}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </>
      )}
      {r.mix && <p><b>Na mistura:</b> {r.mix}</p>}

      <nav className="pager" aria-label="Outras raças">
        {prev ? <Link className="pg" href={raceHref(prev)}><small>Anterior</small><span>{prev.name}</span></Link> : <span />}
        {next ? <Link className="pg next" href={raceHref(next)}><small>Próxima</small><span>{next.name}</span></Link> : <span />}
      </nav>
    </article>
  );
}

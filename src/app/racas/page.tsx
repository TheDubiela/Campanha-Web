import Link from 'next/link';
import { RACES, TIERS, raceHref } from '@/lib/races';

export const metadata = { title: 'Raças do mundo', description: 'Os povos da Hélade: quem são, onde e como vivem e o que sabem fazer.' };

export default function Racas() {
  return (
    <>
      <nav className="crumbs"><Link href="/">Início</Link></nav>
      <h1>Raças do mundo</h1>
      <p className="lede">Quem vive na Hélade, onde, de que jeito e o que cada povo sabe fazer. Toque em uma raça para ler mais.</p>
      <p>Um personagem tem uma raça principal e pode misturar outras. O passo a passo está em <Link href="/criar">Criar personagem</Link>.</p>
      {TIERS.map((t) => (
        <section key={t.tier}>
          <h2>{t.title}</h2>
          <p className="muted race-note">{t.note}</p>
          <div className="races">
            {RACES.filter((r) => r.tier === t.tier).map((r) => (
              <Link key={r.slug} href={raceHref(r)} className={`race ${r.tier}`}>
                <span className="race-seal" aria-hidden>{r.name[0]}</span>
                <span className="race-txt">
                  <b>{r.name}</b>
                  <span>{r.short}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

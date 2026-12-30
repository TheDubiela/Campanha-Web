import type { Sheet as SheetData, SheetItem } from '@/lib/types';
import { imgHref } from '@/lib/types';

const sign = (n: number | null | undefined) => (n == null ? '—' : n >= 0 ? `+${n}` : `${n}`);
const COIN: Record<string, string> = { pp: 'PL', gp: 'PO', ep: 'PE', sp: 'PP', cp: 'PC' };

function Items({ title, items }: { title: string; items: SheetItem[] }) {
  if (!items?.length) return null;
  return (
    <section className="items">
      <h2>{title}</h2>
      {items.map((i, n) => (
        <details key={`${i.name}-${n}`}>
          <summary>
            {i.name}
            <span className="meta">
              {[i.quantity && i.quantity > 1 ? `×${i.quantity}` : null, i.uses, i.equipped ? 'equipado' : null].filter(Boolean).join(' · ')}
            </span>
          </summary>
          {i.descriptionHtml ? <div className="desc prose" dangerouslySetInnerHTML={{ __html: i.descriptionHtml }} /> : null}
        </details>
      ))}
    </section>
  );
}

function Spells({ spells }: { spells: SheetItem[] }) {
  if (!spells?.length) return null;
  const levels = [...new Set(spells.map((s) => s.level ?? 0))].sort((a, b) => a - b);
  return (
    <>
      {levels.map((l) => <Items key={l} title={l === 0 ? 'Truques' : `Magias de ${l}º círculo`} items={spells.filter((s) => (s.level ?? 0) === l)} />)}
    </>
  );
}

export function Sheet({ name, img, sheet, type }: { name: string; img: string | null; sheet: SheetData; type: string }) {
  const s = sheet;
  const cls = s.classes?.map((c) => `${c.name} ${c.levels}${c.subclass ? ` (${c.subclass})` : ''}`).join(' / ');
  const coins = Object.entries(s.currency ?? {}).filter(([, v]) => v).map(([k, v]) => `${v} ${COIN[k] ?? k}`);
  return (
    <article>
      <div className="sheet-head">
        {img ? <img src={imgHref(img)} alt={name} /> : null}
        <div>
          <p className="eyebrow">{type === 'character' ? 'Personagem' : 'Ficha'}</p>
          <h1>{name}</h1>
          <p className="muted">
            {[cls || (s.level ? `Nível ${s.level}` : null), s.species, s.background, s.alignment].filter(Boolean).join(' · ')}
          </p>
        </div>
      </div>

      <div className="stats">
        <div className="stat"><b>{s.ac ?? '—'}</b><small>CA</small></div>
        <div className="stat"><b>{s.hp?.value ?? '—'}<span className="muted">/{s.hp?.max ?? '—'}</span></b><small>PV{s.hp?.temp ? ` +${s.hp.temp}` : ''}</small></div>
        <div className="stat"><b>{s.speed ?? '—'}</b><small>Desloc. {s.speedUnits}</small></div>
        <div className="stat"><b>{sign(s.initiative)}</b><small>Iniciativa</small></div>
        <div className="stat"><b>{sign(s.prof)}</b><small>Proficiência</small></div>
      </div>

      <div className="abil">
        {Object.entries(s.abilities ?? {}).map(([k, a]) => (
          <div className="stat" key={k}>
            <small>{a.label}</small>
            <b>{sign(a.mod)}</b>
            <div className="score">{a.value}</div>
            <div className="save">TR {sign(a.save)}{a.proficient ? ' ●' : ''}</div>
          </div>
        ))}
      </div>

      {s.skills?.length ? (
        <section>
          <h2>Perícias</h2>
          <ul className="skills">
            {s.skills.map((k) => (
              <li key={k.key}><span className={k.proficient ? 'p' : ''}>{sign(k.total)}</span> {k.label}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {(s.languages?.length || s.resistances?.length || coins.length) ? (
        <section className="muted">
          {s.languages?.length ? <p><b>Idiomas:</b> {s.languages.join(', ')}</p> : null}
          {s.resistances?.length ? <p><b>Resistências:</b> {s.resistances.join(', ')}</p> : null}
          {coins.length ? <p><b>Moedas:</b> {coins.join(', ')}</p> : null}
        </section>
      ) : null}

      <Items title="Ataques" items={s.weapons} />
      <Items title="Características" items={s.features} />
      <Spells spells={s.spells} />
      <Items title="Inventário" items={s.inventory} />

      {s.biographyHtml ? (
        <section>
          <h2>Biografia</h2>
          <div className="prose" dangerouslySetInnerHTML={{ __html: s.biographyHtml }} />
        </section>
      ) : null}
    </article>
  );
}

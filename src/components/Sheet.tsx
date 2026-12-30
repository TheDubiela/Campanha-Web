import type { Action, Sheet as SheetData, SheetItem } from '@/lib/types';
import { imgHref } from '@/lib/types';
import { ABBR, ABILITY, ACTIVATION, COIN, CREATURE, DAMAGE, LANGUAGE, RECOVERY, SCHOOL, SENSE, SIZE, SKILL, SPEED, condition, tr, units } from '@/lib/labels';
import { Hoplon, Icon } from './Icons';
import { Prose } from './Prose';

const sign = (n: number | null | undefined) => (n == null ? '—' : n >= 0 ? `+${n}` : `−${Math.abs(n)}`);
const crText = (n: number) => ({ 0.125: '1/8', 0.25: '1/4', 0.5: '1/2' })[n] ?? String(n);

function Chips({ a }: { a: Action }) {
  return (
    <span className="chips">
      {a.toHit && <span className="chip hit">{a.toHit} <small>acerto</small></span>}
      {a.save && <span className="chip save">CD {a.save.dc} <small>{a.save.abilities.map((k) => tr(ABBR, k)).join('/')}</small></span>}
      {a.damage.map((d, i) => (
        <span key={i} className={d.type === 'healing' || d.type === 'temphp' ? 'chip heal' : 'chip dmg'}>
          {d.formula} {d.type && <small>{tr(DAMAGE, d.type)}</small>}
        </span>
      ))}
    </span>
  );
}

function Item({ i }: { i: SheetItem }) {
  const actions = i.actions ?? [];
  // Resumo: o ataque com dano de maior acerto; na falta dele, a primeira ação.
  const main = actions.filter((a) => a.toHit && a.damage.length).sort((a, b) => Number(b.toHit) - Number(a.toHit))[0] ?? actions.find((a) => a.damage.length) ?? actions[0];
  const s = i.spell;
  const meta = [
    i.quantity && i.quantity > 1 ? `×${i.quantity}` : null,
    main?.range && i.type === 'weapon' ? units(main.range) : null,
    i.uses ? `${i.uses} usos${i.recovery?.length ? `, ${i.recovery.map((r) => tr(RECOVERY, r)).join(' ou ')}` : ''}` : null,
    s?.concentration ? 'concentração' : null,
    s?.ritual ? 'ritual' : null,
    i.equipped ? 'equipado' : null,
  ].filter(Boolean).join(' · ');
  const head = (
    <>
      <span className="it-name">{i.name}{meta && <span className="it-meta">{meta}</span>}</span>
      {main && <Chips a={main} />}
    </>
  );
  const spellLine = s ? [
    ['Tempo', s.time ? tr(ACTIVATION, s.time) : ''], ['Alcance', units(s.range)], ['Duração', units(s.duration)],
    ['Componentes', s.components], ['Escola', s.school ? tr(SCHOOL, s.school) : ''],
  ].filter(([, v]) => v) : [];
  if (!i.descriptionHtml && actions.length < 2 && !spellLine.length) return <div className="it flat">{head}</div>;
  return (
    <details className="it">
      <summary>{head}</summary>
      <div className="it-body">
        {spellLine.length > 0 && <dl className="mini">{spellLine.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        {actions.length > 1 && (
          <ul className="acts">
            {actions.map((a, n) => (
              <li key={n}>
                <span>{a.name}<small>{[a.activation ? tr(ACTIVATION, a.activation) : null, units(a.range)].filter(Boolean).join(' · ')}</small></span>
                <Chips a={a} />
              </li>
            ))}
          </ul>
        )}
        {i.properties?.length ? <p className="muted small">Propriedades: {i.properties.join(', ')}</p> : null}
        {i.descriptionHtml && <Prose html={i.descriptionHtml} />}
      </div>
    </details>
  );
}

function Section({ title, icon, note, open, children }: { title: string; icon: string; note?: React.ReactNode; open?: boolean; children: React.ReactNode }) {
  return (
    <details className="sec" open={open}>
      <summary><Icon name={icon} /><h2>{title}</h2>{note != null && note !== '' && <span className="sec-note">{note}</span>}</summary>
      <div className="sec-body">{children}</div>
    </details>
  );
}

const Items = ({ items }: { items: SheetItem[] }) => <>{items.map((i, n) => <Item key={`${i.name}-${n}`} i={i} />)}</>;

function Spells({ s }: { s: SheetData }) {
  const levels = [...new Set(s.spells.map((x) => x.level ?? 0))].sort((a, b) => a - b);
  const pact = s.slots?.find((x) => x.pact);
  return (
    <Section title="Magias" icon="star" note={s.spells.length}>
      {s.casting && <p className="cast"><span className="chip save">CD {s.casting.dc}</span> {s.casting.attack != null && <span className="chip hit">{sign(s.casting.attack)} <small>ataque</small></span>}
        {pact && <span className="chip">pacto {pact.value}/{pact.max}</span>}</p>}
      {levels.map((l) => {
        const slot = s.slots?.find((x) => x.level === l && !x.pact);
        return (
          <div key={l} className="lvl">
            <h3>{l === 0 ? 'Truques' : `${l}º círculo`}{slot && <span className="slots" aria-label={`${slot.value} de ${slot.max} espaços`}>{Array.from({ length: slot.max }, (_, i) => <i key={i} className={i < slot.value ? 'on' : ''} />)}</span>}</h3>
            <Items items={s.spells.filter((x) => (x.level ?? 0) === l)} />
          </div>
        );
      })}
    </Section>
  );
}

export function Sheet({ name, img, sheet: s, type }: { name: string; img: string | null; sheet: SheetData; type: string }) {
  const npc = type !== 'character';
  const cls = s.classes?.map((c) => `${c.name} ${c.levels}${c.subclass ? ` (${c.subclass})` : ''}`).join(' / ');
  const coins = Object.entries(s.currency ?? {}).filter(([, v]) => v).map(([k, v]) => `${v} ${COIN[k] ?? k}`).join(', ');
  const speeds = Object.entries(s.speeds ?? {});
  const walk = s.speeds ? s.speeds.walk ?? 0 : s.speed;
  const otherSpeeds = speeds.filter(([k]) => k !== 'walk').map(([k, v]) => `${v} ${tr(SPEED, k)}`);
  const senses = Object.entries(s.senses ?? {}).map(([k, v]) => `${tr(SENSE, k)} ${v} pés`);
  const dmg = (keys?: string[], old?: string[]) => (keys ? keys.map((k) => tr(DAMAGE, k)) : old ?? []).join(', ');
  const facts = ([
    ['Outros deslocamentos', otherSpeeds.join(', ')],
    ['Sentidos', senses.join(', ')],
    ['Resistências', dmg(s.resistanceKeys, s.resistances)],
    ['Imunidades', dmg(s.immunityKeys)],
    ['Vulnerabilidades', dmg(s.vulnerabilityKeys)],
    ['Imune às condições', (s.conditionImmunities ?? []).map(condition).filter(Boolean).join(', ')],
    ['Idiomas', (s.languages ?? []).map((l) => tr(LANGUAGE, l.toLowerCase(), l)).join(', ')],
  ] as [string, string][]).filter(([, v]) => v);
  const hp = s.hp ?? { value: null, max: null, temp: 0 };
  const pct = hp.max ? Math.max(0, Math.min(100, Math.round(((hp.value ?? 0) / hp.max) * 100))) : 0;
  const sub = npc
    ? [[s.creatureType ? tr(CREATURE, s.creatureType) : null, s.size ? tr(SIZE, s.size).toLowerCase() : null].filter(Boolean).join(' '), s.cr != null ? `ND ${crText(s.cr)}` : null, s.alignment]
    : [cls || (s.level ? `Nível ${s.level}` : null), s.species, s.background, s.alignment];

  return (
    <article className="sheet">
      <header className="hero-card">
        <div className="hero-top">
          {img ? <span className="portrait"><img src={imgHref(img)} alt="" /></span> : null}
          <div className="hero-id">
            <h1>{name}</h1>
            <p>{sub.filter(Boolean).join(' · ')}</p>
          </div>
        </div>
        <div className="hp" aria-label="Pontos de vida">
          <div className="hp-row"><span>Pontos de vida</span><span><b>{hp.value ?? '—'}</b> / {hp.max ?? '—'}{hp.temp ? ` (+${hp.temp} temp.)` : ''}</span></div>
          <div className={`hp-bar ${pct <= 25 ? 'low' : pct <= 50 ? 'mid' : ''}`}><i style={{ width: `${pct}%` }} /></div>
        </div>
        <div className="vitals">
          <Hoplon><b>{s.ac ?? '—'}</b><small>CA</small></Hoplon>
          <div className="vital"><Icon name="bolt" /><b>{sign(s.initiative)}</b><small>Iniciativa</small></div>
          <div className="vital"><Icon name="wing" /><b>{walk ?? '—'}<em>pés</em></b><small>Desloc.</small></div>
          <div className="vital"><Icon name="laurel" /><b>{sign(s.prof)}</b><small>Proficiência</small></div>
          {s.passivePerception != null && <div className="vital"><Icon name="eye" /><b>{s.passivePerception}</b><small>Percepção</small></div>}
        </div>
      </header>

      <div className="abil">
        {Object.entries(s.abilities ?? {}).map(([k, a]) => (
          <div className={a.proficient ? 'stele p' : 'stele'} key={k}>
            <span className="ped" aria-hidden />
            <div className="stele-in">
              <small>{tr(ABILITY, k, a.label)}</small>
              <b>{sign(a.mod)}</b>
              <span className="score">{a.value}</span>
              <span className="sv" title={a.proficient ? 'Proficiente na resistência' : undefined}>Resist. <strong>{sign(a.save)}</strong></span>
            </div>
          </div>
        ))}
      </div>

      {facts.length > 0 && <dl className="traits">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}

      <div className="secs">
        {s.weapons?.length ? <Section title="Ataques" icon="sword" note={s.weapons.length} open><Items items={s.weapons} /></Section> : null}
        {s.features?.length ? <Section icon="scroll" title={npc ? 'Habilidades e ações' : 'Habilidades'} note={s.features.length} open={npc}><Items items={s.features} /></Section> : null}
        {s.spells?.length ? <Spells s={s} /> : null}
        {s.inventory?.length || coins ? (
          <Section title="Inventário" icon="amphora" note={coins || s.inventory.length}><Items items={s.inventory} /></Section>
        ) : null}
        {s.skills?.length ? (
          <Section title="Perícias" icon="mask" note={`${s.skills.filter((k) => k.proficient).length} treinadas`}>
            <ul className="skills">
              {s.skills.map((k) => ({ ...k, label: tr(SKILL, k.key, k.label) })).sort((a, b) => a.label.localeCompare(b.label, 'pt-BR')).map((k) => (
                <li key={k.key} className={k.proficient ? 'p' : ''}><span>{k.label}</span><b>{sign(k.total)}</b></li>
              ))}
            </ul>
          </Section>
        ) : null}
        {s.biographyHtml ? <Section title="Biografia" icon="quill"><Prose html={s.biographyHtml} id="bio" /></Section> : null}
      </div>
    </article>
  );
}

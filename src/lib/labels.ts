/** Nomes em português para o que o sistema dnd5e exporta em inglês. */
export const DAMAGE: Record<string, string> = {
  acid: 'ácido', bludgeoning: 'contundente', cold: 'frio', fire: 'fogo', force: 'energia', lightning: 'elétrico', necrotic: 'necrótico',
  piercing: 'perfurante', poison: 'veneno', psychic: 'psíquico', radiant: 'radiante', slashing: 'cortante', thunder: 'trovejante',
  healing: 'cura', temphp: 'PV temporários',
};
export const ABILITY: Record<string, string> = { str: 'Força', dex: 'Destreza', con: 'Constituição', int: 'Inteligência', wis: 'Sabedoria', cha: 'Carisma' };
export const ABBR: Record<string, string> = { str: 'FOR', dex: 'DES', con: 'CON', int: 'INT', wis: 'SAB', cha: 'CAR' };
export const SKILL: Record<string, string> = {
  acr: 'Acrobacia', ani: 'Adestrar Animais', arc: 'Arcanismo', ath: 'Atletismo', dec: 'Enganação', his: 'História', ins: 'Intuição',
  itm: 'Intimidação', inv: 'Investigação', med: 'Medicina', nat: 'Natureza', prc: 'Percepção', prf: 'Atuação', per: 'Persuasão',
  rel: 'Religião', slt: 'Prestidigitação', ste: 'Furtividade', sur: 'Sobrevivência',
};
export const ACTIVATION: Record<string, string> = {
  action: 'ação', bonus: 'ação bônus', reaction: 'reação', legendary: 'ação lendária', lair: 'ação de covil', mythic: 'ação mítica',
  minute: '1 minuto ou mais', hour: '1 hora ou mais', special: 'especial',
};
export const RECOVERY: Record<string, string> = { sr: 'descanso curto', lr: 'descanso longo', day: 'por dia', dawn: 'ao amanhecer', dusk: 'ao anoitecer', recharge: 'recarga', turn: 'por turno', turnStart: 'por turno', round: 'por rodada' };
export const SCHOOL: Record<string, string> = { abj: 'Abjuração', con: 'Conjuração', div: 'Adivinhação', enc: 'Encantamento', evo: 'Evocação', ill: 'Ilusão', nec: 'Necromancia', trs: 'Transmutação' };
export const SPEED: Record<string, string> = { walk: 'andando', fly: 'voando', swim: 'nadando', climb: 'escalando', burrow: 'escavando' };
export const SENSE: Record<string, string> = { darkvision: 'Visão no escuro', blindsight: 'Percepção às cegas', tremorsense: 'Sentido sísmico', truesight: 'Visão verdadeira' };
export const SIZE: Record<string, string> = { tiny: 'Miúdo', sm: 'Pequeno', med: 'Médio', lg: 'Grande', huge: 'Enorme', grg: 'Colossal' };
export const CREATURE: Record<string, string> = {
  aberration: 'aberração', beast: 'besta', celestial: 'celestial', construct: 'constructo', dragon: 'dragão', elemental: 'elemental', fey: 'fada',
  fiend: 'ínfero', giant: 'gigante', humanoid: 'humanoide', monstrosity: 'monstruosidade', ooze: 'limo', plant: 'planta', undead: 'morto-vivo',
};
export const COIN: Record<string, string> = { pp: 'PL', gp: 'PO', ep: 'PE', sp: 'PP', cp: 'PC' };

const UNITS: [RegExp, string][] = [
  [/\bft\b/g, 'pés'], [/\bInstantaneous\b/g, 'instantânea'], [/\bPermanent\b/g, 'permanente'], [/\bSpecial\b/g, 'especial'], [/\bSelf\b/g, 'pessoal'], [/\bTouch\b/g, 'toque'],
  [/\bhours\b/g, 'horas'], [/\bhour\b/g, 'hora'], [/\bminutes\b/g, 'minutos'], [/\bminute\b/g, 'minuto'], [/\brounds\b/g, 'rodadas'],
  [/\bround\b/g, 'rodada'], [/\bdays\b/g, 'dias'], [/\bday\b/g, 'dia'], [/\bTurn\b/g, 'turno'],
];
/** "30 ft" → "30 pés", "1 hour" → "1 hora". */
export const units = (s: string | null | undefined) => UNITS.reduce((t, [re, to]) => t.replace(re, to), s ?? '');
/** O rótulo do Foundry vale quando não há tradução. */
export const tr = (map: Record<string, string>, key: string, fallback?: string) => map[key] ?? fallback ?? key;

export const LANGUAGE: Record<string, string> = {
  common: 'Comum', elvish: 'Élfico', dwarvish: 'Anão', giant: 'Gigante', gnomish: 'Gnômico', goblin: 'Goblin', halfling: 'Halfling', orc: 'Orc',
  abyssal: 'Abissal', celestial: 'Celestial', draconic: 'Dracônico', deep: 'Dialeto Subterrâneo', infernal: 'Infernal', primordial: 'Primordial',
  sylvan: 'Silvestre', undercommon: 'Subcomum', druidic: 'Druídico', cant: 'Gíria de Ladrão', minotaur: 'Minotauro',
};
export const CONDITION: Record<string, string> = {
  blinded: 'cego', charmed: 'enfeitiçado', deafened: 'surdo', diseased: 'doente', exhaustion: 'exaustão', frightened: 'amedrontado',
  grappled: 'agarrado', incapacitated: 'incapacitado', invisible: 'invisível', paralyzed: 'paralisado', petrified: 'petrificado',
  poisoned: 'envenenado', prone: 'caído', restrained: 'impedido', stunned: 'atordoado', unconscious: 'inconsciente',
};
/** Aceita a chave, o nome em inglês ou o objeto que versões antigas da macro enviavam. */
export function condition(v: unknown): string {
  const o = v as { name?: unknown; label?: unknown } | null;
  const name = typeof v === 'string' ? v : typeof o?.name === 'string' ? o.name : typeof o?.label === 'string' ? o.label : '';
  return CONDITION[name.toLowerCase()] ?? name;
}

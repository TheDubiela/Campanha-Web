import type { Tree } from './types';

export type Kind = 'd' | 'f';
export interface Item { id: string; name: string; isPublic: boolean; folderPath: string[]; img?: string | null; isMine?: boolean; pages?: number }
export interface SubFolder { name: string; path: string[]; count: number; cover?: string | null }

const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, 'pt-BR', { numeric: true });
const startsWith = (p: string[], prefix: string[]) => prefix.every((x, i) => p[i] === x);

export function itemsOf(tree: Tree, kind: Kind): Item[] {
  return kind === 'd'
    ? tree.journals.map((j) => ({ id: j.id, name: j.name, isPublic: j.isPublic, folderPath: j.folderPath, pages: j.pages.length }))
    : tree.actors.map((a) => ({ id: a.id, name: a.name, isPublic: a.isPublic, folderPath: a.folderPath, img: a.img, isMine: a.isMine }));
}

/** Conteúdo de uma pasta: subpastas (com total de itens dentro) e itens que estão direto nela. */
export function folderView(items: Item[], path: string[]) {
  const inside = items.filter((i) => startsWith(i.folderPath, path));
  const here = inside.filter((i) => i.folderPath.length === path.length).sort(byName);
  const subs = new Map<string, SubFolder>();
  for (const i of inside) {
    if (i.folderPath.length <= path.length) continue;
    const name = i.folderPath[path.length]!;
    const s = subs.get(name) ?? { name, path: [...path, name], count: 0, cover: null };
    s.count++;
    s.cover ??= i.img ?? null;
    subs.set(name, s);
  }
  return { folders: [...subs.values()].sort(byName), items: here, total: inside.length };
}

/** Vizinhos na mesma pasta, para anterior/próximo. */
export function siblings(items: Item[], id: string) {
  const me = items.find((i) => i.id === id);
  if (!me) return { prev: null, next: null };
  const list = items.filter((i) => i.folderPath.join('/') === me.folderPath.join('/')).sort(byName);
  const at = list.findIndex((i) => i.id === id);
  return { prev: list[at - 1] ?? null, next: list[at + 1] ?? null };
}

export const folderHref = (kind: Kind, path: string[]) => `/${kind}${path.map((p) => '/' + encodeURIComponent(p)).join('')}`;

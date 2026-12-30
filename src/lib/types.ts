export interface Me {
  id: string;
  username: string;
  foundryUserId: string;
  foundryUserName: string | null;
  role: 'player' | 'gm';
}

export interface Tree {
  journals: { id: string; name: string; isPublic: boolean; folderPath: string[]; pages: { id: string; name: string; isPublic: boolean }[] }[];
  actors: { id: string; name: string; type: string; folderPath: string[]; img: string | null; isPublic: boolean; isMine: boolean }[];
}

export interface Doc {
  id: string;
  kind: 'journal' | 'page' | 'actor';
  name: string;
  isPublic: boolean;
  isMine: boolean;
  body: Record<string, unknown>;
  parent: { id: string; name: string } | null;
  children: Doc[];
}

export interface SheetItem {
  name: string;
  type: string;
  quantity: number | null;
  equipped: boolean | null;
  uses: string | null;
  level: number | null;
  descriptionHtml: string;
}

export interface Sheet {
  level: number | null;
  classes: { name: string; levels: number; subclass: string | null }[];
  species: string | null;
  background: string | null;
  alignment: string;
  ac: number | null;
  hp: { value: number | null; max: number | null; temp: number };
  speed: number | null;
  speedUnits: string;
  prof: number | null;
  initiative: number | null;
  abilities: Record<string, { label: string; value: number; mod: number; save: number; proficient: boolean }>;
  skills: { key: string; label: string; total: number; proficient: boolean }[];
  languages: string[];
  resistances: string[];
  currency: Record<string, number>;
  features: SheetItem[];
  weapons: SheetItem[];
  inventory: SheetItem[];
  spells: SheetItem[];
  biographyHtml: string;
}

export const docHref = (id: string) => `/doc/${encodeURIComponent(id)}`;
export const imgHref = (sha: string) => `/img/${sha}`;

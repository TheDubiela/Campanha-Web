import Link from 'next/link';
import { docHref } from '@/lib/types';

export interface Leaf { id: string; name: string; isPublic: boolean; folderPath: string[]; extra?: React.ReactNode }
interface Folder { name: string; folders: Map<string, Folder>; leaves: Leaf[] }

function build(leaves: Leaf[]): Folder {
  const root: Folder = { name: '', folders: new Map(), leaves: [] };
  for (const l of leaves) {
    let f = root;
    for (const part of l.folderPath) {
      if (!f.folders.has(part)) f.folders.set(part, { name: part, folders: new Map(), leaves: [] });
      f = f.folders.get(part)!;
    }
    f.leaves.push(l);
  }
  return root;
}

const total = (f: Folder): number => f.leaves.length + [...f.folders.values()].reduce((n, c) => n + total(c), 0);
const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, 'pt-BR');

function FolderView({ f, showLock, open }: { f: Folder; showLock: boolean; open?: boolean }) {
  const folders = [...f.folders.values()].sort(byName);
  return (
    <>
      {folders.map((c) => (
        <details key={c.name} open={open}>
          <summary>{c.name}<span className="count">{total(c)}</span></summary>
          <div className="nested"><FolderView f={c} showLock={showLock} /></div>
        </details>
      ))}
      {f.leaves.length > 0 && (
        <ul>
          {[...f.leaves].sort(byName).map((l) => (
            <li key={l.id}>
              <Link href={docHref(l.id)}>{l.name}</Link>
              {showLock && !l.isPublic && <span className="badge lock">restrito</span>}
              {l.extra}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function Tree({ leaves, showLock, rootLabel }: { leaves: Leaf[]; showLock: boolean; rootLabel?: string }) {
  const root = build(leaves);
  if (rootLabel && root.leaves.length) {
    root.folders.set(rootLabel, { name: rootLabel, folders: new Map(), leaves: root.leaves });
    root.leaves = [];
  }
  return <div className="tree"><FolderView f={root} showLock={showLock} /></div>;
}

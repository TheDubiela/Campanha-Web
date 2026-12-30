import Link from 'next/link';
import { api, ApiError } from '@/lib/api';
import { docHref } from '@/lib/types';

export const metadata = { title: 'Buscar' };
export const dynamic = 'force-dynamic';

type Hit = { id: string; kind: string; name: string; isPublic: boolean; snippet: string };

export default async function Busca({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = String((await searchParams).q ?? '').trim().slice(0, 80);
  let results: Hit[] = [];
  let error = '';
  if (q.length >= 2) {
    try {
      ({ results } = await api<{ results: Hit[] }>(`/v1/search?q=${encodeURIComponent(q)}`));
    } catch (e) {
      error = e instanceof ApiError ? e.message : 'A busca falhou.';
    }
  }
  return (
    <>
      <h1>Buscar</h1>
      <form className="search" action="/busca">
        <input name="q" defaultValue={q} placeholder="Esparta, Poseidon, veneno..." minLength={2} maxLength={80} aria-label="Termo de busca" />
        <button>Buscar</button>
      </form>
      {error && <p className="err">{error}</p>}
      {q.length >= 2 && !error && !results.length && <p className="muted">Nada encontrado para “{q}”.</p>}
      {results.map((r) => (
        <div className="result" key={r.id}>
          <Link href={docHref(r.id)}><b>{r.name}</b></Link>
          {!r.isPublic && <span className="badge lock">restrito</span>}
          <p>{r.snippet}…</p>
        </div>
      ))}
    </>
  );
}

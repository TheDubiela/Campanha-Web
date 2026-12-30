import { prettify } from '@/lib/prose';

export function Prose({ html, id, toc = false }: { html: string; id?: string; toc?: boolean }) {
  const p = prettify(html, id);
  return (
    <>
      {toc && p.headings.length >= 4 && (
        <details className="toc">
          <summary>Nesta página <span className="count">{p.headings.length}</span></summary>
          <ol>{p.headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
        </details>
      )}
      <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
    </>
  );
}

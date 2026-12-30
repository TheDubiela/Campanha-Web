'use client';

import { useRef } from 'react';
import { useSearchParams } from 'next/navigation';

export interface PageTab { key: string; name: string; restricted: boolean }

/** Todas as páginas do diário já vêm carregadas; trocar de página só mostra outra, sem ir ao servidor. */
export function Pages({ tabs, children }: { tabs: PageTab[]; children: React.ReactNode[] }) {
  const wanted = useSearchParams().get('p');
  const at = Math.max(0, tabs.findIndex((t) => t.key === wanted));
  const top = useRef<HTMLDivElement>(null);
  const pick = useRef<HTMLDetailsElement>(null);

  const go = (i: number) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (pick.current) pick.current.open = false;
    if (i !== at) window.history.pushState(null, '', `?p=${tabs[i]!.key}`);
    top.current?.scrollIntoView({ block: 'start' });
  };
  const link = (i: number, cls: string, body: React.ReactNode) => (
    <a key={tabs[i]!.key} href={`?p=${tabs[i]!.key}`} onClick={go(i)} className={cls} aria-current={i === at ? 'page' : undefined}>{body}</a>
  );
  const label = (t: PageTab) => <>{t.name}{t.restricted && <span className="badge lock">restrito</span>}</>;

  return (
    <div ref={top} className="pages">
      {tabs.length > 1 && (
        <>
          <details className="pick" ref={pick}>
            <summary><span className="pick-name">{tabs[at]!.name}</span><span className="pick-n">{at + 1} de {tabs.length}</span></summary>
            <div className="pick-list">{tabs.map((t, i) => link(i, i === at ? 'on' : '', label(t)))}</div>
          </details>
          <nav className="tabs" aria-label="Páginas do diário">{tabs.map((t, i) => link(i, i === at ? 'tab on' : 'tab', label(t)))}</nav>
        </>
      )}
      {children.map((c, i) => <section key={tabs[i]!.key} className="page" hidden={i !== at}>{c}</section>)}
      {tabs.length > 1 && (
        <nav className="pager" aria-label="Página anterior e próxima">
          {at > 0 ? link(at - 1, 'pg prev', <><small>‹ anterior</small><span>{tabs[at - 1]!.name}</span></>) : <span />}
          {at < tabs.length - 1 ? link(at + 1, 'pg next', <><small>próxima ›</small><span>{tabs[at + 1]!.name}</span></>) : <span />}
        </nav>
      )}
    </div>
  );
}

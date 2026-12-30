'use client';

import { useState } from 'react';

/** Filtra a lista de itens de uma pasta grande enquanto a pessoa digita. */
export function FilterList({ count, children }: { count: number; children: React.ReactNode }) {
  const [q, setQ] = useState('');
  const norm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return (
    <div
      ref={(el) => {
        if (!el) return;
        const n = norm(q.trim());
        el.querySelectorAll<HTMLLIElement>('.list li').forEach((li) => {
          li.hidden = !!n && !norm(li.textContent ?? '').includes(n);
        });
      }}
    >
      {count > 12 && (
        <div className="filter">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Filtrar ${count} itens...`} aria-label="Filtrar lista" />
        </div>
      )}
      {children}
    </div>
  );
}

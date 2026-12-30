import { notFound } from 'next/navigation';
import Link from 'next/link';
import { api, apiOrNull } from '@/lib/api';
import { revokeAccount } from '@/app/actions';
import { currentUser } from '@/lib/session';
import { InviteButton, JoinUrlForm } from '@/components/Forms';

export const metadata = { title: 'Mestre', robots: { index: false } };
export const dynamic = 'force-dynamic';

type Players = {
  players: { id: string; name: string; is_gm: boolean; account_id: string | null; username: string | null; last_login_at: string | null }[];
  lastSnapshot: { world_title: string; exported_at: string; imported_at: string; stats: Record<string, number> } | null;
};

const when = (d: string | null) =>
  d ? new Date(d).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' }) : 'nunca';

export default async function Mestre() {
  if ((await currentUser())?.role !== 'gm') notFound();
  const { players, lastSnapshot: s } = await api<Players>('/v1/admin/players');
  const settings = await apiOrNull<{ characterJoinUrl: string | null }>('/v1/settings');
  return (
    <>
      <h1>Painel do mestre</h1>
      {s ? (
        <p className="card">
          Última exportação do Foundry: <b>{when(s.exported_at)}</b>. {s.stats.public} públicos, {s.stats.restricted} restritos
          ({s.stats.gmOnly ?? 0} só seus), {s.stats.images} imagens. Para atualizar, rode a macro <i>Exportar campanha</i> no Foundry.
        </p>
      ) : (
        <p className="err">Nenhuma exportação recebida ainda.</p>
      )}
      <h2>Jogadores</h2>
      <p className="muted">O convite vale 7 dias e uma única vez. Mande o link só para a pessoa certa.</p>
      {players.map((p) => (
        <div className="result" key={p.id}>
          <b>{p.name}</b>{p.is_gm && <span className="badge gm">mestre</span>}
          <p>{p.username ? <>conta <b>{p.username}</b>, último acesso {when(p.last_login_at)}</> : 'sem conta'}</p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.4rem', alignItems: 'start' }}>
            {!p.username && <InviteButton foundryUserId={p.id} label="Gerar convite" />}
            {p.account_id && (
              <form action={revokeAccount}>
                <input type="hidden" name="id" value={p.account_id} />
                <button className="ghost">Desconectar de todos os aparelhos</button>
              </form>
            )}
          </div>
        </div>
      ))}
      {settings && (
        <>
          <h2>Criação de personagem</h2>
          <p className="muted">Aparece só para jogadores logados, junto do <Link href="/criar">guia de criação</Link>.</p>
          <JoinUrlForm current={settings.characterJoinUrl ?? ''} />
        </>
      )}
    </>
  );
}

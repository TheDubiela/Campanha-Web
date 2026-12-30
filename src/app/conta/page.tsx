import { redirect } from 'next/navigation';
import { logout } from '@/app/actions';
import { currentUser } from '@/lib/session';
import { PasswordForm } from '@/components/Forms';

export const metadata = { title: 'Sua conta', robots: { index: false } };

export default async function Conta({ searchParams }: { searchParams: Promise<{ bemvindo?: string }> }) {
  const me = await currentUser();
  if (!me) redirect('/entrar?next=/conta');
  const welcome = (await searchParams).bemvindo;
  return (
    <>
      <h1>Sua conta</h1>
      {welcome && <p className="ok">Conta criada. No início do site aparecem agora também as suas fichas e anotações.</p>}
      <p>
        Usuário <b>{me.username}</b>, ligado a <b>{me.foundryUserName}</b> no Foundry
        {me.role === 'gm' && <span className="badge gm">mestre</span>}.
      </p>
      <form action={logout}><button className="ghost">Sair</button></form>
      <h2>Trocar senha</h2>
      <PasswordForm />
    </>
  );
}

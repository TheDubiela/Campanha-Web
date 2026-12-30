import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/session';
import { LoginForm } from '@/components/Forms';

export const metadata = { title: 'Entrar', robots: { index: false } };

export default async function Entrar({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (await currentUser()) redirect('/conta');
  const next = String((await searchParams).next ?? '/');
  return (
    <>
      <h1>Entrar</h1>
      <p className="muted">Para jogadores da mesa. A conta é criada pelo link de convite que o mestre envia.</p>
      <LoginForm next={next} />
    </>
  );
}

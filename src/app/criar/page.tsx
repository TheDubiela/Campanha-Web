import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/session';
import { CreateGuide } from '@/components/CreateGuide';

export const metadata = { title: 'Criar personagem', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function Criar() {
  if (!(await currentUser())) redirect('/entrar?next=/criar');
  return (
    <div className="reading">
      <nav className="crumbs"><Link href="/">Início</Link><span aria-hidden> › </span><Link href="/f">Fichas</Link></nav>
      <h1>Criar personagem</h1>
      <CreateGuide intro={false} />
    </div>
  );
}

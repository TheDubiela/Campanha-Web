import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { currentUser } from '@/lib/session';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Crônicas da Hélade', template: '%s · Crônicas da Hélade' },
  description: 'Atlas, lendas e fichas de uma campanha de D&D 5e na Grécia mítica.',
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#16222c', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const me = await currentUser();
  return (
    <html lang="pt-BR">
      <body>
        <header className="top">
          <div className="wrap top-in">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden>Ψ</span> Crônicas da Hélade
            </Link>
            <nav className="nav">
              <Link href="/busca">Buscar</Link>
              {me?.role === 'gm' && <Link href="/mestre">Mestre</Link>}
              {me ? <Link href="/conta">{me.foundryUserName ?? me.username}</Link> : <Link href="/entrar">Entrar</Link>}
            </nav>
          </div>
          <div className="meander" aria-hidden />
        </header>
        <main className="wrap">{children}</main>
        <footer className="foot wrap">
          Campanha de D&amp;D 5e mantida no Foundry VTT. Projeto aberto:{' '}
          <a href="https://github.com/TheDubiela/campanha-web">site</a> e <a href="https://github.com/TheDubiela/campanha-api">API</a>.
        </footer>
      </body>
    </html>
  );
}

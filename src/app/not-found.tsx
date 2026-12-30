import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <h1>Não encontrado</h1>
      <p className="lede">Este pergaminho não existe, ou é guardado só para alguns olhos.</p>
      <p><Link href="/entrar">Entrar</Link> · <Link href="/">Voltar ao início</Link></p>
    </>
  );
}

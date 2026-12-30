import Link from 'next/link';
import { apiOrNull } from '@/lib/api';
import { RACES, raceHref, type Race } from '@/lib/races';

const SECONDARY = RACES.filter((r) => r.tier === 'secundaria');
const TERTIARY = RACES.filter((r) => r.tier === 'terciaria');

const Names = ({ items }: { items: Race[] }) => <ul className="names">{items.map((r) => <li key={r.slug}><Link href={raceHref(r)}><b>{r.en}</b></Link>: {r.short}</li>)}</ul>;

/** Guia de criação de personagem. O link da campanha vem da API e só para quem está logado. */
export async function CreateGuide({ intro = true }: { intro?: boolean }) {
  const join = (await apiOrNull<{ characterJoinUrl: string | null }>('/v1/settings'))?.characterJoinUrl;
  return (
    <section className="guide">
      {intro && (
        <>
          <p className="eyebrow">Você ainda não tem ficha</p>
          <h2>Crie seu personagem</h2>
        </>
      )}
      <p>A ficha é feita no D&amp;D Beyond, dentro da campanha. Leia os quatro passos antes de começar: aqui dá para misturar raças.</p>
      {join
        ? <p><a className="btn big" href={join} target="_blank" rel="noopener noreferrer">Criar no D&amp;D Beyond ↗</a></p>
        : <p className="err">O link da campanha não está disponível agora. Peça ao mestre.</p>}

      <ol className="steps">
        <li>
          <h3>Entre na campanha</h3>
          <p>Abra o link acima, entre na sua conta do D&amp;D Beyond e crie um personagem novo.</p>
        </li>
        <li>
          <h3>Escolha a raça principal</h3>
          <p>Use as raças dos livros, do jeito normal. Elfos escolhem a linhagem como sempre.</p>
          <p>Em dúvida? Veja em <Link href="/racas">Raças do mundo</Link> quem são, onde e como vivem.</p>
          <p>Só não valem como principal: <b>Half-Elf, Half-Orc, Aasimar, Tiefling, Reborn, Dhampir, Dragonborn e Kobold</b>. Essas entram como mistura, no passo 3.</p>
        </li>
        <li>
          <h3>Pense na mistura, se quiser</h3>
          <p>As raças secundárias e terciárias se somam à principal. Dá para ser, por exemplo, um <b>elfo meio-orc aasimar</b>: Elf + Half-Orc + Aasimar (Lightning).</p>
          <p>Não vale repetir a mesma raça nas duas camadas, nem juntar <b>Elf com Half-Elf</b>, <b>Orc com Half-Orc</b> ou <b>Dragonborn com Kobold</b>.</p>
          <details><summary>Secundárias <span className="count">{SECONDARY.length}</span></summary><Names items={SECONDARY} /></details>
          <details><summary>Terciárias <span className="count">{TERTIARY.length}</span></summary><Names items={TERTIARY} /></details>
        </li>
        <li>
          <h3>Conte ao mestre qual mistura você quer</h3>
          <p>As misturas não ficam no D&amp;D Beyond. O mestre coloca na sua ficha do Foundry, com ataques e efeitos prontos.</p>
        </li>
      </ol>
      <p className="muted">A ficha aparece aqui no site depois que o mestre a trouxer para o Foundry e atualizar.</p>
    </section>
  );
}

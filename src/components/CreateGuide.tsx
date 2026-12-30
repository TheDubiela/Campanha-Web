import { apiOrNull } from '@/lib/api';

// Nomes exatamente como aparecem no D&D Beyond, para a busca encontrar.
const SECONDARY = ['[Secundaria] Half-Elf', '[Secundaria] Half-Orc', '[Secundaria] Lupino', '[Secundaria] Minotaur'];
const TERTIARY = [...['Acido', 'Cold', 'Fire', 'Lightning', 'Necrotic', 'Poison', 'Psychic', 'Radiant', 'Thunder'].map((t) => `[Terceario] Aasimar (${t})`), '[Terceario] Reborn'];

const Names = ({ items }: { items: string[] }) => <ul className="names">{items.map((n) => <li key={n}>{n}</li>)}</ul>;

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
          <h3>Entre na campanha e ligue o Homebrew</h3>
          <p>Abra o link acima, entre na sua conta do D&amp;D Beyond e crie um personagem novo. Na primeira tela da criação (<b>Home</b>), ligue a opção <b>Homebrew</b>. Sem ela, as misturas do passo 4 não aparecem.</p>
        </li>
        <li>
          <h3>Escolha a raça principal</h3>
          <p>Use as raças dos livros, do jeito normal. Elfos escolhem a linhagem como sempre, e Tiefling, Kobold e Dragonborn também valem.</p>
          <p>Só não use como raça principal as que estão nas listas do passo 3: elas entram como mistura.</p>
        </li>
        <li>
          <h3>Misture, se quiser</h3>
          <p>As raças secundárias e terciárias se somam à principal. Dá para ser, por exemplo, um <b>elfo meio-orc aasimar</b>: Elf + Half-Orc + Aasimar (Lightning).</p>
          <p>Duas misturas não valem: <b>Elf com Half-Elf</b> e <b>Orc com Half-Orc</b>.</p>
          <details><summary>Secundárias <span className="count">{SECONDARY.length}</span></summary><Names items={SECONDARY} /></details>
          <details><summary>Terciárias <span className="count">{TERTIARY.length}</span></summary><Names items={TERTIARY} /></details>
        </li>
        <li>
          <h3>Adicione as secundárias e terciárias como talentos</h3>
          <p>Elas não aparecem na lista de raças: são <b>feats</b>, colocados depois que a ficha estiver pronta. Na ficha, abra <b>Features &amp; Traits</b>, depois <b>Feats</b> e <b>Manage Feats</b>, e procure pelo nome, como <b>[Secundaria]</b> ou <b>[Terceario]</b>.</p>
        </li>
      </ol>
      <p className="muted">Terminou? Avise o mestre. A ficha aparece aqui depois que ele a trouxer para o Foundry e atualizar o site.</p>
    </section>
  );
}

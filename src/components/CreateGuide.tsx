import { apiOrNull } from '@/lib/api';

const PRIMARY = ['Dwarf', 'Elf', 'Gnome', 'Halfling', 'Orc'];
// Nomes exatamente como aparecem no D&D Beyond, para a busca encontrar.
const ELF_ONLY = ['Elf Drow', 'Elf Eladrin', 'Elf High', 'Elf Pallid', 'Elf Sea', 'Elf Shadar-kai', 'Elf Wood'].map((n) => `[Secundaria] ${n}`);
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
      <p>A ficha é feita no D&amp;D Beyond, dentro da campanha. Leia os quatro passos antes de começar: a escolha da raça aqui é diferente do normal.</p>
      {join
        ? <p><a className="btn big" href={join} target="_blank" rel="noopener noreferrer">Criar no D&amp;D Beyond ↗</a></p>
        : <p className="err">O link da campanha não está disponível agora. Peça ao mestre.</p>}

      <ol className="steps">
        <li>
          <h3>Entre na campanha e ligue o Homebrew</h3>
          <p>Abra o link acima, entre na sua conta do D&amp;D Beyond e crie um personagem novo. Na primeira tela da criação (<b>Home</b>), ligue a opção <b>Homebrew</b>. Sem ela, as raças da campanha não aparecem.</p>
        </li>
        <li>
          <h3>Escolha a raça principal</h3>
          <p>Na lista de espécies (<b>Species</b>), filtre por <b>Homebrew</b> e escolha a versão da campanha se quiser uma destas:</p>
          <ul className="picks">{PRIMARY.map((n) => <li key={n}>{n}{n === 'Elf' && <small>sem sub-raça</small>}</li>)}</ul>
          <p><b>Quer outra raça?</b> Pode, sem problema, desde que ela não seja uma variante dessas cinco nem esteja nas listas do passo 3.</p>
          <p><b>Fora da campanha:</b> Tiefling, Kobold e Dragonborn não estão disponíveis para personagens de jogadores.</p>
        </li>
        <li>
          <h3>Misture, se quiser</h3>
          <p>As raças secundárias e terciárias se somam à principal. Dá para ser, por exemplo, um <b>elfo meio-orc aasimar</b>: Elf + Half-Orc + Aasimar (Lightning).</p>
          <details><summary>Secundárias só para elfos <span className="count">{ELF_ONLY.length}</span></summary><Names items={ELF_ONLY} /></details>
          <details><summary>Outras secundárias <span className="count">{SECONDARY.length}</span></summary><Names items={SECONDARY} /></details>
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

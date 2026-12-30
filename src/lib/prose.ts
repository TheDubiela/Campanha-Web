/**
 * Arruma a apresentação do HTML que a API já limpou: tabelas com rolagem, listas "Rótulo: valor"
 * viram quadro, títulos ganham âncora. Só acrescenta marcação fixa; nunca insere texto vindo de fora.
 */
export interface Heading { id: string; text: string }

const text = (h: string) => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
const FACT = /^\s*(?:<p>)?\s*<strong>[^<]{1,60}(?::\s*<\/strong>|<\/strong>\s*:)/;

export function prettify(html: string, prefix = 's'): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const out = html
    .replace(/<img /g, '<img loading="lazy" ')
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>')
    .replace(/<ul>((?:(?!<\/?ul>)[\s\S])*)<\/ul>/g, (m, inner: string) => {
      const items = inner.split(/<li>/).slice(1);
      return items.length > 1 && items.every((i) => FACT.test(i)) ? `<ul class="facts">${inner}</ul>` : m;
    })
    .replace(/<(h[2-3])>([\s\S]*?)<\/\1>/g, (m, tag: string, inner: string) => {
      const label = text(inner);
      if (!label) return '';
      const id = `${prefix}-${headings.length + 1}`;
      headings.push({ id, text: label });
      return `<${tag} id="${id}">${inner}</${tag}>`;
    });
  return { html: out, headings };
}

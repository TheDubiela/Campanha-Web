/** Data curta no fuso da mesa. Só no servidor, para o texto não mudar entre servidor e navegador. */
export const when = (iso: string) =>
  new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });

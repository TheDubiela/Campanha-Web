# campanha-web

Site da minha campanha de D&D 5e numa Grécia mítica: atlas das cidades, regras da mesa e as fichas de cada jogador. Os dados vêm da [campanha-api](https://github.com/TheDubiela/campanha-api), que recebe um retrato do Foundry VTT.

- **Visitantes:** leem o que é público na campanha.
- **Jogadores:** entram com o link de convite do mestre e veem também a própria ficha e o que foi compartilhado com eles.
- **Mestre:** vê tudo e gera convites pelo celular, sem precisar ligar o computador do Foundry.

## Como funciona

- **Next.js 16 (App Router):** as páginas são renderizadas no servidor e só ele fala com a API. O navegador nunca recebe o endereço da API nem o token, que fica num cookie `httpOnly` e `SameSite=Lax`.
- **Comentários:** cada página de diário tem uma seção para jogadores logados que podem ler aquela página. O texto é exibido sem interpretar HTML.
- **Imagens:** passam pela rota `/img/[sha]`, que repassa o login de quem pede. Imagem restrita só sai para quem pode ver e nunca vai para cache público.
- **Login, convite e troca de senha:** são Server Actions, que já checam a origem do pedido contra CSRF. O token do convite fica depois do `#` no link, então nunca chega a um servidor, e é apagado da barra de endereço assim que a página abre.
- **Cabeçalhos de segurança:** CSP restrita, `frame-ancestors 'none'`, HSTS e `nosniff`.
- **HTML da campanha:** é limpo pela API com lista fechada de tags antes de chegar aqui.
- **Documentos restritos:** saem com `noindex` e respondem 404 para quem não tem acesso, igual a um documento que não existe.

## Rodando

```bash
npm install
cp .env.example .env.local   # API_URL=http://localhost:4000
npm run dev
```

Para ter dados sem banco, suba a API em memória com um retrato real. Na pasta da `campanha-api`: `npm run local -- retrato.json`.

Como publicar (Vercel + Render + Neon): veja o [guia na API](https://github.com/TheDubiela/campanha-api/blob/main/docs/PUBLICAR.md).

Licença MIT.

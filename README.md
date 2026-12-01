# GT Projeto × Maria Dumitrache

Site institucional e editorial em português brasileiro, com Next.js App Router, React, TypeScript, Tailwind CSS, GSAP e Motion.

## Desenvolvimento local

Requer Node.js 20.9 ou mais recente.

```bash
npm ci
npm run dev
```

Abra http://localhost:3000. Use `npm run typecheck` para verificar os tipos e `npm run build` para gerar a versão de produção.

## Conteúdo e publicação

- `src/content/site.ts` reúne navegação, serviços, projetos, artigos, contatos e espaços para testemunhos, logotipo e fotos da fundadora.
- `src/app/globals.css` define os tokens, layouts responsivos e estados de interação. Inter é a alternativa local para Inter Display. Schibsted Grotesk e Caveat também são servidas localmente via Next/Font.
- A imagem da cabine é ilustrativa e gerada. A foto provisória em Sobre representa um caderno. Os demais créditos fotográficos estão no rodapé.
- Substitua `heroImage` e `founderPortrait` com fotos autorizadas, preenchendo seus textos alternativos. Configure `officialLogo` para ativar a marca oficial.
- Cadastre somente histórias autorizadas e valide os números de impacto antes de publicá-los. Os nomes e os detalhes das etapas do G3 aguardam o material oficial.
- O Instagram é o contato exibido nesta versão. E-mail e telefone podem ser adicionados depois de confirmados. O formulário público fica omitido até que exista um serviço de envio.
- Revise os textos provisórios de privacidade e termos antes da publicação. Quando houver domínio confirmado, defina `SITE_URL` e, para liberar a indexação, `SITE_INDEXING=true` antes do build. As páginas legais provisórias mantêm `noindex`.

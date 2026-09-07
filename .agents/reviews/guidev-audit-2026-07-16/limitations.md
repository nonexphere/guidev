# Limitações e itens bloqueados

## Bloqueios externos observados

1. O contêiner não possui resolução DNS/egress de internet.
2. Conexão direta via IP/SNI para example.com, GitHub e Cloudflare Pages foi recusada.
3. O conector GitHub retornou HTTP 502 em tentativas repetidas de `get_repo` e busca.
4. O gateway web confirmou somente o título HTML da Home; não expôs DOM renderizado.
5. URLs de subrotas foram recusadas pela política de segurança do gateway, e a busca não as indexou.
6. O repositório não estava anexado como arquivo/workspace local.

## Consequências

Não foi possível executar: `git status`, `git log`, `npm ci`, lint, testes, build, dev server, Playwright, screenshots, vídeo, console/network, axe, Lighthouse, headers, Functions, source audit, slugs, redirects, admin, formulários, pixel diff ou produção-vs-local.

## O que este pacote prova

- que os documentos internos disponíveis se contradizem;
- que eles próprios registram faltas e defeitos específicos de assets;
- que a auditoria dinâmica ficou bloqueada por evidência de ambiente;
- que não houve fabricação de resultados.

## O que este pacote não prova

- que todos os defeitos documentais ainda estão presentes no commit atual;
- que ocorrem em produção;
- que não existem outros bugs;
- que o site atende WCAG, Core Web Vitals, SEO ou segurança.

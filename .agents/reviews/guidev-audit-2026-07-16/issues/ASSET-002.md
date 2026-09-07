---
id: ASSET-002
title: Assets principais de projetos não possuem variantes light aprovadas
status: OPEN
severity: P1
category: asset
subcategory: missing-theme-variants
confidence: ALTAMENTE PROVÁVEL
environment:
  source: documentation
  route: /projetos e /projetos/:slug
  viewport: all
  dpr: n/a
  browser: n/a
  theme: light
source_of_truth:
  type: internal-documentation-or-audit-contract
  path: ref/PENDING_ASSETS.md | ref/OTI_PRONTUARIO_ASSETS.md | audit brief
code_locations: []
assets: []
---

## Resumo

Os documentos listam como ausentes `project-hero-ai-brain-light.webp`, `project-featured-ai-lab-light.webp`, `project-card-ai-brain-light.webp` e `note-quill-geometry-light.webp`.

## Impacto para o usuário

Listagem e detalhe de projetos exibem fallback dark sobre superfície cream, quebrando contraste, unidade visual e fidelidade ao mock light.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

O mecanismo tenta variante light e cai no dark quando recebe 404.

## Resultado esperado

Todos os heros/cards de projeto têm variante light final no mesmo aspect ratio do par dark.

## Evidências

- PENDING_ASSETS.md: PR-001…PR-005
- OTI_PRONTUARIO_ASSETS.md: seção B1

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Feature de tema implementada antes de concluir o pacote de imagens.

## Confiança na causa

ALTAMENTE PROVÁVEL

## Correção recomendada

Gerar primeiro os quatro faltantes e validar `ThemeImage`/preload em listagem e todos os slugs.

## Critérios de aceite

- [ ] Nenhum request de variante light retorna 404
- [ ] Nenhum fallback dark é usado no tema light
- [ ] Cards e heros preservam foco e composição em desktop/mobile

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

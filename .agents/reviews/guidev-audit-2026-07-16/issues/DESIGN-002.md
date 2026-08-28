---
id: DESIGN-002
title: Instituto versus Iniciativas não possui contrato canônico comprovado
status: OPEN
severity: P2
category: design
subcategory: information-architecture
confidence: AMBIGUIDADE DE DESIGN
environment:
  source: audit-brief
  route: /instituto e /iniciativas
  viewport: all
  dpr: n/a
  browser: n/a
  theme: both
source_of_truth:
  type: internal-documentation-or-audit-contract
  path: ref/PENDING_ASSETS.md | ref/OTI_PRONTUARIO_ASSETS.md | audit brief
code_locations: []
assets: []
---

## Resumo

A tarefa exige decidir se as duas rotas são alias deliberado, duplicação, naming indefinido ou problema de SEO; nenhuma fonte acessível comprovou a decisão.

## Impacto para o usuário

Risco de conteúdo duplicado, navegação inconsistente, canonical incorreto e confusão editorial.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

Há duas nomenclaturas/rotas previstas e documentação de assets sob `initiatives/` usando “institute”.

## Resultado esperado

Uma rota e nome canônicos, com redirect/canonical explícitos para a alternativa.

## Evidências

- Brief de auditoria
- Paths de assets `initiatives/institute-*`

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Evolução do naming sem decisão formal registrada.

## Confiança na causa

AMBIGUIDADE DE DESIGN

## Correção recomendada

Registrar ADR de IA/SEO e aplicar a decisão em header, conteúdo, metadata, sitemap e redirects.

## Critérios de aceite

- [ ] Nome canônico aprovado
- [ ] Redirect preserva query/hash
- [ ] Canonical e sitemap apontam apenas para a rota escolhida

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

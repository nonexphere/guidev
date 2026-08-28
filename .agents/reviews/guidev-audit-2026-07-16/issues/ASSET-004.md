---
id: ASSET-004
title: Card light do Instituto tem proporção incompatível com o par dark
status: OPEN
severity: P2
category: asset
subcategory: aspect-ratio
confidence: ALTAMENTE PROVÁVEL
environment:
  source: documentation
  route: / e /iniciativas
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

`card-institute-world-light.webp` é descrito como 522×327 (1,60), contra 900×675 (1,33) do dark.

## Impacto para o usuário

`object-fit: cover` precisa cortar mais conteúdo ou deixa composição diferente do mock, com risco de cortar mãos/planeta.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

Resolução baixa e diferença de razão de 0,27.

## Resultado esperado

900×675, composição equivalente e sujeito central protegido para crops mobile.

## Evidências

- OTI_PRONTUARIO_ASSETS.md: A5

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Asset derivado de frame com formato diferente do slot final.

## Confiança na causa

ALTAMENTE PROVÁVEL

## Correção recomendada

Regenerar no formato nativo do card e criar variante mobile deliberada.

## Critérios de aceite

- [ ] 900×675 aprovado
- [ ] Assunto principal visível em todos os crops
- [ ] Desktop e mobile comparados ao board

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

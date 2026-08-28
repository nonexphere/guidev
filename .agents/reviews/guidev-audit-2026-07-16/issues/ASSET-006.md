---
id: ASSET-006
title: Hero light de Instituto tem resolução severamente insuficiente
status: OPEN
severity: P1
category: asset
subcategory: hero-low-resolution
confidence: ALTAMENTE PROVÁVEL
environment:
  source: documentation
  route: /iniciativas e /instituto
  viewport: desktop/ultrawide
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

`institute-hero-earth-hands-light.webp` é documentado como 522×327, enquanto o dark é 1600×900.

## Impacto para o usuário

Pixelização severa e perda do principal elemento visual em uma rota institucional importante, especialmente em 1440px+, DPR 2 e ultrawide.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

32,6% da largura do par dark e razão diferente.

## Resultado esperado

1600×900 ou 1920×1080, mais card 900×600 alinhado.

## Evidências

- OTI_PRONTUARIO_ASSETS.md: A8

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Frame pequeno de spritesheet usado como hero.

## Confiança na causa

ALTAMENTE PROVÁVEL

## Correção recomendada

Regenerar o hero antes de habilitar tema light publicamente.

## Critérios de aceite

- [ ] Hero >=1600×900
- [ ] Sem upscale no viewport 1920×1080 DPR1
- [ ] Crop mobile mantém mãos e Terra

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

---
id: ASSET-005
title: Capa destacada de artigo light será ampliada acima da resolução útil
status: OPEN
severity: P2
category: asset
subcategory: low-resolution
confidence: ALTAMENTE PROVÁVEL
environment:
  source: documentation
  route: /artigos e /artigos/:slug
  viewport: desktop/DPR2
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

`article-featured-horizon-light.webp` está documentado como 522×353 (~14 KB), contra 1200×720 no dark.

## Impacto para o usuário

A imagem tende a pixelizar no destaque e pode gerar composição/crop divergente.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

43,5% da largura do par dark e razão 1,48 contra 1,67.

## Resultado esperado

No mínimo 1200×720, ideal 1600×900 para hero.

## Evidências

- OTI_PRONTUARIO_ASSETS.md: A7

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Export de baixa resolução aceito como variante final.

## Confiança na causa

ALTAMENTE PROVÁVEL

## Correção recomendada

Regenerar capa e thumbnail separadamente; não usar a mesma miniatura como hero.

## Critérios de aceite

- [ ] Hero >=1200×720
- [ ] Thumbnail tem arquivo próprio
- [ ] DPR efetivo não exige upscale

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

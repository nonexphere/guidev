---
id: ASSET-001
title: Pipeline de recorte light produziu artefatos e baixa fidelidade em escala
status: OPEN
severity: P1
category: asset
subcategory: pipeline-quality
confidence: ALTAMENTE PROVÁVEL
environment:
  source: documentation
  route: multiple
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

O prontuário interno relata aproximadamente 151 arquivos `*-light.*` extraídos de spritesheets com chroma magenta e crop, muitos com resolução baixa, proporção ou composição incorreta.

## Impacto para o usuário

Artefatos magenta, crops inadequados, pixelização e inconsistência de composição podem afetar várias páginas e breakpoints.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

Assets finais foram derivados de sheets de múltiplos frames, sem garantia de resolução/aspecto equivalentes ao par dark.

## Resultado esperado

Um asset final por path, sem chroma residual, com resolução e composição alinhadas ao par dark e aos boards light.

## Evidências

- OTI_PRONTUARIO_ASSETS.md: contexto e critérios de rejeição

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Uso de recortes de spritesheet como arte final sem etapa rígida de QA binário/visual.

## Confiança na causa

ALTAMENTE PROVÁVEL

## Correção recomendada

Regenerar a lista P0/P1 a partir das referências dark; validar automaticamente dimensões, razão, bytes, alpha e pixels magenta antes de aceitar.

## Critérios de aceite

- [ ] Zero resíduo magenta/checker nos assets publicados
- [ ] Largura light >=70% do par dark, salvo ícones
- [ ] Diferença de aspect ratio <=0,15
- [ ] Revisão visual 200% aprovada

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

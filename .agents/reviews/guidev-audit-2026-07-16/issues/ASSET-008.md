---
id: ASSET-008
title: Textura de grain light é pequena para o padrão desejado
status: OPEN
severity: P3
category: asset
subcategory: texture-quality
confidence: ALTAMENTE PROVÁVEL
environment:
  source: documentation
  route: global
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

`noise-grain-light.png` é documentado como 309×324, enquanto o target editorial é 512 ou 1024 quadrado.

## Impacto para o usuário

Repetição perceptível, seam ou padrão visual óbvio em superfícies grandes, sobretudo ultrawide.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

Tile pequeno e não quadrado.

## Resultado esperado

Textura seamless 1024×1024, sutil e sem starfield.

## Evidências

- OTI_PRONTUARIO_ASSETS.md: A10

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Recorte reaproveitado sem geração seamless.

## Confiança na causa

ALTAMENTE PROVÁVEL

## Correção recomendada

Criar tile quadrado seamless e testar em 3440×1440.

## Critérios de aceite

- [ ] Sem emendas visíveis
- [ ] Sem repetição óbvia em ultrawide
- [ ] Sem estrelas ou magenta residual

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

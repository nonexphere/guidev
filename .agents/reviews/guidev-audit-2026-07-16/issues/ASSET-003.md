---
id: ASSET-003
title: Card light de servidores está muito abaixo da resolução e com aspecto errado
status: OPEN
severity: P2
category: asset
subcategory: low-resolution
confidence: ALTAMENTE PROVÁVEL
environment:
  source: documentation
  route: /projetos
  viewport: desktop/tablet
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

`project-card-servers-light.webp` é documentado como 336×294 (~11 KB), enquanto o par dark é 900×600; há ainda irmão de ~9 KB.

## Impacto para o usuário

Upscale perceptível, crop divergente e card visualmente inferior em telas comuns e DPR 2.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

Razão aproximada 1,14 contra 1,50 do dark, além de apenas 37% da largura.

## Resultado esperado

900×600 WebP de alta qualidade e motivo equivalente ao dark.

## Evidências

- OTI_PRONTUARIO_ASSETS.md: A6

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Recorte pequeno de sprite reutilizado como cover de card grande.

## Confiança na causa

ALTAMENTE PROVÁVEL

## Correção recomendada

Regenerar 900×600 e descartar/arquivar duplicata fraca se não houver uso.

## Critérios de aceite

- [ ] Dimensão >=900×600
- [ ] Aspect ratio 1,50 ±0,03
- [ ] Sem upscale no maior tamanho renderizado previsto

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

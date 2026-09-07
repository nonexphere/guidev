---
id: ASSET-007
title: Ícone de envio light é um crop minúsculo e não quadrado
status: OPEN
severity: P2
category: asset
subcategory: icon-quality
confidence: ALTAMENTE PROVÁVEL
environment:
  source: documentation
  route: /contato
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

`icon-send-light.png` é documentado como 64×60, contra 193×193 no dark.

## Impacto para o usuário

Ícone borrado, desalinhado e potencial alteração de layout/área clicável no CTA do formulário.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

Canvas não quadrado, aproximadamente um terço da resolução de referência.

## Resultado esperado

192×192 RGBA, glifo centralizado e padding consistente.

## Evidências

- OTI_PRONTUARIO_ASSETS.md: A9

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Crop direto do sheet data3.

## Confiança na causa

ALTAMENTE PROVÁVEL

## Correção recomendada

Regenerar/exportar vetor ou PNG 192×192 e validar bounding box visual.

## Critérios de aceite

- [ ] Canvas 192×192
- [ ] Centro óptico alinhado
- [ ] Sem disco escuro indesejado no tema light

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

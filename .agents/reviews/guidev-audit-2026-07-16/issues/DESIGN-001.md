---
id: DESIGN-001
title: Tema light não está pronto para equivalência visual com os mocks
status: OPEN
severity: P1
category: design
subcategory: theme-readiness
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

O inventário estima 11 entradas P0 para a Home, cerca de 35 pares fotográficos P1, 9 OGs e grupos de polish, totalizando aproximadamente 60 entradas geráveis.

## Impacto para o usuário

Habilitar o tema light antes desse fechamento cria experiência inconsistente entre rotas e pode expor assets dark, de baixa resolução ou com artefatos.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

Código de tema/motion é alegadamente existente, mas a camada de assets está incompleta e sem QA final.

## Resultado esperado

Feature flag permanece controlada até todos os P0/P1 e testes visuais essenciais passarem.

## Evidências

- PENDING_ASSETS.md: contagem e stop de engenharia

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Implementação técnica e produção de arte avançaram em ritmos diferentes.

## Confiança na causa

ALTAMENTE PROVÁVEL

## Correção recomendada

Definir release gate light: zero P0, zero 404, páginas críticas visualmente aprovadas em 390/768/1440/1920.

## Critérios de aceite

- [ ] Todos os P0 fechados
- [ ] P1 crítico fechado ou fallback explicitamente aprovado
- [ ] Regressão visual dark/light aprovada

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

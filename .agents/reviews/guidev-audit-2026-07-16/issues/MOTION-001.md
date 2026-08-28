---
id: MOTION-001
title: Status do sistema de motion existe apenas como afirmação documental
status: OPEN
severity: P2
category: motion
subcategory: verification-gap
confidence: BLOQUEADO
environment:
  source: documentation
  route: global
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

`PENDING_ASSETS.md` declara tokens, circular reveal, crossfade reduced-motion, page enter, scroll reveal e underline implementados, mas o source, build e produção não puderam ser acessados nesta execução.

## Impacto para o usuário

Não há evidência objetiva de conformidade token a token, reduced motion, FPS, cleanup ou compatibilidade.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

Somente declaração de status; zero vídeo, trace ou computed style coletado.

## Resultado esperado

Inventário executado no build, vídeos normal/slow, reduced motion e comparação com `ref/motion/system.json`.

## Evidências

- PENDING_ASSETS.md: seção Motion
- evidence/repository-access.log
- evidence/network-probe.log

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Bloqueio externo de acesso ao repositório e runtime nesta sessão.

## Confiança na causa

BLOQUEADO

## Correção recomendada

Executar `scripts/audit-playwright.mjs` e revisão estática quando o workspace estiver montado.

## Critérios de aceite

- [ ] Tokens comparados e documentados
- [ ] Reduced motion testado
- [ ] Sem conteúdo preso invisível
- [ ] Trace sem long tasks relevantes

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

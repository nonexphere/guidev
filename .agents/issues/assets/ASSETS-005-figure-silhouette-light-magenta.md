---
id: ASSETS-005
title: figure-silhouette-light.png com mancha magenta residual (~8%)
category: assets
type: bug
status: OPEN
severity: HIGH
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "public/assets/articles/covers/figure-silhouette-light.png — residual ~8%; mancha pink na base"
impact: >
  Silhueta de figura em capas light fica com artefato de chroma key visível.
proposed_action: >
  Reprocessar com limpeza de franja; ou recortar bbox e limpar alpha.
validation_notes: >
  Sem pixels magenta-visíveis na base; silhueta limpa em fundo transparente.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


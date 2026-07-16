---
id: ASSETS-002
title: project-featured-scale-light.webp empilha dois frames com barra preta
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
  - "public/assets/projects/project-featured-scale-light.webp — frames top/bottom + barra preta; 527x266 ~18KB"
  - "Conteúdo visual: dois renders isométricos de servers empilhados"
impact: >
  Asset de destaque light inutilizável como featured; parece erro de pipeline de crop.
proposed_action: >
  Recortar um único frame (preferir o superior ou o de melhor composição) ≥1200x675 ou 1400x800; reexportar WebP.
validation_notes: >
  Arquivo final com um único quadro, sem faixa preta horizontal.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


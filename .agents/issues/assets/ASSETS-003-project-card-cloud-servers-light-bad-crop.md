---
id: ASSETS-003
title: project-card-cloud-servers-light.webp crop multi-panel e resolução insuficiente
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
  - "public/assets/projects/project-card-cloud-servers-light.webp — 277x285 ~9KB; padrão multi-panel"
impact: >
  Mesmo defeito de servers-light; polui pasta projects e pode ser referenciado por engano.
proposed_action: >
  Reprocessar ou deletar se for lixo de pipeline; se mantiver, crop único ≥900x600.
validation_notes: >
  Não há multi-frame; tamanho e nitidez adequados a card de grade.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


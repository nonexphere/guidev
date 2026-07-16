---
id: ASSETS-020
title: icon-send-light.png crop mínimo (64x60, só contorno)
category: assets
type: risk
status: OPEN
severity: LOW
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "public/assets/icons/icon-send-light.png — 64x60 ~2.8KB paper plane outline"
  - "ref/PENDING_ASSETS.md nota crop pequeno — preferir SVG"
impact: >
  Botão enviar do contato light pode ficar fino/inconsistente com dark.
proposed_action: >
  Recortar de sheet em maior res ou substituir por SVG stroke gold.
validation_notes: >
  Ícone nítido ≥24px display com stroke consistente.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


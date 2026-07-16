---
id: ASSETS-019
title: ui-phone-mock-*-light.webp são scraps de board (3–5KB), não assets de produto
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
  - "public/assets/images/ui-phone-mock-1-light.webp … 5 — 152–202x353 · 3–5KB"
  - "Origem: boards motion/data3, não UI real do app"
impact: >
  Poluição do diretório de images; risco de uso acidental em páginas.
proposed_action: >
  Mover para ref/ ou pasta docs; não importar no src de produção.
validation_notes: >
  public/assets/images de produto sem phone-mocks de board; src sem referências.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


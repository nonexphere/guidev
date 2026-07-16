---
id: ASSETS-018
title: hero-horizon.png pesado (2.4MB) duplica hero-horizon.webp
category: assets
type: risk
status: OPEN
severity: MEDIUM
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "public/assets/images/hero-horizon.png — 1920x1080 ~2444KB"
  - "public/assets/images/hero-horizon.webp — 1920x1080 ~161KB"
impact: >
  Risco de referenciar PNG e degradar LCP/performance da home.
proposed_action: >
  Garantir que código só usa WebP; remover PNG de produção ou mover para ref/source.
validation_notes: >
  Nenhuma referência a hero-horizon.png no src; LCP sem PNG 2MB.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


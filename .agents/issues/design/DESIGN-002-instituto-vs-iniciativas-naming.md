---
id: DESIGN-002
title: Naming Instituto vs Iniciativas / rotas duplicadas
category: design
type: contract-drift
status: OPEN
severity: MEDIUM
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "Header: Iniciativas → /iniciativas"
  - "Quick nav e cards: Instituto → /instituto"
  - "App.tsx registra ambas rotas iniciativas e instituto"
  - "Mockups e motion misturam os dois nomes"
impact: >
  Usuário e devs não sabem qual é a página canônica do instituto humanitário.
proposed_action: >
  Decidir label+route canônicos; redirect da outra; unificar copy em mock/spec/content.
validation_notes: >
  Uma label no nav, um path canônico, redirect 301/SPA da variante.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


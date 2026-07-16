---
id: DOCS-001
title: PENDING_ASSETS.md parcialmente desatualizado após data3/data4
category: docs
type: gap
status: OPEN
severity: MEDIUM
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "ref/PENDING_ASSETS.md ainda lista P0 como se vários light não existissem"
  - "Arquivos LA-001…006 e vários article covers light já existem em public/"
  - "Não reflete crops multi-panel ruins nem residual magenta como defeitos abertos"
impact: >
  Time/agent pode regenerar o que já existe ou ignorar bugs reais de crop.
proposed_action: >
  Reescrever inventário: EXISTE / EXISTE_COM_DEFEITO / MISSING; linkar issues ASSETS-*.
validation_notes: >
  PENDING_ASSETS.md bate com filesystem e com issues abertas.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


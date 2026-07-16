---
id: DESIGN-003
title: Copyright © 2025 nos mockups vs © 2026 no build
category: design
type: contract-drift
status: OPEN
severity: LOW
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "ref/*.png mockups: © 2025 Guilherme Ferreira"
  - ".compare/desktop-full-v2.png e footer app: © 2026"
impact: >
  Inconsistência menor de branding entre referência e produto.
proposed_action: >
  Padronizar ano dinâmico no código e atualizar mockups quando regenerados.
validation_notes: >
  Footer app e mockups de referência com o mesmo ano ou nota de 'ano dinâmico'.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


---
id: ASSETS-007
title: divider-ornament-light.png com traço rosa e canvas preto incorreto
category: assets
type: bug
status: OPEN
severity: MEDIUM
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "public/assets/ornaments/divider-ornament-light.png — 523x62 ~3KB; stroke pink, fundo preto"
  - "Par dark divider-ornament.png existe; light deveria ser gold sobre transparente"
impact: >
  Divider light não combina com tema cream; cor e fundo errados.
proposed_action: >
  Reexportar stroke gold (#A67C42) em PNG transparente; remover fundo preto.
validation_notes: >
  Usado em página light: traço dourado legível sobre #F6F1E8 sem caixa preta.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


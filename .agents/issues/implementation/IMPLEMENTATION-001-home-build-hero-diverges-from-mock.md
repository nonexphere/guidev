---
id: IMPLEMENTATION-001
title: Home implementada diverge do mock no hero (paisagem fraca/ausente)
category: implementation
type: contract-drift
status: OPEN
severity: HIGH
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "ref/home.png: hero com paisagem montanhas + sol full-bleed"
  - ".compare/desktop-full-v2.png: hero dominado por geometria, paisagem pouco visível"
  - "public/assets/images/hero-horizon.webp existe em 1920x1080 — possível layering/CSS"
impact: >
  Primeira impressão do site não reproduz o mock premium aprovado.
proposed_action: >
  Revisar Hero.tsx/CSS: opacidade, z-index, overlay, height; garantir hero-horizon.webp visível como no mock.
validation_notes: >
  Screenshot home desktop próximo de ref/home.png no bloco hero.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


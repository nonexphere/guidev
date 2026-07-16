---
id: ASSETS-010
title: Hero light inclui ornaments e emblem baked-in (conflita com composição do app)
category: assets
type: contract-drift
status: OPEN
severity: HIGH
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "public/assets/images/hero-horizon-light.webp — cantos ornamentais + símbolo orbital pintados na foto"
  - "Dark separa foto de fundo + SVG/ornaments no layout (ref/home.json, implementação Hero)"
  - "Mock light e CSS de corner ornaments podem dobrar a moldura"
impact: >
  Risco de ornamentação duplicada e impossibilidade de animar emblem separado do fundo.
proposed_action: >
  Exportar variante clean (só paisagem+sol/céu) sem cantos/emblem; manter versão full só se documentada como mock-only.
validation_notes: >
  Hero light no app: ornaments SVG + foto limpa sem moldura duplicada.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


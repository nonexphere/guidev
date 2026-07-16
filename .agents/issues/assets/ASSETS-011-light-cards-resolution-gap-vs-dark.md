---
id: ASSETS-011
title: Cards e capas light com resolução muito abaixo dos pares dark
category: assets
type: gap
status: OPEN
severity: HIGH
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "card-ai-lab-light 458x543 vs dark 900x675"
  - "card-scale-architecture-light 505x362 vs dark 900x675"
  - "card-notebooks-articles-light 615x494 vs dark 900x675"
  - "card-institute-world-light 522x327 vs dark 900x675"
  - "article-cover-purpose-horizon-light 522x353 · 13KB vs dark 1600x686 · 75KB"
  - "library-featured-books-cube-light 409x345 vs dark 1400x900"
  - "institute-hero-earth-hands-light 522x327 vs dark 1600x900"
impact: >
  Tema light parece rascunho em retina; inconsistência de qualidade entre temas.
proposed_action: >
  Reexportar todos os pares light de home/articles/library/initiatives para ≥80% da resolução do dark (meta 900x675 cards, capas ≥1200px).
validation_notes: >
  Checklist de pares dark/light com dimensões ≥ meta; spot-check em home e artigos light.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


---
id: ASSETS-015
title: Thumbs de artigos com ~1KB / qualidade inútil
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
  - "public/assets/articles/covers/article-card-circular-tech-thumb.webp ~1KB 192x140"
  - "public/assets/articles/covers/article-featured-horizon-thumb.webp ~1KB 192x140"
  - "glyph-projects-cube.png 620B"
impact: >
  Listagens que usarem thumbs ficam borradas ou vazias; parece asset quebrado.
proposed_action: >
  Regenerar thumbs a partir do full (≥320px, qualidade legível) ou apontar UI para full/WebP médio.
validation_notes: >
  Thumbs ≥3–5KB com conteúdo legível; UI de lista nitida.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


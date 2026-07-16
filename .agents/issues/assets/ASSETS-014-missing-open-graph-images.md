---
id: ASSETS-014
title: Pasta public/og/ inexistente — OG images das specs light/dark ausentes
category: assets
type: gap
status: OPEN
severity: MEDIUM
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "public/og/ não existe no repositório"
  - "ref/light/*.json e PENDING_ASSETS.md OG-001…009 pedem /og/*-light.jpg 1200x630"
  - "index.html sem og:image canônico por página (wire separado)"
impact: >
  Compartilhamento social sem preview brandado; SEO incompleto.
proposed_action: >
  Criar public/og/ com 1200x630 por página (dark e/ou light); ligar meta tags no app.
validation_notes: >
  Arquivos OG existem; crawler preview mostra imagem brandada.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


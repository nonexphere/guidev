---
id: ASSETS-012
title: Falta project-hero-ai-brain-light.webp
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
  - "public/assets/projects/project-hero-ai-brain.webp existe (1400x800)"
  - "public/assets/projects/project-hero-ai-brain-light.webp — MISSING"
  - "ref/PENDING_ASSETS.md PR-001 lista o par light"
impact: >
  Página de detalhe de projeto / hero em light cai no fallback dark ou fica vazio.
proposed_action: >
  Gerar par light do cérebro neural (fundo cream, highlights âmbar) 1400x800 WebP e colocar no path.
validation_notes: >
  Arquivo existe; ThemeImage/projeto light carrega sem fallback dark indesejado.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


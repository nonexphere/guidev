---
id: ASSETS-013
title: Falta project-featured-ai-lab-light.webp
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
  - "public/assets/projects/project-featured-ai-lab.webp existe (1400x800)"
  - "public/assets/projects/project-featured-ai-lab-light.webp — MISSING"
  - "ref/PENDING_ASSETS.md PR-002"
impact: >
  Featured de projetos no light sem par; quebra paridade com mock light projetos.
proposed_action: >
  Gerar featured light do lab de IA 1400x800 e registrar no content se necessário.
validation_notes: >
  Arquivo presente e referenciado no content de projetos light.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


---
id: ASSETS-017
title: GitHub social existe só em light — dark ainda genérico
category: assets
type: gap
status: OPEN
severity: LOW
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "public/assets/social/social-github-light.png (+sm, outline, badge) existem"
  - "Sem social-github.png dark no inventário original (MISSING_ASSETS.md)"
  - "src/content/contato.ts inclui canal GitHub"
impact: >
  Canal GitHub no dark não tem o mesmo tratamento visual dos outros sociais.
proposed_action: >
  Exportar social-github.png dark (disco/outline gold) alinhado aos demais.
validation_notes: >
  Par dark/light de GitHub presentes e usados no contato.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


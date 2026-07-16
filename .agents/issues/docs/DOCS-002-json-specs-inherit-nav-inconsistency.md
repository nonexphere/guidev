---
id: DOCS-002
title: Specs JSON por tela herdam nav divergente dos mockups
category: docs
type: contract-drift
status: OPEN
severity: MEDIUM
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "ref/artigos.json, projetos.json, manifesto.json, contato.json — navigation.items diferentes"
  - "ref/home.json nav sem Biblioteca"
  - "ref/light/*.json herdam layout dos pares dark"
impact: >
  Implementação guiada por specs vai oscilar entre IAs de navegação.
proposed_action: >
  Após DESIGN-001, normalizar navigation em todos os JSON (dark+light) para a nav canônica.
validation_notes: >
  Todos *.json com o mesmo header nav canônico (exceto estados active).
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


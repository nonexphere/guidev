---
id: DESIGN-005
title: Biblioteca aparece em mockups de header mas não na nav canônica do código
category: design
type: gap
status: OPEN
severity: MEDIUM
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "ref/artigos.png, manifesto.png, light artigos/manifesto: Biblioteca no header"
  - "src/content/home.ts: Biblioteca só em quick-nav, não no header principal"
  - "Rota /biblioteca existe no App.tsx"
impact: >
  Usuário mobile/desktop sem caminho óbvio no header; mock promete item que o app não tem.
proposed_action: >
  Decidir: incluir Biblioteca no Header ou remover dos mockups de header e manter só quick-nav/footer.
validation_notes: >
  Header real = mock canônico; docs atualizados.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


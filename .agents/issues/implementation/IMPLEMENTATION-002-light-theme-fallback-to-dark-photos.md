---
id: IMPLEMENTATION-002
title: Tema light ainda depende de fallbacks dark quando pares fracos/ausentes
category: implementation
type: risk
status: OPEN
severity: HIGH
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "ref/PENDING_ASSETS.md: sem assets light o site usa fallback dark"
  - "Pares project hero/featured light missing"
  - "Vários light cards sub-resolvidos"
  - "src/content/home.ts imageLight paths para cards home"
impact: >
  Toggle light parece 'dark com fundo cream' em páginas sem par fotográfico de qualidade.
proposed_action: >
  Completar pares P0/P1 light e validar cada página em light mode sem foto dark residual.
validation_notes: >
  Checklist manual: home, artigos, projetos, projeto, instituto, biblioteca em light — fotos coerentes cream.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


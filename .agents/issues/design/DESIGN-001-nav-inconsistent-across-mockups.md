---
id: DESIGN-001
title: Navegação inconsistente entre mockups dark/light e specs
category: design
type: contract-drift
status: OPEN
severity: HIGH
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "ref/home.png — Início Manifesto Projetos Artigos Iniciativas Contato"
  - "ref/artigos.png / manifesto.png — incluem Biblioteca"
  - "ref/projetos.png / projeto.png / contato.png — Início Sobre Tecnologias Projetos Contato"
  - "ref/light/* repete as mesmas variantes"
  - "src/content/home.ts nav canônica: Início Manifesto Projetos Artigos Iniciativas Contato (sem Biblioteca)"
impact: >
  Specs JSON e implementação divergem; Biblioteca some e volta; Sobre/Tecnologias não existem no app.
proposed_action: >
  Congelar nav canônica (recomendada: a do código + decisão explícita se Biblioteca entra no header). Atualizar todos mockups/specs ou marcar variantes como 'exploratory'.
validation_notes: >
  Um único mapa de rotas documentado; mockups e Header.tsx alinhados.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


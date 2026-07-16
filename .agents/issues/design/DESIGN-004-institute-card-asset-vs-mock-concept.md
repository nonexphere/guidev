---
id: DESIGN-004
title: Card Instituto processado diverge do mock (pomba+louros vs mãos+Terra simples)
category: design
type: contract-drift
status: OPEN
severity: MEDIUM
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "ref/home.png ecosystem card: mãos sustentando planeta"
  - "public/assets/images/card-institute-world.webp: mãos + pomba + louros + moldura densa"
  - ".compare/desktop-full-v2.png mostra asset com pomba"
impact: >
  Identidade do instituto no site não bate com o mock aprovado de home.
proposed_action: >
  Ou regenerar asset mais próximo do mock, ou atualizar mock/spec aceitando a versão heráldica.
validation_notes: >
  Mock e asset de card Instituto visualmente alinhados por decisão documentada.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


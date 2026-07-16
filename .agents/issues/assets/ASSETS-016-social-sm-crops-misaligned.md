---
id: ASSETS-016
title: Recortes social *-sm desalinhados — usar versões grandes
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
  - "ref/MISSING_ASSETS.md: 'Recrop social — alguns recortes pequenos (*-sm) saíram desalinhados'"
  - "public/assets/social/*-sm.png e *-light-sm.png (64px, bbox irregular)"
impact: >
  Ícones sociais pequenos parecem tortos/cortados; piora contato e footer.
proposed_action: >
  Não referenciar *-sm no código; recortar de novo com padding uniforme ou gerar SVG.
validation_notes: >
  Nenhum import de *-sm; ícones sociais visualmente centrados.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


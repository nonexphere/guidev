---
id: ASSETS-001
title: project-card-servers-light.webp é crop multi-panel inválido
category: assets
type: bug
status: OPEN
severity: HIGH
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "public/assets/projects/project-card-servers-light.webp — dois frames + barra preta; 336x294 ~10KB"
  - "Comparação: public/assets/projects/project-card-servers.webp dark limpo 900x600 ~69KB"
  - "Origem provável: panel-detect falho em ref/data4 sheets"
impact: >
  Card de projetos no tema light exibe contact sheet em vez de imagem única; quebra fidelidade do mock e qualidade de produção.
proposed_action: >
  Reprocessar sheet de origem; exportar um único painel limpo ≥900x600 WebP; substituir o arquivo atual. Não usar multi-tile.
validation_notes: >
  Abrir o WebP: deve mostrar uma única composição de servidores/infra, sem barra preta e sem segundo frame. Dimensão ≥900px no lado maior.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`


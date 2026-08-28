---
id: DOCS-001
title: Inventários canônicos de assets se contradizem no mesmo dia
status: OPEN
severity: P1
category: docs
subcategory: source-of-truth
confidence: CONFIRMADO
environment:
  source: documentation
  route: global
  viewport: n/a
  dpr: n/a
  browser: n/a
  theme: light
source_of_truth:
  type: internal-documentation-or-audit-contract
  path: ref/PENDING_ASSETS.md | ref/OTI_PRONTUARIO_ASSETS.md | audit brief
code_locations: []
assets: []
---

## Resumo

`ref/PENDING_ASSETS.md` declara que todos os itens listados estão ausentes e que `public/og/` não existe; `ref/OTI_PRONTUARIO_ASSETS.md`, produzido no mesmo dia, afirma que cerca de 151 variantes light e os OGs 1200×630 existem, embora muitos estejam ruins.

## Impacto para o usuário

Agentes e pessoas podem gerar arquivos duplicados, sobrescrever material existente, estimar o trabalho incorretamente e tomar decisões de deploy com base em estado falso.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

Duas fontes tratadas como inventário de engenharia apresentam estados mutuamente exclusivos.

## Resultado esperado

Um inventário único, gerado do filesystem e versionado com timestamp/commit, distinguindo `missing`, `present_bad`, `present_ok`, `unused` e `not_wired`.

## Evidências

- File Library: PENDING_ASSETS.md
- File Library: OTI_PRONTUARIO_ASSETS.md

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Documentos atualizados por fluxos diferentes sem reconciliação automática com o repositório.

## Confiança na causa

CONFIRMADO

## Correção recomendada

Substituir listas manuais por `assets.csv/json` gerado por script; manter um único arquivo canônico e transformar os demais em links/visões derivadas.

## Critérios de aceite

- [ ] Inventário reproduzível contém hash e dimensão de cada arquivo
- [ ] Nenhum path aparece simultaneamente como ausente e existente
- [ ] CI falha quando a documentação divergir do filesystem

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

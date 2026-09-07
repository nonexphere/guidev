---
id: CODE-001
title: Wiring de assets light é incompleto fora da Home
status: OPEN
severity: P2
category: code
subcategory: theme-assets
confidence: ALTAMENTE PROVÁVEL
environment:
  source: documentation
  route: projetos, biblioteca, artigos, footer/contato
  viewport: all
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

O prontuário separa como pendência de engenharia conectar `imageLight` em projetos, biblioteca, artigos, Footer social e OG; também afirma que social light existe, porém o app ainda usa paths dark.

## Impacto para o usuário

Mesmo assets existentes ou regenerados podem nunca aparecer; o tema light permanece parcialmente dark.

## Passos para reproduzir

1. Abra as fontes citadas em **Evidências** no mesmo commit.
2. Localize os paths/estados descritos.
3. Quando o workspace estiver acessível, valide o arquivo real e a renderização nas rotas indicadas.

## Resultado atual

Home usa ThemeImage/paths explícitos, mas outras áreas teriam hardcodes ou ausência de `imageLight`.

## Resultado esperado

Toda imagem temática passa por contrato único com dark/light/mobile/thumb e fallback observável.

## Evidências

- OTI_PRONTUARIO_ASSETS.md: contexto e “Fora do escopo OTI”

## Comparação com a referência

A comparação dinâmica com mock/build/produção ficou bloqueada quando indicado pela confiança. A evidência documental foi preservada sem elevar hipótese a bug de produção confirmado.

## Causa provável

Adoção incremental do componente de tema.

## Confiança na causa

ALTAMENTE PROVÁVEL

## Correção recomendada

Mapear todos os `<img>`/backgrounds; migrar para um contrato tipado; falhar em desenvolvimento quando variante obrigatória faltar.

## Critérios de aceite

- [ ] Nenhuma rota light carrega path dark não autorizado
- [ ] Todos os registros de conteúdo suportam variantes
- [ ] Teste E2E intercepta 404 e fallback

## Testes de regressão necessários

- Executar em dark e light.
- Cobrir 390×844, 768×1024, 1440×900 e 1920×1080.
- Verificar console, network, imagem natural/renderizada e fallback.
- Atualizar inventário gerado por máquina.

## Problemas relacionados

Consulte `issues-index.md`.

# Relatório mestre — auditoria forense Guidev

## 1. Metodologia

A execução seguiu abordagem **evidence-first/fail-closed**. O arquivo de tarefa foi lido integralmente. Foram tentados acesso local ao repositório, conector GitHub, gateway web e rede direta. Com o bloqueio dinâmico, a análise prosseguiu sobre documentos do projeto disponíveis na File Library, sempre classificando fatos documentais separados de bugs confirmados em produção.

## 2. Ambiente

Consulte `evidence/environment.txt`. Resumo: Linux, Node 22.16.0, npm 10.9.2, Python 3.13.5, Chromium 138 disponível no filesystem; Firefox/WebKit indisponíveis. O browser não pôde acessar a internet porque o contêiner não possui egress/proxy funcional.

## 3. Acesso ao repositório e produção

- `git clone`: falhou por resolução DNS.
- Testes com `curl --resolve` para IPs conhecidos: conexão recusada imediatamente.
- Conector GitHub: `get_repo` e `search_repositories` retornaram HTTP 502 repetidamente.
- Produção via gateway web: título HTML da Home confirmado como **“Guilherme Ferreira — Tecnologia, Pesquisa e Impacto Real”**; zero linhas de DOM/conteúdo foram disponibilizadas.
- Subrotas: bloqueadas pela política do gateway e não indexadas de modo utilizável.

Evidências: `evidence/repository-access.log`, `evidence/network-probe.log`, `evidence/production-access.log`.

## 4. Cobertura real

| Dimensão | Executado | Resultado |
|---|---:|---|
| Leitura do supertask | sim | completa |
| Tentativa de clone | sim | bloqueada |
| Tentativa de conector GitHub | sim, múltiplas | 502 |
| Home produção | parcial | título/HTML confirmado; DOM não acessível |
| Rotas públicas | inventariadas 10 + 4 aliases | execução bloqueada |
| Admin | inventariadas 6 | execução bloqueada |
| Slugs | 0 descobertos | bloqueado sem repo/DOM |
| Viewports | 30 planejados | 0 executados |
| Browsers | Chromium disponível | 0 navegações externas |
| Lint/test/build | 0 | bloqueado sem workspace |
| Lighthouse/axe | 0 | bloqueado |
| Screenshots/vídeos | 0 | bloqueado |
| Documentos internos analisados | 3 principais | concluído |
| Registros de assets catalogados | 49 | estado documental, sem inspeção binária |
| Issues | 16 | 2 confirmadas documentais; demais qualificadas |

## 5. Hierarquia de fontes adotada

1. **Filesystem/build/runtime observado** — seria canônico, mas ficou indisponível.
2. **Mock/spec no mesmo commit** — indisponível como arquivo visual nesta execução.
3. **Documentação interna mais específica com dimensões** — usada como evidência documental.
4. **Inventários gerais** — tratados como hipótese quando contraditórios.
5. **Brief de auditoria** — contrato de teste, não prova de bug.

## 6. Rotas

A matriz completa está em `data/routes.csv` e `data/coverage.csv`. Apenas `/` teve verificação parcial de reachability/título pelo gateway. Nenhum redirect, 404, alias, slug ou fluxo admin foi declarado correto.

## 7. Build, lint e testes

Não executados porque o repositório não pôde ser obtido. Esta ausência é explicitamente **BLOQUEADA**, não “passou”. Os scripts exigidos e a sequência operacional estão em `scripts/README.md`.

## 8. Visual e responsividade

Não houve captura renderizada. Os achados visuais são restritos a dimensões/estados relatados pelos documentos. Pontos prioritários: hero do Instituto 522×327, card de servidores 336×294, capa de artigo 522×353, card Instituto 522×327 e ícone send 64×60.

## 9. Assets

O maior problema comprovável é o contrato de asset light:

- cerca de 151 arquivos relatados como extraídos de spritesheets;
- risco sistêmico de chroma magenta, crop, resolução e composição;
- variantes essenciais de projetos ausentes;
- heros/cards em resolução inferior ao slot;
- wiring incompleto fora da Home;
- documentação contraditória sobre presença de OGs e demais arquivos.

Veja `reports/assets-report.md`, `data/assets.csv` e issues `ASSET-*`.

## 10. Motion

A documentação declara que tokens, circular reveal, reduced-motion crossfade, page enter, scroll reveal e underline existem. Isso não foi validado contra código/computed style/vídeo/trace. Classificação: **BLOQUEADO**, issue `MOTION-001`.

## 11. Funcional

Links, menus, formulários, redirects, 404, persistência, estados de API e admin não foram exercitados. Nenhuma conclusão positiva ou negativa foi emitida.

## 12. Acessibilidade

Axe, teclado, árvore de acessibilidade, contraste e reflow não foram executados. O relatório não atribui conformidade WCAG 2.2 AA.

## 13. Performance

Lighthouse e Core Web Vitals não foram medidos. Arquivos muito pequenos apontam baixa qualidade visual, não necessariamente peso excessivo. Nenhuma nota de performance foi fabricada.

## 14. SEO

Achados documentais:

- `index.html` é relatado sem `og:image` conectado;
- estado dos nove OGs light é contraditório;
- canonical/aliases/404/SPA não puderam ser validados;
- Instituto/Iniciativas e Biblioteca/Pesquisa exigem decisão canônica.

## 15. Segurança e privacidade

Headers, bundle, secrets, source maps, Functions, auth e CORS não foram acessados. Nenhuma alegação de segurança foi feita.

## 16. Código e arquitetura

Não houve inspeção de `src/**` ou `functions/**`. O único achado de wiring vem do prontuário interno, classificado como altamente provável. O script futuro deve confirmar locais exatos antes da correção.

## 17. Conteúdo e IA

As ambiguidades Instituto/Iniciativas e Biblioteca/Pesquisa permanecem decisões humanas. Copy, ortografia e conteúdo por slug não foram auditados.

## 18. Produção versus repositório

Comparação indisponível. O relatório só confirma que a Home de produção respondeu com o título esperado pelo gateway. Não há SHA, branch ou confirmação de paridade com `main`.

## 19. Roadmap priorizado

### Bloqueadores antes do próximo deploy light

1. Gerar inventário real do commit e reconciliar DOCS-001/SEO-002.
2. Fechar ASSET-001, ASSET-002 e ASSET-006.
3. Concluir CODE-001 e impedir fallback silencioso obrigatório.
4. Rodar build/lint/test e smoke de todas as rotas.
5. Executar screenshots dark/light em 390, 768, 1440 e 1920.

### P1

- Regenerar heros/projetos e pipeline de assets.
- Gate de release do tema light.

### P2

- Cards/capas/ícone, OG metadata, wiring social, decisões de canonical.

### Quick wins

- Gerar `assets.csv` do filesystem.
- Adicionar `og:image` de fallback absoluto.
- Falhar em dev/CI quando variante obrigatória retornar 404.

### Motion/A11y/Performance/Security

Executar a matriz dinâmica após obter o workspace; não liberar com base em documentação.

## 20. Limitações

Detalhadas em `limitations.md`. A principal é externa: ausência de acesso ao workspace/rede. O relatório é útil para triagem e preparação, mas **não satisfaz os critérios de conclusão integral do supertask**.

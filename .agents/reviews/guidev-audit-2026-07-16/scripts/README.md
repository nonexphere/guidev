# Como completar a auditoria no workspace

1. Copie esta pasta para fora do source ou mantenha em `.audit/` sem commit.
2. Rode `scripts/run-audit.sh /caminho/do/guidev .audit/<timestamp>`.
3. Suba o build local em uma porta conhecida.
4. Instale ferramentas apenas de forma temporária: `npm i --no-save playwright @axe-core/playwright`.
5. Instale os browsers Playwright se necessário.
6. Rode `BASE_URL=http://127.0.0.1:PORT OUT=.audit/<timestamp> node scripts/audit-playwright.mjs`.
7. Rode Lighthouse 3× mobile/desktop em produção e local, guardando JSON/HTML.
8. Gere overlays/diffs usando os mockups do mesmo commit e viewport exato.
9. Atualize as issues apenas com evidência real; mude `ALTAMENTE PROVÁVEL` para `CONFIRMADO` ou feche como não reproduzido.

Os scripts são não destrutivos; não fazem login, submit real, alteração de conteúdo ou deploy.

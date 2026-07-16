# Próximos passos — guidev (pendente)

**Atualizado:** 2026-07-16  
**Contexto completo:** `ref/work-in-progress.md`  
**Issues abertas:** `.agents/issues/INDEX.md` (29 OPEN)  
**OTI:** `ref/OTI_PRONTUARIO_ASSETS.md`

---

## Estado ao fechar esta wave

| Item | Status |
|------|--------|
| Código dark + light (tokens, ThemeImage, motion base) | No repo |
| Botão de tema claro | **OCULTO** (`LIGHT_THEME_UI_ENABLED = false` em `src/theme/featureFlags.ts`) — código light **não** removido |
| Fotos light de produção | **Não prontas** (sprite data3/4 ruins; crops do mock soft) |
| Issues auditoria visual | Em `.agents/issues/` |
| Git | Commits locais + push/deploy desta wave |

---

## Falta fazer (ordem sugerida)

### P0 — Visual light (quando reativar o botão)

1. Masters fotográficos light (OTI ou regeneração):
   - Hero 1920×1080 sem ornaments baked
   - Cards home 900×675 (AI lab landscape, servers, notebooks, institute)
   - Project covers missing: `project-hero-ai-brain-light`, `project-featured-ai-lab-light`, `project-card-ai-brain-light`, `note-quill-geometry-light`
   - Regenerar crops multi-panel ruins (ASSETS-001…003)
2. Limpar magenta residual (glow-ring, silhouette, ornaments) — ASSETS-004…008
3. Chrome MCP: comparar `ref/light/*.png` vs site rota a rota
4. Setar `LIGHT_THEME_UI_ENABLED = true` só após aceite visual

### P1 — Design / produto

5. DESIGN-001 — Nav consistente entre mocks e código  
6. DESIGN-002 — Instituto vs Iniciativas / rotas  
7. DESIGN-005 — Biblioteca no header?  
8. IMPLEMENTATION-001 — Home hero vs mock  

### P2 — Motion

9. Deep-dive `ref/motion/system.json` + boards PNG vs `src/styles/motion.css`  
10. Stagger/hero/micro-interações por página  

### P3 — Docs / polish

11. Atualizar `PENDING_ASSETS.md` (DOCS-001 stale)  
12. OG quality (home/manifesto/contato fracos)  
13. Social-sm, icon-send, github dark (ASSETS-016…020)  

---

## Como reativar o tema claro

```ts
// src/theme/featureFlags.ts
export const LIGHT_THEME_UI_ENABLED = true;
```

Validar no Chrome com `localStorage theme=light` e mocks em `ref/light/`.

---

## Comandos úteis

```bash
npm test && npm run build
npm run deploy   # Cloudflare Pages (requer CLOUDFLARE_PAGES_TOKEN)
```

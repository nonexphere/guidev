# Work in progress — guidev (sessão light + motion + assets)

**Projeto:** `/home/guilherme/websites/guidev`  
**Site:** portfólio institucional Guilherme Ferreira (Vite 8 + React 19 + TS + CSS modules)  
**Deploy alvo:** Cloudflare Pages + Functions + KV  
**Documento gerado:** 2026-07-16  
**Última atualização:** 2026-07-16 — issues commitadas; botão light oculto (`LIGHT_THEME_UI_ENABLED=false`); ver `ref/NEXT_STEPS.md`  
**Propósito:** handoff completo para revisão (GPT / outro agente / humano) — intenções, histórico, paths, estado, próximos passos e **como validar no Chrome MCP**.

---

## 1. Intenção original do produto

Construir um site pessoal **premium, contemplativo, editorial**, não um portfólio de startup genérico:

- **Marca:** “Tecnologia, Pesquisa e Impacto Real”
- **Domínios:** Arquitetura, IA, Infraestrutura, Projetos Humanos
- **Tom:** visão, ética, conhecimento, instituto humanitário em formação
- **Visual:** `dark_mystic_editorial` (base) + par **`light_mystic_editorial`** (cream `#F6F1E8` + ouro `#A67C42`)
- **Fidelidade alta** aos mocks em `ref/` (dark) e `ref/light/` (light)
- **Motion** definido em `ref/motion/` (tokens, boards, specs por página)
- **Admin** CMS leve (artigos, contato, token Bearer `ADMIN_TOKEN`)

### Intenções explícitas do Guilherme nesta sessão (cronológica)

1. Corrigir assets do manifesto desalinhados; biblioteca fora do padrão; footer/links em detalhe.
2. Deploy + senha admin; consertar login (HTML-as-JSON, `api.login is not a function`).
3. **Goal grande:** tema light + sistema de motion completo + inventário de assets + Chrome + subagents; parar só em gaps de asset.
4. Inventário de assets pendentes; processar `ref/data3` e `ref/data4` (chroma magenta + crop).
5. **Prontuário detalhado para OTI** (o que falta / errado / regenerar).
6. Implementar o máximo com assets já no disco; gerar prompt de goal para continuar.
7. Goal: integrar pack OTI v2, validar, commitar (deploy se pedido).
8. **Loop Chrome** validando light em tempo real.
9. **Reclamação crítica:** light “muito zoado” — fundos e imagens ruins; sensação de estarmos nos perdendo.
10. Recovery: parar de usar crops ruins; dark masters no cream.
11. **Agora:** cores de fonte light ruins; **commitar sempre**; olhar `ref/` (fotos light nos mocks); recortar de lá; **documento `work-in-progress.md`** com tudo para análise posterior; detalhar motion e validação Chrome MCP.

---

## 2. Goals / waves (resumo)

| Wave | Objetivo | Resultado |
|------|----------|-----------|
| Light + motion code | Tokens, ThemeProvider, reveal circular, page enter, ThemeImage | Em grande parte **feito** no código |
| data3/data4 | Preencher `*-light` a partir de sprites magenta | Preencheu paths, **qualidade visual inaceitável** (sprite crops) |
| OTI prontuário | Brief para regenerar masters | `ref/OTI_PRONTUARIO_ASSETS.md` |
| Integração + wiring | ThemeImage, social GitHub, og:image, inventário | Feito; depois **revertido uso de fotos light ruins** |
| Chrome loop | Validar rotas light | Achou bugs ThemeImage + HMR; confirmou assets ruins |
| Recovery photo policy | Não usar sprite light | Dark masters no cream; ThemeImage **opt-in** |
| Mock crops (esta wave) | Recortar hero/cards de `ref/light/*.png` | Exports novos em `public/assets/images/*-light*` (soft se upscale) |
| WIP doc + cores + commit | Documentar + contraste texto + git | Este arquivo + commits |

---

## 3. Stack e paths de código relevantes

| Área | Path |
|------|------|
| App entry | `src/main.tsx`, `index.html` |
| Tokens dark/light | `src/styles/tokens.css` |
| Motion CSS | `src/styles/motion.css` |
| Tipografia | `src/styles/typography.css`, `src/styles/global.css` |
| Theme context | `src/theme/ThemeContext.tsx`, `src/theme/resolve.ts` |
| Light path helper | `src/theme/lightAsset.ts` (helper existe; **ThemeImage não auto-deriva mais**) |
| ThemeImage | `src/components/ThemeImage/ThemeImage.tsx` — **só `lightSrc` explícito** |
| Hero | `src/components/Hero/Hero.tsx`, `Hero.module.css` |
| Ecossistema cards | `src/components/EcosystemSection/…`, `src/content/home.ts` |
| Projetos content | `src/content/projetos.ts` |
| Assets estáticos | `public/assets/**` |
| OG | `public/og/*-light.jpg` |
| Functions admin | `functions/api/admin/**` |
| Testes tema | `src/theme/theme.test.ts` |

---

## 4. Referências de design (CANÔNICAS)

### 4.1 Mocks dark (UI final dark — seguir layout)

| Página | Mock PNG | Spec JSON |
|--------|----------|-----------|
| Home | `ref/home.png` | `ref/home.json` |
| Manifesto | `ref/manifesto.png` | `ref/manifesto.json` |
| Projetos | `ref/projetos.png` | `ref/projetos.json` |
| Projeto | `ref/projeto.png` | `ref/projeto.json` |
| Artigos | `ref/artigos.png` | `ref/artigos.json` |
| Artigo | `ref/artigo.png` | `ref/artigo.json` |
| Biblioteca | `ref/biblioteca.png` | `ref/biblioteca.json` |
| Contato | `ref/contato.png` | `ref/contato.json` |
| Iniciativas | `ref/iniciativas.png` | `ref/iniciativas.json` |

### 4.2 Mocks light (UI final light — **fonte da verdade visual cream**)

Pasta: **`ref/light/`**

| Arquivo | Uso |
|---------|-----|
| `ref/light/design-system.json` | Tokens oficiais light (cores, type, etc.) |
| `ref/light/home.json` … `projetos.json` etc. | Specs por página light |
| `ref/light/ChatGPT Image 16 de jul. de 2026, 02_11_25 (1).png` | **Mock home light** (desktop+mobile) — **base dos crops de hero/cards** |
| `ref/light/ChatGPT Image 16 de jul. de 2026, 02_11_25 (2).png` | Mock artigo light |
| `(3)`…`(9).png` | Outras páginas light (manifesto, projetos, biblioteca, etc.) |

**Importante:** esses PNGs são **boards de UI completa** (browser mock), não sprites magenta.  
Crops de foto a partir deles ficam **limitados pela resolução do mock** (ex.: card ~150px de largura no board → upscale suave).

### 4.3 Motion (prioridade alta — ainda incompleto em fidelidade)

Pasta: **`ref/motion/`**

| Arquivo | Conteúdo |
|---------|----------|
| `ref/motion/system.json` | Sistema de motion (durações, easing, reveal, theme switch, reduced motion) |
| `ref/motion/home.json` | Motion da home |
| `ref/motion/manifesto.json` | Motion manifesto |
| `ref/motion/projetos.json` | Motion projetos |
| `ref/motion/artigo.json` | Motion artigo |
| `ref/motion/biblioteca.json` | Motion biblioteca |
| `ref/motion/ChatGPT Image 16 de jul. de 2026, 00_20_03 (1..5).png` + `(6).png` | **Boards visuais de motion** (referência de animação — **não** copiar para `public/`) |
| `ref/motion_draft.md` | Rascunho textual motion |

**Implementado no CSS/JS:** page-enter, scroll reveal, nav underline, theme circular reveal + crossfade reduced-motion.  
**Ainda fraco vs boards:** timing fino por página, stagger hero, micro-interações, line-draw ornaments, paridade total com `system.json`.

### 4.4 Packs de geração de assets (origem das imagens)

| Pasta | O que é | Qualidade no site |
|-------|---------|-------------------|
| `ref/data1/` … `data2/` | Sheets iniciais | Base dark / misc |
| `ref/data_artigos/`, `ref/data_shared/` | Covers e shared | Dark / parcial |
| `ref/data3/` | 15 sheets magenta (light attempt) | **Crops ruins** se usados cegamente |
| `ref/data4/` | 9 sheets (servers, social, OGs…) | Melhor que data3 em partes; ainda não master |
| `public/assets/**` | Runtime | Dark canons bons; light misto |

### 4.5 Documentos de inventário / handoff

| Doc | Path |
|-----|------|
| Inventário pendências | `ref/PENDING_ASSETS.md` |
| Pointer light/motion | `ref/PENDING_ASSETS_LIGHT_MOTION.md` |
| Prontuário OTI | `ref/OTI_PRONTUARIO_ASSETS.md` |
| Draft assets antigo | `ref/assets_draft.md` |
| **Este WIP** | `ref/work-in-progress.md` |

---

## 5. Política de assets (estado atual — não regredir)

### 5.1 O que deu errado

Integração de `data3/data4` como se fossem masters:

- Hero “light” quase branco, flat, baixa res  
- Card AI lab portrait + fundo preto + lixo de sprite  
- Aspect/resolução fora do dark  

Isso **destruiu** a percepção do tema light.

### 5.2 Política vigente

1. **ThemeImage é opt-in:** só usa light se `lightSrc` for passado e o arquivo for **aprovado visualmente**.  
2. **Não auto-derivar** `foo.webp` → `foo-light.webp` (evita plugar lixo acidentalmente).  
3. **Dark masters** em `public/assets` são a base cinematográfica.  
4. **Light fotográfico preferível** quando vier de:
   - mock `ref/light/*.png` (composição correta, res limitada), ou  
   - master OTI ≥70% res do dark, aspect ±0.15, sem magenta (ver OTI §11).  
5. **data3/data4** = fonte de recorte experimental, **não** verdade visual final.

### 5.3 Crops feitos a partir de `ref/light` (esta sessão)

Fonte: `ref/light/ChatGPT Image 16 de jul. de 2026, 02_11_25 (1).png` (home mock).

| Destino | Origem no mock |
|---------|----------------|
| `public/assets/images/hero-horizon-light.webp` | Faixa de montanhas/névoa + canvas cream, upscale 1920×1080 |
| `public/assets/images/hero-horizon-light-mobile.webp` | Variante portrait |
| `public/assets/images/card-*-light.webp` (+ mobile) | Faixa de thumbs do ecossistema no mock (upscale 900×675 — **soft**) |

**Limitação honesta:** thumbs no mock são ~140px → upscale. Melhor **cor/motivo** que sprite data3; **pior nitidez** que dark 900px nativo. OTI ainda deve regenerar em alta.

---

## 6. Cores / tipografia light

### Spec (`ref/light/design-system.json`)

- page `#F6F1E8`, text primary `#1C1915`, secondary `#5C564E`, muted `#8A8378`, accent `#A67C42`

### Ajuste de contraste (esta sessão)

Em `src/styles/tokens.css` light, texto/accent levemente **escurecidos** para legibilidade real no cream:

- primary → `#141210`  
- secondary → `#3f3a34`  
- muted → `#5c564e`  
- accent primary → `#8f6a38`  

Hero: `text-shadow` cream no light para ler sobre névoa/montanha.

**Validar no Chrome** se ainda “zoado” em páginas específicas (hardcodes CSS em módulos).

---

## 7. Motion — o que falta trabalhar (prioridade)

1. Releitura página a página de `ref/motion/*.json` vs `src/styles/motion.css` + componentes.  
2. Comparar boards `ref/motion/ChatGPT Image…png` com o site (stagger, delays, underline, theme reveal).  
3. Reduced motion: manter fades ≤120ms, sem matar acessibilidade.  
4. Não copiar boards PNG de motion para `public/` (só referência).  
5. Micro-motion: botões lift, cards hover, ornaments — alinhar a `system.json`.

---

## 8. Como validar (obrigatório): Chrome DevTools MCP

Todo trabalho visual **deve** ser validado em tempo real no browser, **não** só por existência de arquivo.

### 8.1 Ambiente

- Dev server: `npm run dev` → tipicamente `http://127.0.0.1:5173` ou `5175`  
- MCP server: **`chrome-devtools`**  
- Tema light: `localStorage.setItem('theme','light')` + `data-theme="light"`  

### 8.2 Tools MCP usadas

| Tool | Uso |
|------|-----|
| `chrome-devtools__new_page` / `navigate_page` | Abrir rotas |
| `evaluate_script` | theme, computed styles, `img` src/naturalWidth, broken images, CSS vars |
| `take_screenshot` | Evidência visual (salvar em scratch da sessão) |
| `list_network_requests` | 404 de assets |
| `list_console_messages` | erros JS |
| `take_snapshot` + `click` | toggle tema, navegação a11y tree |
| `emulate` | viewport mobile se necessário |

### 8.3 Rotas mínimas a smoke-testar (light e dark)

`/`, `/manifesto`, `/projetos`, `/projetos/:slug`, `/artigos`, `/iniciativas`, `/biblioteca`, `/contato`

### 8.4 Checklist por tela

- [ ] `document.documentElement.dataset.theme` correto  
- [ ] `--bg-page`, `--text-primary` computados  
- [ ] Hero: `--hero-image` aponta para asset esperado  
- [ ] Covers: dark ou light **aprovado**, sem 404  
- [ ] Contraste texto legível  
- [ ] Toggle dark↔light sem quebrar  
- [ ] Console limpo  
- [ ] Screenshot full-page arquivada  

### 8.5 Comparação com mock

Abrir lado a lado (ou mentalmente):

- Mock light home: `ref/light/ChatGPT Image 16 de jul. de 2026, 02_11_25 (1).png`  
- Site: `http://127.0.0.1:5175/` com theme=light  

Diff esperado até OTI: nitidez das fotos; layout/tokens devem convergir.

---

## 9. Commits recentes (não perder progresso)

Branch `main` (ahead of origin — **push/deploy só com pedido explícito**).

Commits relevantes desta linha de trabalho (exemplos):

- Theme/motion/light wiring  
- Assets data3/data4 + ThemeImage  
- Fix ThemeImage probe / Chrome  
- Recovery: stop broken sprite lights  
- (esta wave) mock crops + contraste texto + **este WIP**

Sempre que fechar um pedaço utilizável: **`git commit`** com mensagem clara.

---

## 10. Próximos passos recomendados (ordem)

1. **Chrome MCP** revalidar home light após crops + contraste.  
2. Se cards light do mock estiverem soft demais: **manter dark cards** até OTI, hero light mock ok.  
3. OTI: regenerar masters **isolados** (não sheet) nos paths do `OTI_PRONTUARIO_ASSETS.md` §9.  
4. **Motion deep-dive** com boards `ref/motion/*.png` + `system.json`.  
5. Wire `imageLight` só onde o Chrome mostrar paridade aceitável.  
6. Push + deploy Cloudflare **quando o usuário pedir**.  
7. Artigos em local precisam Pages Functions (API); validar em produção.

---

## 11. O que NÃO fazer (armadilhas da sessão)

- Não plugar `*-light` só porque o arquivo existe.  
- Não re-cropar sheet magenta “no escuro” sem olhar no Chrome.  
- Não sobrescrever dark canônicos.  
- Não commitar secrets / senha admin no repo.  
- Não force-push.  
- Não copiar boards de motion para produção.  
- Não declarar “light pronto” sem screenshot Chrome vs mock.

---

## 12. Resumo de uma frase

**Código de tema light + motion base existe; a fidelidade visual light depende de masters bons (mocks `ref/light` + OTI), não de sprites data3/data4; validação real só com Chrome MCP comparando ao mock.**

---

*Atualizar este arquivo a cada wave relevante (data no topo + bullet em §2 e §10).*

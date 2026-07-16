# Assets pendentes

Inventário canônico do que **ainda precisa ser gerado** para fechar o tema light e a fidelidade visual.  
Código de tema light + motion já está no app; sem estes arquivos o site usa **fallback dark** (fotos escuras + overlay cream).

**Atualizado:** 2026-07-16 (photo policy reset)  
**Specs:** `ref/light/*.json`, `ref/light/design-system.json`, `ref/motion/system.json`  
**Código:** tema light (tokens cream) OK; **fotos light de data3/data4 DESLIGADAS** (qualidade inaceitável).  
**Handoff OTI:** `ref/OTI_PRONTUARIO_ASSETS.md` — **bloqueador real** da fidelidade light.

### Política de fotos (não negociar)

Os `*-light.webp` atuais (crops de sprite ChatGPT) **não são masters**:
- hero light: luminância ~242 (quase branco), flat, 1011×520 vs dark 1920×1080
- card AI lab light: **portrait** + fundo preto + debris de sprite vs dark 900×675
- demais cards: 30–50% da resolução dark

**App em light usa masters dark** (hero + cards + covers) + UI cream.  
`ThemeImage` **só** troca se `lightSrc` explícito e aprovado — **sem** auto `*-light`.  
Só reativar paths light **depois** de masters OTI com aceite (§11 do prontuário).

---

## Status wave 2026-07-16 (integração)

| Item | Status |
|------|--------|
| OTI pack v2 (masters regenerados) | **NÃO entregue** no workspace/Downloads — só data3/data4 |
| Wiring light no app | **GREEN** — ThemeImage auto, Footer/Contact GitHub real, og:image |
| Light files presentes em `public/` | **~151** `*-light.*` + 9 OGs (data3/data4) |
| Covers de projeto sem dark-on-cream | **INTERIM** — `coverImageLight` proxy para AI lab + notebooks até OTI |
| Thumb featured horizon light | **GREEN** — gerado a partir do featured light (384×280) |
| Qualidade res/aspect (critério ≥70% dark) | **RESIDUAL** — ver tabela abaixo |

### Residual OTI (ainda falta regenerar/gerar)

| Path / ID | Problema |
|-----------|----------|
| `projects/project-hero-ai-brain-light.webp` | **AUSENTE** (interim: UI usa card-ai-lab-light no cover featured) |
| `projects/project-featured-ai-lab-light.webp` | **AUSENTE** (interim proxy) |
| `projects/project-card-ai-brain-light.webp` | **AUSENTE** |
| `projects/note-quill-geometry-light.webp` | **AUSENTE** (interim: card-notebooks-articles-light) |
| `images/hero-horizon-light.webp` | res 1011×520 vs dark 1920×1080 |
| `images/hero-horizon-light-mobile.webp` | aspect landscape vs portrait dark |
| `images/card-ai-lab-light.webp` | portrait 458×543 vs landscape 900×675 |
| `images/card-scale-architecture-light.webp` | res baixa |
| `images/card-notebooks-articles-light.webp` | res ~68% |
| `images/card-institute-world-light.webp` | res + aspect |
| `projects/project-card-servers-light.webp` | 336×294 (muito baixo) |
| `initiatives/institute-hero-earth-hands-light.webp` | 522×327 vs 1600×900 |
| `articles/covers/article-featured-horizon-light.webp` | res baixa |
| `articles/covers/article-card-city-night*-light` | motivo diurno, não noite |
| `icons/icon-send-light.png` | 64×60 |
| `og/home|manifesto|contato-light.jpg` | 1200×630 mas bytes fracos / arte fraca |
| social `*-light.png` | não-quadrados (~1.2 aspect) |

### Green (código + consumo)

- `lightAssetPath` + ThemeImage fallback
- Hero/grain light paths no CSS
- Social GitHub = `social-github-light.png` (não cube)
- `index.html` og:image → `/og/home-light.jpg` (1200×630 presente)
- Páginas pluggadas com ThemeImage
- npm test + build

**Legenda de prioridade**

| Prioridade | Significado |
|------------|-------------|
| **P0** | Bloqueia fidelidade light do mock (hero, grain, cards home) |
| **P1** | Páginas/listagens com foto dark no cream |
| **P2** | SEO / OG, mobile, polish |
| **P3** | Opcional (recolor ícones, SVG outline) |

---

## Status data3 (2026-07-16)

Processado `ref/data3` (15 sheets ChatGPT, fundo magenta). Chroma + crop seletivo.

### Preenchidos a partir de data3 (agora EXISTEM em `public/`)

| ID | Path | Origem sheet | Qualidade |
|----|------|--------------|-----------|
| LA-001 | `images/hero-horizon-light.webp` | sheet 2 top landscape | boa — paisagem cream+sol+ornamentos |
| LA-001m | `images/hero-horizon-light-mobile.webp` | sheet 3 arco | boa — crop vertical |
| LA-002 | `textures/noise-grain-light.png` | sheet 6 papel cream | boa — textura papel |
| LA-003 | `images/card-ai-lab-light.webp` | sheet 7 brain light | boa — residual magenta limpo |
| LA-003m | `images/card-ai-lab-light-mobile.webp` | crop square | ok |
| LA-004 | `images/card-scale-architecture-light.webp` | sheet 2 banner (proxy) | **média** — não é “servidores”; é horizonte light (melhor que FX) |
| LA-004m | `…-mobile.webp` | crop | ok |
| LA-005 | `images/card-notebooks-articles-light.webp` | sheet 11 books | boa (usa pilha de livros) |
| LA-005m | `…-mobile.webp` | open book | ok |
| LA-006 | `images/card-institute-world-light.webp` | sheet 8 composite light | boa |
| LA-006m | `…-mobile.webp` | crop | ok |
| AR-001 | `articles/covers/article-cover-purpose-horizon-light.webp` | sheet 10 | boa |
| LB-001 | `library/library-featured-books-cube-light.webp` | sheet 11 | boa |
| LB-002 | `library/library-education-hall-light.webp` | sheet 11 | boa |
| IN-001 | `initiatives/institute-hero-earth-hands-light.webp` | sheet 8 | boa |
| — | ornaments `*-light.png`, icons sun/moon, theme toggles | sheets 9/14 | bons |
| — | extras: layers hero, particles, phone mocks | vários | polish |

### Já existiam (não sobrescritos no dark)

Brand orbit dark, ornaments dark, cards dark, hero dark — **preservados**. Variants light são arquivos novos `*-light.*`.

### Ainda pendente / fraco

| Item | Nota |
|------|------|
| LA-004 arquitetura “servidores” | data3 **não** trouxe card de servidores light; usei horizonte como proxy — ideal regenerar |
| OG-001…009 | data3 não tem OG 1200×630 |
| Capas artigo individuais (city-night, sacred-geometry, etc.) | só purpose-horizon light |
| Project cards light (servers, ai-lab project) | brain sheet parcial; sem servers |
| Social disc light (LI/IG/X/email) | só WA light parcial |
| icon-send-light | crop pequeno — preferir SVG ou recortar de novo |

### Sheets data3 (mapa)

| # | Conteúdo |
|---|----------|
| 1 | Geometria brand / frames / glow |
| 2 | **Hero light full** + orbit + montanhas + stars |
| 3 | Camadas montanha + sol + mobile portrait |
| 4 | FX dark (nuvens, vignette, particles) |
| 5 | Glow UI light (rings, flares) |
| 6 | **Grain** paper/dark/gray + particles |
| 7 | **AI brain** light/dark comps |
| 8 | **Instituto** hands/earth + light/dark hero |
| 9 | **Ornaments** corners/dividers/frames light |
| 10 | Artigo horizon figure + dark/light cards |
| 11 | **Library** books/cube/hall light-dark |
| 12 | UI frames/glows |
| 13 | Contact send/check/WA icons |
| 14 | **Theme toggle** sun/moon |
| 15 | Quote frame + phone UI mocks |


---------|-------------|
| **P0** | Bloqueia fidelidade light do mock (hero, grain, cards home) |
| **P1** | Páginas/listagens com foto dark no cream (artigos, projetos, instituto, biblioteca) |
| **P2** | SEO / OG, mobile, polish |
| **P3** | Opcional (recolor ícones, SVG outline) |

**Status:** P0/P1/P2 em grande parte preenchidos via `ref/data3` + `ref/data4` (ver seção Status data3). Itens P1/P2/P3 listados abaixo ainda faltam, exceto os marcados preenchidos.

---


---

## Status data4 (2026-07-16)

Processado `ref/data4` (9 sheets, magenta). **Corrige e amplia** o que o data3 deixou fraco.

### Sheets data4

| # | Conteúdo |
|---|----------|
| 1 | **Servidores / arquitetura light** (corredores + isométricos) |
| 2 | **Notebooks / quill / vela** (desk writing set) |
| 3 | **Arquitetura residencial** light (villas/edifícios) |
| 4 | **Sacred geometry** light + banners |
| 5 | **Network nodes** light |
| 6 | **Cityscape** light (skyline dourado) |
| 7 | **Educação / biblioteca** hall + props |
| 8 | **Social icons light** (GitHub, LI, X, IG, email, WA) + menu/close |
| 9 | Soft cream BGs + base para OGs |

### Preenchidos / substituídos

| ID / uso | Path | Nota |
|----------|------|------|
| LA-004 | `images/card-scale-architecture-light.webp` | **substituído** — corredor de servers light (antes era proxy horizonte) |
| LA-005 | `images/card-notebooks-articles-light.webp` | **substituído** — mesa com caderno aberto (melhor que só livros) |
| AR-003… | `articles/covers/article-card-architecture-building-light.webp` | novo |
| AR-004… | `…sacred-geometry-light.webp` (+ thumb/wide) | novo |
| AR-005… | `…circular-tech-light.webp` | novo |
| AR-006… | `…network-nodes-light.webp` | novo |
| AR-007… | `…library-candle-light.webp` | novo |
| AR-008… | `…city-night-light.webp` (+ thumb/hero) | novo (versão diurna dourada) |
| PR-004 | `projects/project-card-servers-light.webp` | novo |
| LB/IN | hall + front-education light | reforçados |
| Social | `social/*-light.png` incl. **GitHub** | cream filled + outline |
| OG-001…009 | `public/og/*-light.jpg` | **gerados** 1200×630 a partir de cenas light |

### Ainda pendente / qualidade média

| Item | Nota |
|------|------|
| Capas artigo “night” literais | city-night light é skyline diurno dourado, não noite |
| Project featured AI lab light | brain ainda vem do data3 |
| Alguns micro-icons | crop generoso; validar alinhamento no UI |
| og:image no `index.html` | **wired** (home-light.jpg); qualidade de arte ainda residual |


## 1. P0 — Obrigatórios do tema light (named nas specs)

Gerar e colocar nos caminhos abaixo. O app já aponta para esses paths no light.

| ID | Arquivo a gerar | Path de destino | Par dark (referência) | Spec | Notas de geração |
|----|-----------------|-----------------|------------------------|------|------------------|
| LA-001 | `hero-horizon-light.webp` | `public/assets/images/hero-horizon-light.webp` | `hero-horizon.webp` | `ref/light/*.json` → `required_theme_variants` | Mesma composição do dark, key alta, névoa clara, sol dourado suave, bordas compatíveis com cream `#F6F1E8` |
| LA-001m | `hero-horizon-light-mobile.webp` | `public/assets/images/hero-horizon-light-mobile.webp` | `hero-horizon-mobile.webp` | paridade mobile + código Hero | Crop mobile do hero light |
| LA-002 | `noise-grain-light.png` | `public/assets/textures/noise-grain-light.png` | `noise-stars.png` | `required_theme_variants` | Grain quente sutil, PNG transparente, **sem** starfield; uso em baixa opacidade |
| LA-003 | `card-ai-lab-light.webp` | `public/assets/images/card-ai-lab-light.webp` | `card-ai-lab.webp` | `ref/light/home.json` → `extra` | Cérebro/rede neural em fundo claro, highlights âmbar |
| LA-003m | `card-ai-lab-light-mobile.webp` | `public/assets/images/card-ai-lab-light-mobile.webp` | `card-ai-lab-mobile.webp` | home + ThemeImage mobile | Thumb mobile |
| LA-004 | `card-scale-architecture-light.webp` | `public/assets/images/card-scale-architecture-light.webp` | `card-scale-architecture.webp` | `ref/light/home.json` → `extra` | Infra/arquitetura, fundo airy |
| LA-004m | `card-scale-architecture-light-mobile.webp` | `public/assets/images/card-scale-architecture-light-mobile.webp` | `card-scale-architecture-mobile.webp` | home mobile | Thumb mobile |
| LA-005 | `card-notebooks-articles-light.webp` | `public/assets/images/card-notebooks-articles-light.webp` | `card-notebooks-articles.webp` | `ref/light/home.json` → `extra` | Livro/caderno/vela, mesa clara |
| LA-005m | `card-notebooks-articles-light-mobile.webp` | `public/assets/images/card-notebooks-articles-light-mobile.webp` | `card-notebooks-articles-mobile.webp` | home mobile | Thumb mobile |
| LA-006 | `card-institute-world-light.webp` | `public/assets/images/card-institute-world-light.webp` | `card-institute-world.webp` | `ref/light/home.json` → `extra` | Mãos + planeta, luz diurna suave |
| LA-006m | `card-institute-world-light-mobile.webp` | `public/assets/images/card-institute-world-light-mobile.webp` | `card-institute-world-mobile.webp` | home mobile | Thumb mobile |

**Mínimo para “light de verdade” na home:** LA-001, LA-001m, LA-002, LA-003…LA-006 (+ mobile se priorizar mobile).

---

## 2. P2 — Open Graph (SEO)

Pasta `public/og/` **não existe**. Specs light pedem:

| ID | Path de destino | Spec |
|----|-----------------|------|
| OG-001 | `public/og/home-light.jpg` | `ref/light/home.json` |
| OG-002 | `public/og/manifesto-light.jpg` | `ref/light/manifesto.json` |
| OG-003 | `public/og/artigos-light.jpg` | `ref/light/artigos.json` |
| OG-004 | `public/og/artigo-light.jpg` | `ref/light/artigo.json` |
| OG-005 | `public/og/projetos-light.jpg` | `ref/light/projetos.json` |
| OG-006 | `public/og/projeto-light.jpg` | `ref/light/projeto.json` |
| OG-007 | `public/og/biblioteca-light.jpg` | `ref/light/biblioteca.json` |
| OG-008 | `public/og/contato-light.jpg` | `ref/light/contato.json` |
| OG-009 | `public/og/iniciativas-light.jpg` | `ref/light/iniciativas.json` |

**Formato sugerido:** 1200×630 JPG, fundo cream, ouro `#A67C42`, título da página.  
**Código:** `index.html` ainda não tem `og:image` (wire separado após gerar arquivos).

Opcional (specs dark, sem par light nomeado):

| ID | Path (dark spec) |
|----|------------------|
| OG-010 | `public/og/projetos/laboratorio-de-ia.jpg` (+ eventual `-light`) |
| OG-011 | `public/og/artigos/tecnologia-com-proposito.jpg` (+ eventual `-light`) |

---

## 3. P1 — Pares light de fotos já existentes no dark

Não estão nomeados um a um em todas as specs light, mas `theme_deltas_vs_dark.images` pede “variantes light dos mesmos motivos”. Hoje só existe a versão dark.

### 3.1 Projetos (`public/assets/projects/`)

| ID | Gerar | A partir de |
|----|-------|-------------|
| PR-001 | `project-hero-ai-brain-light.webp` | `project-hero-ai-brain.webp` |
| PR-002 | `project-featured-ai-lab-light.webp` | `project-featured-ai-lab.webp` |
| PR-003 | `project-card-ai-brain-light.webp` | `project-card-ai-brain.webp` |
| PR-004 | `project-card-servers-light.webp` | `project-card-servers.webp` |
| PR-005 | `note-quill-geometry-light.webp` | `note-quill-geometry.webp` |

### 3.2 Capas de artigos (`public/assets/articles/covers/`)

| ID | Gerar | A partir de |
|----|-------|-------------|
| AR-001 | `article-cover-purpose-horizon-light.webp` | `article-cover-purpose-horizon.webp` |
| AR-002 | `article-featured-horizon-light.webp` | `article-featured-horizon.webp` |
| AR-002t | `article-featured-horizon-thumb-light.webp` | `article-featured-horizon-thumb.webp` |
| AR-003 | `article-card-architecture-building-light.webp` | `article-card-architecture-building.webp` |
| AR-003t | `article-card-architecture-building-thumb-light.webp` | `…-thumb.webp` |
| AR-004 | `article-card-sacred-geometry-light.webp` | `article-card-sacred-geometry.webp` |
| AR-004t | `article-card-sacred-geometry-thumb-light.webp` | thumb |
| AR-004w | `article-card-sacred-geometry-wide-light.webp` | wide |
| AR-005 | `article-card-circular-tech-light.webp` | `article-card-circular-tech.webp` |
| AR-005t | `article-card-circular-tech-thumb-light.webp` | thumb |
| AR-006 | `article-card-network-nodes-light.webp` | `article-card-network-nodes.webp` |
| AR-006t | `article-card-network-nodes-thumb-light.webp` | thumb |
| AR-007 | `article-card-library-candle-light.webp` | `article-card-library-candle.webp` |
| AR-007t | `article-card-library-candle-thumb-light.webp` | thumb |
| AR-008 | `article-card-city-night-light.webp` | `article-card-city-night.webp` |
| AR-008t | `article-card-city-night-thumb-light.webp` | thumb |
| AR-008h | `article-card-city-night-hero-light.webp` | hero |

### 3.3 Instituto / iniciativas (`public/assets/initiatives/`)

| ID | Gerar | A partir de |
|----|-------|-------------|
| IN-001 | `institute-hero-earth-hands-light.webp` | `institute-hero-earth-hands.webp` |
| IN-001c | `institute-hero-earth-hands-card-light.webp` | `…-card.webp` |
| IN-002 | `front-education-light.webp` | `front-education.webp` |

### 3.4 Biblioteca (`public/assets/library/`)

| ID | Gerar | A partir de |
|----|-------|-------------|
| LB-001 | `library-featured-books-cube-light.webp` | `library-featured-books-cube.webp` |
| LB-002 | `library-education-hall-light.webp` | `library-education-hall.webp` |

*(Há cópia de `library-featured-books-cube.webp` também em `articles/covers/` — gerar uma e reutilizar.)*

---

## 4. P3 — Opcional / polish de ícones

| ID | Item | Motivo |
|----|------|--------|
| IC-001 | Social com disco escuro (`public/assets/social/*.png`) | Visíveis no cream, mas pesados; ideal disco claro ou outline gold |
| IC-002 | Versões `*-sm` sociais desalinhadas | Preferir tamanho grande ou re-crop |
| IC-003 | Ícone GitHub dedicado | Contato usa placeholder genérico |
| IC-004 | SVG outline-only (brand/ornaments/icons) | PNG atual = disco preto + traço gold; melhor SVG stroke para light + line-draw motion |
| IC-005 | `front-icon-1.png`…`front-icon-8.png` | Chips de iniciativas; checar contraste no cream |
| IC-006 | Menu/close em light | Podem precisar recolor se forem marcas escuras |

**Não bloqueiam:** brand orbit, ornaments gold, glyphs gold de manifesto — specs marcam como `shared_svgs_ok_on_light`.

---

## 5. Motion — sem assets de runtime pendentes

| Sistema | Status |
|---------|--------|
| Tokens duração/easing | Implementado em CSS |
| Theme circular reveal + crossfade 120ms (reduced motion) | Implementado |
| Page enter, scroll reveal, nav underline | Implementado |
| Boards PNG em `ref/motion/*.png` | Só referência de design — **não** copiar para `public/` |

---

## 6. Já implementado sem asset (referência)

- Tokens light cream + toggle dark/light/system  
- Hero usa `--hero-image` (tenta `*-light` e fallback dark)  
- Cards home: `imageLight` + `ThemeImage` com fallback dark se 404  
- Overlay cream no hero no tema light  

---

## 7. Ordem de geração recomendada

1. **LA-001 + LA-001m** (hero)  
2. **LA-003…LA-006** (+ mobile se possível)  
3. **LA-002** (grain)  
4. **IN-001, AR-001, PR-001** (heros de páginas secundárias)  
5. Restante P1 (cards artigos/projetos)  
6. **OG-001…OG-009**  
7. P3 recolors  

### Convenção de nome

```
{dark-stem}-light.webp     # desktop
{dark-stem}-light-mobile.webp
{dark-stem}-light-thumb.webp
```

WebP para fotos; PNG para texturas; JPG 1200×630 para OG.

### Brief visual light

- Alta luminosidade, névoa clara, highlights âmbar suaves  
- Evitar frame escuro invertido “fake light”  
- Harmonia com fundo `#F6F1E8` e ouro `#A67C42`  

---

## 8. Contagem

| Prioridade | Qtd (aprox.) |
|------------|--------------|
| P0 (named + mobile home) | **11** |
| P2 OG | **9** (+2 slug opcional) |
| P1 pares fotográficos | **~35** |
| P3 polish | **~6 grupos** |
| **Total gerável** | **~60 entradas** |

**Stop de engenharia:** com P0 gerado e no disco, a home light fica utilizável no nível dos mocks; o resto é cobertura de páginas + SEO.

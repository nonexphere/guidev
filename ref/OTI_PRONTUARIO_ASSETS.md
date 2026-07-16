# Prontuário de assets — Guilherme Ferreira (guidev)

**Para:** OTI (geração / regeneração de imagens)  
**De:** engenharia do site (Vite + React, tema dark + light)  
**Data:** 2026-07-16  
**Repo paths:** `public/assets/...` e `public/og/...`  
**Referência visual light:** `ref/light/*.json` + boards em `ref/light/*.png`  
**Design system light:** `ref/light/design-system.json`  
**Inventário interno:** `ref/PENDING_ASSETS.md`

---

## 0. Contexto rápido (o que a OTI precisa entender)

### O que já existe e funciona
- Tema **dark** completo com fotos em alta (ex.: hero 1920×1080).
- Tema **light** no **código** (tokens cream, motion, `ThemeImage` com fallback).
- ~**151** arquivos `*-light.*` já extraídos de packs ChatGPT (`ref/data3`, `ref/data4`) com chroma magenta + crop.
- OGs light em `public/og/*-light.jpg` (1200×630) — **existem**, mas qualidade/res é inconsistente.

### O problema
Muitos light foram **recortados de spritesheet** (vários frames no mesmo PNG magenta). Resultado:
1. **Resolução baixa** vs o par dark (metade ou menos).
2. **Aspect ratio errado** (retrato vs paisagem).
3. **Composição errada** (motivo visual diferente do dark / da spec).
4. **Faltam** pares light de páginas de projeto e alguns thumbs.
5. Social light **existe no disco** mas o **app ainda usa paths dark** (wiring de código separado; OTI só precisa entregar arquivos bons nos paths canônicos).

### Como o app escolhe light vs dark
- Convenção: `{stem}-light.webp` ao lado do dark `{stem}.webp`.
- Home cards e hero: paths explícitos `imageLight` / CSS multi-url.
- Se o arquivo light **não existe** ou 404 → cai no dark (foto escura no fundo cream = **errado visualmente**).

---

## 1. Diretrizes de geração (OBRIGATÓRIO para OTI)

### Paleta e clima (light_mystic_editorial)
| Token | Valor | Uso |
|-------|--------|-----|
| Page cream | `#F6F1E8` | fundo do site; imagens devem harmonizar (névoa clara, bordas suaves) |
| Surface | `#FFFCFA` / `#FAF6F0` | cards |
| Texto | `#1C1915` | (não precisa na imagem fotográfica) |
| Ouro accent | `#A67C42` | highlights, metal, geometria sagrada, raios suaves |
| Ouro soft | `#C4A46A` / `#B8924F` | glows |

**Clima:** amanhecer editorial, alta luminosidade, névoa clara, highlights âmbar.  
**Evitar:** “dark invertido”, vignette preta forte, neon cyberpunk, saturação artificial, texto legível na foto (exceto OG se pedido).

### Formatos e qualidade
| Tipo | Formato | Resolução mínima | Notas |
|------|---------|------------------|--------|
| Hero full-bleed | WebP (ou PNG master + export WebP) | **1920×1080** (ideal) ou 1600×900 | par do dark |
| Hero mobile | WebP | **800×1200** ou crop 9:16 / 4:5 do hero | portrait |
| Cards home / listagem | WebP | **900×675** (4:3) ou **1200×800** | mesmo aspect do dark |
| Project hero / featured | WebP | **1400×800** | igual dark atual |
| Project / article cards | WebP | **900×600** ou **900×560** | igual dark |
| Covers artigo | WebP | igual dark de cada stem | ver tabela §4 |
| Textura grain | PNG | tile **≥512×512** (ideal 1024) | transparente / monochrome quente |
| Ícones UI | PNG RGBA | **192×192** ou **256×256** | centro do glifo, padding ~15% |
| Social disc | PNG RGBA | **128×128** ou **256×256** | círculo centrado |
| OG social | JPG | **1200×630** exato | sem margens aleatórias |

### Convenção de nome (não inventar paths)
```
public/assets/{pasta}/{stem-dark}-light.webp
public/assets/{pasta}/{stem-dark}-light-mobile.webp
public/assets/{pasta}/{stem-dark}-light-thumb.webp
public/og/{page}-light.jpg
```

### Entrega preferida para OTI
1. **Uma imagem final por asset** (não sprite sheet com 12 frames).
2. Fundo da cena já no clima light **ou** fundo transparente só para ícones/ornamentos.
3. Se gerar sheet de novo: fundo **magenta puro `#FF00FF`**, frames bem separados com padding ≥40px, **sem** sobreposição.
4. Nomear arquivos já com o path de destino (facilita drop em `public/`).

### Referência dark (sempre abrir o par)
Para cada item “regenerar”, o dark em `public/assets/...` é a **composição canônica** (motivo, enquadramento, uso no layout). Light = **mesmo motivo, iluminação clara**, não um conceito novo.

---

## 2. RESUMO EXECUTIVO — o que mandar regenerar

| Prioridade | Ação | Qtd aprox. | Por quê |
|------------|------|------------|---------|
| **A — CRÍTICO** | Regenerar com res/aspect corretos | ~10 | Light existe mas é crop de sheet; parece “thumbnail esticado” no site |
| **B — FALTANDO** | Gerar do zero (par light) | **4** projetos + 1 thumb artigo | Páginas de projeto no light ainda mostram foto dark |
| **C — MOTIVO ERRADO** | Regenerar composição | 2–4 | city-night diurno; alguns OGs vazios/fracos |
| **D — POLISH** | Ícones/social/OG copy | ~15 | Size, contraste, branding |
| **E — NÃO TOCAR** | Dark canônicos + brand gold shared | — | Já OK no dark; shared SVGs/PNG gold funcionam no light |

---

## 3. PRIORIDADE A — Existem mas precisam ser REGENERADOS

Estes arquivos **já estão em `public/`** com nomes corretos. **Substituir** por masters de qualidade. Não basta “outro crop do sheet”.

### A1. Hero light (home)

| Campo | Valor |
|-------|--------|
| **Path destino** | `public/assets/images/hero-horizon-light.webp` |
| **Path mobile** | `public/assets/images/hero-horizon-light-mobile.webp` |
| **Par dark (referência)** | `public/assets/images/hero-horizon.webp` (**1920×1080**) |
| **Dark mobile** | `public/assets/images/hero-horizon-mobile.webp` |
| **Estado atual light** | Desktop **1011×520** (~18 KB) — res baixa, aspect ~1.94 (ok-ish). Mobile **391×326** — quase quadrado, **errado** para hero portrait. |
| **Uso no site** | Background full-bleed do hero da home; no light ainda há overlay cream no CSS. |
| **O que gerar** | Paisagem de **horizonte / amanhecer editorial**: montanhas ou colinas suaves, céu cream-dourado, sol/glow âmbar, leve geometria/ornamento místico **sutil** (não dominar). Névoa clara. **Sem** silhueta de UI browser. |
| **Target size** | Desktop **1920×1080** (16:9). Mobile **750×1334** ou **800×1200** (portrait), mesmo motivo, horizonte mais baixo no frame. |
| **Spec** | `ref/light/home.json`, boards `ref/light/*home*` se houver; mock dark `ref/home.png` |
| **Problema a evitar** | Versão “mini landscape” com bordas do sprite; compression artifacts; céu branco estourado. |

### A2. Card home — Laboratório de IA

| Campo | Valor |
|-------|--------|
| **Path** | `public/assets/images/card-ai-lab-light.webp` |
| **Mobile** | `public/assets/images/card-ai-lab-light-mobile.webp` |
| **Par dark** | `card-ai-lab.webp` **900×675** (4:3) |
| **Estado atual light** | **458×543** — aspect **0.84 (retrato)** vs dark **1.33 (paisagem)** → **ERRADO**. |
| **Uso** | Card “Laboratório de IA” na seção Ecossistema (`src/content/home.ts` → `imageLight`). |
| **Composição** | Rede neural / cérebro abstrato iluminado, fundo claro airy, nodes ouro/âmbar, sem sangue/gore, sem texto. |
| **Target** | **900×675** desktop; mobile thumb **600×600** ou **600×450** consistente com dark mobile. |
| **Nota data3** | Veio de sheet brain; residual magenta foi limpo, mas enquadramento continua vertical. |

### A3. Card home — Arquiteturas para escala (servidores)

| Campo | Valor |
|-------|--------|
| **Path** | `public/assets/images/card-scale-architecture-light.webp` |
| **Mobile** | `…-light-mobile.webp` |
| **Par dark** | `card-scale-architecture.webp` **900×675** — corredor/infra dark. |
| **Estado atual** | **505×362** (data4 corredor servers) — motivo **correto** agora, res ainda **baixa**. |
| **Histórico** | data3 usou horizonte como proxy (errado). data4 trouxe servers — manter conceito, **subir res**. |
| **Target** | **900×675** ou **1200×900**: corredor de racks/servidores em luz diurna suave / cream, depth of field, ouro nos LEDs suaves. |
| **Alt no content** | “Infraestrutura tecnológica e servidores…” |

### A4. Card home — Artigos / notebooks

| Campo | Valor |
|-------|--------|
| **Path** | `public/assets/images/card-notebooks-articles-light.webp` |
| **Par dark** | `card-notebooks-articles.webp` **900×675** |
| **Estado** | **615×494** data4 mesa+caderno — bom motivo, res média. |
| **Target** | **900×675**: mesa clara, caderno aberto, quill/pena, vela opcional, geometria sutil; luz natural. |

### A5. Card home — Instituto / mundo

| Campo | Valor |
|-------|--------|
| **Path** | `public/assets/images/card-institute-world-light.webp` |
| **Par dark** | `card-institute-world.webp` **900×675** |
| **Estado** | **522×327** aspect 1.60 vs dark 1.33; res baixa. |
| **Composição** | Mãos sustentando / abraçando o planeta Terra, luz diurna suave, tom humanitário (não religioso literal). |
| **Target** | **900×675**. |

### A6. Project card servers light (listagem projetos)

| Campo | Valor |
|-------|--------|
| **Path** | `public/assets/projects/project-card-servers-light.webp` |
| **Par dark** | `project-card-servers.webp` **900×600** (~71 KB) |
| **Estado** | **336×294** (~11 KB) — **RES_LOW + aspect errado + bytes baixos**. Inutilizável em card grande. |
| **Uso conteúdo** | `src/content/projetos.ts` cover de projeto de escala/infra. |
| **Target** | **900×600** WebP alta qualidade. Mesmo motivo do dark (racks/corredor), iluminação light. |
| **Arquivo irmão fraco** | `project-card-cloud-servers-light.webp` (9 KB) — regenerar ou descartar se não for usado. |

### A7. Article featured horizon light

| Campo | Valor |
|-------|--------|
| **Path** | `public/assets/articles/covers/article-featured-horizon-light.webp` |
| **Par dark** | `article-featured-horizon.webp` **1200×720** |
| **Estado** | **522×353** (~14 KB) — res baixa. |
| **Target** | **1200×720** ou 1600×900, horizonte purpose / figura contemplativa light. |

### A8. Institute hero light

| Campo | Valor |
|-------|--------|
| **Path** | `public/assets/initiatives/institute-hero-earth-hands-light.webp` |
| **Par dark** | `institute-hero-earth-hands.webp` **1600×900** |
| **Estado** | **522×327** — res **muito** baixa para hero de página. |
| **Target** | **1600×900** (ou 1920×1080). Hands + earth em luz diurna. |
| **Card** | `institute-hero-earth-hands-card-light.webp` — gerar **900×600** alinhado. |

### A9. Icon send light

| Campo | Valor |
|-------|--------|
| **Path** | `public/assets/icons/icon-send-light.png` |
| **Par dark** | `icon-send.png` **193×193** |
| **Estado** | **64×60** — crop minúsculo do sheet data3. |
| **Target** | **192×192** PNG RGBA, glifo paper-plane / send em ouro `#A67C42` ou outline dark-brown no cream, padding centralizado, **sem** disco preto (no light preferir outline ou disco cream). |

### A10. Grain light (textura)

| Campo | Valor |
|-------|--------|
| **Path** | `public/assets/textures/noise-grain-light.png` |
| **Estado** | **309×324** — tile pequeno (funciona em CSS repeat, mas ideal maior). |
| **Target** | **1024×1024** (ou 512) PNG, grain papel quente sutil, **sem** estrelas, alpha ou mono cream. Uso em baixa opacidade sobre cream. |

---

## 4. PRIORIDADE B — FALTANDO (gerar do zero)

Estes **não existem** como `*-light.*`. No tema light o site mostra o **dark** → contraste ruim no cream.

### B1. Projetos (bloqueia listagem + detalhe no light)

| ID | Path a gerar | Par dark (abrir e copiar composição) | Size dark | Uso |
|----|--------------|--------------------------------------|-----------|-----|
| **PR-001** | `public/assets/projects/project-hero-ai-brain-light.webp` | `project-hero-ai-brain.webp` | **1400×800** | Hero página detalhe Lab IA |
| **PR-002** | `public/assets/projects/project-featured-ai-lab-light.webp` | `project-featured-ai-lab.webp` | **1400×800** | Cover featured em `projetos.ts` |
| **PR-003** | `public/assets/projects/project-card-ai-brain-light.webp` | `project-card-ai-brain.webp` | **900×600** | Card listagem |
| **PR-004** | (existe mas regenerar — ver A6) | `project-card-servers.webp` | 900×600 | Card infra |
| **PR-005** | `public/assets/projects/note-quill-geometry-light.webp` | `note-quill-geometry.webp` | **900×600** | Cover projeto “nota/quill” em `projetos.ts` |

**Brief composição:**
- **AI brain / lab:** cérebro ou rede neural abstrata, luz âmbar, fundo cream-névoa (não preto).
- **Servers:** corredor de data center claro / glass + racks (não copiar cyberpunk neon).
- **Quill geometry:** pena + caderno + geometria sagrada light, mesa clara.

### B2. Artigo thumb featured

| ID | Path | Par dark | Nota |
|----|------|----------|------|
| **AR-002t** | `public/assets/articles/covers/article-featured-horizon-thumb-light.webp` | `article-featured-horizon-thumb.webp` **192×140** | Único cover article **sem** par light. Gerar **384×280** ou 400×300 (2× thumb). |

### B3. Parts / extras (opcional P3)

| Path dark | Precisa light? | Nota |
|-----------|----------------|------|
| `images/ai-brain-part-1.png` … `part-4.png` | Só se usados em animação/parallax | Hoje parecem leftovers; **não prioritário** |
| `images/architecture-night-alt.webp` | Não (é dark alt) | — |
| `initiatives/front-icon-1.png` … `front-icon-8.png` | Ideal recolor light se contraste falhar | Chips de iniciativas; disco dark pode ficar pesado no cream |

---

## 5. PRIORIDADE C — Motivo / narrativa ERRADA (regenerar conceito)

### C1. City night → “light” que é dia

| Campo | Valor |
|-------|--------|
| **Paths** | `article-card-city-night-light.webp`, `…-thumb-light.webp`, `…-hero-light.webp` |
| **Dark** | Cidade **noturna** (900×560 etc.) |
| **Light atual** | Skyline **diurno dourado** (data4) — não é “noite light”, é outro horário. |
| **Decisão para OTI** | Escolher **uma**: (1) **Noite clara editorial** (city lights soft, céu índigo-creme, sem pretos puros) **ou** (2) renomear conceito para “city golden hour” e atualizar copy — **preferência engenharia: (1) noite suave light** para manter slug `city-night`. |
| **Target** | Match sizes dark: card **900×560**, thumb proporcional, hero se houver **1200×720+**. |

### C2. OGs light fracos / genéricos

Todos em `public/og/` já estão **1200×630 JPG**:

| Arquivo | Size bytes | Problema provável | O que gerar |
|---------|------------|-------------------|-------------|
| `home-light.jpg` | ~47 KB | Compressão / cena fraca | Hero horizon light + wordmark “Guilherme Ferreira” ouro, fundo cream |
| `manifesto-light.jpg` | ~30 KB | **Muito leve** — quase vazio | Geometria sagrada / compass + título Manifesto |
| `contato-light.jpg` | ~40 KB | Fraco | Ícones contact / envelope discreto + “Contato” |
| `artigos-light.jpg` | ~90 KB | ok-ish | Quill + books |
| `artigo-light.jpg` | ~117 KB | ok | Horizon figure |
| `projetos-light.jpg` | ~128 KB | ok | Servers ou brain |
| `projeto-light.jpg` | ~90 KB | ok | AI lab |
| `biblioteca-light.jpg` | ~158 KB | melhor do lote | Hall livros |
| `iniciativas-light.jpg` | ~123 KB | ok | Hands earth |

**Brief OG unificado:**
- Canvas **1200×630** exato.
- Margem segura ~80px.
- Fundo `#F6F1E8` ou foto light com wash cream.
- Accent `#A67C42`.
- Tipografia serif display para título da página (pt-BR): Início, Manifesto, Artigos, Artigo, Projetos, Projeto, Biblioteca, Contato, Iniciativas.
- **Sem** chrome de browser fake; **sem** URL poluída.
- Qualidade JPG 85–90, arquivo final tipicamente **80–200 KB** (manifesto 30 KB = subgerado).

**Nota código:** `index.html` ainda **não** referencia `og:image` — engenharia wire depois; OTI só entrega os 9 JPGs bons.

### C3. Mobile cards home

Paths atuais:
- `card-*-light-mobile.webp` existem mas são **crops** dos sheets (res baixa).

**Regenerar junto** com A2–A5 em **600×450** ou **600×600** consistentes, mesmo motivo do desktop light.

---

## 6. PRIORIDADE D — Polish (ícones, social, ornaments)

### D1. Social light — arquivos OK no disco; qualidade a validar

Já existem (data4):
```
public/assets/social/social-{whatsapp,linkedin,instagram,x,email,github}-light.png
public/assets/social/social-*-outline-light.png
public/assets/social/social-*-light-sm.png
public/assets/social/social-github-badge-light.png
```

**Problemas observados:**
- Tamanhos ~**124×105** (não quadrados) — UI circular fica **desalinhada**.
- GitHub no **código** ainda aponta para `projects-cube.png` (placeholder) — OTI deve entregar `social-github-light.png` **quadrado centrado**; engenharia troca o path.

**Pedido OTI:**
| Asset | Spec |
|-------|------|
| 6 filled light | **256×256** PNG, disco cream `#FFFCFA` ou soft gold ring, glyph `#A67C42` ou dark `#1C1915`, **centro geométrico perfeito** |
| 6 outline light | mesmo size, stroke only gold |
| GitHub | logo monogram correto (não cube genérico) |
| WhatsApp / IG / LI / X / Email | ícones reconhecíveis, estilo editorial (não flat brand color gritando) |

### D2. Ornaments light

Existem `ornament-corner-*-light.png`, `divider-*-light.png`.  
**App ainda carrega paths dark** (`ornament-corner-left.png` etc.) — shared gold **funciona** no light (spec: `shared_svgs_ok_on_light`).

**Só regenerar se** corners light tiverem padding/aspect ruim (**323×246** com bbox irregular). Ideal: **simétricos L/R**, ~**256×256** ou 320×320, transparente, traço ouro fino.

### D3. Theme toggle

Já: `theme-toggle-light.png`, `theme-toggle-dark.png`, `icon-sun.png`, `icon-moon.png`.  
Validar contraste; regenerar só se sun/moon tiverem frame duplo (problema já visto em manifesto glyphs no passado).

### D4. Menu / close light

`menu-light.png`, `close-light.png` existem. Preferir **stroke ouro/dark** nítido 192×192 se o crop atual tiver halo magenta residual (checar visual).

### D5. Micro-icons light (data3)

`icon-micro-*-light.png` (compass, dove, eye, etc.) — polish opcional; manifesto usa glyphs dark gold que em geral passam no light.

---

## 7. PRIORIDADE E — NÃO regenerar / não sobrescrever

| Item | Motivo |
|------|--------|
| Todos os `*.webp` dark canônicos (sem `-light`) | Base do tema dark |
| Brand orbit/symbol dark gold | Shared OK no light |
| Glyphs manifesto dark gold | Spec shared |
| `ref/motion/*.png` boards | Só referência de motion — **não** copiar para public |
| `ref/data3`, `ref/data4` sheets | Fonte; não deployar |

---

## 8. Tabela master — status por ID

### P0 Home (named)

| ID | Path light | Status | Ação OTI |
|----|------------|--------|----------|
| LA-001 | `images/hero-horizon-light.webp` | Existe, res baixa | **REGENERAR 1920×1080** |
| LA-001m | `…-light-mobile.webp` | Existe, aspect errado | **REGENERAR portrait** |
| LA-002 | `textures/noise-grain-light.png` | Existe, tile pequeno | Regenerar 1024 tile (opcional P1) |
| LA-003 | `images/card-ai-lab-light.webp` | Existe, **aspect errado** | **REGENERAR 900×675** |
| LA-003m | mobile | fraco | Regenerar com A2 |
| LA-004 | `images/card-scale-architecture-light.webp` | Existe, motivo OK res baixa | **REGENERAR 900×675** |
| LA-004m | mobile | fraco | Regenerar |
| LA-005 | notebooks light | motivo OK res média | Regenerar 900×675 |
| LA-005m | mobile | fraco | Regenerar |
| LA-006 | institute card light | res/aspect fracos | **REGENERAR 900×675** |
| LA-006m | mobile | fraco | Regenerar |

### P1 Páginas

| ID | Path light | Status | Ação |
|----|------------|--------|------|
| PR-001 | `projects/project-hero-ai-brain-light.webp` | **AUSENTE** | **GERAR 1400×800** |
| PR-002 | `projects/project-featured-ai-lab-light.webp` | **AUSENTE** | **GERAR 1400×800** |
| PR-003 | `projects/project-card-ai-brain-light.webp` | **AUSENTE** | **GERAR 900×600** |
| PR-004 | `projects/project-card-servers-light.webp` | Existe **ruim** | **REGENERAR 900×600** |
| PR-005 | `projects/note-quill-geometry-light.webp` | **AUSENTE** | **GERAR 900×600** |
| AR-001 | purpose-horizon light | OK-ish | Opcional upscale |
| AR-002 | featured-horizon light | res baixa | Regenerar 1200×720 |
| AR-002t | featured-horizon-thumb light | **AUSENTE** | **GERAR** |
| AR-003…008 | covers + thumbs light | Existem (data4) | Revisar city-night (C1); upscale se <50% do dark |
| IN-001 | institute-hero light | res baixa | **REGENERAR 1600×900** |
| IN-001c | institute card light | existe | Upscale 900×600 |
| IN-002 | front-education light | existe | OK-ish |
| LB-001 | library books cube light | existe | OK-ish |
| LB-002 | library hall light | existe | OK-ish |

### P2 OG

| ID | Path | Status | Ação |
|----|------|--------|------|
| OG-001…009 | `public/og/{page}-light.jpg` | Existem 1200×630 | **REGENERAR** home, manifesto, contato com arte + tipo; reforçar os demais |

### P3

| ID | Item | Ação |
|----|------|------|
| IC-001 | Social light squares | Regenerar 256×256 centrados |
| IC-003 | GitHub real | Já há arquivo; garantir monogram + engenharia pluga |
| IC-send | icon-send-light | Regenerar 192×192 |

---

## 9. Checklist de entrega para a OTI (pacote ZIP sugerido)

```
guidev-assets-light-v2/
  images/
    hero-horizon-light.webp
    hero-horizon-light-mobile.webp
    card-ai-lab-light.webp
    card-ai-lab-light-mobile.webp
    card-scale-architecture-light.webp
    card-scale-architecture-light-mobile.webp
    card-notebooks-articles-light.webp
    card-notebooks-articles-light-mobile.webp
    card-institute-world-light.webp
    card-institute-world-light-mobile.webp
  projects/
    project-hero-ai-brain-light.webp
    project-featured-ai-lab-light.webp
    project-card-ai-brain-light.webp
    project-card-servers-light.webp
    note-quill-geometry-light.webp
  articles/covers/
    article-featured-horizon-light.webp
    article-featured-horizon-thumb-light.webp
    article-card-city-night-light.webp
    article-card-city-night-thumb-light.webp
    article-card-city-night-hero-light.webp
  initiatives/
    institute-hero-earth-hands-light.webp
    institute-hero-earth-hands-card-light.webp
  icons/
    icon-send-light.png
  social/
    social-whatsapp-light.png
    social-linkedin-light.png
    social-instagram-light.png
    social-x-light.png
    social-email-light.png
    social-github-light.png
    (opcional outline variants)
  textures/
    noise-grain-light.png
  og/
    home-light.jpg
    manifesto-light.jpg
    artigos-light.jpg
    artigo-light.jpg
    projetos-light.jpg
    projeto-light.jpg
    biblioteca-light.jpg
    contato-light.jpg
    iniciativas-light.jpg
```

**Ordem de geração recomendada para a OTI:**
1. PR-001…005 + LA-001/001m (bloqueiam páginas)
2. LA-003…006 (home cards aspect)
3. A6 servers + A8 institute hero
4. City-night + featured horizon + thumb
5. OG pack
6. Social squares + icon-send
7. Grain / polish

---

## 10. Prompts base (copiar e adaptar)

### Template fotográfico light
```
Editorial fine-art photograph, light mystic editorial brand.
Soft cream atmosphere (#F6F1E8 harmony), warm golden amber accents (#A67C42),
high key lighting, gentle mist, premium contemplative mood.
NO dark vignette, NO neon cyberpunk, NO text, NO watermark, NO UI chrome.
Match composition of reference dark image: [DESCRIÇÃO DO MOTIVO].
Aspect ratio [W:H], resolution [WxH].
```

### Motivos por asset (1 linha)
| Asset | Motivo |
|-------|--------|
| hero-horizon | Dawn landscape, distant mountains, soft sun glow, sacred calm |
| card-ai-lab | Abstract luminous neural brain network, amber nodes, cream fog |
| card-scale-architecture | Server corridor / scale infra, soft daylight, depth |
| card-notebooks | Open notebook, quill, candle optional, wooden desk light |
| card-institute | Hands holding Earth globe, humanistic, soft daylight |
| project-hero-ai-brain | Wide cinematic neural brain, light room |
| project-card-servers | Data center aisle, cream-gold grading |
| note-quill-geometry | Quill + sacred geometry overlay, paper cream |
| city-night light | City night with soft lights, indigo-cream sky (not noon skyline) |
| institute-hero | Hands + Earth wide banner |
| OG home | Cream BG + subtle horizon + title Guilherme Ferreira |

---

## 11. Critérios de aceite (engenharia rejeita se…)

1. Resolução light **&lt; 70%** da largura do dark correspondente (exceção: ícones).  
2. Aspect ratio diverge **&gt; 0.15** do dark (cards home e projects).  
3. Residual **magenta** / checker / borda de sprite.  
4. Fundo preto dominante em asset “light”.  
5. Social/icon **não centrado** ou canvas não quadrado.  
6. OG ≠ **1200×630**.  
7. Texto ilegível, logo errado, watermark ChatGPT.  
8. Arquivo WebP/PNG corrompido ou &lt; 8 KB em foto full (exceto ícones).

---

## 12. Referências no repo para a OTI abrir

| O quê | Onde |
|-------|------|
| Design system light (cores) | `ref/light/design-system.json` |
| Specs por página light | `ref/light/home.json`, `manifesto.json`, `projetos.json`, … |
| Mocks PNG light | `ref/light/ChatGPT Image 16 de jul. de 2026, 02_11_25 (N).png` |
| Mocks dark originais | `ref/home.png`, `ref/projetos.png`, etc. |
| Pars dark de alta res | `public/assets/images/hero-horizon.webp`, `public/assets/projects/*.webp` |
| Sheets já usados (não re-crop cego) | `ref/data3/`, `ref/data4/` |
| Inventário engenharia | `ref/PENDING_ASSETS.md` |
| Este prontuário | `ref/OTI_PRONTUARIO_ASSETS.md` |

---

## 13. Fora do escopo OTI (engenharia)

- Plugar `imageLight` em `projetos.ts`, `biblioteca.ts`, artigos, Footer social.  
- `og:image` no `index.html` / meta por rota.  
- ThemeImage em páginas que ainda hardcodam dark.  
- Deploy Cloudflare.  

Esses itens **não** pedem geração de arte; só paths corretos nos arquivos acima.

---

## 14. TL;DR para colar no chat da OTI

> Precisamos do pacote **light** do site Guilherme Ferreira (editorial cream `#F6F1E8` + ouro `#A67C42`).  
> **Gerar do zero (faltam):**  
> `project-hero-ai-brain-light.webp`, `project-featured-ai-lab-light.webp`, `project-card-ai-brain-light.webp`, `note-quill-geometry-light.webp` (sizes iguais aos dark 1400×800 / 900×600), e `article-featured-horizon-thumb-light.webp`.  
> **Regenerar (existem mas ruins — res/aspect/crop de sprite):**  
> hero light 1920×1080 + mobile portrait; 4 cards home light em **900×675** (AI lab hoje está em portrait errado); `project-card-servers-light` 900×600; institute hero 1600×900; featured horizon 1200×720; city-night light como **noite suave** (não skyline de dia); icon-send 192×192; social icons **256×256** centrados; OGs 1200×630 com arte de verdade (manifesto/home/contato estão fracos).  
> **Referência de composição = arquivo dark irmão em `public/assets/`. Não mandar sprite sheet; um arquivo final por path.**

---

---

## 15. Status integração (2026-07-16)

| Área | Status |
|------|--------|
| Pack v2 OTI no repo | **Aguardando** — não encontrado em workspace/Downloads |
| data3/data4 lights | Integrados em `public/assets` + `public/og` |
| App wiring | **Pronto** — ThemeImage + lightAssetPath; social GitHub; og:image |
| Interim covers | Projetos AI lab / notebooks usam cards home light até masters OTI |
| Thumb featured light | Gerado de crop do featured light |
| Checklist | Correr inventário de disco; residual = § residual em `PENDING_ASSETS.md` |

*Atualizar §15 quando o pack v2 cair nos paths da §9.*

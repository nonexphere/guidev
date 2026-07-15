# Inventário completo de assets

A melhor estratégia é separar os elementos em três níveis:

1. **Assets globais**, reutilizados em praticamente todo o site.
2. **Assets reutilizáveis por categoria**, usados em várias páginas, cards ou conteúdos.
3. **Assets exclusivos**, criados para uma página ou projeto específico.

Sempre que possível, ornamentos, ícones e molduras devem ser recriados em **SVG real**, em vez de permanecerem como PNG recortado. As imagens conceituais e ilustrações ficam em **AVIF/WebP**.

---

# 1. Assets globais reutilizados em todo o site

## 1.1 Identidade visual

| Asset                         | Arquivo sugerido               | Formato | Uso                                |
| ----------------------------- | ------------------------------ | ------: | ---------------------------------- |
| Símbolo principal             | `brand-symbol.svg`             |     SVG | Header, footer, menu e cards       |
| Símbolo simplificado          | `brand-symbol-compact.svg`     |     SVG | Mobile, favicon e espaços pequenos |
| Símbolo orbital               | `brand-symbol-orbit.svg`       |     SVG | Hero, títulos e apresentações      |
| Monograma em moldura quadrada | `brand-symbol-framed.svg`      |     SVG | Cards e destaques                  |
| Emblema de rodapé             | `brand-footer-emblem.svg`      |     SVG | Footer de todas as páginas         |
| Favicon                       | `favicon.svg`                  |     SVG | Navegador                          |
| Favicon fallback              | `favicon.ico`                  |     ICO | Compatibilidade                    |
| Ícone Apple                   | `apple-touch-icon.png`         |     PNG | Dispositivos Apple                 |
| Ícones PWA                    | `icon-192.png`, `icon-512.png` |     PNG | Aplicativo instalável              |
| Logo Open Graph               | `og-brand-symbol.png`          |     PNG | Compartilhamento social            |

### Variações necessárias

* Bronze sobre fundo transparente.
* Marfim sobre fundo transparente.
* Preto para fundos claros futuros.
* Versão apenas com traços.
* Versão reduzida sem detalhes internos muito finos.

---

## 1.2 Ornamentos e geometria

| Asset                          | Arquivo sugerido                   | Uso                  |
| ------------------------------ | ---------------------------------- | -------------------- |
| Ornamento superior esquerdo    | `ornament-corner-top-left.svg`     | Moldura da página    |
| Ornamento superior direito     | `ornament-corner-top-right.svg`    | Moldura da página    |
| Ornamento inferior esquerdo    | `ornament-corner-bottom-left.svg`  | Moldura da página    |
| Ornamento inferior direito     | `ornament-corner-bottom-right.svg` | Moldura da página    |
| Ornamento lateral esquerdo     | `ornament-side-left.svg`           | Seções especiais     |
| Ornamento lateral direito      | `ornament-side-right.svg`          | Seções especiais     |
| Separador horizontal principal | `divider-primary.svg`              | Entre título e texto |
| Separador horizontal curto     | `divider-short.svg`                | Cards e subtítulos   |
| Separador com losangos         | `divider-diamonds.svg`             | Títulos de seção     |
| Separador com símbolo central  | `divider-emblem.svg`               | Hero e footer        |
| Linha editorial simples        | `divider-line.svg`                 | Conteúdos e artigos  |
| Moldura fina para cards        | `frame-card.svg`                   | Cards editoriais     |
| Moldura ampla para hero        | `frame-hero.svg`                   | Hero e banners       |
| Moldura para imagem            | `frame-image.svg`                  | Capas e ilustrações  |
| Geometria circular principal   | `geometry-orbit-large.svg`         | Fundo de hero        |
| Geometria circular média       | `geometry-orbit-medium.svg`        | Cabeçalho de página  |
| Geometria circular pequena     | `geometry-orbit-small.svg`         | Ícones e cards       |
| Malha geométrica lateral       | `pattern-geometric-side.svg`       | Fundos laterais      |
| Padrão repetível               | `pattern-geometric-tile.svg`       | Background repetível |
| Textura de estrelas            | `texture-stars.webp`               | Heroes e cabeçalhos  |
| Textura de ruído               | `texture-noise.webp`               | Fundo geral          |
| Textura de papel escuro        | `texture-dark-paper.webp`          | Artigos e manifesto  |

Os quatro cantos podem ser gerados como um único SVG e espelhados via CSS, reduzindo o número de arquivos.

---

## 1.3 Ícones globais da navegação

| Ícone                | Arquivo sugerido         |
| -------------------- | ------------------------ |
| Início               | `icon-home.svg`          |
| Manifesto            | `icon-manifesto.svg`     |
| Pesquisa             | `icon-research.svg`      |
| Projetos             | `icon-projects.svg`      |
| Artigos              | `icon-articles.svg`      |
| Iniciativas          | `icon-initiatives.svg`   |
| Instituto            | `icon-institute.svg`     |
| Biblioteca           | `icon-library.svg`       |
| Contato              | `icon-contact.svg`       |
| Menu mobile          | `icon-menu.svg`          |
| Fechar menu          | `icon-close.svg`         |
| Busca                | `icon-search.svg`        |
| Filtros              | `icon-filters.svg`       |
| Chevron para baixo   | `icon-chevron-down.svg`  |
| Chevron para direita | `icon-chevron-right.svg` |
| Seta para direita    | `icon-arrow-right.svg`   |
| Link externo         | `icon-external-link.svg` |
| Voltar               | `icon-arrow-left.svg`    |

---

## 1.4 Ícones de ação

* `icon-compass.svg` — explorar uma visão.
* `icon-send.svg` — enviar formulário.
* `icon-whatsapp.svg`.
* `icon-email.svg`.
* `icon-calendar.svg`.
* `icon-clock.svg`.
* `icon-user.svg`.
* `icon-tag.svg`.
* `icon-folder.svg`.
* `icon-download.svg`.
* `icon-share.svg`.
* `icon-copy-link.svg`.
* `icon-bookmark.svg`.
* `icon-bookmark-filled.svg`.
* `icon-favorite.svg`.
* `icon-check.svg`.
* `icon-info.svg`.
* `icon-warning.svg`.
* `icon-status.svg`.
* `icon-update.svg`.
* `icon-documentation.svg`.
* `icon-repository.svg`.
* `icon-demo.svg`.
* `icon-play.svg`.
* `icon-eye.svg`.
* `icon-plus.svg`.
* `icon-minus.svg`.

---

## 1.5 Redes sociais

* `social-github.svg`
* `social-linkedin.svg`
* `social-instagram.svg`
* `social-youtube.svg`
* `social-x.svg`
* `social-whatsapp.svg`
* `social-email.svg`

Todos devem seguir o mesmo traço fino bronze usado no restante da interface.

---

## 1.6 Molduras de apresentação

Estes assets são necessários apenas para imagens promocionais e apresentações dos mockups, não dentro do site real:

* `mockup-browser-frame.png`
* `mockup-browser-topbar.png`
* `mockup-mobile-frame.png`
* `mockup-tablet-frame.png`
* `mockup-browser-controls.svg`
* `mockup-address-bar.svg`

---

# 2. Assets reutilizados em diversas páginas

## 2.1 Capas conceituais centrais

Essas imagens aparecem na home, nas listagens, nos artigos relacionados, nos projetos e na biblioteca.

| Conceito                     | Arquivo principal                | Variações                        |
| ---------------------------- | -------------------------------- | -------------------------------- |
| Horizonte, propósito e visão | `concept-purpose-horizon`        | Hero, landscape, thumbnail, OG   |
| Rede neural e IA             | `concept-ai-neural-brain`        | Hero de projeto, card, thumbnail |
| Infraestrutura e escala      | `concept-scale-infrastructure`   | Projeto, artigo, card            |
| Livros e escrita             | `concept-books-writing`          | Artigos, biblioteca, cards       |
| Terra nas mãos               | `concept-humanity-earth`         | Instituto, projeto e artigos     |
| Geometria e consciência      | `concept-consciousness-geometry` | Biblioteca e artigos             |
| Rede de sistemas             | `concept-systems-network`        | Artigos e projetos               |
| Cidade ou rede humana        | `concept-connected-society`      | Artigos e iniciativas            |
| Arquitetura física           | `concept-human-architecture`     | Artigos de arquitetura           |
| Dados e analytics            | `concept-data-analytics`         | Projetos e cards técnicos        |

Para cada conceito, gerar:

```text
-cover.avif       1600 × 900
-card.avif         900 × 600
-thumb.avif        480 × 320
-mobile.avif       720 × 900
-og.jpg           1200 × 630
```

Exemplo:

```text
concept-ai-neural-brain-cover.avif
concept-ai-neural-brain-card.avif
concept-ai-neural-brain-thumb.avif
concept-ai-neural-brain-mobile.avif
concept-ai-neural-brain-og.jpg
```

---

## 2.2 Ícones de tipos de conteúdo

Usados na biblioteca, artigos, projetos e resultados de busca:

* `content-type-article.svg`
* `content-type-book.svg`
* `content-type-note.svg`
* `content-type-document.svg`
* `content-type-reference.svg`
* `content-type-collection.svg`
* `content-type-project.svg`
* `content-type-research.svg`
* `content-type-initiative.svg`
* `content-type-demo.svg`
* `content-type-update.svg`
* `content-type-manifesto.svg`

---

## 2.3 Ícones de categorias

* `category-technology.svg`
* `category-ai.svg`
* `category-architecture.svg`
* `category-infrastructure.svg`
* `category-systems.svg`
* `category-society.svg`
* `category-ethics.svg`
* `category-philosophy.svg`
* `category-science.svg`
* `category-design.svg`
* `category-humanity.svg`
* `category-education.svg`
* `category-peace.svg`
* `category-food.svg`
* `category-research.svg`
* `category-writing.svg`
* `category-data.svg`
* `category-automation.svg`

---

## 2.4 Estados e badges

Embora possam ser feitos apenas em CSS, ícones próprios ajudam a manter a identidade:

* `status-active.svg`
* `status-development.svg`
* `status-research.svg`
* `status-beta.svg`
* `status-online.svg`
* `status-paused.svg`
* `status-concept.svg`
* `status-coming-soon.svg`
* `status-completed.svg`

Os fundos, bordas e cores dos badges devem ser CSS, não imagem.

---

## 2.5 Ilustrações de CTA reutilizáveis

* `cta-explore-vision.svg`
* `cta-start-project.svg`
* `cta-read-article.svg`
* `cta-open-library.svg`
* `cta-support-institute.svg`
* `cta-contact.svg`
* `cta-access-project.svg`
* `cta-view-demo.svg`

Podem ser símbolos circulares pequenos em vez de imagens complexas.

---

# 3. Assets exclusivos da página inicial

## 3.1 Hero da home

* `home-hero-horizon-desktop.avif`
* `home-hero-horizon-tablet.avif`
* `home-hero-horizon-mobile.avif`
* `home-hero-geometry.svg`
* `home-hero-light-glow.webp`
* `home-hero-mountain-mask.webp`

A imagem pode ser dividida em camadas para permitir parallax:

1. Céu e estrelas.
2. Montanhas distantes.
3. Montanhas próximas.
4. Caminho de luz.
5. Sol central.
6. Geometria em SVG.

---

## 3.2 Quatro pilares

Ícones exclusivos ou variantes maiores:

* `home-pillar-manifesto.svg`
* `home-pillar-projects.svg`
* `home-pillar-articles.svg`
* `home-pillar-initiatives.svg`

---

## 3.3 Cards do ecossistema

As imagens já planejadas:

* `home-card-ai-laboratory.avif`
* `home-card-scale-architecture.avif`
* `home-card-notebooks-articles.avif`
* `home-card-institute.avif`

Como também aparecem em outras páginas, podem utilizar os concepts globais correspondentes, sem duplicação.

---

# 4. Assets exclusivos da página de artigos

## 4.1 Cabeçalho da listagem

* `articles-header-geometry.svg`
* `articles-header-emblem.svg`
* `articles-empty-state.svg`
* `articles-no-results.svg`

## 4.2 Artigo em destaque

* `article-featured-cover.avif`
* `article-featured-cover-mobile.avif`

Caso o artigo em destaque seja dinâmico, não é um asset fixo de layout; será a capa cadastrada no CMS.

## 4.3 Capas iniciais de artigos

Para preencher a primeira versão do site:

* `article-purpose-technology-cover.avif`
* `article-real-impact-architecture-cover.avif`
* `article-ai-ethics-future-cover.avif`
* `article-scale-simplicity-cover.avif`
* `article-systems-that-matter-cover.avif`
* `article-applied-knowledge-cover.avif`
* `article-collective-future-cover.avif`

Para cada artigo:

* Capa horizontal.
* Thumbnail.
* Open Graph.
* Versão mobile opcional.

---

# 5. Assets exclusivos da página de artigo

## 5.1 Elementos editoriais

* `article-hero-frame.svg`
* `article-toc-active-marker.svg`
* `article-heading-marker.svg`
* `article-quote-open.svg`
* `article-quote-close.svg`
* `article-pullquote-frame.svg`
* `article-footnote-marker.svg`
* `article-end-emblem.svg`
* `article-related-divider.svg`

## 5.2 Imagem de capa do artigo exemplo

* `article-tecnologia-com-proposito-hero.avif`
* `article-tecnologia-com-proposito-mobile.avif`
* `article-tecnologia-com-proposito-og.jpg`

## 5.3 Imagens internas opcionais

O sistema deve permitir imagens específicas para cada artigo:

```text
articles/{slug}/figure-01.avif
articles/{slug}/figure-02.avif
articles/{slug}/diagram-01.svg
articles/{slug}/quote-card.png
```

Estas não podem ser definidas agora porque dependem do conteúdo de cada publicação.

---

# 6. Assets exclusivos da página de projetos

## 6.1 Cabeçalho e listagem

* `projects-header-geometry.svg`
* `projects-featured-frame.svg`
* `projects-info-icon.svg`
* `projects-empty-state.svg`
* `projects-no-results.svg`

## 6.2 Capas iniciais dos projetos

* `project-ai-laboratory-cover.avif`
* `project-scale-architecture-cover.avif`
* `project-notebooks-articles-cover.avif`
* `project-institute-cover.avif`
* `project-nexus-cover.avif`
* `project-insight-ai-cover.avif`

Cada projeto precisa das seguintes versões:

```text
projects/{slug}/cover.avif
projects/{slug}/card.avif
projects/{slug}/thumb.avif
projects/{slug}/mobile.avif
projects/{slug}/og.jpg
projects/{slug}/logo.svg
```

Nem todos os projetos precisam ter logotipo próprio inicialmente, mas a estrutura deve suportar.

---

# 7. Assets exclusivos da página individual de projeto

Cada projeto deve ter uma pasta própria.

Exemplo:

```text
public/assets/projects/ai-laboratory/
```

## 7.1 Assets obrigatórios por projeto

* `logo.svg` ou `symbol.svg`
* `cover.avif`
* `cover-mobile.avif`
* `thumbnail.avif`
* `og.jpg`
* `note-cover.avif`
* `gallery-01.avif`
* `gallery-02.avif`
* `gallery-03.avif`
* `architecture-diagram.svg`
* `flow-diagram.svg`
* `demo-preview.avif`

## 7.2 Assets opcionais por projeto

* `screenshot-desktop-01.avif`
* `screenshot-desktop-02.avif`
* `screenshot-mobile-01.avif`
* `video-poster.avif`
* `benchmark-chart.svg`
* `data-flow.svg`
* `system-topology.svg`
* `before-after.avif`
* `case-study.pdf`
* `documentation-cover.avif`

## 7.3 Elementos visuais do template

Esses se repetem entre todas as páginas de projeto:

* `project-detail-status-icon.svg`
* `project-detail-stack-icon.svg`
* `project-detail-links-icon.svg`
* `project-detail-note-icon.svg`
* `project-detail-access-icon.svg`
* `project-detail-update-icon.svg`
* `project-detail-sidebar-frame.svg`

---

# 8. Assets exclusivos da página do instituto

## 8.1 Hero do instituto

* `institute-hero-desktop.avif`
* `institute-hero-tablet.avif`
* `institute-hero-mobile.avif`
* `institute-hero-geometry.svg`
* `institute-hero-light-glow.webp`
* `institute-human-silhouettes.webp`

O hero contém:

* Terra.
* Mãos.
* Comunidade no horizonte.
* Luz central.
* Geometria orbital.

É melhor gerar uma imagem final e, opcionalmente, algumas camadas separadas para animação.

---

## 8.2 Ícones institucionais

* `institute-vision.svg`
* `institute-mission.svg`
* `institute-action-fronts.svg`
* `institute-support.svg`

## 8.3 Ícones das frentes de atuação

* `institute-food.svg`
* `institute-education.svg`
* `institute-peace.svg`
* `institute-purpose-technology.svg`

## 8.4 Ícones da linha do tempo

* `institute-stage-discovery.svg`
* `institute-stage-structure.svg`
* `institute-stage-prototype.svg`
* `institute-stage-scale.svg`

## 8.5 Assets futuros do instituto

* `institute-seal.svg`
* `institute-logo-horizontal.svg`
* `institute-logo-vertical.svg`
* `institute-certificate-frame.svg`
* `institute-report-cover.avif`
* `institute-manifesto-cover.avif`
* `institute-donation-symbol.svg`
* `institute-partner-symbol.svg`

O instituto pode eventualmente ganhar uma marca própria, mas inicialmente deve permanecer conectado à identidade de Guilherme.

---

# 9. Assets exclusivos da biblioteca

## 9.1 Cabeçalho e estados

* `library-header-geometry.svg`
* `library-featured-frame.svg`
* `library-empty-state.svg`
* `library-no-results.svg`
* `library-saved-empty.svg`
* `library-collection-created.svg`

## 9.2 Imagem do conteúdo em destaque

* `library-featured-consciousness.avif`
* `library-featured-consciousness-mobile.avif`

## 9.3 Ícones específicos

* `library-category.svg`
* `library-collection.svg`
* `library-favorite.svg`
* `library-profile.svg`
* `library-reading-progress.svg`
* `library-create-collection.svg`
* `library-save.svg`
* `library-remove.svg`

## 9.4 Capas de materiais

A biblioteca deve suportar capa própria por recurso:

```text
library/{slug}/cover.avif
library/{slug}/thumb.avif
library/{slug}/og.jpg
```

Capas iniciais sugeridas:

* `library-technology-consciousness.avif`
* `library-architecture-notes.avif`
* `library-ai-references.avif`
* `library-research-notebooks.avif`
* `library-fundamental-readings.avif`
* `library-institute-documents.avif`
* `library-intelligent-systems-design.avif`

---

# 10. Assets exclusivos da página de contato

A página de contato utiliza majoritariamente CSS e ícones globais.

## 10.1 Assets específicos

* `contact-header-geometry.svg`
* `contact-purpose-symbol.svg`
* `contact-response-time.svg`
* `contact-form-decoration.svg`
* `contact-success.svg`
* `contact-error.svg`
* `contact-sending.svg`

## 10.2 Redes e canais

Reutilizar os assets globais:

* WhatsApp.
* LinkedIn.
* GitHub.
* Instagram.
* E-mail.

Não é necessário criar novas versões, salvo variações preenchidas para estados de hover.

---

# 11. Assets para páginas ainda não mockadas

## 11.1 Manifesto

* `manifesto-hero.avif`
* `manifesto-hero-mobile.avif`
* `manifesto-symbol.svg`
* `manifesto-quote-frame.svg`
* `manifesto-principle-technology.svg`
* `manifesto-principle-humanity.svg`
* `manifesto-principle-ethics.svg`
* `manifesto-principle-knowledge.svg`
* `manifesto-principle-action.svg`

## 11.2 Pesquisa e laboratório

* `research-hero.avif`
* `research-experiment.svg`
* `research-paper.svg`
* `research-prototype.svg`
* `research-data.svg`
* `research-code.svg`
* `research-status.svg`

## 11.3 Página Sobre

* `about-hero-symbol.svg`
* `about-timeline.svg`
* `about-principles.svg`
* `about-journey.svg`
* `about-signature.svg`

Sem fotografia pessoal, mantendo a decisão visual atual.

## 11.4 Busca global

* `search-empty-state.svg`
* `search-no-results.svg`
* `search-loading.svg`
* `search-command-icon.svg`

## 11.5 Página 404 e erros

* `error-404.svg`
* `error-500.svg`
* `error-offline.svg`
* `error-maintenance.svg`

Esses podem usar a geometria da marca quebrada, dispersa ou incompleta.

---

# 12. Assets dinâmicos gerados pelo CMS

Estes não devem ficar fixos no código:

## Artigos

* Capa.
* Imagem Open Graph.
* Imagens internas.
* Diagramas.
* Ilustrações.
* Arquivos para download.

## Projetos

* Logo.
* Capa.
* Galeria.
* Screenshots.
* Diagramas.
* Vídeo.
* Poster de vídeo.
* PDF técnico.
* Capa da nota associada.

## Biblioteca

* Capa do recurso.
* Documento PDF.
* Thumbnail.
* Ícone ou tipo.
* Preview de documento.

## Instituto

* Fotografias futuras.
* Relatórios.
* Documentos.
* Identidade das campanhas.
* Imagens de ações.
* Logos de parceiros.

---

# 13. Organização recomendada das pastas

```text
public/
└── assets/
    ├── brand/
    │   ├── brand-symbol.svg
    │   ├── brand-symbol-compact.svg
    │   ├── brand-symbol-orbit.svg
    │   ├── brand-footer-emblem.svg
    │   └── favicon.svg
    │
    ├── ornaments/
    │   ├── corners/
    │   ├── dividers/
    │   ├── frames/
    │   ├── geometry/
    │   └── patterns/
    │
    ├── icons/
    │   ├── navigation/
    │   ├── actions/
    │   ├── categories/
    │   ├── content-types/
    │   ├── statuses/
    │   └── social/
    │
    ├── textures/
    │   ├── noise.webp
    │   ├── stars.webp
    │   └── dark-paper.webp
    │
    ├── concepts/
    │   ├── purpose-horizon/
    │   ├── ai-neural-brain/
    │   ├── scale-infrastructure/
    │   ├── books-writing/
    │   ├── humanity-earth/
    │   └── systems-network/
    │
    ├── home/
    ├── articles/
    ├── projects/
    ├── institute/
    ├── library/
    ├── contact/
    ├── manifesto/
    ├── research/
    └── errors/
```

---

# 14. Quantidade estimada

## Assets vetoriais reutilizáveis

* Identidade: **8 a 10**
* Ornamentos e molduras: **18 a 25**
* Ícones globais e ações: **35 a 45**
* Categorias e tipos: **25 a 30**
* Status e estados: **8 a 12**

**Subtotal vetorial:** aproximadamente **95 a 120 assets**, embora vários possam vir de sprites ou componentes SVG.

## Imagens conceituais principais

* 10 conceitos centrais.
* Aproximadamente 3 a 5 cortes por conceito.

**Subtotal:** aproximadamente **35 a 50 arquivos otimizados**, derivados de 10 imagens-mãe.

## Assets exclusivos iniciais

* Home: 4 a 8.
* Artigos iniciais: 7 capas.
* Projeto inicial: 6 a 12.
* Instituto: 6 a 10.
* Biblioteca: 7 capas.
* Estados especiais: 8 a 12.

**Total inicial realista:** entre **160 e 210 arquivos finais**, mas derivados de cerca de **50 a 70 criações visuais originais**.

---

# 15. Ordem ideal de produção

## Fase 1 — Obrigatórios para montar o sistema

1. Símbolo principal e variantes.
2. Ornamentos de canto.
3. Separadores.
4. Ícones globais.
5. Texturas.
6. Hero da home.
7. Quatro imagens conceituais principais.
8. Ícones dos quatro pilares.
9. Molduras dos cards.

## Fase 2 — Conteúdo inicial

1. Capas dos primeiros artigos.
2. Capas dos primeiros projetos.
3. Hero do instituto.
4. Destaque da biblioteca.
5. Imagens Open Graph.

## Fase 3 — Páginas internas

1. Ilustrações e diagramas dos projetos.
2. Assets editoriais de artigos.
3. Estados vazios.
4. Resultados de busca.
5. Páginas de erro.

## Fase 4 — Expansão institucional

1. Identidade própria do instituto.
2. Campanhas.
3. Relatórios.
4. Certificados.
5. Materiais para parceiros e doações.

A principal economia virá de criar **10 imagens conceituais-mãe**, que podem ser recortadas e reutilizadas em home, artigos, projetos, biblioteca e cards relacionados, em vez de gerar uma imagem completamente diferente para cada ocorrência.

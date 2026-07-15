# Assets faltantes (para gerar e fornecer)

Lista do que **não** está disponível de forma ideal nos packs atuais (`data1`, `data_artigos`, `data_shared`) e foi substituído por reuso/fallback do design system.

| ID | Página | filename sugerido | descrição | prioridade | fallback atual |
|---|---|---|---|---|---|
| M1 | Manifesto | `icon-target.svg` | Alvo/compass para seção 01 | P2 | glyph ◎ |
| M2 | Manifesto | `icon-network-nodes.svg` | Rede de nós seção 04 | P2 | glyph ◈ |
| M3 | Manifesto | `icon-institute-columns.svg` | Colunas/instituto seção 05 | P2 | glyph ⌂ |
| M4 | Manifesto | `icon-dove.svg` | Pomba seção 06 | P2 | glyph ♡ |
| M5 | Manifesto | `icon-star-compass.svg` | Estrela princípios Verdade | P2 | glyph ✦ |
| M6 | Manifesto | `icon-laurel.svg` | Louros Excelência | P2 | glyph ❋ |
| M7 | Manifesto | `icon-hourglass.svg` | Ampulheta Disciplina | P2 | glyph ⌛ |
| M8 | Manifesto | `icon-sprout.svg` | Broto Humildade | P2 | glyph 🌱 |
| M9 | Manifesto | `header-ornament-diamond.svg` | Ornamento header mockup | P3 | — |
| C1 | Contato | `social-whatsapp.svg` | Ícone WhatsApp gold line | P2 | texto |
| C2 | Contato | `social-linkedin.svg` | LinkedIn gold line | P2 | texto |
| C3 | Contato | `social-instagram.svg` | Instagram gold line | P2 | texto |
| C4 | Contato | `icon-send.svg` | Enviar mensagem | P3 | texto botão |
| C5 | Contato | `icon-clock-response.svg` | Tempo de resposta card | P3 | — |
| P1 | Projetos | `project-featured-ai-lab.webp` | Cérebro wireframe pedestal (featured) | **P1** | `card-ai-lab.webp` |
| P2 | Projetos | `project-hero-ai-brain.webp` | Hero detalhe projeto IA | **P1** | `card-ai-lab.webp` |
| P3 | Projetos | `project-card-servers.webp` | Card servidores | P1 | `card-scale-architecture.webp` |
| P4 | Projetos | `note-quill-geometry.webp` | Pena + geometria sidebar | P2 | — |
| I1 | Iniciativas | `institute-hero-earth-hands.webp` | Wide hero mãos + Terra + silhuetas | **P1** | `card-institute-world.webp` |
| I2 | Iniciativas | `front-education.webp` | Card frente educação | P3 | — |
| B1 | Biblioteca | `library-featured-books-cube.webp` | Livros + cubo geométrico dourado | **P1** | covers artigos |
| A1 | Artigos | `article-card-city-night.webp` original | Vista aérea cidade noturna real | P2 | crop institute/hero |
| A2 | Artigos | `article-card-sacred-geometry.webp` original | Geometria sagrada dedicada | P2 | crop ai-lab |
| S1 | Shared | `social-x.svg`, `social-email.svg` | Footer social do manifesto mockup | P2 | — |

## Instruções para geração

- Fundo transparente ou chroma magenta `#FF00FF` para line-art/ícones.
- Fotos conceituais: dark mystic editorial, highlights bronze/âmbar `#B18A52` / `#D0AA70`, baixa saturação.
- Formatos preferidos: **SVG** ícones/ornamentos; **WebP** 1600×900 covers, 900×600 cards.
- Manter traço fino ~1.25–1.5px nos ícones.

## Já cobertos por assets existentes

- Brand symbol / orbit, corners, dividers, stars texture
- Hero horizon, AI brain, servers, notebooks, earth hands
- Article covers processados em `public/assets/articles/covers/`
- Icon packs de `data_artigos` (parcialmente recortados em `public/assets/icons/`)

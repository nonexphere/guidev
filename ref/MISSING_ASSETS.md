# Assets faltantes

Atualizado após processar **`ref/data2`** (2026-07-15).

## Preenchidos a partir de `data2`

| ID | Asset | Caminho gerado |
|---|---|---|
| M1 | icon-target | `public/assets/icons/icon-target.png` |
| M2 | icon-network-nodes | `public/assets/icons/icon-network-nodes.png` |
| M3 | icon-institute-columns | `public/assets/icons/icon-institute-columns.png` |
| M4 | icon-dove | `public/assets/icons/icon-dove.png` |
| M5 | icon-star-compass | `public/assets/icons/icon-star-compass.png` |
| M6 | icon-laurel | `public/assets/icons/icon-laurel.png` |
| M7 | icon-hourglass | `public/assets/icons/icon-hourglass.png` |
| M8 | icon-sprout | `public/assets/icons/icon-sprout.png` |
| M9 | header-ornament-diamond | `public/assets/ornaments/header-ornament-diamond.png` |
| C1–C3, S1 | social whatsapp/linkedin/instagram/x/email | `public/assets/social/*.png` |
| C4 | icon-send | `public/assets/icons/icon-send.png` |
| C5 | icon-clock-response | `public/assets/icons/icon-clock-response.png` |
| P1 | project-featured-ai-lab | `public/assets/projects/project-featured-ai-lab.webp` |
| P2 | project-hero-ai-brain | `public/assets/projects/project-hero-ai-brain.webp` |
| P3 | project-card-servers | `public/assets/projects/project-card-servers.webp` |
| P4 | note-quill-geometry | `public/assets/projects/note-quill-geometry.webp` |
| I1 | institute-hero-earth-hands | `public/assets/initiatives/institute-hero-earth-hands.webp` |
| I2 | front-education | `public/assets/initiatives/front-education.webp` |
| B1 | library-featured-books-cube | `public/assets/library/library-featured-books-cube.webp` |
| A1 | article-card-city-night | `public/assets/articles/covers/article-card-city-night.webp` |
| A2 | article-card-sacred-geometry | `public/assets/articles/covers/article-card-sacred-geometry.webp` |

## Ainda opcional / polish

| ID | Nota |
|---|---|
| SVG line-only | Ícones vieram com disco preto + traço gold em PNG; se quiser SVG puro (sem fill), gerar versão outline-only. |
| GitHub social | Não veio no pack social (só WA/LI/IG/X/email); ainda usa ícone genérico no contato. |
| Front icons 1–8 | Extras em `public/assets/initiatives/front-icon-*.png` (chips de iniciativas). |
| Recrop social | Alguns recortes pequenos (`*-sm`) saíram desalinhados; usar as versões grandes. |

## Script

Processamento: one-shot Python embutido na sessão (chroma magenta + panel detect + export WebP/PNG).

Para reprocessar no futuro, repetir a lógica ou salvar em `scripts/process-data2-assets.py`.

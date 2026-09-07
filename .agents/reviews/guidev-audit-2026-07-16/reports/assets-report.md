# Relatório de assets

## Escopo e grau de evidência

Foram catalogados **49 registros** a partir dos documentos internos. Nenhum binário do repositório foi inspecionado; portanto, hash, alpha, perfil de cor, EXIF, pHash e uso renderizado permanecem bloqueados. A coluna `binary_inspected=false` impede confundir este inventário documental com inventário real.

## Achados principais

1. Pipeline sistêmico de spritesheets: ~151 variantes light relatadas, muitas com magenta/crop/resolução/aspecto inadequados.
2. Projetos: quatro variantes importantes relatadas como ausentes.
3. `project-card-servers-light.webp`: 336×294 versus 900×600.
4. `article-featured-horizon-light.webp`: 522×353 versus 1200×720.
5. `institute-hero-earth-hands-light.webp`: 522×327 versus 1600×900.
6. `icon-send-light.png`: 64×60 versus 193×193.
7. `card-institute-world-light.webp`: 522×327 versus 900×675.
8. `noise-grain-light.png`: 309×324; ideal seamless 512/1024.
9. OGs: existência contraditória; qualidade relatada como inconsistente.
10. Wiring: projetos, artigos, biblioteca, social/footer e OG ainda precisam de ligação temática segundo o prontuário.

## Duplicatas e órfãos

Não confirmados no filesystem. Há indicação documental de cópia de `library-featured-books-cube.webp` em mais de um diretório e de um irmão `project-card-cloud-servers-light.webp` fraco; validar por hash antes de remover.

## Gate recomendado

- `missing_required == 0`
- `broken == 0`
- `light_width / dark_width >= 0.70`
- `abs(light_ratio - dark_ratio) <= 0.15`
- zero pixels magenta acima do threshold definido
- OG exatamente 1200×630
- nenhum fallback dark não aprovado no tema light

## Dados

Consulte `data/assets.csv` e `data/assets.json`.

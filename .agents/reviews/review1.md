# Auditoria profunda — guidev

## Veredito

O site **ainda não está pronto para divulgação pública como versão final**, principalmente por quatro bloqueadores: projetos desaparecendo no mobile, formulário de contato sem entrega real, renderização insegura de Markdown e paginação de artigos quebrada.

Além disso, o próprio repositório já documenta **29 problemas visuais abertos** entre crops errados, resíduos magenta, imagens light ruins, OGs ausentes e divergências dos mockups. Meu review encontrou mais de 20 problemas adicionais de comportamento, responsividade, motion, acessibilidade, SEO e arquitetura.

Consegui confirmar que o deploy principal está respondendo, mas este ambiente não permitiu controlar um navegador interativo nas rotas internas. Portanto, não consegui executar screenshot diff pixel a pixel, registrar FPS ou coletar o console do site publicado. A análise abaixo cruza o deploy acessível, todo o código e as referências de design/motion do repositório. ([GuideV][1])

---

# Bloqueadores — corrigir primeiro

## 1. Projetos somem no celular

`ProjetosIndex` reutiliza `ArticlesIndex.module.css`. Nesse CSS, abaixo de 768 px, `.grid` recebe `display: none`, porque Artigos troca o grid por uma `.mobileList`.

A página de Projetos não possui essa lista mobile. Portanto, no celular:

* o projeto destacado continua;

* todos os demais cards desaparecem;

* busca e filtros podem retornar resultados invisíveis.

**Correção:** criar `ProjetosIndex.module.css` próprio ou manter o grid com uma coluna no mobile.

---

## 2. Formulário de contato confirma envio, mas a mensagem não chega a ninguém

O front exibe sucesso e limpa o formulário. Porém, o endpoint apenas adiciona a mensagem a uma lista no Cloudflare KV.

Não há:

* envio de e-mail;
* webhook;
* notificação;
* tela no admin para ler mensagens;
* endpoint administrativo de inbox.

O painel de contato serve apenas para editar os dados públicos da página. Na prática, o visitante recebe “mensagem enviada”, mas o proprietário provavelmente nunca verá a mensagem.

Também faltam rate limiting, honeypot ou CAPTCHA. Um bot pode preencher as 200 posições do KV rapidamente. O padrão read-modify-write ainda pode perder mensagens quando duas submissões chegam ao mesmo tempo.

**Correção:** enviar via Resend/Cloudflare Email Workers ou criar uma inbox administrativa completa, incluindo rate limiting e retenção de dados.

---

## 3. Sanitização de Markdown vulnerável

O conteúdo dos artigos entra no DOM por `dangerouslySetInnerHTML`. A função `sanitize()` tenta proteger o HTML usando substituições por regex.

Regex não é um sanitizador HTML confiável. Há diversas formas de contornar filtros desse tipo usando tags, protocolos, entidades, SVG, atributos ou HTML malformado.

Mesmo que apenas o administrador escreva artigos, um token comprometido, conteúdo importado ou uma falha no admin pode gerar XSS persistente para todos os visitantes.

**Correção:** usar DOMPurify ou sanitização equivalente com allowlist explícita.

---

## 4. Paginação de artigos está matematicamente errada

Na página 2, o código usa:

```ts
rest.slice(0, safePage * PAGE_SIZE)
```

Isso apresenta os itens 1–12 em vez de somente 7–12. A interface mistura simultaneamente:

* paginação numerada;
* paginação cumulativa;
* botão “carregar mais”.

Também há outros casos:

* `?page=abc` produz `NaN`;

* busca e ordenação não reiniciam a página;

* a URL pode continuar indicando uma página que não existe;

* o campo `q` é lido inicialmente, mas não é atualizado na URL.

**Correção:** escolher paginação tradicional ou “carregar mais”, não ambos. Para paginação tradicional:

```ts
const start = (safePage - 1) * PAGE_SIZE;
const pageItems = rest.slice(start, start + PAGE_SIZE);
```

---

# Problemas visuais e de imagens

## Tema light

O tema claro está corretamente desabilitado por feature flag, porque os assets ainda não estão utilizáveis. Ele deve continuar desabilitado até a regeneração dos masters.

O inventário atual confirma:

* crops de projetos contendo múltiplos frames;
* barras pretas dentro dos arquivos;
* halos e manchas magenta;
* partículas que ficaram rosas;
* hero light comprimido e de baixa resolução;
* hero com emblema e ornamentos “baked” dentro da imagem;
* capas light muito menores que as dark;
* imagens light de IA ausentes;
* thumbs de artigos com aproximadamente 1 KB;
* recortes sociais desalinhados;
* OG images ausentes;
* PNG de hero com 2,4 MB duplicando o WebP.

### Problema adicional: flash claro ao abrir o site

Antes do React iniciar, `main.tsx` respeita o tema salvo ou o tema do sistema. Depois, o `ThemeProvider` força dark porque o light está desabilitado.

Um usuário com sistema claro ou `theme=light` salvo pode ver:

1. primeiro paint claro;

2. montagem do React;

3. mudança repentina para dark.

**Correção:** o script de early paint também precisa conhecer `LIGHT_THEME_UI_ENABLED`.

---

## Cortes de imagem

Várias imagens usam dimensões rígidas e apenas `object-fit: cover`, sem `object-position` configurável:

* cards de artigos: altura fixa de 168 px;

* relacionados: 140 px;

* capa de artigo: 21:9 desktop e 16:10 mobile;

* iniciativa: 4:3;

* destaque de artigos/projetos.

Isso explica imagens com assunto central cortado, rostos fora do quadro e composições diferentes entre desktop/mobile.

**Correção:** cada conteúdo precisa aceitar `objectPosition`, versões mobile próprias ou um hotspot editorial salvo no CMS.

---

## Ícones e redes sociais

* O GitHub utiliza `social-github-light.png` também no tema dark.

* O link do X aponta genericamente para `https://x.com`, não para o perfil.

* O mesmo problema do GitHub aparece na página de contato.

* Há `<img>` comuns misturados com `ThemeImage`, gerando comportamento inconsistente na futura troca de tema.

---

# Motion: diferença entre o plano e o implementado

## Home

O plano exige:

* anéis externos e internos girando em sentidos opostos;

* pulso no núcleo;

* pulso de luz no horizonte;

* parallax em céu, montanhas e horizonte;

* stagger individual em 0/250/500/750/1000 ms;

* estados de press no touch.

O código atual implementa somente uma rotação de 28 segundos na imagem inteira do emblema. O conteúdo do hero não utiliza `Reveal` nem qualquer stagger interno.

**Resultado:** o motion atual parece decorativo e plano, não o sistema cinematográfico previsto no board.

---

## Projetos

O board exige:

* scroll reveal por card;
* stagger do grid;
* micro-rotação do thumbnail;
* luz radial acompanhando o cursor;
* glow da borda;
* underline spring nos filtros;
* reentrada animada depois de filtrar.

A implementação tem apenas lift e escala simples herdados do CSS de Artigos. Não há radial light, spring, stagger, micro-rotação ou animação de reordenação.

---

## Artigo

O board prevê seis comportamentos. Somente o TOC ativo foi implementado.

Faltam:

* barra de progresso da leitura;

* parallax/zoom da capa;

* mask reveal nos títulos;

* desenho progressivo da borda da citação;

* stagger nos artigos relacionados.

---

## Biblioteca

O board prevê spring dos filtros, FLIP na reorganização, crossfade do destaque, favoritos com pulse, glow de busca e reorganização mobile.

Nenhum desses comportamentos está efetivamente implementado.

Além disso, vários controles aparentam ser funcionais, mas não fazem nada:

* botões de coleções salvas;
* “ver todas as coleções”;
* “criar coleção”;
* sistema de favoritos.

A opção “Mais recentes” também não ordena por data; apenas coloca itens destacados primeiro.

---

## Transição entre páginas

`PageTransition` atualiza a key dentro de um `useEffect`. Isso permite que a nova rota seja renderizada uma vez com a key antiga e seja remontada no frame seguinte, provocando flash ou reinício perceptível da animação.

Além disso, só existe entrada. O plano especifica exit e enter coordenados. A implementação não possui `AnimatePresence`, View Transition real ou snapshot de saída.

O uso de blur em contêineres grandes também pode causar engasgos em celulares mais fracos.

---

## Menu mobile

O menu possui transição de opacidade no CSS, mas recebe `hidden={!menuOpen}` no JSX. O atributo `hidden` remove imediatamente o elemento do layout:

* a animação de fechamento não acontece;

* a animação de abertura pode começar já no estado final;

* o fade planejado é praticamente anulado.

---

## Nav underline

A posição do underline é calculada apenas quando mudam pathname, idioma ou estado do menu.

Ela não é recalculada quando:

* a janela é redimensionada;
* as fontes terminam de carregar;
* o menu quebra linha;
* o zoom do navegador muda;
* a largura da scrollbar muda.

Isso pode gerar exatamente os desalinhamentos do indicador ativo relatados.

---

## Performance do Reveal

Todos os elementos `.reveal` recebem `will-change: transform, opacity, filter`, mas essa propriedade não é removida depois da animação. O próprio plano manda usar `will-change` sob demanda e limpar ao terminar.

Em páginas grandes, isso pode manter várias camadas de composição na GPU desnecessariamente. Blur em muitos blocos simultâneos também custa caro.

---

# Navegação, rotas e conteúdo

## Soft 404

Qualquer URL inexistente é redirecionada para a Home. O Cloudflare também responde todas as rotas com `index.html` e status 200.

Isso transforma erros em “soft 404”:

* o usuário não entende que a página não existe;

* analytics registra uma visita à Home;

* buscadores podem indexar URLs inválidas;

* links quebrados ficam mascarados.

**Correção:** criar uma página 404 real e não usar `<Navigate to="/">` para o wildcard.

---

## Rotas duplicadas e redirects internos desnecessários

* `/instituto` e `/iniciativas` renderizam a mesma página.

* CTAs apontam para `/ecossistema`, `/laboratorio`, `/arquiteturas` e `/pesquisa`, que só redirecionam.

* Cards e quick navigation usam essas rotas intermediárias.

Isso fragmenta analytics, cria URLs canônicas ambíguas e acrescenta navegações extras.

---

## Inglês incompleto

Ao selecionar inglês, várias partes continuam em português:

* cards do ecossistema;
* quick navigation;
* categorias de projetos;
* categorias de artigos;
* status `active`, `building`, `research`;
* eyebrow “Instituto”;
* alguns `aria-labels`.

O ecossistema usa textos estáticos de `content/home.ts`, embora somente seus CTAs venham do dicionário traduzido.

---

## Corrida na detecção de idioma

No primeiro acesso:

1. a página começa em português;
2. chama `/api/locale`;
3. o usuário pode selecionar inglês;
4. a resposta atrasada da geolocalização pode sobrescrever a escolha manual.

O estado `manual` é armazenado, mas não é usado para impedir essa sobrescrita.

Também não existe atualização de `document.documentElement.lang`; o HTML continua `pt-BR` mesmo em inglês.

---

# Artigos e conteúdo

## Tempo de leitura duplicado

Quando não há tempo manual, `readingMinutes()` soma os corpos em português **e inglês** antes de contar palavras.

Um artigo traduzido pode mostrar quase o dobro do tempo real de leitura.

---

## IDs duplicados no índice do artigo

Os IDs dos headings são derivados apenas do texto. Dois títulos iguais geram o mesmo ID, quebrando TOC e âncoras.

Além disso, o título é inserido diretamente dentro de um `<span id="">` antes da conversão do Markdown, sem tratamento robusto.

---

## Imagens sem texto alternativo

Capas de artigos, projetos e relacionados recebem `alt=""`, mesmo sendo imagens de conteúdo e não somente decoração. Isso prejudica acessibilidade e indexação visual.

---

# Acessibilidade

Principais falhas:

* busca e ordenação de Artigos sem `<label>`;

* mensagens de sucesso/erro do contato sem `aria-live`;

* idioma do documento não muda;

* labels do menu misturam português e inglês;

* o foco não retorna ao botão que abriu o menu;

* página por trás do dialog não recebe `inert`;

* efeitos hover específicos continuam ativos no `prefers-reduced-motion`;

* vários hovers são aplicados sem `@media (hover: hover)`, podendo ficar “presos” no touch;

* `IntersectionObserver` não possui fallback: em caso de erro ou ausência da API, conteúdo `.reveal` pode permanecer invisível.

---

# SEO e compartilhamento

O site é uma SPA com um único conjunto estático de metadados para todas as páginas:

* mesmo title;
* mesma description;
* mesma imagem social;
* `lang="pt-BR"` fixo;
* sem metadata específica por artigo ou projeto;
* sem canonical por rota;
* sem `og:url`;
* sem JSON-LD.

A OG image aponta para `guilhermeferreira.dev/og/home-light.jpg`, enquanto a auditoria confirma que `public/og/` não contém os arquivos planejados.

As fontes do Google também são carregadas sem `display=swap`, aumentando o risco de texto invisível inicialmente e layout shift.

---

# Testes automatizados

Hoje o projeto possui somente um teste de resolução de tema:

```json
"test": "tsx --test src/theme/theme.test.ts"
```

Não há stack para:

* E2E;
* screenshots de regressão;
* acessibilidade automatizada;
* testes de rotas;
* formulários;
* API;
* breakpoints;
* motion/reduced-motion.

## Matriz mínima recomendada

Implementar Playwright com screenshots em:

* 360 × 800;
* 390 × 844;
* 768 × 1024;
* 1024 × 768;
* 1366 × 768;
* 1440 × 900;
* 1920 × 1080.

Executar cada rota em PT/EN, dark/light, motion normal/reduzido e Chrome/Firefox/WebKit. Acrescentar `axe-core` para acessibilidade e testes reais do formulário/API.

---

# Ordem recomendada de correção

## Etapa 1 — estabilizar produção

1. Corrigir Projetos mobile.
2. Fazer as mensagens de contato chegarem ao administrador.
3. Substituir a sanitização por DOMPurify.
4. Corrigir paginação.
5. Criar 404 real.
6. Adicionar proteção contra spam e concorrência no contato.

## Etapa 2 — estrutura e acessibilidade

1. Corrigir a inicialização de tema e idioma.
2. Completar tradução.
3. Atualizar `html[lang]`.
4. Corrigir labels, foco e `aria-live`.
5. Eliminar rotas duplicadas e redirects internos.
6. Implementar SEO por rota.

## Etapa 3 — visual

1. Regenerar os assets HIGH do inventário.
2. Definir crops e hotspots por imagem.
3. Corrigir ícones sociais.
4. Gerar OGs.
5. Só então reativar o light theme.

## Etapa 4 — motion

1. Corrigir menu e page transitions.
2. Implementar stagger da Home.
3. Implementar motion de Projetos.
4. Adicionar reading progress e motion editorial.
5. Implementar FLIP da Biblioteca.
6. Remover `will-change` após cada animação.
7. Validar tudo com reduced-motion e aparelhos touch.

**Prioridade absoluta:** Projetos mobile, formulário de contato, Markdown e paginação. Esses quatro problemas afetam diretamente conteúdo, conversão e segurança; eu não investiria mais tempo em polimento visual antes de resolvê-los.

[1]: https://guidev.pages.dev/ "Guilherme Ferreira — Tecnologia, Pesquisa e Impacto Real"

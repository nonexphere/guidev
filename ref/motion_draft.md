Dei uma olhada no site e, pelo estilo que você construiu, eu não colocaria “animações por colocar”. O melhor caminho é criar um **sistema de motion editorial e simbólico**, com movimentos lentos, geométricos e precisos. O efeito giratório acima de “Guilherme Ferreira” já aponta exatamente para essa direção. ([GuideV][1])

## 1. Símbolo principal com movimento em camadas

Em vez de girar o conjunto inteiro na mesma velocidade, separe o símbolo em camadas:

* círculo externo girando lentamente no sentido horário;
* círculo intermediário no sentido anti-horário;
* quadrado central quase parado;
* pequenos pontos orbitando;
* pulsação muito sutil no brilho;
* leve resposta ao mouse, inclinando no máximo 2° ou 3°.

Isso deixa o símbolo com aparência de mecanismo, astrolábio ou instrumento científico, em vez de parecer apenas um SVG com `rotate`.

```css
.symbol-orbit-outer {
  animation: orbit-clockwise 42s linear infinite;
  transform-origin: center;
}

.symbol-orbit-inner {
  animation: orbit-counter 28s linear infinite;
  transform-origin: center;
}

.symbol-core {
  animation: core-breathe 5s ease-in-out infinite;
  transform-origin: center;
}

@keyframes orbit-clockwise {
  to {
    transform: rotate(360deg);
  }
}

@keyframes orbit-counter {
  to {
    transform: rotate(-360deg);
  }
}

@keyframes core-breathe {
  0%, 100% {
    transform: scale(1);
    opacity: 0.82;
  }

  50% {
    transform: scale(1.035);
    opacity: 1;
  }
}
```

No tema light, o brilho deve ser mais contido. Em vez de glow forte, use sombra quente e transparência:

```css
filter:
  drop-shadow(0 0 8px rgb(179 124 57 / 18%))
  drop-shadow(0 0 22px rgb(179 124 57 / 8%));
```

## 2. Hero com profundidade e paralaxe

A paisagem da home pode ter três ou quatro planos:

* céu e geometria praticamente imóveis;
* montanhas ao fundo movendo 4 a 8 pixels;
* montanhas frontais movendo 10 a 16 pixels;
* ponto de luz no horizonte movendo ou pulsando levemente;
* conteúdo textual permanecendo estável.

No scroll, a imagem pode se mover devagar enquanto o conteúdo passa:

```tsx
const { scrollYProgress } = useScroll({
  target: heroRef,
  offset: ["start start", "end start"],
});

const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
const foregroundY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
const glowScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.15]);
```

O resultado deve ser quase imperceptível. Nesse site, paralaxe exagerado quebraria a elegância.

## 3. Entrada inicial cinematográfica

Na primeira abertura da home:

1. aparece a moldura do site;
2. o símbolo se desenha;
3. surge “Guilherme Ferreira”;
4. entra o subtítulo;
5. entra o texto;
6. aparecem os botões;
7. a paisagem ganha luz.

Tempo total ideal: entre **1,2 e 1,8 segundo**.

Sugestão de sequência:

```tsx
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
```

Eu não animaria letra por letra. Para esse visual, blocos completos ficam mais sofisticados.

## 4. Linhas ornamentais se desenhando

Os cantos geométricos e divisores podem aparecer com `stroke-dashoffset`.

```css
.ornamental-path {
  stroke-dasharray: 600;
  stroke-dashoffset: 600;
  animation: draw-line 1.8s cubic-bezier(.22, 1, .36, 1) forwards;
}

@keyframes draw-line {
  to {
    stroke-dashoffset: 0;
  }
}
```

Você pode usar isso em:

* cantos superiores;
* separadores entre títulos;
* linhas do manifesto;
* timelines;
* molduras de citações;
* linhas que ligam etapas do instituto.

O ideal é disparar apenas quando o elemento entra na viewport.

## 5. Cards com efeito de “revelação”

Os cards podem surgir com:

* opacidade;
* deslocamento vertical de 18 a 24 px;
* blur inicial de 5 a 8 px;
* stagger de 60 a 90 ms;
* imagem com zoom de `1.04` para `1`.

```css
.card-image {
  transform: scale(1.04);
  transition: transform 900ms cubic-bezier(.22, 1, .36, 1);
}

.card.is-visible .card-image {
  transform: scale(1);
}
```

Isso funciona muito bem em Projetos, Artigos e Biblioteca.

## 6. Hover dos cards com detalhe premium

No desktop, ao passar o mouse:

* card sobe apenas 4 px;
* borda dourada ganha intensidade;
* imagem aumenta 2% ou 3%;
* seta se desloca 5 px;
* ícone gira entre 3° e 8°;
* surge um brilho que atravessa a borda.

```css
.card {
  transition:
    transform 350ms cubic-bezier(.22, 1, .36, 1),
    border-color 350ms ease,
    box-shadow 350ms ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: rgb(176 122 58 / 65%);
  box-shadow:
    0 18px 50px rgb(61 43 23 / 8%),
    inset 0 0 0 1px rgb(176 122 58 / 8%);
}

.card:hover .card-arrow {
  transform: translateX(5px);
}
```

Evitaria rotação 3D grande. Não combina com o tom institucional.

## 7. Efeito de luz acompanhando o cursor

Nos cards grandes, você pode usar uma luz radial muito suave:

```css
.card::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(
      400px circle at var(--mouse-x) var(--mouse-y),
      rgb(183 127 58 / 10%),
      transparent 45%
    );
  opacity: 0;
  transition: opacity 300ms;
}

.card:hover::before {
  opacity: 1;
}
```

No tema dark, pode ser um brilho âmbar. No light, deve parecer reflexo sobre papel ou metal fosco.

## 8. Títulos revelados por máscara

Os títulos grandes podem entrar como se fossem revelados verticalmente:

```css
.title-mask {
  overflow: hidden;
}

.title-mask > span {
  display: block;
  transform: translateY(110%);
  animation: reveal-title 900ms cubic-bezier(.22, 1, .36, 1) forwards;
}

@keyframes reveal-title {
  to {
    transform: translateY(0);
  }
}
```

Aplicaria em:

* Guilherme Ferreira;
* Manifesto;
* Projetos;
* Artigos;
* Biblioteca;
* Contato;
* Instituto em Construção.

## 9. Navegação com indicador fluido

O sublinhado do menu pode deslizar de um item ao outro, em vez de desaparecer e reaparecer.

Com Framer Motion:

```tsx
{isActive && (
  <motion.span
    layoutId="navigation-indicator"
    className="absolute -bottom-3 left-0 right-0 h-px bg-accent"
    transition={{
      type: "spring",
      stiffness: 380,
      damping: 32,
    }}
  />
)}
```

Isso também funciona para filtros de artigos, biblioteca e projetos.

## 10. Transições entre páginas

Como todas as páginas seguem a mesma estrutura, você pode criar transições compartilhadas:

* símbolo central permanece na tela;
* conteúdo atual reduz opacidade;
* símbolo se reposiciona;
* nova página entra;
* título é substituído por máscara;
* fundo faz crossfade.

Uma transição boa teria entre **450 e 700 ms**.

Evitaria telas inteiras deslizando lateralmente. Fica com aparência de aplicativo, não de publicação editorial.

## 11. Manifesto com progressão vertical

A página Manifesto é perfeita para motion.

Ao rolar:

* cada número acende;
* o ícone faz uma pequena rotação;
* a linha horizontal cresce;
* o texto entra;
* o item ativo da lateral acompanha o scroll;
* no mobile, o accordion abre com altura e opacidade suaves.

A linha pode funcionar como uma espécie de progresso narrativo.

```tsx
<motion.div
  initial={{ scaleX: 0 }}
  whileInView={{ scaleX: 1 }}
  viewport={{ once: true, amount: 0.65 }}
  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
  className="origin-left"
/>
```

## 12. Instituto com globo vivo

Na página Instituto:

* halo atrás do planeta gira lentamente;
* luz central pulsa;
* pequenos raios aparecem em sequência;
* globo desloca 2 ou 3 px no eixo vertical;
* mãos permanecem quase imóveis;
* etapas da timeline acendem conforme o scroll.

O globo pode ter um movimento flutuante extremamente lento:

```css
.institute-globe {
  animation: globe-float 7s ease-in-out infinite;
}

@keyframes globe-float {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-5px);
  }
}
```

## 13. Laboratório de IA com rede neural animada

Na página do Laboratório:

* pontos da rede acendem de forma aleatória;
* algumas conexões recebem pulsos;
* o cérebro inclina poucos graus com o cursor;
* a base circular gira lentamente;
* partículas sobem da base até o cérebro.

Isso pode ser feito com SVG, canvas ou uma imagem estática com uma camada de SVG animada por cima. Eu preferiria SVG para manter leveza e acessibilidade.

## 14. Artigos com leitura progressiva

Na página de artigo:

* barra fina de progresso no topo;
* índice lateral destaca a seção atual;
* hero reduz levemente de escala ao começar a rolagem;
* citações aparecem com borda sendo desenhada;
* títulos de seção entram quando chegam à leitura.

A barra pode usar `scaleX`:

```tsx
const { scrollYProgress } = useScroll();

<motion.div
  className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-accent"
  style={{ scaleX: scrollYProgress }}
/>
```

## 15. Biblioteca com sensação de organização

Na biblioteca:

* cards reorganizam com animação ao filtrar;
* resultados antigos desaparecem antes dos novos;
* os filtros usam indicador compartilhado;
* o card em destaque pode fazer um crossfade entre imagem e informações;
* o botão de favoritar desenha o coração e dá um micro-pulso.

Use `layout` do Framer Motion nos cards:

```tsx
<motion.article
  layout
  initial={{ opacity: 0, scale: 0.98 }}
  animate={{ opacity: 1, scale: 1 }}
  exit={{ opacity: 0, scale: 0.98 }}
/>
```

## 16. Contato com interações úteis

Na página de contato:

* labels sobem ao focar;
* borda do campo recebe um gradiente dourado;
* ícone do botão de envio se desloca;
* ao enviar, o avião cruza o botão;
* confirmação aparece desenhando um círculo e um check;
* links sociais respondem com microdeslocamento e iluminação.

O motion aqui deve comunicar estado, não apenas decoração.

## 17. Mudança entre dark e light

Essa pode ser uma das melhores animações do site.

Em vez de trocar as cores de uma vez:

* surge um círculo a partir do botão de tema;
* o círculo expande e revela o novo tema;
* fundo, texto e bordas fazem transição;
* símbolos dourados mudam de intensidade;
* imagens recebem outro tratamento;
* o ícone sol/lua gira 180°.

Com View Transitions API:

```tsx
function toggleTheme() {
  const update = () => {
    document.documentElement.classList.toggle("light");
  };

  if (!document.startViewTransition) {
    update();
    return;
  }

  document.startViewTransition(update);
}
```

Você pode usar `clip-path` no pseudo-elemento da transição para o tema “se espalhar” a partir do botão.

## 18. Cursor especial, mas discreto

Um cursor próprio pode funcionar, desde que seja mínimo:

* ponto dourado pequeno;
* anel externo com atraso;
* em links, o anel cresce;
* em imagens, aparece “Explorar”;
* em botões, o cursor é atraído levemente para o centro.

Não usaria um cursor grande ou cheio de texto em todas as áreas.

## 19. Fundo com partículas quase invisíveis

Na dark, pequenas partículas douradas. Na light, pequenas partículas bege/cobre.

Movimento:

* deriva lenta;
* opacidade entre 0,08 e 0,25;
* apenas 15 a 30 partículas;
* sem responder agressivamente ao mouse.

Pode ser canvas, mas CSS ou SVG provavelmente bastam.

## 20. Regras para manter o site sofisticado

Eu adotaria estes limites:

* movimentos de entrada: `500–900 ms`;
* hovers: `250–400 ms`;
* loops ornamentais: `20–60 s`;
* deslocamentos: máximo de `24 px`;
* escalas: normalmente entre `0.98` e `1.04`;
* rotação de elementos comuns: máximo de `8°`;
* blur de entrada: máximo de `8 px`;
* apenas um movimento de destaque por seção.

Também é importante respeitar:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Prioridade que eu seguiria

Começaria por estes seis, porque entregam muito impacto sem poluir:

1. símbolo central em camadas;
2. entrada cinematográfica da home;
3. linhas ornamentais sendo desenhadas;
4. reveal dos cards no scroll;
5. transição fluida entre dark e light;
6. progresso e índice ativo nos artigos.

Depois adicionaria os motions específicos de cada página. O resultado ficaria com uma identidade de **instrumento científico, manuscrito tecnológico e arquitetura viva**, em vez de um site apenas “cheio de animações”.

[1]: https://guidev.pages.dev/ "Guilherme Ferreira — Tecnologia, Pesquisa e Impacto Real"

# Relatório de motion

## Estado

**BLOQUEADO para validação dinâmica.** A documentação afirma implementação de tokens de duração/easing, theme circular reveal, crossfade de 120 ms para reduced motion, page enter, scroll reveal e nav underline. Sem `src/styles/motion.css`, `tokens.css`, build, computed styles, vídeo ou trace, isso permanece uma declaração e não uma evidência de conformidade.

## Matriz obrigatória quando o workspace estiver disponível

| Sistema | Código/spec | Teste | Evidência esperada |
|---|---|---|---|
| tokens | `ref/motion/system.json` vs CSS | extrair computed vars | JSON diff |
| page transition | rotas/back/forward/refresh | vídeo + trace | mp4/webm + trace.zip |
| scroll reveal | lento/rápido/reverso/restore | Playwright | vídeo + estados DOM |
| hero | desktop/mobile | vídeo normal/slow | timing anotado |
| theme reveal | centro/cantos/ultrawide/repeat | E2E | origem/raio/z-index |
| reduced motion | media emulate | E2E | sem grandes deslocamentos |
| performance | CPU 4× | DevTools trace | frames/long tasks |

## Critério de aceite mínimo

- conteúdo nunca depende de animação para permanecer visível;
- reduced motion desliga parallax/loops/reveal circular;
- nenhum reveal fica preso;
- observers/listeners têm cleanup;
- sem animação contínua fora da viewport;
- tokens computados batem com a fonte canônica aprovada.

# Regras de interação — Casa Praiamar

> Regra obrigatória para todo o site (03/12/2026). Todo botão, link e seletor, existente ou futuro, usa **uma das primitivas abaixo**. Não crie hover, pressão ou animação de seleção avulsa dentro de um componente: escolha a primitiva, declare o atributo e defina só as cores.
> Implementação: `app/interaction.css`. Tokens: `app/globals.css` (`--ui-*`). Movimento de entrada das seções (revelações) é outro sistema: `app/motion.css`.

---

## 1. Princípios

1. **Toda área clicável responde ao cursor**, nem que seja de forma mínima. Nada clicável fica parado no hover.
2. **Uma linguagem só.** Caixas se preenchem de baixo para cima; links desenham um fio; ícones apontam para onde levam; opções apagadas acendem; listas deixam o item escolhido em destaque.
3. **Discreto e rápido.** O hover chega em 320 ms e sai em 200 ms (a saída é sempre mais rápida). Pressão em 120 ms. Curva única: `--ui-ease` (`cubic-bezier(0.23, 1, 0.32, 1)`).
4. **Hover só onde existe cursor fino** (`@media (hover: hover) and (pointer: fine)`). Em celular não há hover preso; a resposta é a pressão.
5. **Foco de teclado** mostra o mesmo estado do hover, além do anel de foco de 2 px.
6. **Só se anima** `transform` (`translate`, `rotate`, `scale`), `opacity`, `clip-path` e cor. Nada de sombra pesada, 3D, brilho, gradiente colorido ou mudança de layout.
7. **Movimento reduzido** (`prefers-reduced-motion`): cores e preenchimento mudam na hora; nada se desloca, gira ou escala.

## 2. Tokens

| Token | Valor | Uso |
|---|---|---|
| `--ui-ease` | `--ease-out-strong` | curva de toda interação |
| `--ui-in` | 320 ms | hover/foco chegando |
| `--ui-out` | 200 ms | hover saindo |
| `--ui-press` | 120 ms | pressão |
| `--ui-press-scale` | 0,98 | pressão em botões com texto |
| `--ui-press-scale-icon` | 0,94 | pressão em botões só de ícone |
| `--ui-press-scale-choice` | 0,97 | pressão em opções de seletor |
| `--ui-nudge` | 4 px | quanto uma seta anda |
| `--ui-dim` | 0,62 | opção não escolhida |
| `--ui-quiet-color` | grafite a 38 % | itens que recuam numa lista (fundo claro) |
| `--ui-photo-zoom` | 1,03 | foto clicável sob o cursor |

## 3. As primitivas

### 3.1 `data-fill` — ação com caixa (texto ou ícone)

Para todo botão com borda ou fundo: CTAs, "Reservar", setas quadradas, linhas de opção em diálogo.

- **Hover/foco:** o preenchimento (`--fill`, padrão areia) sobe de baixo para cima por `clip-path`.
- **`data-fill="invert"`:** além do preenchimento, o texto vira `--fill-ink` e a borda vira `--fill`. Use quando o preenchimento contrasta com o texto (setas escuras, botão claro sobre fundo escuro, "Reservar" no cabeçalho).
- **Pressão:** `scale: var(--press-scale, var(--ui-press-scale))`. Botões só de ícone definem `--press-scale: var(--ui-press-scale-icon)`.
- **Desabilitado:** não reage.

```tsx
<a className={styles.cta} data-fill>Consultar estadia</a>
<button className={styles.arrow} data-fill="invert" data-nudge="next" aria-label="Próxima foto"><svg data-icon …/></button>
```

```css
.cta { --fill: var(--color-sand); }                                   /* opcional: areia é o padrão */
.arrow { --fill: var(--color-ink); --fill-ink: var(--color-background); --press-scale: var(--ui-press-scale-icon); }
```

`ReserveLink` aceita `fill` (`true` ou `"invert"`) e `underline`.

**`data-fill-host` (09/12/2026):** quando a área clicável é maior que a caixa (linha inteira da pergunta na FAQ), o pai recebe `data-fill-host` e a caixa interna `data-fill`/`data-fill="invert"`; o hover ou foco no pai preenche a caixa. Usado no círculo da seta da FAQ.

### 3.2 `data-underline` — link de texto

- **Padrão:** um fio de 1 px desenha da esquerda para a direita no hover e sai pela direita. Altura do fio: `--underline-y` (padrão `.55rem` a partir da base da caixa). O link deve ter a largura do texto (`width: fit-content` quando está numa grade).
- **`data-underline="static"`:** links dentro de texto (créditos do mapa, "Powered by", "Limpar rota"). Sempre sublinhados a 42 % de opacidade; no hover o fio ganha força total. Distância do texto: `--underline-offset`.

### 3.3 `data-nudge` — o ícone responde

O elemento que se move recebe `data-icon` (um `svg` ou um `span` com o caractere). O pai declara a direção:

| Valor | Movimento | Onde |
|---|---|---|
| `next` | anda 4 px para a direita | setas "próximo", "Voltar à página inicial →" |
| `previous` | anda 4 px para a esquerda | setas "anterior" |
| `diagonal` | sobe 2 px e anda 2 px | link externo ↗ (apps de rota) |
| `turn` | gira 90° | fechar (×) |
| `expand` | cresce 14 % | ampliar foto |

Combine com `data-fill` quando o botão tem caixa (setas da galeria) ou use sozinho em botões só de texto/ícone ("Fechar ×").

### 3.4 `data-choice` — opção de seletor

Abas, alternâncias e miniaturas. O estado escolhido vem do ARIA: `aria-selected="true"`, `aria-pressed="true"` ou `aria-current="true"`.

- **Não escolhida:** opacidade `--choice-dim` (padrão `--ui-dim` = 0,62).
- **Hover:** opacidade total.
- **Escolhida:** opacidade total + o indicador do componente (fundo que desliza, fio sob o texto ou contorno na miniatura).
- **Pressão:** `scale(0.97)`.
- Se a cor de texto também muda na seleção, o componente pode alongar essa transição com `--choice-color-dur` (ex.: acompanhar o fundo que desliza).
- **Contraste:** a opacidade escolhida para texto tem de manter 4,5:1 sobre o fundo. Sobre oliva escuro use 0,8; sobre grafite, 0,62 basta. Miniaturas (imagem) podem usar 0,45.

### 3.5 `data-quiet` — lista de escolhas

No contêiner de uma lista de links ou perguntas (menu, FAQ): ao passar o cursor num item, os outros recuam para `--quiet-color` (padrão `--ui-quiet-color`). O item sob o cursor fica como está.

### 3.6 Fotos clicáveis

A foto cresce para `--ui-photo-zoom` (1,03) em `--dur-image`, e o sinal de ação sobre ela (ex.: ícone de ampliar) responde junto: fundo escuro quadrado aparece e o ícone usa `data-nudge="expand"`.

## 4. Onde cada primitiva está aplicada (03/12/2026)

| Elemento | Primitiva |
|---|---|
| CTAs com caixa (A Casa, Ambientes, Estilo de vida, Suítes, FAQ, Convite final, Como chegar, 404, Suítes › convite) | `data-fill` |
| Reservar (cabeçalho), Consultar estadia (rodapé) | `data-fill="invert"` |
| Setas da galeria das suítes, do visualizador em tela cheia e do carrossel da home | `data-fill="invert"` + `data-nudge` |
| Ampliar foto (galeria das suítes) | foto clicável + `data-nudge="expand"` |
| Fechar (visualizador, galeria de ambientes, Como chegar) | `data-nudge="turn"` |
| Setas ← → da galeria de ambientes (`Lightbox`) | `data-nudge` |
| Opções de rota (Google Maps, Waze…) | `data-fill` + `data-nudge="diagonal"` |
| Links do rodapé | `data-underline` |
| "Voltar à página inicial →" (/suites) | `data-underline` + `data-nudge="next"` |
| Créditos do mapa, "Powered by Geoapify", "Limpar rota" | `data-underline="static"` |
| Abas Quarto/Banheiro (galeria e visualizador), miniaturas | `data-choice` |
| Menu (links principais e secundários), FAQ | `data-quiet` |
| Seta redonda das perguntas (FAQ) | `data-fill-host` na pergunta + `data-fill="invert"` no círculo |
| Traços e pausa das fotos da FAQ | `data-choice` (traços) e `data-nudge="expand"` (pausa) |

**Exceções documentadas:**
- **Controles do mapa** (tela cheia, centralizar, zoom; `AGENTS.md` §13): redondos e brancos; no hover sobem 1 px com sombra mais funda; pressão `--ui-press-scale-icon`.
- **MENU/FECHAR** do cabeçalho: no hover o fio curto se completa; a troca MENU ↔ FECHAR é a própria animação de estado.
- **"Explore"** na capa: o fio vertical clareia (é um convite de rolagem, não um botão).

## 5. Ao criar um botão ou seletor novo

1. É uma caixa? → `data-fill` (ou `"invert"`). Tem ícone? → some `data-nudge` + `data-icon`.
2. É texto que leva a outro lugar? → `data-underline`. Dentro de um parágrafo? → `data-underline="static"`.
3. É uma opção entre várias? → `data-choice` + o ARIA correto. Uma lista de links? → `data-quiet` no contêiner.
4. Defina só cores (`--fill`, `--fill-ink`, `--choice-dim`, `--quiet-color`, `--press-scale`). **Não** declare `transition`, `:hover` ou `:active` próprios no elemento que tem a primitiva.
5. Verifique: hover com mouse, foco por Tab, toque no celular, `prefers-reduced-motion` e contraste do estado apagado.

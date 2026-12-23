# AGENTS.md — Casa Praiamar

Regras permanentes do projeto. A tarefa da sessão vem no prompt; os textos oficiais do site estão em `docs/CONTEUDO.md`. Em caso de dúvida sobre fatos ou texto, `docs/CONTEUDO.md` manda.

## 1. O projeto

Homepage da **Casa Praiamar**, casa de praia de alto padrão para hospedagem de grupos na Praia de Arpoeiras, Acaraú (CE). Página única, em português do Brasil (`pt-BR`), com linguagem de hotel boutique: fotografia grande, muito respiro, tipografia elegante, movimento discreto.

Conceito: **"O privilégio de viver sem pressa."** Sofisticação silenciosa, luxo sem ostentação, contato com a natureza, privacidade, simplicidade refinada.

Referências de qualidade (não para copiar): Aman, Six Senses, COMO Hotels, The Audo, sites editoriais de arquitetura. A identidade da Casa Praiamar é original.

## 2. Ordem de prioridade

Em caso de conflito entre regras, vale esta ordem:

1. Veracidade do conteúdo
2. Funcionamento e acessibilidade
3. Copy oficial e identidade visual (fontes e paleta)
4. Qualidade estética e composição
5. Conveniência de implementação

## 3. O que é fixo e o que é livre

**Fixo:** textos de `docs/CONTEUDO.md`, fatos da casa, famílias tipográficas, paleta, regras da consulta de reserva.

**Livre:** composição de cada seção, proporções, cortes e enquadramentos, ritmo entre seções, microinterações. Se uma mudança de layout valorizar melhor as fotos reais, faça, sem alterar copy, fatos ou requisitos funcionais.

## 4. Projeto e stack

- Antes de alterar, leia a estrutura: framework, rotas, estilos, componentes, dependências. Preserve a arquitetura e reutilize o que servir.
- Não atualize dependências nem altere arquivos fora do escopo da tarefa.
- **Projeto vazio:** Next.js (App Router) + TypeScript + CSS Modules com variáveis CSS (Tailwind só se já existir). Fontes via `next/font`, hospedadas localmente.
- **Projeto Vite/React (ex.: gerado no Lovable):** manter a stack. Metadados, Open Graph, canonical e JSON-LD no `index.html`. Registrar no relatório que sitemap e pré-renderização dependem de configuração adicional.
- Sem bibliotecas pesadas de animação, carrossel, mapa ou datepicker. Dependências de desenvolvimento para validação (Playwright, sharp) são aceitas.
- Centralize tudo que é editável em arquivos de configuração e dados: nome, textos, contatos, redes, localização, configuração de reserva, mapeamento de imagens. Trocar uma foto ou um telefone não pode exigir mexer em componentes.

## 5. Fatos confirmados

- Nome: Casa Praiamar.
- Local: Praia de Arpoeiras, Acaraú, Ceará. Frente ao mar.
- 6 suítes climatizadas. Capacidade máxima: 24 hóspedes.
- Ambientes: piscina, terraço com vista para o pôr do sol, cozinha gourmet climatizada, ambientes sociais.
- Equipe incluída: cozinheira, camareira e segurança noturna.
- Roupas de cama e banho disponibilizadas, com troca a cada três dias.
- Não incluídos: alimentos, bebidas e itens de higiene pessoal.

**Nunca inventar:** preços, promoções, disponibilidade, avaliações, depoimentos, estrelas, número de quartos diferente de 6, spa, academia, restaurante, transfer, distâncias, regras de check-in/check-out, políticas de cancelamento, endereço exato, telefone, e-mail, CNPJ, amenidades não confirmadas.

- **Suítes (confirmado pelo proprietário em 03/12/2026):** as seis suítes são iguais (padronizadas), com cama de casal, ar-condicionado, frigobar, Wi-Fi, Smart TV e vista para o mar. Página própria em `/suites` (`app/[lang]/suites/page.tsx`, textos em `lib/content.ts` → `suitesPage`).
- **Ambientes (pedido do proprietário em 04/12/2026):** a cozinha gourmet é climatizada; o antigo "Terraço" passa a se chamar **Rooftop** (com vista para o mar e o pôr do sol); a casa tem também **deck** coberto com pergolado e jardim **frente ao mar** ("Vista mar"). Página própria em `/ambientes` (`app/[lang]/ambientes/page.tsx`, textos em `lib/content.ts` → `environmentsPage`, fotos numeradas em `assets/ambientes` via `scripts/prepare-environment-photos.mjs`).
- **Quem somos (pedido do proprietário em 07/12/2026):** página própria em `/quem-somos` (`app/[lang]/quem-somos/page.tsx`, textos em `lib/content.ts` → `aboutPage`, fotos em `assets/quem-somos` via `scripts/prepare-about-photos.mjs`), aberta pelo link "Conheça nossa casa" e por "Quem somos" no menu e no rodapé. A história parte da ideia do proprietário (sofisticar Arpoeiras, kitesurf, exclusividade e elegância nos detalhes, algo genuinamente cearense); a redação aguarda revisão. Sem datas, nomes, prêmios ou números não informados.
- **Experiências (pedido do proprietário em 08/12/2026):** página própria em `/experiencias` (`app/[lang]/experiencias/page.tsx`, textos em `lib/content.ts` → `experiencesPage`, só fotos já existentes), aberta por "Conheça nossas experiências" na home e por "Experiências" no menu e no rodapé. Quatro partes (abertura, um dia na casa, à mesa, estar juntos) e o convite; a seção do mar/kitesurf e a dos arredores ficam para depois. Sem passeios, roteiros, cardápio ou serviços não confirmados.
- **Contato (pedido do proprietário em 10/12/2026):** telefone (85) 98512-8209, endereço Av. Central da Praia de Arpoeiras (Acaraú, CE), Instagram @casa.praiamar e um perfil no Google (link curto `share.google`) foram informados pelo proprietário e ficam em `lib/site.config.ts` (links prontos em `lib/contact.ts`). Página própria em `/contato` (`app/[lang]/contato/page.tsx`, textos em `lib/content.ts` → `contactPage`): título e frase, contatos em grade, foto, links Google e Instagram, depois o mapa e as perguntas (`components/FaqSection.tsx`, a mesma da home). O telefone é também o WhatsApp (confirmado em 10/12/2026): `whatsappNumber` = `5585985128209`, então todas as ações de reserva abrem o WhatsApp. Desde 15/12/2026 o JSON-LD traz telefone e endereço (ver §12).

- **Privacidade e Termos (pedido do proprietário em 19/12/2026):** páginas `/politica-de-privacidade` e `/termos-de-uso` (`app/[lang]/politica-de-privacidade` e `termos-de-uso`, composição em `components/LegalDocument.tsx`), textos em `lib/legal.ts` (importados em `content.ts` como `legal`, `privacyPage`, `termsPage`) e traduções em `lib/i18n/content/legal.en.ts`, `legal.es.ts`, `legal.fr.ts`. Descrevem só o que o site faz de fato: sem cookies nem armazenamento no navegador, sem análise de audiência, sem formulários; Vercel (hospedagem), OpenFreeMap (mapa) e Geoapify (rota, via servidor). **Se o site passar a coletar dados, usar cookies, análise ou um novo serviço externo, atualize os dois textos nos quatro idiomas e `siteConfig.legal.updatedAt` no mesmo commit.** CNPJ e e-mail entram em `siteConfig.legal` só quando informados pelo proprietário (vazios, não aparecem). Não incluir preços, prazos de cancelamento ou regras de check-in: os termos dizem que essas condições são confirmadas por escrito pela equipe.
- **Barra legal do rodapé (19/12/2026):** abaixo de PRAIAMAR, "© {ano} Casa Praiamar. Todos os direitos reservados." (o ano vem do servidor e o navegador o atualiza sozinho), os links dos dois documentos e "Desenvolvido por" + logo Køben (`public/brand/koben.svg`, `siteConfig.developer`; com `url` preenchida vira link). No celular: links, crédito e direitos, centralizados.

Também não afirmar: varanda, banheira, equipe 24 horas, alimentação incluída, capacidade por suíte.

## 5.1 Idiomas (11/12/2026, pedido do proprietário)

O site inteiro existe em **português (padrão), inglês, espanhol e francês**. Regra obrigatória: **nenhum texto visível ou lido por leitor de tela pode existir só em português.**

- **Fonte:** `lib/content.ts` continua sendo o texto oficial em português. As traduções ficam em `lib/i18n/content/en.ts`, `es.ts` e `fr.ts` (tipadas como `Content`: o TypeScript recusa chave faltando ou lista de tamanho diferente) e os `alt` das fotos em `lib/i18n/alts.ts`. **Todo texto novo ou alterado em `content.ts` ou `images.ts` deve ser traduzido nos três idiomas no mesmo commit.** Traduzir só o que o português diz: mesmos fatos, nada acrescentado.
- **Tom:** inglês americano; espanhol com "usted"; francês com "vous". Nomes de lugar mantidos (Arpoeiras, Acaraú, Ceará); "Praia de" vira Beach / Playa de / plage de. No francês, escrever com espaços normais: `frenchTypography` (`lib/i18n/format.ts`) coloca os espaços inseparáveis antes de `? ! ; :` e dentro de `« »`.
- **Endereços:** português sem prefixo (`/quem-somos`); os outros com prefixo e endereço traduzido (`/en/about`, `/es/quienes-somos`, `/fr/a-propos`). Tabela em `lib/i18n/routes.ts`; as pastas em `app/[lang]/` mantêm o nome em português e `proxy.ts` faz a tradução (e redireciona `/pt/...` e endereços antigos). Links internos são escritos em português em `content.ts` e passam por `localizeHref`/`useLocalizedHref`. Página nova = pasta em `app/[lang]` + chave e endereços em `routes.ts`.
- **Componentes:** servidor usa `getContent()`/`getI18n()` (`lib/i18n/server.ts`); cliente usa `useI18n()` (`components/I18nProvider.tsx`). Frases com números usam modelos (`"Foto {current} de {total}"`) preenchidos por `fill`. Sem texto escrito direto no JSX.
- **Seletor:** `components/LanguageSwitcher.tsx`. No cabeçalho, à esquerda de "Reservar" (a partir de 640 px); no celular, dentro do menu, logo abaixo dos links principais. Leva à mesma página no outro idioma.
- **Fora do português:** a mensagem do WhatsApp já vem preenchida com uma saudação no idioma (`ui.whatsappMessage`) e o telefone aparece no formato internacional (`siteConfig.phone.international`).

## 6. Tipografia (regra obrigatória)

O arquivo **`docs/REGRAS-TIPOGRAFIA.md` é a autoridade obrigatória** para todo texto existente ou futuro do site. Nenhum componente pode criar tamanhos, pesos, entrelinhas ou espaçamentos tipográficos fora dos papéis definidos nele.

- Somente **Newsreader 300 / 400** e **Urbanist 300 / 400 / 500**, hospedadas localmente, subconjunto latino, `font-display: swap`.
- Newsreader 300: H1 e títulos H2. Newsreader 400: frases de destaque e fechos editoriais.
- Urbanist 300: textos corridos e textos de apoio. Urbanist 400: navegação, rótulos e overlines. Urbanist 500: botões e links de ação.
- Urbanist substituiu Jost em 25/11/2026 (mesmos papéis e pesos). Textos corridos e textos pequenos em caixa baixa (perguntas, links do rodapé, legendas) usam `--tracking-body` (0.025em ≈ 0,45 px); Newsreader nunca recebe espaçamento positivo.
- **Escala fluida (25/11/2026):** tamanhos vêm só dos tokens `--text-*` (clamp entre 390px e 1440px, com teto). Referências desktop/mobile: h1 56/30 em MAIÚSCULAS (hero centralizado, 02/12/2026), h2 50/36 (máx. 50), h3 26/22, corpo 18/17 (05/12/2026), apoio 21/18, pergunta 20/17, botão 16/15, rótulo 13/12. Tabela completa em `docs/REGRAS-TIPOGRAFIA.md` §2. 900px segue como breakpoint de entrelinha e layout.
- Sem itálico, pesos 600 ou maiores (exceção: contatos e links da página `/contato`, Urbanist 600, pedido do proprietário em 10/12/2026), caixa alta fora da marca/overline/PT-EN/título do hero e do título do CTA final da home (08/12/2026, pedido do proprietário), letter-spacing positivo em Newsreader ou valores tipográficos avulsos.
- Precarregar apenas Newsreader 300 e Urbanist 400. Reservar espaço para evitar salto de layout.

## 7. Paleta e regras de contraste

Base oficial: `#F5F3EE` (fundo principal), `#E7DDCA` (areia), `#737A61` (oliva), `#B4895D` (terracota), `#232824` (grafite), `#FFFFFF`.

Contraste aproximado sobre `#F5F3EE`: grafite ≈ 13:1 (ok); oliva ≈ 4:1 (falha AA para texto pequeno); terracota ≈ 2,8:1 (falha). Por isso:

- Texto corrente e títulos: grafite sobre off-white ou areia.
- **Oliva `#737A61`:** só texto grande (≥ 24 px, ou ≥ 18,66 px em negrito), linhas e detalhes. Para texto pequeno ou fundos escuros de seção, usar `--color-olive-deep`.
- **Terracota `#B4895D`:** apenas elementos decorativos (linhas finas, marcadores). Nunca como texto nem como cor de CTA. Se precisar de texto terracota, usar `--color-terracotta-deep`.
- Texto claro sobre fundo escuro: off-white sobre grafite ou `--color-olive-deep`.
- **Texto corrido x títulos (05/12/2026, pedido do proprietário):** títulos ficam em grafite (ou off-white no escuro); parágrafos de corpo e apoio usam `--color-copy` (`#4D5349`, ≈ 7:1 sobre off-white). Seções escuras redefinem `--color-copy` para `--color-copy-inverse` (off-white a 84%); sobre foto, branco a 86%. Pares verificados em `npm run contrast`.
- As variantes `-deep` são derivadas da paleta e foram calculadas de forma aproximada. **Verifique todos os pares com um script de contraste** e ajuste a variante se algum falhar AA.
- Header transparente sobre o hero: texto branco com scrim superior suave e localizado. Se a foto escolhida não garantir 4,5:1, usar texto grafite ou aumentar levemente o scrim.

## 8. Tokens de design (ponto de partida)

Crie estes tokens globais e use-os em todo o projeto. Ajuste valores se a composição pedir, mantendo a lógica.

```css
:root {
  /* cor */
  --color-background: #F5F3EE;
  --color-sand: #E7DDCA;
  --color-olive: #737A61;
  --color-olive-deep: #5A604B;
  --color-terracotta: #B4895D;
  --color-terracotta-deep: #8A6240;
  --color-ink: #232824;
  --color-white: #FFFFFF;
  --color-line: rgb(35 40 36 / 0.14);
  --color-line-inverse: rgb(245 243 238 / 0.22);
  --color-scrim: rgb(0 0 0 / 0.28);

  /* tipografia */
  --font-display: "Newsreader", Georgia, serif;
  --font-display-regular: "Newsreader", Georgia, serif;
  --font-sans: "Urbanist", system-ui, sans-serif;
  --text-display: 5.5rem;
  --text-h2: 3.5rem;
  --text-h3: 1.5rem;
  --text-lead: 1.1875rem;
  --text-body: 1.125rem;
  --text-label: 0.8125rem;
  --text-eyebrow: 0.8125rem;
  --tracking-eyebrow: 0.2em;
  --leading-display: 0.98;
  --leading-heading: 1.06;
  --leading-highlight: 1.35;
  --leading-body: 1.75;

  /* espaçamento (base 8px) */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4rem;
  --space-9: 6rem;
  --space-10: 8rem;
  --section-y: 8.75rem;
  --gutter: 3.5rem;

  /* layout */
  --container: 1360px;
  --container-text: 28.75rem;
  --header-h: 60px;          /* 72px a partir de 768px */
  --target-min: 44px;

  /* forma */
  --radius: 0;
  --radius-sm: 2px;          /* máximo permitido */

  /* movimento */
  --ease-out: cubic-bezier(0.22, 0.61, 0.36, 1);
  --dur-fast: 200ms;
  --dur: 500ms;
  --dur-slow: 800ms;
  --dur-image: 1200ms;

  /* camadas */
  --z-sticky-cta: 40;
  --z-header: 50;
  --z-mobile-nav: 60;
  --z-lightbox: 70;
}
```

Breakpoint tipográfico: 900px. Breakpoints estruturais de referência: 480, 768, 1024 e 1440 px (variáveis CSS não funcionam em media queries; documente-os em um comentário e use `clamp()`, grid e `minmax()` para layouts fluidos).

## 9. Imagens

As fotos reais da casa são o material oficial e conduzem a direção de arte.

- Use prioritariamente as fotos fornecidas. Sem fotos genéricas de hotel, sem imagens de pessoas geradas por IA, sem screenshots de rede social como se fossem fotos originais.
- Não invente ambientes nem altere a arquitetura. Não distorça: `object-fit: cover` com `object-position` ajustado por imagem e por breakpoint.
- Se uma seção não tiver imagem adequada, adapte o layout. Não preencha com conteúdo inventado.
- **Nunca sobrescreva os originais.** Gere versões otimizadas em AVIF e WebP (larguras como 640 / 960 / 1440 / 1920) com um script em `scripts/` usando `sharp`, e use `<picture>`/`srcset`/`sizes`.
- Defina `width` e `height` em toda imagem para evitar CLS. Imagem do hero: prioridade alta, `fetchpriority="high"`, sem lazy-loading. As demais: lazy-loading.
- O mapeamento imagem → seção, `alt`, ponto focal (desktop e mobile) e proporções fica em **um único arquivo de dados** (ex.: `images.ts`). Componentes só referenciam chaves, nunca caminhos.
- `alt` descritivo e verdadeiro, escrito a partir do que a foto realmente mostra.

## 10. Consulta de reserva (BookingBar)

> **Decisão de 25/11/2026:** a barra de consulta (check-in, check-out, hóspedes) e o botão fixo "Consultar" do mobile foram **removidos do site** a pedido do proprietário. Todas as ações de reserva ("Reservar", "Falar com nossa equipe", "Consulte sua estadia", "Consultar estadia", "Reservas") usam um único link em `lib/contact.ts`: abre `https://wa.me/<whatsappNumber>` quando o número está em `lib/site.config.ts`; enquanto estiver vazio, leva a `#informacoes`. Não recriar a barra sem pedido explícito. As regras abaixo ficam como referência caso ela volte (o código antigo está no histórico do Git, commit `4b81c3e`).

Não existe motor de reservas. **Nunca simular disponibilidade nem confirmar reserva.**

- Campos: check-in, check-out, hóspedes. Labels visíveis e associados.
- Datas: `input type="date"` nativo. `min` do check-in = hoje no fuso `America/Fortaleza`; `min` do check-out = check-in + 1 dia.
- Hóspedes: stepper com botões − e +, valor entre 1 e 24, valor inicial 2 (configurável), anúncio por `aria-live="polite"`.
- Validação ao enviar, com erros inline ligados por `aria-describedby`/`aria-invalid` e foco no primeiro campo inválido. Mensagens sugeridas:
  - "Escolha a data de check-in."
  - "O check-in não pode ser anterior a hoje."
  - "Escolha a data de check-out."
  - "O check-out deve ser depois do check-in."
  - "Informe de 1 a 24 hóspedes."
- Envio válido: abrir `https://wa.me/<número>?text=<mensagem>` com `encodeURIComponent`. Mensagem em `docs/CONTEUDO.md`. Datas na mensagem em formato dd/mm/aaaa.
- Configuração em um arquivo único (ex.: `site.config.ts`): `whatsappNumber` (vazio por enquanto), `instagramHandle` (vazio até confirmação), `siteUrl` (`https://casapraiamar.com.br`, domínio registrado no Registro.br em 15/12/2026), `coordinates` (posição exata da casa, confirmada em 26/11/2026; links de rota em `lib/location.ts`). Segredos de serviços (ex.: `GEOAPIFY_API_KEY`) ficam em variáveis de ambiente do servidor, nunca no código nem com prefixo `NEXT_PUBLIC_`; modelo em `.env.example`.
- **Se `whatsappNumber` estiver vazio:** não invente número. Após validação, mostre a mensagem pronta com botão "Copiar mensagem" e registre um aviso no console de desenvolvimento ("integração de contato pendente"). Tudo que depende do número deve sair de um único ponto de código.
- Separe a interface da lógica de envio (uma função `submitInquiry` trocável por WhatsApp, motor de reservas ou formulário com backend).
- Preserve datas e hóspedes ao entrar no fluxo (query string `?checkin=&checkout=&hospedes=` via `history.replaceState` e leitura no carregamento).
- Não colete nem armazene dados pessoais. Sem scripts de terceiros. Exponha `trackEvent(nome, params)` como função vazia por padrão, chamada em: envio da consulta, clique no WhatsApp, abertura de FAQ.

## 11. Acessibilidade (WCAG 2.2 AA) e movimento

- HTML semântico, um único `h1`, hierarquia de headings correta, landmarks, link "Pular para o conteúdo".
- Foco visível em tudo (anel de 2 px com offset; versão clara sobre fundos escuros). Alvos de toque ≥ 44 px.
- Menu (desktop e mobile, 02/12/2026): botão MENU/FECHAR à esquerda da barra, painel em `components/SiteMenu.tsx` (abre do canto superior esquerdo, fotos ganham nitidez, links sobem em sequência; fechamento no sentido inverso; tempos documentados no CSS e em `CLOSE_MS` do Header). Abre e fecha por botão, `Esc` e clique fora fecham, foco preso enquanto aberto (`inert` no resto da página), foco retorna ao botão, fecha ao escolher um link, rolagem do fundo bloqueada.
- FAQ: preferir `<details>/<summary>` nativo estilizado (conteúdo disponível sem JavaScript), ícone mais/menos, abertura suave só se não complicar.
- Galeria/lightbox: `<dialog>` nativo, teclado completo (setas, `Esc`), foco preso e devolvido, legenda e contador acessíveis.
- `prefers-reduced-motion`: desligar deslocamentos, zoom e scroll suave; manter só mudanças de opacidade curtas ou nada.
- Animações de entrada só escondem conteúdo quando JavaScript está ativo (classe `js` no `html`). Sem JS, tudo visível. Nada de parallax, scroll-jacking ou carrossel automático.
- Hover de imagem: zoom de 1,02 a 1,04 com `--dur-image`. Sem efeitos 3D.
- **Sistema de movimento (25/11/2026):** abertura em `components/Loader.tsx` (mín. 1,9 s, teto 2,8 s, ligada à foto de capa; arte gerada por `npm run brand:optimize` em `components/LoaderArt.generated.module.css`). Revelações por atributo `data-reveal` (`lines`, `fade`, `image`, `image-x`, `window`, `slide`, `rule`, `settle`) definidas em `app/motion.css` e disparadas uma vez por `lib/motion.ts`. Use essas primitivas; não crie animações avulsas. Detalhes no spec `docs/superpowers/specs/2026-11-25-experiencia-premium-design.md`.
- **Entrada dos banners internos (23/12/2026, pedido do proprietário):** nas páginas com `<Hero variant="banner">` (quem somos, suítes, ambientes, experiências), duas folhas verticais cobrem a foto parada e se abrem juntas, a esquerda para cima e a direita para baixo (1,4 s, `--ease-in-out-strong`); 0,9 s depois o título sobe palavra por palavra (0,8 s, 60 ms entre elas). As folhas têm o oliva da abertura (`--color-olive-deep`), para a abertura e o banner serem um gesto só e o menu branco continuar legível: nessas páginas a abertura não sobe, a marca se apaga e o oliva se dissolve no lugar (`components/Loader.module.css`, `html:has([data-banner])`) enquanto as folhas já começam a abrir. Tudo em `components/Hero.module.css`; sem JavaScript ou com movimento reduzido não há folhas. A home mantém a entrada própria.
- **Rolagem suave (23/12/2026, pedido do proprietário):** `components/SmoothScroll.tsx` usa a biblioteca Lenis (`lenis`, leve, carregada só quando necessária) com os valores do site de referência (padrão, `lerp` 0.1). Vale só para mouse e trackpad; celular, tablet e movimento reduzido ficam com a rolagem nativa e não baixam a biblioteca. Pausa com a abertura, o menu, uma janela (`dialog`) ou o mapa em tela cheia. É uma suavização da rolagem do visitante, não um sequestro: nada de travar seções, encaixar páginas ou mudar a distância rolada.
- **Logo leva ao topo da home (23/12/2026, pedido do proprietário):** a logo do cabeçalho e o símbolo do rodapé usam `components/HomeLink.tsx`: de outra página, abrem a home; na própria home, sobem ao topo, quantas vezes forem clicados (o "Início" do menu faz o mesmo, com `glideHome`). Não use `/#topo` nesses links: com a mesma âncora já no endereço, o clique não faz nada.
- **Volta depois de muito tempo (15/12/2026, pedido do proprietário):** `components/IdleRefresh.tsx` mede quanto tempo a aba ficou escondida; se passar de `siteConfig.idleRefreshMinutes` (30), ao voltar o site recarrega na página inicial do idioma em que a pessoa estava (`/`, `/en`, `/es`, `/fr`), do topo, e a abertura toca de novo. Ausências curtas não fazem nada.
- **Sistema de interação (03/12/2026, regra obrigatória):** `docs/REGRAS-INTERACAO.md` é a autoridade para hover, foco, pressão e seleção de **todo** botão, link e seletor, existente ou futuro. Cinco primitivas por atributo, definidas em `app/interaction.css` com tokens `--ui-*` em `app/globals.css`: `data-fill` (caixa: preenchimento sobe de baixo; `"invert"` troca texto/borda), `data-underline` (fio desenha da esquerda; `"static"` para links em texto), `data-nudge` + `data-icon` (ícone anda/gira/cresce: `next`, `previous`, `diagonal`, `turn`, `expand`), `data-choice` (opção apagada → plena no hover → marcada pelo ARIA) e `data-quiet` (lista: os outros itens recuam). Hover chega em 320 ms e sai em 200 ms; pressão em 120 ms. Nada clicável fica sem resposta ao cursor. Componentes só escolhem cores (`--fill`, `--fill-ink`, `--choice-dim`, `--quiet-color`, `--press-scale`); não declarar `transition`, `:hover` ou `:active` próprios em elemento com primitiva.

## 12. Performance e SEO

- Metas (mobile): LCP baixo (imagem do hero priorizada), CLS ≈ 0, JS mínimo. Se for possível medir com Lighthouse, mirar ≥ 90 em performance e ≥ 95 em acessibilidade e SEO, e relatar os números reais.
- `lang` do idioma da página (`pt-BR`, `en`, `es`, `fr`), título e descrição conforme `docs/CONTEUDO.md` (e suas traduções), Open Graph e Twitter card com foto real, canonical somente se `siteUrl` estiver configurado, `robots`, sitemap quando o framework permitir, favicon, página 404.
- **Prévias de compartilhamento (15/12/2026, pedido do proprietário):** cada página tem uma imagem 1200 × 630 JPEG (foto real + logo branca, sem texto) em `public/share/`, gerada por `npm run brand:share` a partir de `lib/share.ts`; título, descrição e `alt` vêm traduzidos das metatags. Ao trocar uma foto, rode o script e suba `shareImageVersion` para furar o cache do WhatsApp/Facebook.
- **JSON-LD (15/12/2026, pedido do proprietário para a busca do Google):** `lib/structured-data.ts` + `components/StructuredData.tsx`, um grafo por página nos quatro idiomas: `LodgingBusiness` (negócio local: nome, descrição, endereço, telefone, coordenadas, mapa, Instagram e perfil no Google em `sameAs`, 6 suítes, 24 hóspedes, comodidades confirmadas de `content.seo`), `WebSite`, `WebPage`/`AboutPage`/`ContactPage`, `BreadcrumbList` nas páginas internas e `FAQPage` em `/contato`. Nunca avaliações, preços, estrelas, horários ou políticas. Títulos e descrições de cada página citam Casa Praiamar, Praia de Arpoeiras, Acaraú/CE e o litoral oeste do Ceará; metatags `geo.*` no layout.
- **GEO, respostas de IA (15/12/2026, pedido do proprietário):** `app/robots.ts` libera por nome os robôs de busca e de IA (Google-Extended, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot etc.); `app/llms.txt/route.ts` gera `/llms.txt` a partir de `content.ts` e das traduções (fatos, comodidades das suítes, perguntas, páginas, contato), então nunca escreva fatos à mão ali. O JSON-LD traz `slogan`, `FAQPage` na home e no contato e um `Suite` em `/suites`. O texto precisa continuar no HTML do servidor (as IAs não rodam JavaScript). Ao mudar textos, suba `contentUpdatedAt` em `app/sitemap.ts`. **IndexNow:** `.github/workflows/indexnow.yml` roda `scripts/indexnow.mjs` a cada envio para a `main`: espera a Vercel publicar o commit (`/version.txt`, de `app/version.txt/route.ts`) e então avisa Bing/Yandex de todas as páginas do sitemap (chave em `siteConfig.indexNowKey` + `public/<chave>.txt`; à mão: `npm run indexnow`). O Google não usa IndexNow, só o sitemap.
- Sem vídeo de fundo.

## 13. Qualidade de código

- Componentes pequenos e reutilizáveis: Header, MobileNav, Hero, BookingBar, SectionHeading, FeaturesStrip, ExperienceGallery, Lightbox, AccommodationSection, HospitalitySection, LifestyleSection, LocationSection, FAQ, FinalCTA, StickyCTA, Footer, Button, TextLink, ResponsiveImage. Adapte os nomes à arquitetura existente.
- Conteúdo repetido (diferenciais, ambientes, perguntas, links) vem de dados estruturados, não de JSX duplicado.
- Botões: primário (fundo grafite, texto off-white, Urbanist 500, altura mínima 48 px, cantos ≤ 2 px) e editorial (transparente, sublinhado fino animado, seta que se desloca 4 px no hover). Sem botões grandes arredondados estilo SaaS. Estados de hover, foco, pressão e seleção seguem `docs/REGRAS-INTERACAO.md` (§11).
- Cantos retos, divisórias de 1 px (`--color-line`), sem sombras pesadas, sem gradientes coloridos, sem emojis, sem ícones decorativos.
- **Exceção do mapa (26/11/2026, pedido do proprietário):** dentro do mapa da localização, os controles (tela cheia, centralizar, zoom, enviar rota) são redondos e brancos com sombra suave, no padrão de apps de viagem. A exceção vale só ali; o resto do site segue cantos retos.
- **Rodapé (08/12/2026, pedido do proprietário):** refeito em `components/Footer.tsx`: símbolo da marca (sol, casa, ondas; `brandAssets.footer`, gerado por `npm run brand:optimize`) e a frase em Newsreader 300 no papel do h2; grupos A casa, Explore e Contato (endereço, Como chegar, Instagram só se `instagramHandle` existir, Consultar estadia); sem barra de assinatura; PRAIAMAR de ponta a ponta. Quando o rodapé cabe na janela ele fica preso ao pé da tela atrás do `<main>` e é revelado pela rolagem (`body[data-footer-under]`), com o palco subindo mais devagar e uma sombra que se desfaz; as letras de PRAIAMAR nascem da base na primeira aparição. Títulos dos grupos em Urbanist 500, 0.1em (exceção pedida pelo proprietário).
- **Perguntas frequentes (09/12/2026, pedido do proprietário):** título e "Falar com nossa equipe" no alto; à esquerda três fotos da casa (`content.faq.gallery`) que se alternam a cada 3 s em `components/FaqGallery.tsx` (exceção ao "sem carrossel automático": roda só na tela, para com cursor/foco, tem botão de pausa e não roda com movimento reduzido) e uma frase em Newsreader 400; à direita as perguntas em `<details name="faq">` (uma aberta por vez, a anterior fecha antes da nova abrir; altura da lista reservada pela maior resposta, então abrir não move a página; 10/12/2026), com seta dentro de um círculo (redondo só ali) que gira ao abrir. Sem overline (retirado antes a pedido do proprietário). **12 perguntas (15/12/2026, aprovadas pelo proprietário):** `/contato` mostra todas (`<FaqSection all />`); a home só as 7 com `home: true` em `content.faq.items`; o `FAQPage` do JSON-LD segue a mesma regra.
- **Exceção do indicador de rolagem (05/12/2026, pedido do proprietário):** no banner (`components/Hero.tsx`), o indicador é um botão redondo (48 px; 44 px no celular) com borda branca fina e um mouse que pula; o clique desce para a próxima seção. Redondo só ali.

## 14. Comandos e validação

Descubra os comandos reais no `package.json`. Antes de encerrar qualquer fase, rode build, lint, typecheck e testes que existirem. Rode também os testes de comportamento descritos no prompt da tarefa.

**Honestidade:** nunca diga que algo foi testado se o teste não foi executado. Diga o que rodou, o que passou, o que falhou e o que não foi possível verificar.

## 15. Git

Um commit por fase, com mensagem clara (ex.: `feat(hero): hero, header e barra de consulta`). Não faça push nem altere branches sem ser pedido.

## 16. Relatório final

Ao concluir, informe: o que foi implementado; arquivos criados e modificados; imagens usadas (e descartadas, com motivo); o que está funcionando; o que ainda precisa ser configurado (WhatsApp, Instagram, domínio, localização); comandos executados e resultados; limitações e decisões que mereçam revisão.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

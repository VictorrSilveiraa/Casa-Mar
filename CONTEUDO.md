# CONTEUDO.md — Casa Praiamar

Texto oficial do site. Implemente como dados estruturados (ex.: `content.ts`), não espalhado em JSX. Não reescreva, não resuma, não acrescente frases.

**Única diferença em relação ao briefing original:** "segurança noturno" virou "segurança noturna" (serviço). Está em um só lugar do arquivo de dados para ser revertido facilmente.

Convenção: em números de destaque usar "06"; em texto corrido, "seis".

---

## Metadados

- **Título:** Casa Praiamar | Casa de Praia de Luxo em Arpoeiras, Ceará
- **Descrição:** Casa de praia para grupos na Praia de Arpoeiras, Acaraú (CE): seis suítes climatizadas, até 24 hóspedes e equipe incluída. Consulte a disponibilidade.
- **Idioma:** pt-BR

## Navegação

> Atualizado em 02/12/2026 a pedido do proprietário: a barra mostra **MENU** à esquerda, a logo no centro e **Reservar** à direita, em todas as telas. O menu abre um painel (meia tela no desktop, tela cheia no mobile). Textos em `lib/content.ts` (`menu`).

- **Barra:** MENU (vira FECHAR com o painel aberto) · logo (volta ao início) · Reservar → link único de reserva (`lib/contact.ts`)
- **Painel — sobretítulo:** PRAIA DE ARPOEIRAS · ACARAÚ, CE
- **Links principais (Newsreader 300):** Quem somos → `/quem-somos` (página própria, 07/12/2026; substitui "A Casa") · Suítes → `/suites` (página própria, 03/12/2026) · Ambientes → `/ambientes` (página própria, 04/12/2026) · Experiências → `/experiencias` (página própria, 08/12/2026) · Localização → `#localizacao` · Contato → `/contato` (página própria, 10/12/2026)
- **Links menores:** Diferenciais → `#diferenciais` · Hospitalidade → `#hospitalidade` · Perguntas frequentes → `#informacoes` · Reservar → link único de reserva
- **Fotos:** Quem somos (fachada ao entardecer) → `/quem-somos` · Ambientes (piscina à noite) → `/ambientes`
- **Assinatura (só desktop):** CASA PRAIAMAR · O privilégio de viver sem pressa.

## 1. Hero — `#topo` / `#reservas`

> Atualizado em 02/12/2026 a pedido do proprietário: hero minimalista e centralizado, com a nova foto real da casa ao entardecer. Parágrafo de apoio e botão saíram (o texto da essência, logo abaixo, cumpre esse papel).

- **Foto:** Casa Praiamar ao entardecer (`Nova Hero PC.jpg`; recorte vertical da mesma foto no mobile)
- **Local (overline):** PRAIA DE ARPOEIRAS · CEARÁ
- **H1 (Newsreader 300, centralizado):** Onde a casa encontra o mar.
- **Indicação de scroll:** botão redondo com um mouse que pula (05/12/2026), rótulo para leitores de tela "Rolar para a próxima seção" → `#a-casa`

**Barra de consulta** — *removida do site em 25/11/2026; reservas pelo botão "Reservar" → WhatsApp (ver AGENTS.md §10).*

- Labels: Check-in · Check-out · Hóspedes
- Botão: Consultar disponibilidade

**Mensagem do WhatsApp**

> Olá! Gostaria de consultar a disponibilidade da Casa Praiamar para check-in em [DATA], check-out em [DATA], para [NÚMERO] hóspedes.

## 2. A essência — `#a-casa`

- **Eyebrow:** UM CONVITE PARA DESACELERAR
- **Título:** Há lugares que nos fazem esquecer das horas.
- **Descrição:**
  Na Praia de Arpoeiras, a Casa Praiamar nasce do encontro entre conforto, natureza e simplicidade.

  Um lugar para reunir quem importa, prolongar as conversas, aproveitar os dias de sol e descobrir o prazer de não ter pressa.

  Aqui, cada detalhe convida você a aproveitar o melhor da vida à beira-mar.
- **CTA (link editorial):** Conheça nossa casa → página `/quem-somos` (07/12/2026; antes rolava até `#ambientes`)

## 3. Diferenciais

- **Eyebrow:** PENSADA PARA VIVER BEM
- **Título:** Tudo o que você precisa para se sentir em casa. E um pouco mais.

| Destaque | Texto |
|---|---|
| Frente ao mar | O cenário perfeito para começar e terminar cada dia. |
| 06 suítes | Ambientes climatizados para descansar com conforto. |
| Até 24 hóspedes | Espaço para compartilhar momentos com quem você ama. |
| Equipe incluída | Mais tranquilidade e cuidado durante sua estadia. |

## 4. Ambientes e experiências — `#ambientes`

- **Eyebrow:** ESPAÇOS QUE INSPIRAM
- **Título:** Cada ambiente, uma nova forma de aproveitar.
- **Descrição:** Dos dias ensolarados às noites de conversas prolongadas, a Praiamar reúne espaços que convidam a estar junto e aproveitar cada instante.

**Piscina**

- Título: Mergulhe no seu próprio ritmo.
- Descrição: O convite perfeito para aproveitar o sol, relaxar e transformar uma tarde qualquer em uma boa lembrança.

**Cozinha gourmet**

- Título: Os melhores encontros acontecem à mesa.
- Descrição: Um espaço climatizado e acolhedor, pensado para compartilhar sabores, histórias e momentos que merecem durar. *(04/12/2026: "climatizado" incluído a pedido do proprietário.)*

**Rooftop** *(04/12/2026: substitui "Terraço" a pedido do proprietário; foto `rooftop (2).jpg`.)*

- Título: Quando o pôr do sol se torna um ritual.
- Descrição: Um lugar para contemplar o horizonte, sentir a brisa e apreciar a beleza dos últimos instantes do dia.

- **CTA geral:** Conheça todos os ambientes → página `/ambientes` (04/12/2026; antes abria a galeria)

## 5. Acomodações — `#acomodacoes`

- **Eyebrow:** O PRAZER DE DESCANSAR
- **Título:** O conforto de estar longe. A sensação de estar em casa.
- **Descrição:**
  Depois de um dia de sol e mar, nada melhor do que encontrar um ambiente acolhedor para renovar as energias.

  A Casa Praiamar dispõe de seis suítes climatizadas, proporcionando conforto para que cada hóspede aproveite a estadia no seu próprio ritmo.
- **Destaques:** 06 suítes · Ambientes climatizados · Até 24 hóspedes
- **CTA:** Conheça nossas suítes → página `/suites` (03/12/2026; antes abria a galeria)

## 6. Hospitalidade e equipe

- **Eyebrow:** UMA EXPERIÊNCIA DE HOSPITALIDADE
- **Título:** O verdadeiro luxo é poder aproveitar cada momento.
- **Descrição:**
  Na Praiamar, a tranquilidade também faz parte da experiência.

  Durante sua estadia, você conta com uma equipe composta por cozinheira, camareira e segurança noturna.

  São cuidados pensados para tornar seus dias mais leves, permitindo que você se dedique ao que realmente importa: viver bons momentos.
- **Frase complementar:** Mais tempo para estar presente. Menos preocupações pelo caminho.
- **Serviços:** Cozinheira · Camareira · Segurança noturna

## 7. Lifestyle e atmosfera

- **Eyebrow:** A ARTE DE VIVER SEM PRESSA
- **Título:** Dias que passam devagar. Memórias que ficam para sempre.
- **Descrição:**
  Acordar com o som das ondas. Sentir a brisa do mar. Passar a tarde entre mergulhos e boas conversas.

  Esperar o pôr do sol sem olhar para o relógio.

  Na Praiamar, são os pequenos momentos que tornam cada estadia inesquecível.
- **Frase de destaque:** Porque, às vezes, tudo o que precisamos é de um lugar para simplesmente estar.
- Sem botão.

## 8. Localização — `#localizacao`

> Atualizado em 26/11/2026 a pedido do proprietário: a foto do gramado deu lugar a um mapa (OpenFreeMap) com a posição exata da casa e ao botão "Como chegar". Textos e pontos ficam em `lib/content.ts` e `lib/location.ts`; coordenadas em `lib/site.config.ts`.

- **Eyebrow:** nenhum (removido a pedido do proprietário, 26/11/2026).
- **Título:** Onde você vai ficar
- **Descrição:** Frente ao mar, na Praia de Arpoeiras, a Casa Praiamar fica onde a brisa constante faz do litoral cearense um destino para o kitesurf.
- **Local:** Praia de Arpoeiras · Acaraú, Ceará
- **Pontos próximos (informados pelo proprietário):** Kite point · 10 m · Restaurante · 30 m · Frente ao mar · Destino de kitesurf. Não acrescentar pontos ou distâncias sem confirmação.
- **Coordenadas da casa:** -2.830807950800169, -40.0895461188842 (confirmadas pelo proprietário).
- **Mapa:** OpenFreeMap com estilo vivo e detalhado (terra verde-clara, mar azul, ruas brancas com placas de rodovia, praias, vegetação, prédios e pontos de interesse). Abre centralizado na casa. Caixa "De onde você vem?" (abre a rota no Google Maps a partir do local digitado) e botões redondos de tela cheia, centralizar na casa e zoom.
- **Fundo da seção:** off-white do site (`--color-background`).
- **Rota pelo mapa (Geoapify, 26/11/2026):** ao digitar em "De onde você vem?" aparecem sugestões de lugares (Geoapify, com o crédito "Powered by Geoapify"). Ao escolher uma, o mapa traça a rota de carro até a casa, centralizada entre a barra e o cartão, e mostra um cartão minimalista no canto inferior esquerdo: SAINDO DE (lugar), DISTÂNCIA, TEMPO ESTIMADO e "Limpar rota". A barra não tem botão de enviar; o × limpa a busca. A chave fica só no servidor, na variável `GEOAPIFY_API_KEY`. Sem chave, a caixa abre a rota no Google Maps.
- **CTA:** Como chegar → modal com duas opções, Google Maps e Waze, ambas com destino nas coordenadas da casa, em nova aba (`rel="noopener noreferrer"`).

## 9. Informações essenciais e FAQ — `#informacoes`

- **Eyebrow:** SUA ESTADIA, COM TRANQUILIDADE
- **Título:** Tudo o que você precisa saber antes de chegar.
- **CTA:** Falar com nossa equipe → canal de contato configurado

| Pergunta | Resposta |
|---|---|
| Qual é a capacidade da Casa Praiamar? | A casa tem capacidade máxima para 24 hóspedes e dispõe de seis suítes climatizadas. |
| A hospedagem inclui equipe? | Sim. Durante a estadia, estão incluídos os serviços de cozinheira, camareira e segurança noturna. |
| A casa fornece roupas de cama e banho? | Sim. As roupas de cama e banho são disponibilizadas, com trocas realizadas a cada três dias. |
| Alimentação e bebidas estão incluídas? | Não. Alimentos, bebidas e itens de higiene pessoal não estão incluídos na hospedagem. |
| Como consultar datas e condições de reserva? | Entre em contato com nossa equipe para verificar disponibilidade, condições e demais detalhes da sua estadia. |

## 10. Convite final

- **Eyebrow:** SEU PRÓXIMO REFÚGIO À BEIRA-MAR
- **Título:** Os melhores momentos merecem um lugar especial.
- **Descrição:**
  O mar, o conforto e as pessoas que fazem tudo valer a pena.

  Sua próxima boa lembrança pode começar aqui.
- **CTA principal:** Consulte sua estadia → rola até `#reservas` e foca o campo de check-in

## Rodapé

- **Frase institucional:** O privilégio de viver sem pressa.
- **Localização:** Praia de Arpoeiras — Acaraú, Ceará
- **Links:** Início (`#topo`) · Quem somos (`/quem-somos`) · Ambientes · Acomodações · Localização · Reservas (`#reservas`)
- **Instagram:** exibir somente quando `instagramHandle` estiver configurado.
- **Copyright:** © [ano atual, automático] Casa Praiamar
- Contato (10/12/2026): telefone (85) 98512-8209, Como chegar e Instagram @casa.praiamar. Sem e-mail ou CNPJ. Links de Política de Privacidade só quando existir página real.

## Botão fixo no mobile

*Removido do site em 25/11/2026 a pedido do proprietário.*

- Rótulo: Consultar → rola até `#reservas`. Aparece depois que o hero sai da tela, some quando a barra de consulta está visível e antes do rodapé, respeita a área segura do aparelho e nunca cobre conteúdo.

## Página de suítes — `/suites`

> Criada em 03/12/2026 a pedido do proprietário. As seis suítes são iguais, por isso a página apresenta um padrão único. Textos em `lib/content.ts` (`suitesPage`). Os links do menu e do rodapé apontam para `/#seção`, para funcionarem a partir desta página. **Textos novos (exceto a frase de abertura e os fatos da casa) aguardam revisão do proprietário.**

- **Banner:** foto da ala das suítes ao anoitecer (`BANNER SUITES.jpg`; recorte vertical no mobile), mais baixo que a tela.
  - H1 (MAIÚSCULAS, mesmo tamanho do hero da inicial): Acomodações
  - Indicação de scroll: botão redondo com mouse, "Rolar para a próxima seção" → `#apresentacao`
- **Apresentação:** *Seis suítes, um mesmo cuidado.*
  - Depois de um dia de sol e mar, nada melhor do que encontrar um ambiente acolhedor para renovar as energias.
  - As seis suítes da Casa Praiamar seguem o mesmo padrão: climatizadas, com a mesma composição e o mesmo conforto. Não existe quarto melhor ou pior, cada hóspede encontra a mesma experiência.
  - Números: 06 Suítes padronizadas · 24 Hóspedes na casa
- **Galeria:** *As suítes, de perto.* · seletor **Quarto / Banheiro** · foto central com as vizinhas nas laterais e contador, sem legendas (pedido do proprietário, 03/12/2026); clique na foto abre a tela cheia (setas, miniaturas, Esc fecha).
- **Comodidades:** *Comodidades* · O que você encontra em cada uma das seis suítes da casa.
  - 6 suítes padronizadas · Cama de casal · Ar-condicionado · Frigobar · Wi-Fi · Smart TV · Vista para o mar · Roupas de cama e banho · Serviço de camareira
- **Frase sobre foto:** O privilégio de viver sem pressa. (foto `Quarto (2).jpg`, 03/12/2026)
- **Para a sua estadia:** *Bom saber antes de chegar.* (sem frase de apoio; quatro notas numeradas 01–04)
  - Roupas de cama e banho: Disponibilizadas pela casa, com troca a cada três dias.
  - Equipe: Cozinheira, camareira e segurança noturna estão incluídas na hospedagem.
  - Capacidade: A casa recebe até 24 hóspedes e dispõe de seis suítes climatizadas.
  - Não incluídos: Alimentos, bebidas e itens de higiene pessoal.
- **Convite:** CASA PRAIAMAR · *Sua estadia começa por aqui.* · Fale com nossa equipe para consultar datas e condições. · Consultar estadia (link único de reserva) · Voltar para a casa

## Página de ambientes — `/ambientes`

> Criada em 04/12/2026 a pedido do proprietário: os espaços compartilhados da casa, um capítulo para cada, na ordem pedida, e a galeria completa. Textos em `lib/content.ts` (`environmentsPage`); fotos numeradas do proprietário (originais intactos na raiz, cópias em `assets/ambientes`). **Os títulos de piscina, cozinha e rooftop vêm da seção 4; os demais textos são novos, escritos a partir das fotos reais, e aguardam revisão do proprietário.**

- **Banner:** piscina ao entardecer diante da cozinha gourmet (`piscina (4).jpg`; recorte vertical no mobile), mais baixo que a tela (05/12/2026; antes, o rooftop).
  - H1 (MAIÚSCULAS): Ambientes
  - Indicação de scroll: botão redondo com mouse, "Rolar para a próxima seção" → `#apresentacao`
- **Apresentação:** *Espaços que convidam a ficar.*
  - Dos dias ensolarados às noites de conversas prolongadas, a Praiamar reúne espaços que convidam a estar junto e aproveitar cada instante.
  - Da piscina ao rooftop, cada ambiente tem a sua luz e o seu ritmo. Escolha por onde começar.
- **Índice (links para os capítulos):** 01 Piscina — No centro da casa · 02 Cozinha gourmet — Climatizada · 03 Rooftop — Vista para o pôr do sol · 04 Deck — À sombra do pergolado · 05 Vista mar — Frente ao mar. No desktop, a foto do ambiente acompanha o cursor; no celular, miniatura em cada linha.
- **01 Piscina** — *Mergulhe no seu próprio ritmo.*
  - O convite perfeito para aproveitar o sol, relaxar e transformar uma tarde qualquer em uma boa lembrança.
  - Rodeada pelo jardim, entre a ala das suítes e a cozinha gourmet, ela muda com o dia: azul sob o sol, acesa quando a noite chega.
  - Destaques: Espreguiçadeiras · Iluminação noturna · Cercada pelo jardim
- **02 Cozinha gourmet** — *Os melhores encontros acontecem à mesa.*
  - Um espaço climatizado e acolhedor, pensado para compartilhar sabores, histórias e momentos que merecem durar.
  - A mesa longa de madeira, sob luminárias de fibra natural, reúne o grupo, e a sala integrada, com grandes janelas para o jardim, mantém a conversa perto de quem cozinha.
  - Destaques: Climatizada · Mesa longa de madeira · Sala de estar integrada
- **03 Rooftop** — *Quando o pôr do sol se torna um ritual.* (foto de ponta a ponta, título sobre ela)
  - Um lugar para contemplar o horizonte, sentir a brisa e apreciar a beleza dos últimos instantes do dia.
  - No alto da casa, entre o muro de pedra e os bancos de almofadas listradas, o mar se abre por inteiro e os kites cruzam o céu de Arpoeiras.
  - Destaques: Vista para o pôr do sol · Vista para o mar · Ao ar livre
- **04 Deck** — *À sombra, no tempo da rede.*
  - Sob o pergolado de madeira, ao lado da piscina, o deck reúne rede, sofás e uma mesa para as refeições ao ar livre.
  - É o lugar da sesta, da leitura e da conversa sem hora para acabar, enquanto a luz da tarde desenha sombras nas paredes.
  - Destaques: Pergolado de madeira · Churrasqueira · Mesa ao ar livre (churrasqueira informada pelo proprietário, 05/12/2026)
- **05 Vista mar** — *O mar como paisagem de todos os dias.* (foto de ponta a ponta, título sobre ela)
  - Frente ao mar, o jardim se estende entre coqueiros até a beira da praia, onde um pequeno deck de madeira encara as ondas.
  - Espreguiçadeiras no gramado, uma mesa à sombra das palmeiras e o vaivém dos kites no horizonte: aqui, a vista é o programa.
  - Destaques: Frente ao mar · Espreguiçadeiras no gramado · Mesa entre coqueiros
- **Fotos dos capítulos (05/12/2026):** foto de abertura grande e, ao lado do texto, duas fotos horizontais, uma sob a outra (nada vertical, no desktop e no celular). Piscina: abre com `piscina (1)`; Rooftop: `rooftop (3)` de ponta a ponta; Vista mar: `vista mar (1)` de ponta a ponta. Destaques sem linhas divisórias.
- **Galeria:** *Os ambientes, de perto.* (sempre em uma linha) · filtros **Todos · Piscina · Cozinha gourmet · Rooftop · Deck · Vista mar** (sem contagem) · 34 fotos em linhas justificadas (cada foto inteira, sem corte), sem legendas; clique abre a tela cheia (setas, miniaturas, Esc fecha). Fora da página por repetirem quase a mesma cena: `cozinha gurmet (2)`, `cozinha gurmet (5)` e `deck (3)`.
- **Convite:** CASA PRAIAMAR · *Sua estadia começa por aqui.* · Fale com nossa equipe para consultar datas e condições. · Consultar estadia (link único de reserva) · Conheça nossas suítes → `/suites` · Voltar para a casa

## Página Quem somos — `/quem-somos`

> Criada em 07/12/2026 a pedido do proprietário: a história da casa, aberta pelo link "Conheça nossa casa" da essência (e por "Quem somos" no menu e no rodapé). Textos em `lib/content.ts` (`aboutPage`); fotos do proprietário (originais intactos na raiz, cópias em `assets/quem-somos` via `scripts/prepare-about-photos.mjs`). **A ideia vem do proprietário** (sofisticar uma praia de grande potencial para o kitesurf, exclusividade e elegância nos mínimos detalhes, algo genuinamente cearense); **a redação é nova e aguarda revisão.** Não há datas, nomes, números, prêmios nem distâncias que o proprietário não tenha informado; só os fatos já confirmados (seis suítes, até 24 hóspedes, equipe, kite point a 10 m).

- **Banner:** a casa e a piscina ao anoitecer (`Quem somos.jpg`; recorte vertical no mobile), mais baixo que a tela.
  - H1 (MAIÚSCULAS): Quem somos
  - Indicação de scroll: botão redondo com mouse, "Rolar para a próxima seção" → `#apresentacao`
- **Origem** (`#apresentacao`): *Arpoeiras já tinha tudo. Faltava a casa.* (foto vertical de `LARI-02114`)
  - O vento, o mar aberto, a luz de fim de tarde sobre a água. Arpoeiras, em Acaraú, sempre teve o que um grande destino exige. Faltava um lugar para ficar que estivesse à mesma altura. A Casa Praiamar é essa resposta: uma casa diante do mar, pensada com precisão e vivida sem pressa.
  - Aqui, o requinte mora nos detalhes que ninguém precisa apontar. O resto é simples, como deve ser à beira-mar.
  - Assinatura: PRAIA DE ARPOEIRAS · ACARAÚ, CEARÁ
- **01 / 03 O destino** (`#destino`; foto de ponta a ponta de `vista mar (6)`, título sobre ela) — *O vento chega primeiro.*
  - Em Arpoeiras, o vento é rotina: uma brisa constante sobre um mar que se abre até onde a vista alcança. É o cenário em que o kitesurf se explica sozinho, com velas coloridas riscando o céu da tarde.
  - Quem vem pelo esporte encontra o kite point a 10 metros da casa. Quem vem para descansar encontra o mesmo horizonte, visto da rede.
  - Destaques: Brisa constante · Mar aberto · Kite point a 10 m · fotos `LARI-02137` e `LARI-02306`
- **Frase sobre foto** (`LARI-01862`): Lá fora, o vento. Aqui, a calma.
- **02 / 03 A casa** (`#a-casa-por-dentro`; fundo areia, foto larga de `LARI-02131`) — *Luxo que fala baixo.*
  - A Praiamar se constrói com poucos materiais e muito critério: madeira, fibra natural, cerâmica e pedra, sob uma luz quente que acompanha o fim do dia. Os ambientes se abrem para o jardim e para o mar, e a casa respira junto com eles.
  - Não há excesso nem ostentação. Há o conforto de quem teve tudo pensado antes da chegada.
  - São seis suítes climatizadas, piscina, deck, rooftop e cozinha gourmet, numa casa de frente para o mar. *(Adaptação: a versão enviada dizia "todos de frente para o mar", o que não está confirmado para cada espaço.)*
  - Fotos `LARI-01623` e `cozinha gurmet (3)`; sem lista de destaques, porque o último parágrafo já os traz.
- **03 / 03 Nossa identidade** (`#identidade`; uma foto vertical, `deck (6)`) — *Cearense até o último detalhe.*
  - A Praiamar não imita outro lugar. Fala o sotaque do seu: a rede armada sob o pergolado, o barro das peças, a fibra das luminárias, o mar logo depois do jardim.
  - A hospitalidade vem na mesma língua: calorosa, sem formalismo; atenta, sem invadir. Você chega e já é da casa.
  - Fecho (Newsreader 400): Refinar sem domesticar: a praia continua sendo praia.
- **Em que acreditamos** (`#principios`; fundo oliva escuro, quatro colunas numeradas; textos em `aboutPage.values`):
  - O mar dita o ritmo — Os dias seguem o vento e a luz. A casa só acompanha.
  - Beleza discreta — Materiais naturais, luz quente e acabamento impecável. Uma sofisticação que se percebe sem se exibir.
  - Serviço que não aparece — Cozinheira, camareira e segurança noturna incluídas. O grupo cuida de aproveitar; a casa cuida do resto.
  - Espaço para ficar junto — Seis suítes climatizadas e lugar para até 24 hóspedes, feitas para famílias e amigos que preferem a mesma mesa.
- **Localização** (`#localizacao`): a mesma seção da página inicial (mapa, pontos próximos, Como chegar), na parte de baixo, como pedido.
- **Convite** (fundo areia): CASA PRAIAMAR · *Sua estadia começa por aqui.* · Fale com nossa equipe para consultar datas e condições. · Consultar estadia (link único de reserva) · Conheça os ambientes → `/ambientes` · Voltar para a casa
- **Foto deixada de fora:** `LARI-02238` (capim desfocado em primeiro plano e a mesma fachada de `LARI-02131`).

## Página Experiências — `/experiencias`

> Criada em 08/12/2026 a pedido do proprietário: o que é viver a estadia, contado pelos ambientes reais. Aberta por "Conheça nossas experiências" (seção `#experiencias` da home), por "Experiências" no menu e no rodapé. Textos em `lib/content.ts` (`experiencesPage`); só fotos já existentes. **Redação nova, aguarda revisão.** Só fatos confirmados; sem roteiros, passeios, serviços extras ou cardápio. A seção do mar e do kitesurf (e a dos arredores) fica para uma segunda etapa.

- **Banner:** rooftop ao pôr do sol com kites (`rooftop (3)`; `rooftop (2)` vertical no mobile). H1 (MAIÚSCULAS): Experiências · scroll → `#apresentacao`
- **Abertura** (`#apresentacao`, centralizada, texto largo): *O LUXO DE NÃO TER NADA MARCADO.* (MAIÚSCULAS, na voz do hero; 50px no desktop; sem sobretítulo, 08/12/2026)
  - Na Casa Praiamar, a experiência não vem em roteiro. Vem do mar logo depois do jardim, da brisa que não para e da mesa que reúne todo mundo no fim do dia.
  - Cada um encontra o seu ritmo. A casa acompanha.
- **Um dia na casa** (`#um-dia`): *Um dia na casa.* · Da primeira luz à última conversa, os espaços da Praiamar acompanham o dia.
  - 01 Manhã — *O dia começa devagar.* Sob o pergolado do deck, a rede e os sofás esperam os primeiros a acordar, com o mar logo depois do jardim. (`LARI-01623`)
  - 02 Tarde — *Sol, água e sombra.* A piscina entre o jardim e as suítes, as espreguiçadeiras no gramado frente ao mar e os kites cruzando o horizonte de Arpoeiras. (`piscina (3)`)
  - 03 Fim de tarde — *O pôr do sol, do alto.* No rooftop, o grupo se reúne para ver o dia terminar sobre o mar. Ninguém precisa combinar: todo mundo sobe. (`rooftop (4)`)
  - 04 Noite — *A casa se acende.* Sob o pergolado, as luminárias de fibra se acendem, a rede balança devagar e a conversa não tem hora para acabar. (`noite.jpg`, o deck à noite; cópia em `assets/experiencias` via `scripts/prepare-experience-photos.mjs`)
- **À mesa** (`#a-mesa`, sem sobretítulo): *A cozinha é o centro da casa.* (fotos `cozinha gurmet (9)` e `deck (2)`)
  - Climatizada e aberta para o jardim, a cozinha gourmet é onde o grupo se encontra: na mesa longa de madeira, sob as luminárias de fibra natural, ou na sala integrada, sem se afastar de quem cozinha.
  - A cozinheira está incluída na hospedagem. Vocês escolhem o que vai à mesa; ela cuida do preparo.
  - Quando o dia pede ar livre, a mesa e a churrasqueira do deck esperam sob o pergolado.
  - Destaques: Cozinha gourmet climatizada · Cozinheira incluída · Churrasqueira no deck
  - Nota: Alimentos e bebidas não estão incluídos na hospedagem.
- **Estar juntos** (`#estar-juntos`, fundo oliva, sem sobretítulo): *Espaço para todos, um canto para cada um.* (foto larga `vista mar (7)`)
  - Seis suítes iguais, climatizadas e com vista para o mar: ninguém fica com o quarto pior, e todos têm para onde se recolher.
  - Os ambientes sociais se abrem para o jardim, e o grupo fica junto sem ficar apertado. Enquanto isso, a equipe cuida da casa: cozinheira, camareira e segurança noturna.
  - Números: 24 Hóspedes na casa · 06 Suítes iguais
- **Convite** (fundo off-white): *Sua estadia começa por aqui.* · Consultar estadia (link único de reserva) · Conheça os ambientes → `/ambientes`

## Página Contato — `/contato`

> Criada em 10/12/2026 a pedido do proprietário, a partir de uma referência de página de contato. Aberta por "Contato" no menu e no rodapé. Dados em `lib/site.config.ts` (telefone, endereço, Instagram, perfil no Google); textos em `lib/content.ts` → `contactPage`.

- **Metadados:** Contato | Casa Praiamar, Praia de Arpoeiras (CE) · Fale com a equipe da Casa Praiamar, na Praia de Arpoeiras, Acaraú (CE): telefone, Instagram, endereço, mapa e perguntas frequentes.
- **Topo (sem banner de foto):** H1 (MAIÚSCULAS): Entre em contato · Fale com nossa equipe para consultar datas, condições e os detalhes da sua estadia.
- **Contatos (grade 2 × 2):** Telefone e WhatsApp — (85) 98512-8209, Conversar no WhatsApp · Instagram — @casa.praiamar · Endereço — Av. Central da Praia de Arpoeiras, Acaraú, Ceará · Como chegar — Google Maps, Waze
- **Foto:** deck sob o pergolado (`aboutPergola`)
- **Links (embaixo, à esquerda):** Google → perfil informado pelo proprietário · Instagram → @casa.praiamar
- **Depois:** o mapa (Onde você vai ficar) e as perguntas frequentes, iguais aos da home.

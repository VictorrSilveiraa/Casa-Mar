import { legal, privacyPage, termsPage } from "./legal";

export const content = {
  metadata: {
    title: "Casa Praiamar | Casa de Praia de Luxo em Arpoeiras, Acaraú – CE",
    description: "Casa de praia de alto padrão frente ao mar na Praia de Arpoeiras, Acaraú, litoral oeste do Ceará e destino de kitesurf: 6 suítes, até 24 hóspedes e equipe incluída.",
    imageAlt: "Casa Praiamar ao entardecer, com espreguiçadeiras no gramado e coqueiros",
  },
  /** Dados estruturados (JSON-LD, lib/structured-data.ts, 15/12/2026): nomes da praia, da região e das comodidades confirmadas. */
  seo: {
    beach: "Praia de Arpoeiras",
    region: "Litoral oeste do Ceará",
    amenities: [
      "Frente ao mar",
      "Piscina",
      "Ar-condicionado",
      "Wi-Fi",
      "Smart TV",
      "Frigobar",
      "Vista para o mar",
      "Cozinha gourmet climatizada",
      "Rooftop com vista para o pôr do sol",
      "Deck coberto com pergolado",
      "Roupas de cama e banho",
      "Cozinheira",
      "Camareira",
      "Segurança noturna",
    ],
  },
  /**
   * Textos de apoio da interface (11/12/2026): rótulos para leitores de tela, contadores e o seletor de idioma.
   * {current}, {total}, {count} e {label} são preenchidos pelo componente (lib/i18n/format.ts).
   */
  ui: {
    skipLink: "Pular para o conteúdo",
    homeLabel: "Casa Praiamar — voltar ao início",
    carousel: "carrossel",
    photo: "foto",
    highlights: "Destaques: {label}",
    viewer: { photo: "Foto", of: "de" },
    showcase: { label: "Suítes da Casa Praiamar", slide: "Vista {current} das suítes", previous: "Suíte anterior", next: "Próxima suíte" },
    language: { label: "Idioma", menuLabel: "Escolha o idioma" },
    notFound: { title: "Página não encontrada.", action: "Voltar ao início" },
    /** Mensagem inicial do WhatsApp. Vazia em português (a conversa abre em branco, como antes); nos outros idiomas avisa a equipe em que língua responder. */
    whatsappMessage: "",
  },
  navigation: [
    { label: "Quem somos", href: "/quem-somos" },
    { label: "Suítes", href: "/suites" },
    { label: "Ambientes", href: "/ambientes" },
    { label: "Experiências", href: "/experiencias" },
    { label: "Localização", href: "/#localizacao" },
  ],
  /** Site menu (02/12/2026): MENU at the left of the header, logo in the centre, panel that opens from the corner. */
  menu: {
    open: "Menu",
    close: "Fechar",
    openLabel: "Abrir menu",
    closeLabel: "Fechar menu",
    panelLabel: "Menu do site",
    primaryLabel: "Seções principais",
    /** Ordem (08/12/2026): começa em Home, conta a casa (quem somos, suítes, ambientes, experiências),
     *  segue para o mar (kitesurfing), situa (localização) e fecha em contato. Kitesurfing ainda não tem página. */
    primary: [
      { label: "Home", href: "/" },
      { label: "Quem somos", href: "/quem-somos" },
      { label: "Suítes", href: "/suites" },
      { label: "Ambientes", href: "/ambientes" },
      { label: "Experiências", href: "/experiencias" },
      { label: "Kitesurfing", href: "/#kitesurfing" },
      { label: "Localização", href: "/#localizacao" },
      { label: "Contato", href: "/contato" },
    ],
    secondaryLabel: "Mais",
    secondary: [
      { label: "Diferenciais", href: "/#diferenciais" },
      { label: "Hospitalidade", href: "/#hospitalidade" },
      { label: "Perguntas frequentes", href: "/#informacoes" },
    ],
    reserve: "Reservar",
    photosLabel: "Fotos da casa",
    features: [
      { image: "featuresPortrait", label: "Quem somos", href: "/quem-somos" },
      { image: "environmentPool", label: "Ambientes", href: "/ambientes" },
    ],
    brand: "CASA PRAIAMAR",
    statement: "O privilégio de viver sem pressa.",
  },
  hero: {
    // Hero minimalista (02/12/2026): só o local, o título e o convite para rolar.
    eyebrow: "PRAIA DE ARPOEIRAS · CEARÁ",
    titleLines: ["Onde a casa", "encontra o mar."],
    scroll: "Rolar para a próxima seção",
  },
  essence: {
    title: "Há lugares que nos fazem esquecer das horas.",
    paragraphs: [
      "Na Praia de Arpoeiras, a Casa Praiamar nasce do encontro entre conforto, natureza e simplicidade.",
      "Um lugar para reunir quem importa, prolongar as conversas, aproveitar os dias de sol e descobrir o prazer de não ter pressa.",
      "Aqui, cada detalhe convida você a aproveitar o melhor da vida à beira-mar.",
    ],
    action: "Conheça nossa casa",
    /** 07/12/2026: leads to the Quem somos page (it used to scroll to #ambientes). */
    href: "/quem-somos",
  },
  suites: {
    title: "Nossas suítes",
    action: "Conheça nossas suítes",
    images: ["suiteBed", "suiteHammock", "suiteGlassDoor", "suiteArtwork", "suiteDesk"],
  },
  features: {
    eyebrow: "PENSADA PARA VIVER BEM",
    title: "Tudo o que você precisa para se sentir em casa. E um pouco mais.",
    items: [
      { title: "Frente ao mar", text: "O cenário perfeito para começar e terminar cada dia." },
      { title: "06 suítes", text: "Ambientes climatizados para descansar com conforto." },
      { title: "Até 24 hóspedes", text: "Espaço para compartilhar momentos com quem você ama." },
      { title: "Equipe incluída", text: "Mais tranquilidade e cuidado durante sua estadia." },
    ],
  },
  environments: {
    title: "Cada ambiente, uma nova forma de aproveitar.",
    items: [
      { key: "pool", label: "Piscina", title: "Mergulhe no seu próprio ritmo.", description: "O convite perfeito para aproveitar o sol, relaxar e transformar uma tarde qualquer em uma boa lembrança." },
      { key: "kitchen", label: "Cozinha gourmet", title: "Os melhores encontros acontecem à mesa.", description: "Um espaço climatizado e acolhedor, pensado para compartilhar sabores, histórias e momentos que merecem durar." },
      { key: "rooftop", label: "Rooftop", title: "Quando o pôr do sol se torna um ritual.", description: "Um lugar para contemplar o horizonte, sentir a brisa e apreciar a beleza dos últimos instantes do dia." },
    ],
    action: "Conheça todos os ambientes",
  },
  hospitality: {
    title: "O verdadeiro luxo é poder aproveitar cada momento.",
    paragraphs: [
      "Na Praiamar, a tranquilidade também faz parte da experiência.",
      "Durante sua estadia, você conta com uma equipe composta por cozinheira, camareira e segurança noturna.",
      "São cuidados pensados para tornar seus dias mais leves, permitindo que você se dedique ao que realmente importa: viver bons momentos.",
    ],
  },
  lifestyle: {
    title: "Experiências para viver sem pressa.",
    action: "Conheça nossas experiências",
  },
  location: {
    title: "Onde você vai ficar",
    description: "Frente ao mar, na Praia de Arpoeiras, a Casa Praiamar fica onde a brisa constante faz do litoral cearense um destino para o kitesurf.",
    place: "Praia de Arpoeiras · Acaraú, Ceará",
    pointsLabel: "Pontos próximos",
    /** Nomes dos pontos de lib/location.ts (as distâncias ficam lá). */
    pointLabels: { kite: "Kite point", restaurant: "Restaurante", waves: "Frente ao mar", wind: "Destino de kitesurf" },
    /** Antes da distância, só para leitores de tela: "Kite point, a 10 m". */
    pointDistance: ", a ",
    credits: { map: "Mapa:", osm: "colaboradores do OpenStreetMap" },
    action: "Como chegar",
    map: {
      label: "Mapa com a localização da Casa Praiamar na Praia de Arpoeiras, Acaraú",
      marker: "Casa Praiamar",
      originLabel: "De onde você vem?",
      originSubmit: "Traçar rota",
      originClear: "Limpar busca",
      suggestionsLabel: "Sugestões de lugares",
      suggestionsCount: "sugestões disponíveis",
      searching: "Buscando…",
      noResults: "Nenhum lugar encontrado",
      fullscreen: "Ampliar mapa",
      exitFullscreen: "Reduzir mapa",
      zoomIn: "Aproximar",
      zoomOut: "Afastar",
      recenter: "Centralizar na casa",
      controls: "Controles do mapa",
      gestureDesktop: "Use Ctrl + rolagem para aproximar o mapa",
      gestureMac: "Use ⌘ + rolagem para aproximar o mapa",
      gestureMobile: "Use dois dedos para mover o mapa",
      fallback: "Abrir no Google Maps",
      route: {
        from: "Saindo de",
        distance: "Distância",
        time: "Tempo estimado",
        clear: "Limpar rota",
        open: "Abrir no Google Maps",
        loading: "Traçando a rota…",
        error: "Não foi possível traçar a rota agora.",
        region: "Resumo da rota",
      },
    },
    directions: {
      title: "Como chegar",
      description: "Escolha o aplicativo para traçar a rota até a Casa Praiamar.",
      googleMaps: "Google Maps",
      waze: "Waze",
      close: "Fechar",
    },
  },
  /**
   * Perguntas frequentes (09/12/2026, pedido do proprietário): título e ação no alto; à esquerda três fotos que se
   * alternam a cada 3 s (pausáveis) e uma frase curta; à direita as perguntas. Fotos só da casa, por chave de lib/images.ts.
   * A frase (quote) foi aprovada pelo proprietário em 09/12/2026.
   */
  faq: {
    title: "Tudo o que você precisa saber antes de chegar.",
    action: "Falar com nossa equipe",
    quote: "« Diante do mar, o tempo tem outro ritmo. »",
    gallery: {
      label: "Fotos da Casa Praiamar",
      images: ["deck4", "vistaMar8", "rooftop3"] as const,
      slide: "Foto {current} de {total}",
      pause: "Pausar fotos",
      play: "Retomar fotos",
    },
    /**
     * 12 perguntas (15/12/2026, aprovadas pelo proprietário para o GEO): /contato mostra todas; a home só as marcadas
     * com home: true (as 7 mais importantes). A ordem vale para as duas páginas.
     */
    items: [
      { home: true, question: "Qual é a capacidade da Casa Praiamar?", answer: "A casa tem capacidade máxima para 24 hóspedes e dispõe de seis suítes climatizadas." },
      { home: true, question: "Onde fica a Casa Praiamar?", answer: "Na Praia de Arpoeiras, em Acaraú, no litoral oeste do Ceará. A casa fica frente ao mar, na Av. Central da Praia de Arpoeiras." },
      { home: true, question: "Como são as suítes?", answer: "As seis suítes são iguais. Todas têm cama de casal, ar-condicionado, frigobar, Wi-Fi, Smart TV e vista para o mar." },
      { home: true, question: "Quais ambientes a casa oferece?", answer: "Piscina, cozinha gourmet climatizada, rooftop com vista para o mar e o pôr do sol, deck coberto com pergolado, jardim frente ao mar e ambientes sociais." },
      { home: true, question: "A hospedagem inclui equipe?", answer: "Sim. Durante a estadia, estão incluídos os serviços de cozinheira, camareira e segurança noturna." },
      { home: true, question: "Alimentação e bebidas estão incluídas?", answer: "Não. Alimentos, bebidas e itens de higiene pessoal não estão incluídos na hospedagem." },
      { home: true, question: "Como consultar datas e condições de reserva?", answer: "Entre em contato com nossa equipe para verificar disponibilidade, condições e demais detalhes da sua estadia." },
      { home: false, question: "A casa fica de frente para o mar?", answer: "Sim. A Casa Praiamar tem jardim frente ao mar, e todas as suítes têm vista para o mar." },
      { home: false, question: "A casa é indicada para grupos?", answer: "Sim. A Casa Praiamar foi pensada para receber grupos de até 24 hóspedes, em seis suítes, com equipe incluída e espaços para estar juntos." },
      { home: false, question: "A casa fornece roupas de cama e banho?", answer: "Sim. As roupas de cama e banho são disponibilizadas, com trocas realizadas a cada três dias." },
      { home: false, question: "A Praia de Arpoeiras é boa para kitesurf?", answer: "A Praia de Arpoeiras fica no litoral oeste do Ceará, uma região conhecida como destino de kitesurf." },
      { home: false, question: "Como falar com a Casa Praiamar?", answer: "Pelo WhatsApp ou telefone (85) 98512-8209, ou pelo Instagram @casa.praiamar." },
    ],
  },
  /** Página de suítes (03/12/2026, pedido do proprietário): as seis suítes são iguais, por isso a página apresenta o padrão único. */
  suitesPage: {
    metadata: {
      title: "Suítes com Vista para o Mar | Casa Praiamar, Acaraú – CE",
      description: "Seis suítes climatizadas e padronizadas com vista para o mar na Casa Praiamar, Praia de Arpoeiras, Acaraú (CE): cama de casal, frigobar, Wi-Fi e Smart TV.",
      imageAlt: "Ala das suítes da Casa Praiamar ao anoitecer",
    },
    hero: { titleLines: ["Acomodações"], scroll: "Rolar para a próxima seção" },
    intro: {
      title: "Seis suítes, um mesmo cuidado.",
      paragraphs: [
        "Depois de um dia de sol e mar, nada melhor do que encontrar um ambiente acolhedor para renovar as energias.",
        "As seis suítes da Casa Praiamar seguem o mesmo padrão: climatizadas, com a mesma composição e o mesmo conforto. Não existe quarto melhor ou pior, cada hóspede encontra a mesma experiência.",
      ],
      facts: [
        { value: "06", label: "Suítes padronizadas" },
        { value: "24", label: "Hóspedes na casa" },
      ],
      image: "suiteArtwork",
    },
    /** Galeria (03/12/2026): seletor Quarto/Banheiro, foto central com as vizinhas nas laterais; sem legendas (pedido do proprietário). */
    gallery: {
      title: "As suítes, de perto.",
      label: "Fotos das suítes",
      tabsLabel: "Escolha o ambiente",
      open: "Ampliar foto",
      openCount: "Ampliar foto {current} de {total}",
      viewCount: "Ver foto {current} de {total}",
      status: "Foto {current} de {total}",
      close: "Fechar",
      previous: "Foto anterior",
      next: "Próxima foto",
      categories: [
        {
          id: "quarto",
          label: "Quarto",
          items: [
            { image: "suiteBed" },
            { image: "suiteHammock" },
            { image: "suiteGlassDoor" },
            { image: "suiteRoom" },
            { image: "suiteDesk" },
          ],
        },
        {
          id: "banheiro",
          label: "Banheiro",
          items: [
            { image: "bathOverview" },
            { image: "bathSink" },
            { image: "bathDoor" },
            { image: "bathMirror" },
          ],
        },
      ],
    },
    amenities: {
      title: "Comodidades",
      description: "O que você encontra em cada uma das seis suítes da casa.",
      items: [
        { icon: "suites", label: "6 suítes padronizadas" },
        { icon: "bed", label: "Cama de casal" },
        { icon: "air", label: "Ar-condicionado" },
        { icon: "fridge", label: "Frigobar" },
        { icon: "wifi", label: "Wi-Fi" },
        { icon: "tv", label: "Smart TV" },
        { icon: "sea", label: "Vista para o mar" },
        { icon: "linen", label: "Roupas de cama e banho" },
        { icon: "housekeeping", label: "Serviço de camareira" },
      ],
    },
    statement: { image: "suiteStatement", title: "O privilégio de viver sem pressa." },
    stay: {
      title: "Bom saber antes de chegar.",
      items: [
        { term: "Roupas de cama e banho", text: "Disponibilizadas pela casa, com troca a cada três dias." },
        { term: "Equipe", text: "Cozinheira, camareira e segurança noturna estão incluídas na hospedagem." },
        { term: "Capacidade", text: "A casa recebe até 24 hóspedes e dispõe de seis suítes climatizadas." },
        { term: "Não incluídos", text: "Alimentos, bebidas e itens de higiene pessoal." },
      ],
    },
    final: {
      title: "Sua estadia começa por aqui.",
      action: "Consultar estadia",
    },
  },
  /**
   * Página de ambientes (04/12/2026, pedido do proprietário): os espaços compartilhados, um capítulo para cada,
   * na ordem pedida (piscina, cozinha gourmet, rooftop, deck, vista mar), e a galeria completa no fim.
   * Textos novos escritos a partir das fotos reais; os títulos de piscina, cozinha e rooftop vêm de CONTEUDO.md §4.
   */
  environmentsPage: {
    metadata: {
      title: "Piscina, Rooftop e Deck Frente ao Mar | Casa Praiamar – CE",
      description: "Piscina, cozinha gourmet climatizada, rooftop com pôr do sol, deck e jardim frente ao mar na Casa Praiamar, Praia de Arpoeiras, Acaraú, litoral do Ceará.",
      imageAlt: "Piscina da Casa Praiamar ao entardecer, diante da cozinha gourmet",
    },
    hero: { titleLines: ["Ambientes"], scroll: "Rolar para a próxima seção" },
    intro: {
      title: "Espaços que convidam a ficar.",
      paragraphs: [
        "Dos dias ensolarados às noites de conversas prolongadas, a Praiamar reúne espaços que convidam a estar junto e aproveitar cada instante.",
        "Da piscina ao rooftop, cada ambiente tem a sua luz e o seu ritmo. Escolha por onde começar.",
      ],
      indexLabel: "Ambientes da casa",
    },
    /**
     * layout "framed": photo inside the margins, title beside the text; "bleed": photo edge to edge with the title over it.
     * images: two landscape photos, both shown horizontal (3:2), one under the other (05/12/2026: no portrait crops).
     */
    chapters: [
      {
        id: "piscina",
        label: "Piscina",
        hint: "No centro da casa",
        title: "Mergulhe no seu próprio ritmo.",
        paragraphs: [
          "O convite perfeito para aproveitar o sol, relaxar e transformar uma tarde qualquer em uma boa lembrança.",
          "Rodeada pelo jardim, entre a ala das suítes e a cozinha gourmet, ela muda com o dia: azul sob o sol, acesa quando a noite chega.",
        ],
        details: ["Espreguiçadeiras", "Iluminação noturna", "Cercada pelo jardim"],
        layout: "framed",
        cover: "piscina1",
        images: ["piscina5", "piscina2"],
      },
      {
        id: "cozinha-gourmet",
        label: "Cozinha gourmet",
        hint: "Climatizada",
        title: "Os melhores encontros acontecem à mesa.",
        paragraphs: [
          "Um espaço climatizado e acolhedor, pensado para compartilhar sabores, histórias e momentos que merecem durar.",
          "A mesa longa de madeira, sob luminárias de fibra natural, reúne o grupo, e a sala integrada, com grandes janelas para o jardim, mantém a conversa perto de quem cozinha.",
        ],
        details: ["Climatizada", "Mesa longa de madeira", "Sala de estar integrada"],
        layout: "framed",
        cover: "cozinha3",
        images: ["cozinha8", "cozinha1"],
      },
      {
        id: "rooftop",
        label: "Rooftop",
        hint: "Vista para o pôr do sol",
        title: "Quando o pôr do sol se torna um ritual.",
        paragraphs: [
          "Um lugar para contemplar o horizonte, sentir a brisa e apreciar a beleza dos últimos instantes do dia.",
          "No alto da casa, entre o muro de pedra e os bancos de almofadas listradas, o mar se abre por inteiro e os kites cruzam o céu de Arpoeiras.",
        ],
        details: ["Vista para o pôr do sol", "Vista para o mar", "Ao ar livre"],
        layout: "bleed",
        cover: "rooftop3",
        images: ["rooftop1", "rooftop5"],
      },
      {
        id: "deck",
        label: "Deck",
        hint: "À sombra do pergolado",
        title: "À sombra, no tempo da rede.",
        paragraphs: [
          "Sob o pergolado de madeira, ao lado da piscina, o deck reúne rede, sofás e uma mesa para as refeições ao ar livre.",
          "É o lugar da sesta, da leitura e da conversa sem hora para acabar, enquanto a luz da tarde desenha sombras nas paredes.",
        ],
        details: ["Pergolado de madeira", "Churrasqueira", "Mesa ao ar livre"],
        layout: "framed",
        cover: "deck4",
        images: ["deck9", "deck5"],
      },
      {
        id: "vista-mar",
        label: "Vista mar",
        hint: "Frente ao mar",
        title: "O mar como paisagem de todos os dias.",
        paragraphs: [
          "Frente ao mar, o jardim se estende entre coqueiros até a beira da praia, onde um pequeno deck de madeira encara as ondas.",
          "Espreguiçadeiras no gramado, uma mesa à sombra das palmeiras e o vaivém dos kites no horizonte: aqui, a vista é o programa.",
        ],
        details: ["Frente ao mar", "Espreguiçadeiras no gramado", "Mesa entre coqueiros"],
        layout: "bleed",
        cover: "vistaMar1",
        images: ["vistaMar5", "vistaMar2"],
      },
    ],
    /** Galeria (04/12/2026): todas as fotos escolhidas, na sequência de cada ambiente; filtro por ambiente e tela cheia. Sem legendas, como na galeria das suítes. */
    gallery: {
      title: "Os ambientes, de perto.",
      label: "Fotos dos ambientes",
      filtersLabel: "Escolha o ambiente",
      all: "Todos",
      open: "Ampliar foto",
      openItem: "Ampliar foto: {label}, {current} de {total}",
      count: "{count} fotos",
      close: "Fechar",
      previous: "Foto anterior",
      next: "Próxima foto",
      categories: [
        { id: "piscina", label: "Piscina", items: [{ image: "piscina1" }, { image: "piscina5" }, { image: "piscina4" }, { image: "piscina3" }, { image: "piscina2" }, { image: "piscina6" }] },
        { id: "cozinha-gourmet", label: "Cozinha gourmet", items: [{ image: "cozinha3" }, { image: "cozinha9" }, { image: "cozinha1" }, { image: "cozinha8" }, { image: "cozinha4" }, { image: "cozinha6" }, { image: "cozinha7" }] },
        { id: "rooftop", label: "Rooftop", items: [{ image: "rooftop3" }, { image: "rooftop2" }, { image: "rooftop4" }, { image: "rooftop5" }, { image: "rooftop1" }] },
        { id: "deck", label: "Deck", items: [{ image: "deck4" }, { image: "deck1" }, { image: "deck9" }, { image: "deck5" }, { image: "deck6" }, { image: "deck2" }, { image: "deck8" }, { image: "deck7" }] },
        { id: "vista-mar", label: "Vista mar", items: [{ image: "vistaMar1" }, { image: "vistaMar8" }, { image: "vistaMar5" }, { image: "vistaMar6" }, { image: "vistaMar2" }, { image: "vistaMar4" }, { image: "vistaMar3" }, { image: "vistaMar7" }] },
      ],
    },
    final: {
      title: "Sua estadia começa por aqui.",
      action: "Consultar estadia",
      suites: "Conheça nossas suítes",
    },
  },
  /**
   * Página Quem somos (07/12/2026, pedido do proprietário): a história da casa. A ideia é do proprietário: sofisticar uma praia de
   * grande potencial (Arpoeiras, pelo kitesurf), com exclusividade e elegância nos mínimos detalhes, e uma casa genuinamente cearense.
   * Texto novo, escrito a partir dessa ideia e das fotos reais; sem datas, nomes, números ou prêmios que o proprietário não informou.
   * Só os fatos já confirmados da casa aparecem (seis suítes, até 24 hóspedes, equipe incluída, kite point a 10 m).
   */
  aboutPage: {
    metadata: {
      title: "Quem Somos | Casa Praiamar, Praia de Arpoeiras, Acaraú – CE",
      description: "A história da Casa Praiamar: uma casa de praia sofisticada na Praia de Arpoeiras, em Acaraú (CE), nascida do encanto pelo mar, pelo kitesurf e pela cultura cearense.",
      imageAlt: "Casa Praiamar ao anoitecer, com a ala das suítes acesa e a piscina iluminada",
    },
    hero: { titleLines: ["Quem somos"], scroll: "Rolar para a próxima seção" },
    intro: {
      title: "Arpoeiras já tinha tudo. Faltava a casa.",
      paragraphs: [
        "O vento, o mar aberto, a luz de fim de tarde sobre a água. Arpoeiras, em Acaraú, sempre teve o que um grande destino exige. Faltava um lugar para ficar que estivesse à mesma altura. A Casa Praiamar é essa resposta: uma casa diante do mar, pensada com precisão e vivida sem pressa.",
        "Aqui, o requinte mora nos detalhes que ninguém precisa apontar. O resto é simples, como deve ser à beira-mar.",
      ],
      place: "Praia de Arpoeiras · Acaraú, Ceará",
      image: "aboutOrigin",
    },
    /**
     * layout "bleed": photo edge to edge with the title over it; "framed": wide photo inside the margins; "portrait": text beside one tall photo.
     * images: the photos beside the text (two landscape, 3:2, one under the other; the portrait chapter has one).
     */
    chapters: [
      {
        id: "destino",
        label: "O destino",
        title: "O vento chega primeiro.",
        paragraphs: [
          "Em Arpoeiras, o vento é rotina: uma brisa constante sobre um mar que se abre até onde a vista alcança. É o cenário em que o kitesurf se explica sozinho, com velas coloridas riscando o céu da tarde.",
          "Quem vem pelo esporte encontra o kite point a 10 metros da casa. Quem vem para descansar encontra o mesmo horizonte, visto da rede.",
        ],
        details: ["Brisa constante", "Mar aberto", "Kite point a 10 m"],
        layout: "bleed",
        cover: "aboutKite",
        images: ["aboutDeckSea", "aboutSeaPalms"],
      },
      {
        id: "a-casa-por-dentro",
        label: "A casa",
        title: "Luxo que fala baixo.",
        paragraphs: [
          "A Praiamar se constrói com poucos materiais e muito critério: madeira, fibra natural, cerâmica e pedra, sob uma luz quente que acompanha o fim do dia. Os ambientes se abrem para o jardim e para o mar, e a casa respira junto com eles.",
          "Não há excesso nem ostentação. Há o conforto de quem teve tudo pensado antes da chegada.",
          "São seis suítes climatizadas, piscina, deck, rooftop e cozinha gourmet, numa casa de frente para o mar.",
        ],
        layout: "framed",
        cover: "aboutFacade",
        images: ["aboutPergola", "cozinha3"],
      },
      {
        id: "identidade",
        label: "Nossa identidade",
        title: "Cearense até o último detalhe.",
        paragraphs: [
          "A Praiamar não imita outro lugar. Fala o sotaque do seu: a rede armada sob o pergolado, o barro das peças, a fibra das luminárias, o mar logo depois do jardim.",
          "A hospitalidade vem na mesma língua: calorosa, sem formalismo; atenta, sem invadir. Você chega e já é da casa.",
        ],
        highlight: "Refinar sem domesticar: a praia continua sendo praia.",
        layout: "portrait",
        images: ["deck6"],
      },
    ],
    /** One photo, one line, between the chapters. */
    statement: { image: "aboutStatement", title: "Lá fora, o vento. Aqui, a calma." },
    values: {
      title: "Em que acreditamos.",
      items: [
        { term: "O mar dita o ritmo", text: "Os dias seguem o vento e a luz. A casa só acompanha." },
        { term: "Beleza discreta", text: "Materiais naturais, luz quente e acabamento impecável. Uma sofisticação que se percebe sem se exibir." },
        { term: "Serviço que não aparece", text: "Cozinheira, camareira e segurança noturna incluídas. O grupo cuida de aproveitar; a casa cuida do resto." },
        { term: "Espaço para ficar junto", text: "Seis suítes climatizadas e lugar para até 24 hóspedes, feitas para famílias e amigos que preferem a mesma mesa." },
      ],
    },
    final: {
      title: "Sua estadia começa por aqui.",
      action: "Consultar estadia",
      environments: "Conheça os ambientes",
    },
  },
  /**
   * Página de experiências (08/12/2026, pedido do proprietário): o que a casa oferece para viver, não uma lista de serviços.
   * Quatro partes (abertura, um dia na casa, à mesa, estar juntos) e o convite final. Só fatos confirmados: ambientes reais,
   * equipe incluída, seis suítes iguais, até 24 hóspedes; alimentos e bebidas não incluídos. Sem roteiros, passeios ou serviços
   * que o proprietário não informou. A seção do mar e do kitesurf fica para depois (pedido do proprietário).
   */
  experiencesPage: {
    metadata: {
      title: "Experiências em Arpoeiras | Casa Praiamar, Acaraú – CE",
      description: "Dias sem pressa na Casa Praiamar, na Praia de Arpoeiras, Acaraú (CE): manhãs no deck, tardes na piscina, o pôr do sol no rooftop e a mesa reunida na cozinha gourmet.",
      imageAlt: "Rooftop da Casa Praiamar ao pôr do sol, com kites sobre o mar",
    },
    hero: { titleLines: ["Experiências"], scroll: "Rolar para a próxima seção" },
    /** 08/12/2026 (proprietário): sem sobretítulo; título em MAIÚSCULAS, na voz do hero. */
    intro: {
      title: "O luxo de não ter nada marcado.",
      paragraphs: [
        "Na Casa Praiamar, a experiência não vem em roteiro. Vem do mar logo depois do jardim, da brisa que não para e da mesa que reúne todo mundo no fim do dia.",
        "Cada um encontra o seu ritmo. A casa acompanha.",
      ],
    },
    /** Um dia na casa: quatro momentos, cada um com uma foto real do ambiente em que acontece. */
    day: {
      title: "Um dia na casa.",
      description: "Da primeira luz à última conversa, os espaços da Praiamar acompanham o dia.",
      moments: [
        {
          time: "Manhã",
          title: "O dia começa devagar.",
          text: "Sob o pergolado do deck, a rede e os sofás esperam os primeiros a acordar, com o mar logo depois do jardim.",
          image: "aboutPergola",
        },
        {
          time: "Tarde",
          title: "Sol, água e sombra.",
          text: "A piscina entre o jardim e as suítes, as espreguiçadeiras no gramado frente ao mar e os kites cruzando o horizonte de Arpoeiras.",
          image: "piscina3",
        },
        {
          time: "Fim de tarde",
          title: "O pôr do sol, do alto.",
          text: "No rooftop, o grupo se reúne para ver o dia terminar sobre o mar. Ninguém precisa combinar: todo mundo sobe.",
          image: "rooftop4",
        },
        {
          time: "Noite",
          title: "A casa se acende.",
          text: "Sob o pergolado, as luminárias de fibra se acendem, a rede balança devagar e a conversa não tem hora para acabar.",
          image: "experienceNight",
        },
      ],
    },
    table: {
      label: "À mesa",
      title: "A cozinha é o centro da casa.",
      paragraphs: [
        "Climatizada e aberta para o jardim, a cozinha gourmet é onde o grupo se encontra: na mesa longa de madeira, sob as luminárias de fibra natural, ou na sala integrada, sem se afastar de quem cozinha.",
        "A cozinheira está incluída na hospedagem. Vocês escolhem o que vai à mesa; ela cuida do preparo.",
        "Quando o dia pede ar livre, a mesa e a churrasqueira do deck esperam sob o pergolado.",
      ],
      details: ["Cozinha gourmet climatizada", "Cozinheira incluída", "Churrasqueira no deck"],
      note: "Alimentos e bebidas não estão incluídos na hospedagem.",
      images: ["cozinha9", "deck2"],
    },
    together: {
      label: "Estar juntos",
      title: "Espaço para todos, um canto para cada um.",
      paragraphs: [
        "Seis suítes iguais, climatizadas e com vista para o mar: ninguém fica com o quarto pior, e todos têm para onde se recolher.",
        "Os ambientes sociais se abrem para o jardim, e o grupo fica junto sem ficar apertado. Enquanto isso, a equipe cuida da casa: cozinheira, camareira e segurança noturna.",
      ],
      facts: [
        { value: "24", label: "Hóspedes na casa" },
        { value: "06", label: "Suítes iguais" },
      ],
      image: "vistaMar7",
    },
    final: {
      title: "Sua estadia começa por aqui.",
      action: "Consultar estadia",
      environments: "Conheça os ambientes",
    },
  },
  /**
   * Página de contato (10/12/2026, pedido do proprietário): no alto o título e uma frase à esquerda, os contatos em grade
   * e uma foto à direita, e os links Google e Instagram embaixo à esquerda; depois o mapa e as perguntas frequentes.
   * Telefone, endereço, Instagram e o perfil no Google vêm de lib/site.config.ts.
   */
  contactPage: {
    metadata: {
      title: "Contato e Reservas | Casa Praiamar, Acaraú – CE",
      description: "Fale com a Casa Praiamar e consulte datas para sua estadia na Praia de Arpoeiras, Acaraú (CE): WhatsApp, telefone, Instagram, endereço, mapa e perguntas frequentes.",
      imageAlt: "Deck sob o pergolado de madeira, com rede vermelha, sofá terracota e o mar ao fundo",
    },
    title: "Entre em contato",
    lead: "Fale com nossa equipe para consultar datas, condições e os detalhes da sua estadia.",
    details: {
      label: "Formas de contato",
      phone: "Telefone e WhatsApp",
      whatsapp: "Conversar no WhatsApp",
      instagram: "Instagram",
      address: "Endereço",
      /** País depois da cidade: vazio em português; nos outros idiomas ajuda quem vem de fora. */
      country: "",
      directions: "Como chegar",
      googleMaps: "Google Maps",
      waze: "Waze",
    },
    social: { label: "Encontre a Casa Praiamar", google: "Google", instagram: "Instagram" },
    image: "aboutPergola",
  },
  final: {
    title: "Os melhores momentos merecem um lugar especial.",
    paragraphs: ["Sua próxima boa lembrança pode começar aqui."],
    action: "Consulte sua estadia",
  },
  /**
   * Rodapé (08/12/2026, refeito a pedido do proprietário): símbolo da marca e a frase à esquerda, dois grupos
   * de links e o contato à direita, e o nome PRAIAMAR de ponta a ponta. Sem barra de assinatura.
   * No celular os grupos viram gavetas. Como chegar usa a posição confirmada (lib/location.ts).
   */
  footer: {
    symbolLabel: "Casa Praiamar — voltar ao início",
    navLabel: "Navegação do rodapé",
    statement: "O privilégio de viver sem pressa.",
    wordmark: "PRAIAMAR",
    groups: [
      {
        id: "casa",
        label: "A casa",
        links: [
          { label: "Quem somos", href: "/quem-somos" },
          { label: "Suítes", href: "/suites" },
          { label: "Ambientes", href: "/ambientes" },
          { label: "Experiências", href: "/experiencias" },
        ],
      },
      {
        id: "explore",
        label: "Explore",
        links: [
          { label: "Diferenciais", href: "/#diferenciais" },
          { label: "Kitesurfing", href: "/#kitesurfing" },
          { label: "Localização", href: "/#localizacao" },
          { label: "Perguntas frequentes", href: "/#informacoes" },
          { label: "Contato", href: "/contato" },
        ],
      },
    ],
    contact: {
      id: "contato",
      label: "Contato",
      place: ["Praia de Arpoeiras", "Acaraú, Ceará"],
      directions: "Como chegar",
      instagram: "Instagram",
      action: "Consultar estadia",
    },
    /**
     * Barra legal (19/12/2026, pedido do proprietário), abaixo de PRAIAMAR: direitos à esquerda (o ano muda sozinho),
     * os dois documentos no meio e o crédito de desenvolvimento à direita. No celular: links, crédito e direitos, nessa ordem.
     */
    legal: {
      label: "Informações legais",
      rights: "© {year} Casa Praiamar. Todos os direitos reservados.",
      links: [
        { label: "Política de privacidade", href: "/politica-de-privacidade" },
        { label: "Termos de uso", href: "/termos-de-uso" },
      ],
      credit: "Desenvolvido por",
    },
  },
  /** Política de Privacidade e Termos de Uso (19/12/2026): textos em lib/legal.ts, traduções em lib/i18n/content/legal.*.ts. */
  legal,
  privacyPage,
  termsPage,
} as const;

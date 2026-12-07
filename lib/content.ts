export const content = {
  metadata: {
    title: "Casa Praiamar | Casa de Praia de Luxo em Arpoeiras, Ceará",
    description: "Casa de praia para grupos na Praia de Arpoeiras, Acaraú (CE): seis suítes climatizadas, até 24 hóspedes e equipe incluída. Consulte a disponibilidade.",
  },
  navigation: [
    { label: "Quem somos", href: "/quem-somos" },
    { label: "Suítes", href: "/suites" },
    { label: "Ambientes", href: "/ambientes" },
    { label: "Localização", href: "/#localizacao" },
  ],
  /** Site menu (02/12/2026): MENU at the left of the header, logo in the centre, panel that opens from the corner. */
  menu: {
    open: "Menu",
    close: "Fechar",
    openLabel: "Abrir menu",
    closeLabel: "Fechar menu",
    panelLabel: "Menu do site",
    eyebrow: "PRAIA DE ARPOEIRAS · ACARAÚ, CE",
    primaryLabel: "Seções principais",
    primary: [
      { label: "Quem somos", href: "/quem-somos" },
      { label: "Suítes", href: "/suites" },
      { label: "Ambientes", href: "/ambientes" },
      { label: "Experiências", href: "/#experiencias" },
      { label: "Localização", href: "/#localizacao" },
    ],
    secondaryLabel: "Mais",
    secondary: [
      { label: "Diferenciais", href: "/#diferenciais" },
      { label: "Hospitalidade", href: "/#hospitalidade" },
      { label: "Perguntas frequentes", href: "/#informacoes" },
    ],
    reserve: "Reservar",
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
    description: "Entre o mar, a piscina e os espaços da casa, cada momento convida a desacelerar e aproveitar a companhia de quem importa.",
    action: "Conheça nossas experiências",
  },
  location: {
    title: "Onde você vai ficar",
    description: "Frente ao mar, na Praia de Arpoeiras, a Casa Praiamar fica onde a brisa constante faz do litoral cearense um destino para o kitesurf.",
    place: "Praia de Arpoeiras · Acaraú, Ceará",
    pointsLabel: "Pontos próximos",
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
  faq: {
    title: "Tudo o que você precisa saber antes de chegar.",
    action: "Falar com nossa equipe",
    items: [
      { question: "Qual é a capacidade da Casa Praiamar?", answer: "A casa tem capacidade máxima para 24 hóspedes e dispõe de seis suítes climatizadas." },
      { question: "A hospedagem inclui equipe?", answer: "Sim. Durante a estadia, estão incluídos os serviços de cozinheira, camareira e segurança noturna." },
      { question: "A casa fornece roupas de cama e banho?", answer: "Sim. As roupas de cama e banho são disponibilizadas, com trocas realizadas a cada três dias." },
      { question: "Alimentação e bebidas estão incluídas?", answer: "Não. Alimentos, bebidas e itens de higiene pessoal não estão incluídos na hospedagem." },
      { question: "Como consultar datas e condições de reserva?", answer: "Entre em contato com nossa equipe para verificar disponibilidade, condições e demais detalhes da sua estadia." },
    ],
  },
  /** Página de suítes (03/12/2026, pedido do proprietário): as seis suítes são iguais, por isso a página apresenta o padrão único. */
  suitesPage: {
    metadata: {
      title: "Suítes | Casa Praiamar, Praia de Arpoeiras (CE)",
      description: "Seis suítes climatizadas e padronizadas na Casa Praiamar, na Praia de Arpoeiras, Acaraú (CE): cama de casal, frigobar, Wi-Fi, Smart TV e vista para o mar.",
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
      eyebrow: "CASA PRAIAMAR",
      title: "Sua estadia começa por aqui.",
      text: "Fale com nossa equipe para consultar datas e condições.",
      action: "Consultar estadia",
      back: "Voltar para a casa",
    },
  },
  /**
   * Página de ambientes (04/12/2026, pedido do proprietário): os espaços compartilhados, um capítulo para cada,
   * na ordem pedida (piscina, cozinha gourmet, rooftop, deck, vista mar), e a galeria completa no fim.
   * Textos novos escritos a partir das fotos reais; os títulos de piscina, cozinha e rooftop vêm de CONTEUDO.md §4.
   */
  environmentsPage: {
    metadata: {
      title: "Ambientes | Casa Praiamar, Praia de Arpoeiras (CE)",
      description: "Piscina, cozinha gourmet climatizada, rooftop, deck e jardim frente ao mar: conheça os ambientes da Casa Praiamar, na Praia de Arpoeiras, Acaraú (CE).",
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
      eyebrow: "CASA PRAIAMAR",
      title: "Sua estadia começa por aqui.",
      text: "Fale com nossa equipe para consultar datas e condições.",
      action: "Consultar estadia",
      suites: "Conheça nossas suítes",
      back: "Voltar para a casa",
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
      title: "Quem somos | Casa Praiamar, Praia de Arpoeiras (CE)",
      description: "A história da Casa Praiamar: uma casa de praia sofisticada na Praia de Arpoeiras, em Acaraú (CE), nascida do encanto pelo mar, pelo kitesurf e pela cultura cearense.",
    },
    hero: { titleLines: ["Quem somos"], scroll: "Rolar para a próxima seção" },
    intro: {
      title: "Arpoeiras merecia um lugar à sua altura.",
      paragraphs: [
        "A Casa Praiamar nasceu de uma convicção: a Praia de Arpoeiras, em Acaraú, no litoral do Ceará, reúne tudo para ser um grande destino, e faltava um lugar à altura dela.",
        "Quisemos criar esse lugar. Uma casa de praia que une exclusividade e elegância nos mínimos detalhes, sem perder a simplicidade de quem vive de frente para o mar.",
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
        title: "Onde o vento desenha o horizonte.",
        paragraphs: [
          "Em Arpoeiras, a brisa é constante e o mar se abre largo. É esse cenário que faz da praia um território de grande potencial para o turismo e um convite natural ao kitesurf.",
          "Quem a descobre entende logo. Para quem pratica o esporte, é um paraíso a ser desbravado; para quem busca descanso, um horizonte onde olhar sem pressa.",
        ],
        details: ["Brisa constante", "Mar aberto", "Kite point a 10 m"],
        layout: "bleed",
        cover: "aboutKite",
        images: ["aboutDeckSea", "aboutSeaPalms"],
      },
      {
        id: "a-casa-por-dentro",
        label: "A casa",
        title: "Uma elegância que não precisa se anunciar.",
        paragraphs: [
          "Cada ambiente da Praiamar foi pensado com cuidado e contenção: madeira, fibra natural, cerâmica e pedra, luz quente, espaços abertos para o jardim e para o mar.",
          "Nada em excesso, nada por acaso. A exclusividade está no cuidado com cada detalhe; o luxo, na calma de estar em casa, de frente para o mar.",
        ],
        details: ["Seis suítes climatizadas", "Piscina, deck e rooftop", "Frente ao mar"],
        layout: "framed",
        cover: "aboutFacade",
        images: ["aboutPergola", "cozinha3"],
      },
      {
        id: "identidade",
        label: "Nossa identidade",
        title: "Do Ceará, sem tradução.",
        paragraphs: [
          "A Praiamar fala a língua do lugar onde nasceu. Está na rede armada sob o pergolado, nas peças de barro, nas luminárias de fibra, no mar que começa onde termina o jardim.",
          "É uma hospitalidade genuinamente cearense: calorosa sem ser formal, atenta sem ser invasiva, feita para que cada hóspede se sinta, desde a chegada, parte da casa.",
        ],
        highlight: "Sofisticar uma praia sem tirar dela o que a faz especial.",
        layout: "portrait",
        images: ["deck6"],
      },
    ],
    /** One photo, one line, between the chapters. */
    statement: { image: "aboutStatement", title: "Vir pelo vento. Ficar pela calma." },
    values: {
      title: "O que nos guia.",
      items: [
        { term: "Frente ao mar", text: "A praia começa onde o jardim termina, e é ela que dá o ritmo dos dias." },
        { term: "Elegância discreta", text: "Materiais naturais, luz quente e acabamento cuidadoso: sofisticação que se sente, sem se exibir." },
        { term: "Hospitalidade", text: "Cozinheira, camareira e segurança noturna incluídas, para que o grupo só precise aproveitar." },
        { term: "Para quem importa", text: "Seis suítes climatizadas e espaço para até 24 hóspedes reunirem família e amigos." },
      ],
    },
    final: {
      eyebrow: "CASA PRAIAMAR",
      title: "Sua estadia começa por aqui.",
      text: "Fale com nossa equipe para consultar datas e condições.",
      action: "Consultar estadia",
      environments: "Conheça os ambientes",
      back: "Voltar para a casa",
    },
  },
  final: {
    eyebrow: "SEU PRÓXIMO REFÚGIO À BEIRA-MAR",
    title: "Os melhores momentos merecem um lugar especial.",
    paragraphs: ["Sua próxima boa lembrança pode começar aqui."],
    action: "Consulte sua estadia",
  },
  footer: {
    brand: "CASA PRAIAMAR",
    statement: "O privilégio de viver sem pressa.",
    navigationLabel: "Navegue",
    destinationLabel: "Onde estamos",
    location: "Praia de Arpoeiras — Acaraú, Ceará",
    action: "Consultar estadia",
    wordmark: "PRAIAMAR",
    reserveLink: "Reservas",
    links: [
      { label: "Início", href: "/#topo" },
      { label: "Quem somos", href: "/quem-somos" },
      { label: "Suítes", href: "/suites" },
      { label: "Ambientes", href: "/ambientes" },
      { label: "Localização", href: "/#localizacao" },
    ],
  },
} as const;

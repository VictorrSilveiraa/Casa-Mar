/**
 * Política de Privacidade e Termos de Uso (19/12/2026, pedido do proprietário). Texto oficial em português; as traduções
 * ficam em lib/i18n/content/legal.en.ts, legal.es.ts e legal.fr.ts, com a mesma estrutura (o TypeScript recusa seção ou
 * item a mais ou a menos). Importados em lib/content.ts como `legal`, `privacyPage` e `termsPage`.
 *
 * Só descrevem o que o site realmente faz (verificado no código em 19/12/2026): sem cookies, sem armazenamento no navegador,
 * sem análise de audiência, sem formulários; hospedagem na Vercel, mapa do OpenFreeMap, rota pela Geoapify (via servidor),
 * contato por WhatsApp, telefone e Instagram. Se o site passar a coletar algo novo, atualize os dois textos e
 * `siteConfig.legal.updatedAt`.
 *
 * Corpo de cada seção: frases (parágrafos) e `{ items }` (listas). Um item pode ser frase ou `{ term, text }`.
 * As seções "controlador" e "contato" recebem, no componente, os dados de identificação e contato de lib/site.config.ts.
 */

/** Rótulos comuns às duas páginas e à barra legal do rodapé. */
export const legal = {
  overline: "Informações legais",
  updated: "Última atualização",
  toc: "Nesta página",
  summary: "Em resumo",
  related: "Leia também",
  identity: {
    label: "Identificação e contato",
    name: "Nome",
    document: "CNPJ",
    address: "Endereço",
    phone: "Telefone e WhatsApp",
    whatsapp: "Conversar no WhatsApp",
    email: "E-mail",
    instagram: "Instagram",
  },
} as const;

export const privacyPage = {
  metadata: {
    title: "Política de Privacidade | Casa Praiamar, Acaraú – CE",
    description: "Como a Casa Praiamar trata dados pessoais no site e no atendimento por WhatsApp, telefone e Instagram, de acordo com a Lei Geral de Proteção de Dados (LGPD).",
    imageAlt: "Espreguiçadeira trançada no gramado diante do mar, com coqueiros e kites no céu",
  },
  title: "Política de Privacidade",
  lead: "Como tratamos as informações de quem visita este site e de quem fala com a nossa equipe, com transparência e de acordo com a Lei Geral de Proteção de Dados Pessoais (Lei 13.709/2018).",
  summary: [
    "O site não usa cookies, ferramentas de análise de audiência nem publicidade.",
    "Não vendemos, alugamos nem cedemos dados pessoais.",
    "O que você nos envia por WhatsApp, telefone ou Instagram serve para responder ao seu contato e organizar a sua estadia.",
    "Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento.",
  ],
  sections: [
    {
      id: "controlador",
      title: "Quem é responsável pelos seus dados",
      body: [
        "Esta Política de Privacidade explica como a Casa Praiamar, casa de praia para hospedagem na Praia de Arpoeiras, em Acaraú (CE), trata dados pessoais neste site, em todos os seus idiomas, e nos canais de atendimento indicados nele.",
        "Para os fins da LGPD, a Casa Praiamar é a controladora desses dados, ou seja, quem decide por que e como eles são tratados. Os dados de identificação estão abaixo.",
      ],
    },
    {
      id: "abrangencia",
      title: "A quem esta política se aplica",
      body: [
        "Ela vale para todas as pessoas que visitam o site e para quem entra em contato com a Casa Praiamar pelos canais indicados nele: WhatsApp, telefone e Instagram.",
        "Ela não se aplica a sites e aplicativos de terceiros que podem ser abertos a partir do site, como Google Maps, Waze, WhatsApp e Instagram. Esses serviços têm políticas próprias, que recomendamos ler.",
      ],
    },
    {
      id: "dados",
      title: "Quais dados tratamos",
      body: [
        "Tratamos apenas o necessário para o site funcionar e para atender você:",
        {
          items: [
            { term: "Dados de navegação.", text: "Ao acessar o site, o servidor de hospedagem registra automaticamente informações técnicas, como endereço IP, data e hora do acesso, página solicitada, navegador e sistema operacional." },
            { term: "Busca de rota no mapa.", text: "Se você digitar um ponto de partida no mapa da localização, esse texto e as coordenadas do lugar escolhido são enviados ao nosso servidor e a um serviço de mapas para calcular o trajeto até a casa. Não guardamos essa informação nem a associamos a você." },
            { term: "Dados que você nos envia.", text: "Quando você fala com a nossa equipe, recebemos o que você decide compartilhar, como nome, número de telefone, nome de usuário, datas de interesse, número de hóspedes e o conteúdo das mensagens." },
            { term: "Dados da estadia.", text: "Se uma hospedagem for combinada, podemos pedir os dados necessários para formalizar a reserva e cumprir obrigações legais, como o nome completo e um documento de identificação dos hóspedes." },
          ],
        },
        "O site não tem formulários, cadastro, área de login nem pagamento on-line. Não pedimos dados pessoais sensíveis, como os de saúde, religião, origem racial ou biometria, e pedimos que você não os envie.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies e tecnologias semelhantes",
      body: [
        "O site não usa cookies, próprios ou de terceiros, e não grava informações no armazenamento do seu navegador. Também não usa ferramentas de análise de audiência, pixels de redes sociais nem anúncios.",
        "As fontes, as fotos e os demais arquivos do site são servidos pelo próprio site. O único recurso de terceiros carregado durante a navegação é o mapa da localização, explicado em \"Com quem compartilhamos\".",
        "Se um dia passarmos a usar cookies que não sejam estritamente necessários, esta política será atualizada antes, e pediremos o seu consentimento quando a lei exigir.",
      ],
    },
    {
      id: "finalidades",
      title: "Para que usamos os dados e com que base legal",
      body: [
        "Cada uso tem uma base legal prevista no artigo 7º da LGPD:",
        {
          items: [
            { term: "Fazer o site funcionar com segurança:", text: "entregar as páginas, prevenir abusos e ataques e corrigir falhas. Bases legais: legítimo interesse (art. 7º, IX) e cumprimento de obrigação legal (art. 7º, II)." },
            { term: "Calcular a rota até a casa:", text: "responder à busca que você mesmo fez no mapa. Base legal: legítimo interesse, em benefício do próprio visitante (art. 7º, IX)." },
            { term: "Responder ao seu contato:", text: "tirar dúvidas, informar datas e condições e preparar uma proposta de estadia. Base legal: procedimentos preliminares a um contrato, a seu pedido (art. 7º, V)." },
            { term: "Formalizar e realizar a hospedagem:", text: "confirmar a reserva, receber os hóspedes e prestar os serviços combinados. Bases legais: execução de contrato (art. 7º, V) e cumprimento de obrigação legal ou regulatória (art. 7º, II)." },
            { term: "Guardar registros e defender direitos:", text: "manter documentos fiscais, contratos e registros de acesso pelos prazos legais e usá-los, se necessário, em processos. Bases legais: cumprimento de obrigação legal (art. 7º, II) e exercício regular de direitos (art. 7º, VI)." },
          ],
        },
        "Não usamos os seus dados para decisões automatizadas, criação de perfis ou publicidade. Se um dia quisermos enviar novidades, isso só acontecerá com o seu consentimento, que poderá ser retirado a qualquer momento.",
      ],
    },
    {
      id: "compartilhamento",
      title: "Com quem compartilhamos",
      body: [
        "Não vendemos, alugamos nem cedemos dados pessoais. Eles só passam por terceiros quando isso é necessário para as finalidades acima, e sempre no mínimo necessário:",
        {
          items: [
            { term: "Hospedagem do site:", text: "Vercel Inc., que mantém os servidores e a rede de entrega do site e registra os dados de navegação." },
            { term: "Mapa da localização:", text: "OpenFreeMap, que entrega as imagens do mapa diretamente ao seu navegador e, por isso, recebe o seu endereço IP; e Geoapify, que calcula a rota a partir do ponto de partida digitado. A Geoapify recebe esse pedido do nosso servidor, não do seu navegador." },
            { term: "Canais de atendimento:", text: "WhatsApp e Instagram, da Meta Platforms, e a sua operadora de telefonia, quando você escolhe falar conosco por eles. O uso desses serviços segue os termos e as políticas de cada um." },
            { term: "Links externos:", text: "Google Maps, Waze, Instagram e o perfil da casa no Google só recebem dados seus quando você clica nos links e abre esses serviços." },
            { term: "Autoridades:", text: "órgãos públicos e o Poder Judiciário, quando houver obrigação legal ou ordem judicial, ou para a defesa de direitos da Casa Praiamar." },
          ],
        },
      ],
    },
    {
      id: "transferencia",
      title: "Transferência internacional",
      body: [
        "Alguns desses fornecedores mantêm servidores fora do Brasil, como nos Estados Unidos e na União Europeia. Nesses casos, a transferência acontece nas hipóteses do artigo 33 da LGPD, com fornecedores que adotam garantias de proteção de dados compatíveis com a lei brasileira.",
      ],
    },
    {
      id: "retencao",
      title: "Por quanto tempo guardamos",
      body: [
        {
          items: [
            { term: "Registros de acesso ao site:", text: "pelo prazo da política do provedor de hospedagem e, quando a lei exigir, por pelo menos seis meses, como prevê o Marco Civil da Internet (Lei 12.965/2014, art. 15)." },
            { term: "Busca de rota:", text: "não é armazenada pela Casa Praiamar; o pedido serve apenas para responder à busca." },
            { term: "Conversas de atendimento:", text: "pelo tempo necessário para atender o seu pedido e acompanhar a estadia. Você pode pedir a exclusão a qualquer momento." },
            { term: "Dados da hospedagem e documentos fiscais:", text: "pelos prazos exigidos pela legislação civil, fiscal e de defesa do consumidor." },
          ],
        },
        "Terminado o prazo, os dados são excluídos ou anonimizados, salvo quando a lei permitir guardá-los (art. 16 da LGPD).",
      ],
    },
    {
      id: "seguranca",
      title: "Como protegemos os dados",
      body: [
        "O site é servido apenas por conexão criptografada (HTTPS). As chaves de acesso a serviços externos ficam guardadas no servidor, fora do alcance do navegador, e o acesso aos canais de atendimento é restrito à equipe responsável.",
        "Nenhum sistema é totalmente imune a falhas. Se ocorrer um incidente de segurança que possa trazer risco ou dano relevante aos titulares, comunicaremos as pessoas afetadas e a Autoridade Nacional de Proteção de Dados (ANPD), como determina o artigo 48 da LGPD.",
      ],
    },
    {
      id: "direitos",
      title: "Seus direitos",
      body: [
        "A LGPD (art. 18) garante a você, a qualquer momento e sem custo:",
        {
          items: [
            "confirmação de que tratamos dados seus e acesso a eles;",
            "correção de dados incompletos, inexatos ou desatualizados;",
            "anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei;",
            "portabilidade dos dados a outro fornecedor, mediante pedido expresso;",
            "eliminação dos dados tratados com o seu consentimento;",
            "informação sobre com quem compartilhamos os seus dados;",
            "informação sobre a possibilidade de não dar consentimento e as consequências disso;",
            "revogação do consentimento;",
            "oposição a um tratamento feito em desacordo com a lei;",
            "revisão de decisões tomadas apenas por meios automatizados (não as usamos, mas o direito continua seu);",
            "reclamação à Autoridade Nacional de Proteção de Dados (ANPD).",
          ],
        },
        "Se você mora fora do Brasil, também atendemos pedidos baseados nas leis de proteção de dados do seu país, como o Regulamento Geral de Proteção de Dados da União Europeia (GDPR), naquilo em que forem aplicáveis.",
      ],
    },
    {
      id: "exercer",
      title: "Como exercer seus direitos",
      body: [
        "Envie o seu pedido pelos canais indicados em \"Contato\". Para proteger você, podemos pedir informações que confirmem a sua identidade antes de atender.",
        "Respondemos de imediato, de forma simplificada, sempre que possível. Se você pedir uma declaração completa, ela será enviada em até 15 dias, como prevê o artigo 19 da LGPD. Se não pudermos atender o pedido, explicaremos o motivo.",
        "Você também pode apresentar reclamação à ANPD pelo site gov.br/anpd.",
      ],
    },
    {
      id: "menores",
      title: "Crianças e adolescentes",
      body: [
        "O site é destinado a adultos, e consultas e reservas devem ser feitas por maiores de 18 anos. Dados de crianças e adolescentes que se hospedarem com os seus responsáveis serão tratados apenas quando necessários para a estadia ou exigidos por lei, sempre no seu melhor interesse, como determina o artigo 14 da LGPD.",
      ],
    },
    {
      id: "alteracoes",
      title: "Mudanças nesta política",
      body: [
        "Esta política pode ser atualizada para acompanhar mudanças no site, nos serviços ou na legislação. A data da última atualização fica sempre no alto desta página, e mudanças relevantes serão destacadas no site.",
      ],
    },
    {
      id: "contato",
      title: "Contato",
      body: [
        "Dúvidas, pedidos e reclamações sobre privacidade e proteção de dados podem ser enviados à Casa Praiamar pelos canais abaixo, que também são o canal de comunicação com os titulares previsto no artigo 41 da LGPD.",
      ],
    },
  ],
  related: { label: "Termos de Uso", href: "/termos-de-uso" },
} as const;

export const termsPage = {
  metadata: {
    title: "Termos de Uso | Casa Praiamar, Acaraú – CE",
    description: "Condições de uso do site da Casa Praiamar, na Praia de Arpoeiras, Acaraú (CE): consulta de estadia, canais oficiais, propriedade intelectual, responsabilidades e legislação aplicável.",
    imageAlt: "Espreguiçadeiras no gramado diante da fachada da Casa Praiamar",
  },
  title: "Termos de Uso",
  lead: "As regras para usar este site e as informações publicadas nele. Ao navegar, você declara que leu e concorda com estes termos.",
  summary: [
    "O site apresenta a Casa Praiamar e não faz reservas: toda estadia é combinada diretamente com a nossa equipe.",
    "Datas, valores e condições só valem depois de confirmados por escrito pela equipe.",
    "Textos, fotos e marca pertencem à Casa Praiamar e não podem ser usados sem autorização.",
    "Os seus direitos de consumidor continuam garantidos.",
  ],
  sections: [
    {
      id: "aceitacao",
      title: "Aceitação dos termos",
      body: [
        "Estes Termos de Uso regulam o acesso e o uso do site da Casa Praiamar, em todos os seus idiomas. Ao acessar ou usar o site, você concorda com estes termos e com a Política de Privacidade, que faz parte deles. Se não concordar, não utilize o site.",
        "A responsável pelo site é a Casa Praiamar, identificada em \"Contato\", ao final desta página.",
      ],
    },
    {
      id: "site",
      title: "O que é o site",
      body: [
        "O site apresenta a Casa Praiamar, casa de praia para hospedagem de grupos na Praia de Arpoeiras, em Acaraú (CE). Ele reúne informações sobre a casa, as suítes, os ambientes e a localização, e oferece atalhos para falar com a nossa equipe.",
        "O site não é uma plataforma de reservas: não mostra disponibilidade, não calcula preços, não recebe pagamentos e não confirma hospedagens.",
      ],
    },
    {
      id: "estadia",
      title: "Consulta e reserva de estadia",
      body: [
        {
          items: [
            "Os botões de reserva abrem uma conversa com a nossa equipe pelo WhatsApp. Enviar uma mensagem é uma consulta e não garante datas nem condições.",
            "Disponibilidade, valores, formas de pagamento, regras da casa, horários de entrada e saída e condições de cancelamento são informados pela equipe e só valem depois de confirmados por escrito, na conversa ou em contrato próprio.",
            "Se houver diferença entre as informações do site e as condições confirmadas para a sua estadia, valem as condições confirmadas.",
            "A capacidade máxima da casa é de 24 hóspedes, em 6 suítes.",
            "Alimentos, bebidas e itens de higiene pessoal não estão incluídos na hospedagem.",
          ],
        },
      ],
    },
    {
      id: "canais",
      title: "Canais oficiais e prevenção a golpes",
      body: [
        "A Casa Praiamar só negocia estadias pelos canais oficiais indicados neste site: o telefone e WhatsApp, o perfil no Instagram e o endereço casapraiamar.com.br.",
        "Desconfie de ofertas feitas por outros números, perfis, anúncios ou sites que usem o nome da casa. Em caso de dúvida, confirme com a nossa equipe pelos canais oficiais antes de fazer qualquer pagamento. A Casa Praiamar não responde por negociações feitas fora desses canais.",
      ],
    },
    {
      id: "informacoes",
      title: "Informações, fotos e funcionamento do site",
      body: [
        "Trabalhamos para manter as informações corretas e atualizadas. As fotos são da própria casa e mostram os ambientes como eles são, mas a decoração, os móveis, a vegetação e as condições do mar e do tempo podem variar ao longo do tempo e das estações.",
        "Distâncias, rotas e tempos de viagem mostrados no mapa são estimativas de serviços de terceiros e podem não refletir as condições reais das estradas.",
        "O site pode ficar indisponível por manutenção, falhas técnicas ou motivos alheios à nossa vontade, e o seu conteúdo pode mudar a qualquer momento.",
      ],
    },
    {
      id: "uso",
      title: "Uso permitido e condutas proibidas",
      body: [
        "Você pode navegar, ler e compartilhar os links do site livremente, para uso pessoal. Não é permitido:",
        {
          items: [
            "usar o site para fins ilegais, fraudulentos ou que violem direitos de terceiros;",
            "tentar acessar áreas restritas, os servidores ou as chaves de serviços do site, ou prejudicar o seu funcionamento, inclusive com programas maliciosos, ataques ou excesso de acessos automatizados;",
            "se passar pela Casa Praiamar ou por sua equipe, ou usar o nome, a marca ou as fotos da casa para oferecer hospedagem, vender pacotes ou receber pagamentos;",
            "copiar, reproduzir ou redistribuir o conteúdo do site para fins comerciais, como em anúncios em outras plataformas de hospedagem, sem autorização por escrito.",
          ],
        },
      ],
    },
    {
      id: "propriedade",
      title: "Propriedade intelectual",
      body: [
        "O nome e a marca Casa Praiamar, o logotipo, o símbolo, os textos, as fotografias, o projeto gráfico e a organização do site pertencem à Casa Praiamar ou são usados com autorização dos seus titulares, e são protegidos pela legislação de direitos autorais (Lei 9.610/1998) e de propriedade industrial (Lei 9.279/1996).",
        "Estes termos não transferem nem licenciam esses direitos a você. Para usar qualquer conteúdo do site, peça autorização pelos canais em \"Contato\". Citações curtas, com crédito e link para a página de origem, são bem-vindas.",
        "Nomes e marcas de terceiros citados no site, como WhatsApp, Instagram, Google Maps e Waze, pertencem aos seus titulares.",
      ],
    },
    {
      id: "terceiros",
      title: "Links e serviços de terceiros",
      body: [
        "O site tem links e recursos de serviços de terceiros, como WhatsApp, Instagram, Google Maps, Waze, o perfil da casa no Google e o mapa da localização. Esses serviços têm termos e políticas próprios, e a Casa Praiamar não controla nem responde pelo seu conteúdo, pela sua disponibilidade ou pela forma como tratam dados.",
      ],
    },
    {
      id: "responsabilidade",
      title: "Limitação de responsabilidade",
      body: [
        "Na medida permitida pela lei, a Casa Praiamar não responde por:",
        {
          items: [
            "interrupções, lentidão ou erros do site causados por falhas técnicas, manutenção, provedores de internet ou fatos fora do nosso controle;",
            "danos causados por programas maliciosos obtidos em sites de terceiros acessados a partir do site;",
            "decisões tomadas apenas com base nas informações do site, sem a confirmação da nossa equipe;",
            "ofertas, cobranças ou conteúdos de pessoas, perfis ou sites que usem indevidamente o nome da Casa Praiamar.",
          ],
        },
        "Nada nestes termos limita os direitos garantidos ao consumidor pelo Código de Defesa do Consumidor (Lei 8.078/1990), nem afasta a responsabilidade da Casa Praiamar nos casos em que a lei não permite limitá-la.",
      ],
    },
    {
      id: "privacidade",
      title: "Privacidade",
      body: [
        "O tratamento de dados pessoais no site e no atendimento está descrito na Política de Privacidade, que faz parte destes termos.",
      ],
    },
    {
      id: "alteracoes",
      title: "Alterações dos termos",
      body: [
        "Podemos atualizar estes termos para acompanhar mudanças no site, nos serviços ou na legislação. A versão em vigor é sempre a publicada nesta página, com a data da última atualização no alto. Continuar usando o site depois de uma alteração significa concordar com a nova versão.",
        "Estadias já confirmadas seguem as condições acertadas no momento da confirmação.",
      ],
    },
    {
      id: "gerais",
      title: "Disposições gerais",
      body: [
        {
          items: [
            "Se alguma disposição destes termos for considerada inválida, as demais continuam valendo.",
            "Deixar de exigir o cumprimento de qualquer disposição não significa renunciar a ela.",
            "Estes termos e a Política de Privacidade estão disponíveis em português, inglês, espanhol e francês. Se houver divergência entre as versões, prevalece a versão em português.",
          ],
        },
      ],
    },
    {
      id: "lei",
      title: "Legislação e foro",
      body: [
        "Estes termos são regidos pelas leis da República Federativa do Brasil, em especial o Código de Defesa do Consumidor (Lei 8.078/1990), o Marco Civil da Internet (Lei 12.965/2014) e a Lei Geral de Proteção de Dados (Lei 13.709/2018).",
        "Antes de recorrer à Justiça, pedimos que você fale com a nossa equipe: a maior parte das questões se resolve com uma conversa. Não havendo acordo, fica eleito o foro da comarca de Acaraú (CE), ressalvado o direito do consumidor de propor a ação no foro do seu domicílio.",
      ],
    },
    {
      id: "contato",
      title: "Contato",
      body: [
        "Dúvidas sobre estes termos podem ser enviadas à Casa Praiamar pelos canais abaixo.",
      ],
    },
  ],
  related: { label: "Política de Privacidade", href: "/politica-de-privacidade" },
} as const;

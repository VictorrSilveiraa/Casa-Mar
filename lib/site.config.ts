export const siteConfig = {
  name: "Casa Praiamar",
  /** WhatsApp da casa (confirmado pelo proprietário em 10/12/2026): o mesmo número do telefone, só dígitos com DDI. */
  whatsappNumber: "5585985128209",
  /** Instagram da casa (confirmado pelo proprietário em 10/12/2026). */
  instagramHandle: "casa.praiamar",
  /** Domínio da casa (registrado no Registro.br, informado pelo proprietário em 15/12/2026). Sem barra no fim. */
  siteUrl: "https://casapraiamar.com.br",
  /** Exact position of the house (confirmed by the owner, 26/11/2026). Feeds the map and every route link. */
  coordinates: { latitude: -2.830807950800169, longitude: -40.0895461188842 },
  /** Telefone, endereço e perfil no Google (informados pelo proprietário em 10/12/2026, página /contato). */
  /** international: como o número aparece nas páginas em inglês, espanhol e francês (11/12/2026). */
  phone: { display: "(85) 98512-8209", international: "+55 85 98512-8209", e164: "+5585985128209" },
  address: { street: "Av. Central da Praia de Arpoeiras", locality: "Acaraú, Ceará" },
  googleProfileUrl: "https://share.google/fRLJz8rDYVFla7LPF",
  /**
   * Retorno depois de muito tempo (15/12/2026, pedido do proprietário): se a aba ficou escondida
   * por mais que estes minutos, ao voltar a página recarrega do topo, com a tela de abertura.
   */
  idleRefreshMinutes: 30,
  /**
   * IndexNow (15/12/2026, pedido do proprietário): chave pública que avisa Bing, Yandex e outros buscadores quando o site
   * muda. Não é segredo: o arquivo public/<chave>.txt prova que o domínio é nosso. Usada por scripts/indexnow.mjs.
   */
  indexNowKey: "60468dc7fe36e8c0b869e5e7c306f73d",
  /**
   * Política de Privacidade e Termos de Uso (19/12/2026). updatedAt: data da última revisão dos dois textos (lib/legal.ts),
   * mostrada no alto das páginas. document (CNPJ, só números ou formatado) e email aparecem na identificação quando
   * preenchidos; vazios, ficam de fora (nunca inventar).
   */
  legal: { updatedAt: "2026-12-19", document: "", email: "" },
  /**
   * Crédito no rodapé (19/12/2026, pedido do proprietário). Com whatsappNumber (só dígitos, com DDI), "Desenvolvido por Køben"
   * abre o WhatsApp do desenvolvedor com a mensagem já escrita (em português: é para o desenvolvedor, não para o hóspede).
   * Vazio: o crédito fica sem link.
   */
  developer: {
    name: "Køben",
    logo: "/brand/koben.svg",
    logoWidth: 713,
    logoHeight: 162,
    whatsappNumber: "5588996093878",
    message: "Olá! Vi o site da Casa Praiamar, me interessei e quero um site também.",
  },
} as const;

export type ImageKey = keyof typeof images;

export const images = {
  // Hero (02/12/2026): real golden-hour photo of the house; the original "Nova Hero PC.jpg" stays untouched at the project root.
  heroDesktop: { source: "assets/hero/casa-praiamar-hero-entardecer.jpg", slug: "hero-entardecer", width: 2880, height: 1920, alt: "Casa Praiamar ao entardecer, com espreguiçadeiras no gramado, coqueiros e o sol se pondo ao fundo", desktop: "50% 62%", mobile: "50% 62%" },
  heroMobile: { source: "assets/hero/casa-praiamar-hero-entardecer-mobile.jpg", slug: "hero-entardecer-mobile", width: 1200, height: 2000, alt: "Casa Praiamar ao entardecer, com espreguiçadeiras no gramado e folhas de coqueiro no alto", desktop: "50% 55%", mobile: "50% 55%" },
  finalGarden: { source: "assets/final/casa-praiamar-jardim-espreguicadeiras.jpg", slug: "final-jardim-espreguicadeiras", width: 4096, height: 2730, alt: "Espreguiçadeiras no gramado diante da fachada da Casa Praiamar", desktop: "50% 58%", mobile: "50% 54%" },
  kitchen: { source: "Imagem do ChatGPT 12 de out. de 2026, 13_47_25-1.png", slug: "cozinha-gourmet", width: 1448, height: 1086, alt: "Mesa de madeira e cadeiras diante da cozinha gourmet climatizada", desktop: "50% 48%", mobile: "50% 48%" },
  social: { source: "Imagem do ChatGPT 12 de out. de 2026, 13_47_31-2.png", slug: "ambiente-social", width: 1448, height: 1086, alt: "Ambiente social coberto com rede, sofá e mesa, aberto para o mar", desktop: "53% 50%", mobile: "59% 50%" },
  garden: { source: "Imagem do ChatGPT 12 de out. de 2026, 13_47_33-3.png", slug: "jardim", width: 1448, height: 1086, alt: "Espreguiçadeiras no jardim diante da fachada da Casa Praiamar", desktop: "51% 55%", mobile: "52% 54%" },
  poolNight: { source: "Imagem do ChatGPT 12 de out. de 2026, 13_47_46-2.png", slug: "piscina-noite", width: 1629, height: 965, alt: "Piscina iluminada à noite com a fachada e ambientes sociais ao redor", desktop: "50% 62%", mobile: "52% 61%" },
  poolSide: { source: "Imagem do ChatGPT 12 de out. de 2026, 13_47_44-1.png", slug: "piscina-lateral", width: 1629, height: 965, alt: "Piscina iluminada à noite vista ao lado das espreguiçadeiras", desktop: "55% 60%", mobile: "63% 57%" },
  poolDay: { source: "Imagem do ChatGPT 12 de out. de 2026, 13_47_58-1.png", slug: "piscina-dia", width: 1629, height: 965, alt: "Piscina durante o dia com vegetação e fachada da casa", desktop: "56% 51%", mobile: "65% 50%" },
  dusk: { source: "Imagem do ChatGPT 12 de out. de 2026, 13_48_02-3.png", slug: "patio-entardecer", width: 1629, height: 965, alt: "Pátio com piscina e fachada da casa sob céu de fim de tarde", desktop: "53% 50%", mobile: "58% 53%" },
  socialPortrait: { source: "SnapInsta.to_844417434_18629952292046998_5549541857437428914_n.jpg", slug: "rede-social", width: 1080, height: 1919, alt: "Rede vermelha em ambiente social coberto por madeira", desktop: "54% 52%", mobile: "51% 49%" },
  lawnPortrait: { source: "SnapInsta.to_845902731_18629952928046998_4620714375917682651_n.jpg", slug: "gramado-entardecer", width: 1080, height: 1919, alt: "Espreguiçadeiras no gramado ao lado da casa ao entardecer", desktop: "53% 56%", mobile: "52% 54%" },
  featuresPortrait: { source: "assets/features/casa-praiamar-jardim-entardecer.jpg", slug: "casa-jardim-entardecer", width: 1080, height: 1919, alt: "Fachada da Casa Praiamar ao entardecer, vista entre as plantas do jardim", desktop: "50% 56%", mobile: "50% 56%" },
  environmentPool: { source: "assets/environments/casa-praiamar-piscina-noite.jpg", slug: "ambiente-piscina-noite", width: 4096, height: 2730, alt: "Piscina iluminada à noite diante da fachada da Casa Praiamar", desktop: "50% 56%", mobile: "50% 56%" },
  environmentKitchen: { source: "assets/environments/casa-praiamar-cozinha-gourmet.jpg", slug: "ambiente-cozinha-gourmet", width: 4095, height: 2730, alt: "Cozinha gourmet com mesa de madeira, cadeiras e luminárias de fibras naturais", desktop: "50% 50%", mobile: "50% 50%" },
  environmentTerrace: { source: "assets/environments/casa-praiamar-terraco-rede.jpg", slug: "ambiente-terraco-rede", width: 3072, height: 4096, alt: "Rede no terraço da Casa Praiamar com vista para o mar e coqueiros", desktop: "50% 50%", mobile: "50% 50%" },
  // Suítes (03/12/2026): fotos reais da casa (originais LARI-*.jpg intactos na raiz); cópias de 2400 px em assets/suites. Ordem: visão geral, rede, porta de vidro, detalhe vertical, bancada.
  suiteBed: { source: "assets/suites/casa-praiamar-suite-cama.jpg", slug: "suite-cama", width: 2400, height: 1600, alt: "Suíte com cama, cabeceira em ripas de madeira, arandelas acesas e ar-condicionado", desktop: "56% 55%", mobile: "58% 55%" },
  suiteHammock: { source: "assets/suites/casa-praiamar-suite-rede.jpg", slug: "suite-rede", width: 2400, height: 1600, alt: "Suíte à meia-luz com porta de vidro aberta para uma área externa com rede e jardim", desktop: "47% 50%", mobile: "46% 50%" },
  suiteGlassDoor: { source: "assets/suites/casa-praiamar-suite-porta-vidro.jpg", slug: "suite-porta-vidro", width: 2400, height: 1600, alt: "Suíte com bancada de concreto, fotografia em preto e branco e porta de vidro com cortinas", desktop: "60% 50%", mobile: "66% 50%" },
  suiteArtwork: { source: "assets/suites/casa-praiamar-suite-quadro.jpg", slug: "suite-quadro", width: 1600, height: 2400, alt: "Detalhe da suíte: fotografia emoldurada e luminária de madeira sobre a bancada de concreto", desktop: "50% 56%", mobile: "50% 56%" },
  suiteDesk: { source: "assets/suites/casa-praiamar-suite-bancada.jpg", slug: "suite-bancada", width: 2400, height: 1600, alt: "Bancada de concreto com frigobar, fotografia em preto e branco e porta de madeira entreaberta", desktop: "58% 55%", mobile: "62% 55%" },
} as const;

export const imageWidths = (width: number) => [...new Set([640, 960, 1440, 1920, width].filter((size) => size <= width))].sort((a, b) => a - b);
export const imageUrl = (key: ImageKey, width: number, format: "avif" | "webp") => `/media/${images[key].slug}-${width}.${format}`;
export const imageSrcSet = (key: ImageKey, format: "avif" | "webp") => imageWidths(images[key].width).map((width) => `${imageUrl(key, width, format)} ${width}w`).join(", ");

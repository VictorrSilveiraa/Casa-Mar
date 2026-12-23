import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/lib/site.config";
import { localeMeta, locales } from "@/lib/i18n/config";
import { clientCopy } from "@/lib/i18n/dictionaries";
import { shareImage, siteOrigin } from "@/lib/i18n/metadata";
import { getI18n } from "@/lib/i18n/server";
import { I18nProvider } from "@/components/I18nProvider";
import { IdleRefresh } from "@/components/IdleRefresh";
import { Loader } from "@/components/Loader";
import { MotionController } from "@/components/MotionController";
import { SmoothScroll } from "@/components/SmoothScroll";
import "../globals.css";
import "../motion.css";
import "../interaction.css";

/**
 * Runs before first paint: enables motion styles (html.js), skips the opening on back/forward
 * navigation, and drops motion entirely if the app never boots (failsafe).
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="back_forward")d.dataset.intro="done";}catch(e){}setTimeout(function(){if(!d.dataset.motion){d.classList.remove("js");d.dataset.intro="done";}},6000);})();`;

const urbanist300 = localFont({ src: "../fonts/urbanist-latin-300.woff2", weight: "300", display: "swap", preload: false, variable: "--urbanist-300" });
const urbanist400 = localFont({ src: "../fonts/urbanist-latin-400.woff2", weight: "400", display: "swap", preload: true, variable: "--urbanist-400" });
const urbanist500 = localFont({ src: "../fonts/urbanist-latin-500.woff2", weight: "500", display: "swap", preload: false, variable: "--urbanist-500" });
/** Urbanist 600: só nos contatos da página /contato (pedido do proprietário, 10/12/2026). */
const urbanist600 = localFont({ src: "../fonts/urbanist-latin-600.woff2", weight: "600", display: "swap", preload: false, variable: "--urbanist-600" });
const newsreader300 = localFont({ src: "../fonts/newsreader-latin-300.woff2", weight: "300", display: "swap", preload: true, variable: "--newsreader-300" });
const newsreader400 = localFont({ src: "../fonts/newsreader-latin-400.woff2", weight: "400", display: "swap", preload: false, variable: "--newsreader-400" });

/** Every language is generated at build time; proxy.ts maps the visible addresses onto these folders. */
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, content } = await getI18n();
  const image = shareImage("home", content.metadata.imageAlt);
  return {
    metadataBase: new URL(siteOrigin),
    title: content.metadata.title,
    description: content.metadata.description,
    applicationName: siteConfig.name,
    appleWebApp: { title: siteConfig.name },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    category: "travel",
    /** Localização da casa para buscadores (15/12/2026): estado, cidade e coordenadas confirmadas em site.config.ts. */
    other: {
      "geo.region": "BR-CE",
      "geo.placename": "Acaraú, Ceará",
      "geo.position": `${siteConfig.coordinates.latitude};${siteConfig.coordinates.longitude}`,
      ICBM: `${siteConfig.coordinates.latitude}, ${siteConfig.coordinates.longitude}`,
    },
    openGraph: {
      type: "website",
      locale: localeMeta[locale].ogLocale,
      siteName: siteConfig.name,
      title: content.metadata.title,
      description: content.metadata.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: content.metadata.title, description: content.metadata.description, images: [{ url: image.url, alt: image.alt }] },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { locale, content, alts } = await getI18n();
  return (
    <html lang={localeMeta[locale].htmlLang} suppressHydrationWarning className={`${urbanist300.variable} ${urbanist400.variable} ${urbanist500.variable} ${urbanist600.variable} ${newsreader300.variable} ${newsreader400.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <I18nProvider value={{ locale, copy: clientCopy(content), alts, year: new Date().getFullYear() }}>
          <Loader />{children}<MotionController /><SmoothScroll /><IdleRefresh />
        </I18nProvider>
      </body>
    </html>
  );
}

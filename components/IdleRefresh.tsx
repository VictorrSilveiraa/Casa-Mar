"use client";

import { useEffect } from "react";
import { pathFor, parsePath } from "@/lib/i18n/routes";
import { siteConfig } from "@/lib/site.config";

/**
 * Volta depois de muito tempo (15/12/2026, pedido do proprietário): uma aba esquecida aberta no computador
 * ou no celular pode voltar "parada" (imagens descarregadas, mapa sem resposta). Se a aba ficou escondida por
 * mais de `siteConfig.idleRefreshMinutes`, ao voltar o site recarrega na página inicial (no idioma em que a pessoa
 * estava: /, /en, /es, /fr), do topo, e a tela de abertura toca de novo (15/12/2026, pedido do proprietário).
 * Mede o tempo pelo relógio (Date.now), que segue andando com o aparelho em repouso. Renders nothing.
 */
export function IdleRefresh() {
  useEffect(() => {
    const limit = siteConfig.idleRefreshMinutes * 60_000;
    let hiddenAt: number | null = null;
    let reloading = false;

    const leave = () => {
      if (hiddenAt === null) hiddenAt = Date.now();
    };

    const come = () => {
      if (hiddenAt === null || reloading) return;
      const away = Date.now() - hiddenAt;
      hiddenAt = null;
      if (away < limit) return;
      reloading = true;
      // Começa do topo da página inicial: sem restaurar a rolagem nem pular para uma âncora (#ambientes).
      window.history.scrollRestoration = "manual";
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      window.location.replace(pathFor(parsePath(window.location.pathname).locale, "home"));
    };

    const onVisibility = () => (document.visibilityState === "hidden" ? leave() : come());
    // Voltar pelo botão "voltar" (cache de páginas): a página reaparece sem recarregar.
    const onPageShow = (event: PageTransitionEvent) => { if (event.persisted) come(); };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", leave);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);
  return null;
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { useConsent } from "@/components/common/consent";
import { GA_ID, track } from "@/lib/analytics";

const DOMINIS = ["altitudigital.com", "www.altitudigital.com"];

/** Navegadors de l'equip: han entrat al panell privat. Les seves visites surten marcades com a internes. */
const INTERN = "altitud-equip";
const esIntern = () => {
  try {
    return localStorage.getItem(INTERN) === "1";
  } catch {
    return false;
  }
};

/** Contactes que no passen pel formulari */
const metode = (href: string) =>
  href.startsWith("https://wa.me/") ? "whatsapp"
  : href.startsWith("tel:") ? "telefon"
  : href.startsWith("mailto:") ? "correu"
  : href.startsWith("https://calendar.app.google/") ? "reunio"
  : null;

const esborraGaletes = () => {
  for (const c of document.cookie.split(";")) {
    const nom = c.split("=")[0].trim();
    if (!/^_ga(_|$)/.test(nom)) continue;
    for (const domini of ["", "; domain=.altitudigital.com"]) {
      document.cookie = `${nom}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${domini}`;
    }
  }
};

/** Google Analytics: només es carrega si el visitant ho accepta, al domini real i mai al panell privat */
export const Analytics = () => {
  const { choice, hydrated } = useConsent();
  const ruta = usePathname() ?? "/";
  const acceptat = choice?.analytics === true;
  const actiu = acceptat && !/^\/panell(\/|$)/.test(ruta);

  useEffect(() => {
    if (!/^\/panell(\/|$)/.test(ruta) || /^\/panell\/(entrar|invitacio|configura)/.test(ruta)) return;
    try {
      localStorage.setItem(INTERN, "1");
    } catch {}
  }, [ruta]);

  useEffect(() => {
    if (!hydrated || !DOMINIS.includes(window.location.hostname)) return;
    const w = window as unknown as Record<string, unknown>;
    w[`ga-disable-${GA_ID}`] = !actiu;
    if (!acceptat) esborraGaletes();
    if (!actiu || window.gtag) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // gtag.js espera l'objecte «arguments», no un array
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 60 * 60 * 24 * 390,
      // El filtre de trànsit intern d'Analytics exclou aquestes visites
      ...(esIntern() && { traffic_type: "internal" }),
    });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
  }, [hydrated, acceptat, actiu]);

  useEffect(() => {
    if (!actiu) return;
    const clic = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      const m = a && metode(a.href);
      if (m) track("contact_click", { method: m });
    };
    document.addEventListener("click", clic);
    return () => document.removeEventListener("click", clic);
  }, [actiu]);

  return null;
};

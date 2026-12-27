"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";

/** Preus del pla Complet (services.ts): 4.900 € fins a 25 habitatges i 100 € per cada un de més */
const cost = (n: number) => 4900 + Math.max(0, n - 25) * 100;

export const Calculadora = () => {
  const { t, lang } = useI18n();
  const [n, setN] = useState(16);
  const [preu, setPreu] = useState(400000);
  const [tipus, setTipus] = useState(5);
  const eur = (v: number) => `${new Intl.NumberFormat(lang, { maximumFractionDigits: 0, useGrouping: "always" } as Intl.NumberFormatOptions).format(v)} €`;
  const num = (v: number, d: number) => new Intl.NumberFormat(lang, { maximumFractionDigits: d }).format(v);
  const total = n * preu, c = cost(n), mes = (preu * tipus) / 100 / 12;
  const camps = [
    { k: "Habitatges per vendre", v: n, set: setN, min: 4, max: 80, step: 1, txt: String(n) },
    { k: "Preu mitjà d'un pis", v: preu, set: setPreu, min: 150000, max: 1500000, step: 10000, txt: eur(preu) },
    { k: "Interès del teu finançament", v: tipus, set: setTipus, min: 1, max: 12, step: 0.25, txt: `${num(tipus, 2)} %` },
  ];
  return (
    <section aria-labelledby="calc-title" className="bg-[#eef2ff]">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:px-10 md:py-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="calc-title" className="text-[2.25rem] font-light leading-[1.06] tracking-tight md:text-5xl">{t("Fes els números amb la teva promoció.")}</h2>
          <div className="mt-10 flex flex-col gap-8">
            {camps.map((f) => (
              <label key={f.k} className="block">
                <span className="flex items-baseline justify-between gap-4 text-xl">
                  {t(f.k)} <strong className="font-semibold tabular-nums">{f.txt}</strong>
                </span>
                <input type="range" min={f.min} max={f.max} step={f.step} value={f.v} onChange={(e) => f.set(+e.target.value)} className="maqueta-hora maqueta-hora--clar mt-3 h-8 w-full cursor-pointer" />
              </label>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="flex flex-col rounded-[2rem] bg-[#0b1424] p-8 text-white md:p-10">
          <p className="text-xl text-white/80">{t("Has de vendre")}</p>
          <p className="text-4xl font-light tracking-tight md:text-5xl">{eur(total)}</p>
          <p className="mt-8 text-xl text-white/80">{t("La maqueta, amb el pla Complet, és el")}</p>
          <p className="text-6xl font-light tracking-tight text-accent-lime md:text-7xl">{num((c / total) * 100, 2)} %</p>
          <p className="mt-2 text-xl text-white/80">{eur(c)}, {t("és a dir")} {eur(c / n)} {t("per pis")}</p>
          <p className="mt-8 border-t border-white/15 pt-8 text-xl leading-relaxed">
            {t("Un sol pis sense vendre et costa uns")} <strong className="text-accent-lime">{eur(mes)}</strong> {t("cada mes en interessos. La maqueta val el mateix que")} <strong className="text-accent-lime">{num((c / mes) * 30, 0)} {t("dies")}</strong> {t("d'aquest pis aturat.")}
          </p>
          <p className="mt-6 text-base text-white/70">{t("Càlcul orientatiu: interessos sobre el preu de venda sencer. Sense IGI ni quota mensual.")}</p>
        </div>
      </div>
    </section>
  );
};

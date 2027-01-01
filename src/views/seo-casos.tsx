"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { logoDe } from "@/data/mocks/project-logos";
import { projectHref } from "@/data/mocks/projects";
import { DATA_POSICIONS, posicions, type Posicions } from "@/data/posicions";

const Lupa = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0 fill-none stroke-current" strokeWidth="2">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

/** Llista de cerques on el client surt primer */
export const LlistaPosicions = ({ p }: { p: Posicions }) => (
  <ul className="divide-y divide-black/[0.07]">
    {p.cerques.map((q) => (
      <li key={q} className="flex items-center gap-3 py-3 text-[15px]">
        <span className="text-black/35"><Lupa /></span>
        <span className="min-w-0 flex-1">{q}</span>
        <span className="grid size-7 shrink-0 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: p.color }}>1</span>
      </li>
    ))}
  </ul>
);

export const NotaPosicions = ({ className = "" }: { className?: string }) => {
  const { t } = useI18n();
  return (
    <p className={`text-sm leading-relaxed text-black/55 ${className}`}>
      {t("Primer resultat web de Google, sense comptar el mapa ni els anuncis. Comprovat a Andorra el")} {t(DATA_POSICIONS)}. {t("Les posicions canvien amb el temps.")}
    </p>
  );
};

/** Clients que surten primers a Google (filtre SEO de projectes i servei de SEO) */
export const SeoCasos = () => {
  const { t } = useI18n();
  return (
    <div>
      <div className="grid items-start gap-5 md:grid-cols-2 lg:gap-6">
        {posicions.map((p) => (
          <article key={p.slug} className="flex h-full flex-col rounded-[28px] bg-[#eceef2] p-6 md:p-7">
            <div className="flex items-center gap-4">
              <span className="flex h-14 min-w-14 max-w-[7.5rem] shrink-0 items-center justify-center rounded-2xl bg-white px-2.5 py-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logoDe(p.slug)} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
              </span>
              <div>
                <h3 className="text-[1.3rem] leading-tight tracking-tight">{p.nom}</h3>
                <p className="mt-1 text-sm text-black/55">{t("Primer en")} {p.cerques.length} {t("cerques")}</p>
              </div>
            </div>
            <div className="mt-6 rounded-2xl bg-white px-5 py-2"><LlistaPosicions p={p} /></div>
            <p className="mt-5 text-[15px] leading-relaxed text-black/65">{t(p.feina)}{p.extra ? ` ${t(p.extra)}` : ""}</p>
            <Link href={projectHref(p.slug)} className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-medium underline decoration-black/25 underline-offset-4 hover:decoration-black">
              {t("Veure el projecte")} <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
      <NotaPosicions className="mt-6 max-w-2xl" />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Informe de mostra                                                    */
/* ------------------------------------------------------------------ */

const PARTS = [
  { titol: "On surts avui", text: "Les cerques que t'interessen, la posició i què vol dir cadascuna, sense tecnicismes." },
  { titol: "Què hem fet", text: "La feina del període, punt per punt, perquè sàpigues què has pagat." },
  { titol: "Què falta", text: "També el que encara no funciona. Si una cerca és lluny, t'ho diem." },
  { titol: "En què ens pots ajudar", text: "Dues o tres coses que només pots fer tu, com demanar ressenyes." },
];

const Full = () => {
  const { t } = useI18n();
  const xifres = [["48", "pàgines dins de Google"], ["1.240", "aparicions"], ["96", "clics"], ["8,4", "posició mitjana"]];
  const files: [string, string, string][] = [
    ["el teu nom", "1", "Qui et busca, et troba."],
    ["el teu servei + andorra", "6", "Primera pàgina."],
    ["el teu servei + preu", "23", "Encara lluny: és feina pendent."],
  ];
  return (
    <figure className="mx-auto w-full max-w-[32rem]">
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-35px_rgb(11_20_36/0.5)] ring-1 ring-black/5">
        <div className="bg-[#0b1424] px-6 pb-7 pt-6 text-white sm:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/altitud/logo-horizontal.png" alt="Altitud Digital" width={124} height={21} loading="lazy" />
            <span className="rounded-full bg-accent-lime px-3 py-1 text-xs font-semibold text-black">{t("Exemple")}</span>
          </div>
          <p className="mt-9 text-2xl font-light leading-tight tracking-tight">{t("Informe de posicionament")}</p>
          <p className="mt-1 text-sm text-white/65">{t("La teva empresa · Dos fulls")}</p>
        </div>
        <div className="px-6 py-6 sm:px-8">
          <dl className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4">
            {xifres.map(([n, x]) => (
              <div key={x} className="flex flex-col-reverse justify-end border-t border-black pt-2">
                <dt className="mt-1 text-xs leading-snug text-black/55">{t(x)}</dt>
                <dd className="text-2xl font-light tracking-tight">{n}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-7 text-lg font-light">{t("On surts avui")}</p>
          <ul className="mt-2 divide-y divide-black/10 border-t border-black/10 text-sm">
            {files.map(([q, n, x]) => (
              <li key={q} className="grid grid-cols-[1fr_2rem] gap-x-3 py-2.5 sm:grid-cols-[1fr_2rem_1.1fr]">
                <span>{t(q)}</span>
                <strong className="font-semibold">{n}</strong>
                <span className="col-span-2 text-black/55 sm:col-span-1">{t(x)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-black/55">{t("Informe de mostra, amb dades inventades.")}</figcaption>
    </figure>
  );
};

/** Bloc del servei de SEO: resultats reals + què rep el client */
export const SeoServei = () => {
  const { t } = useI18n();
  const H2 = "max-w-[22ch] text-[2rem] font-light leading-[1.08] tracking-tight md:text-[2.75rem]";
  return (
    <>
      <section id="casos-seo" aria-labelledby="casos-seo-title" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-24 md:px-10 md:pt-32">
        <h2 id="casos-seo-title" className={H2}>{t("Clients nostres que surten primers a Google.")}</h2>
        <p className="mb-12 mt-5 max-w-2xl text-lg leading-relaxed text-black/60">{t("Busca-ho tu mateix. Són cerques de gent que necessita un jardiner, un barber, un metge o un pintor a Andorra.")}</p>
        <SeoCasos />
      </section>
      <section aria-labelledby="informe-title" className="mx-auto grid max-w-6xl items-center gap-14 px-6 pt-24 md:px-10 md:pt-32 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="informe-title" className={H2}>{t("Això és el que reps.")}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-black/60">{t("Un informe curt que s'entén a la primera, no un PDF de quaranta pàgines.")}</p>
          <dl className="mt-10 border-t border-black/10">
            {PARTS.map((x) => (
              <div key={x.titol} className="border-b border-black/10 py-5">
                <dt className="text-lg">{t(x.titol)}</dt>
                <dd className="mt-1 max-w-md leading-relaxed text-black/60">{t(x.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Full />
      </section>
    </>
  );
};

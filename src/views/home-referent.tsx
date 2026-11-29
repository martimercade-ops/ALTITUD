"use client";

import Link from "next/link";
import { Tx, useI18n } from "@/i18n/client";

/** Cita destacada d'un referent del sector (portada), amb el mateix to visual que els títols de la home */
export const HomeReferent = () => {
  const { t, h } = useI18n();
  return (
    <section aria-labelledby="referent-title" className="relative z-20 bg-hero-page px-6 pb-24 pt-8 text-black md:px-12 lg:px-page-gutter">
      <figure className="mx-auto max-w-4xl border-t border-black/10 pt-16 text-center">
        <p id="referent-title" className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-small">
          <Tx>Ho diuen els referents</Tx>
        </p>
        <blockquote className="mt-8 text-[1.5rem] font-light leading-[1.35] tracking-tight sm:text-[1.9rem] lg:text-[2.2rem]">
          <span aria-hidden="true" className="text-[#2f5bff]">“</span>
          {t("Escolta amb intel·ligència, aporta, proposa amb fonament i arrisca. M'ha impressionat moltíssim la seva feina.")}
          <span aria-hidden="true" className="text-[#2f5bff]">”</span>
        </blockquote>
        <figcaption className="mt-8 text-sm">
          <span className="font-semibold">Jordi Paris Fernández</span>
          <span className="text-black/55"> · {t("President de la Unió Hotelera de les Valls d'Andorra")}</span>
        </figcaption>
        <Link href={h("/marti-mercade")} className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-black/70 hover:text-black">
          <Tx>Sobre Martí Mercadé, el nostre CEO</Tx>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </figure>
    </section>
  );
};

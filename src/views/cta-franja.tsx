import Link from "next/link";

import { Tx } from "@/i18n/client";
import { getI18n } from "@/i18n/server";
import { PARLEM_HREF } from "@/data/mocks/home";

const WHATSAPP = "https://wa.me/376670222?text=";

/** Franja de contacte entre seccions de la portada. El text és un <p>, no un encapçalament, per no alterar l'SEO. */
export const CtaFranja = ({ titol, text }: { titol: string; text: string }) => {
  const { t, h } = getI18n();
  return (
    <aside aria-label={t("Demana pressupost")} className="bg-[#0b1424] px-6 py-14 text-white md:px-10 md:py-16 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-[28px] border border-white/10 bg-[radial-gradient(70%_140%_at_100%_0%,rgb(47_91_255/0.35),transparent_70%)] p-7 md:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-[1.6rem] font-light leading-tight tracking-tight md:text-[2.1rem]"><Tx>{titol}</Tx></p>
          <p className="mt-3 text-base text-white/70"><Tx>{text}</Tx></p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href={h(PARLEM_HREF)} className="inline-flex h-12 items-center rounded-full bg-accent-lime px-6 text-[15px] font-semibold text-black transition-transform hover:scale-[1.02]">
            <Tx>Demana pressupost</Tx>
          </Link>
          <a
            href={WHATSAPP + encodeURIComponent(t("Hola! Vinc de la web d'Altitud Digital i voldria més informació."))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-[15px] text-white/90 transition-colors hover:border-white/60 hover:text-white"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </aside>
  );
};

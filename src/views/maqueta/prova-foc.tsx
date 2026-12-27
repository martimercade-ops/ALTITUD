"use client";

import { useI18n } from "@/i18n/client";
import { demanaProva, type Prova } from "@/views/maqueta/maqueta-3d";

const PROVES: { id: Prova; q: string; pdf: string }[] = [
  { id: "sol", q: "On toca el sol a les sis de la tarda?", pdf: "Al dossier, gairebé mai no hi surt." },
  { id: "lliures", q: "Quins pisos de 3 dormitoris queden lliures?", pdf: "Al dossier, depèn de quin dia el vas fer." },
  { id: "interior", q: "Com és per dins el pis 2.2?", pdf: "Al dossier, un plànol que no tothom sap llegir." },
];

export const ProvaFoc = () => {
  const { t } = useI18n();
  return (
    <section aria-labelledby="prova-title" className="mx-auto max-w-6xl px-6 py-20 text-white md:px-10 md:py-28">
      <h2 id="prova-title" className="max-w-[20ch] text-[2.5rem] font-light leading-[1.05] tracking-tight md:text-6xl">{t("La prova de foc.")}</h2>
      <p className="mt-6 max-w-3xl text-xl leading-relaxed text-white/85 md:text-2xl">
        {t("Obre el dossier de la teva promoció i busca-hi aquestes tres respostes. Si hi trigues més de deu segons, el teu comprador també.")}
      </p>
      <ol className="mt-12 grid gap-5 md:grid-cols-3">
        {PROVES.map((p, i) => (
          <li key={p.id} className="flex flex-col rounded-3xl border border-white/15 bg-white/[0.06] p-7">
            <span className="text-5xl font-light text-accent-lime">{i + 1}</span>
            <h3 className="mt-6 text-2xl font-medium leading-snug">{t(p.q)}</h3>
            <p className="mb-7 mt-3 text-lg leading-relaxed text-white/75">{t(p.pdf)}</p>
            <button type="button" onClick={() => demanaProva(p.id)} className="mt-auto min-h-14 rounded-full bg-accent-lime px-5 py-3 text-lg leading-tight font-semibold text-black transition-transform hover:scale-[1.02]">
              {t("Respon-ho amb la maqueta")}
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
};

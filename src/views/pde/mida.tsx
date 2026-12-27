"use client";

import { useState } from "react";
import { PDE_MIDES, type MidaId } from "@/data/mocks/pde";
import type { Lang } from "@/i18n/config";
import { euros, type TextosPde } from "@/views/pde/textos";

/** La mida triada a la capçalera arriba a la calculadora amb aquest avís */
export const EV_MIDA = "pde:mida";

/** Primera pregunta, a la capçalera: un toc i ja hi ha una xifra */
export const TriaMida = ({ x, lang }: { x: TextosPde; lang: Lang }) => {
  const [id, setId] = useState<MidaId>("micro");
  const m = PDE_MIDES.find((q) => q.id === id)!;
  return (
    <div className="rounded-[2rem] bg-white p-6 text-[#171717] shadow-2xl md:p-9">
      <h2 id="pde-quants" className="text-[1.75rem] font-light leading-tight tracking-tight md:text-[2rem]">{x.quants}</h2>
      <p className="mt-2 text-lg leading-snug text-black/65">{x.quantsPeu}</p>
      <div role="group" aria-labelledby="pde-quants" className="mt-6 grid grid-cols-2 gap-3">
        {PDE_MIDES.map((q) => (
          <button
            key={q.id}
            type="button"
            aria-pressed={q.id === id}
            onClick={() => {
              setId(q.id);
              window.dispatchEvent(new CustomEvent<MidaId>(EV_MIDA, { detail: q.id }));
            }}
            className={`min-h-[5rem] rounded-2xl border-2 px-4 py-3 text-left transition-colors ${q.id === id ? "border-[#2f5bff] bg-[#eef3ff]" : "border-black/10 hover:border-black/35"}`}
          >
            <span className="block text-2xl font-semibold tabular-nums">{q.treb}</span>
            <span className="block text-base text-black/65">{x.treballadors}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-7">
        <span className="block text-lg text-black/65">{x.finsA}</span>
        <span key={m.id} className="pde-xifra block text-[3.75rem] font-light leading-none tracking-tight text-[#2f5bff] md:text-[4.5rem]">{euros(m.max, lang)}</span>
        <span className="mt-2 block text-lg text-black/65">{x.enSol.replace("{n}", String(m.sol))}</span>
      </p>
      <a href="#calculadora" className="mt-7 flex h-16 items-center justify-center rounded-full bg-[#2f5bff] px-6 text-xl font-semibold text-white transition-transform hover:scale-[1.02]">
        {x.calcula}
      </a>
    </div>
  );
};

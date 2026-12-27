"use client";

import { useState } from "react";
import { URL_QUEST, type TextosPde } from "@/views/pde/textos";

/** Cinc coses que cal tenir abans que obri: es marquen i es veu què falta */
export const Preparat = ({ x }: { x: TextosPde }) => {
  const [fets, setFets] = useState<number[]>([]);
  const n = x.prova.length, falten = n - fets.length;
  return (
    <section aria-labelledby="pde-prova" className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="pde-prova" className="text-[2.5rem] font-light leading-[1.04] tracking-tight md:text-6xl">{x.provaH}</h2>
          <p className="mt-5 max-w-xl text-xl leading-relaxed text-black/70">{x.provaP}</p>
          <div aria-hidden="true" className="mt-9 flex gap-2">
            {x.prova.map(([k], i) => (
              <span key={k} className={`h-4 flex-1 rounded-full transition-colors duration-300 ${i < fets.length ? "bg-[#2f5bff]" : "bg-black/10"}`} />
            ))}
          </div>
          <p aria-live="polite" className="mt-5 text-2xl leading-snug">
            {!fets.length ? x.prova0 : falten === 0 ? x.provaOk : falten === 1 ? x.prova1 : x.provaN.replace("{n}", String(falten))}
          </p>
          <a href="#calculadora" className="mt-7 inline-flex min-h-16 items-center rounded-full bg-[#2f5bff] px-8 text-xl font-semibold text-white transition-transform hover:scale-[1.02]">
            {falten === 0 ? x.envia : x.provaBt}
          </a>
        </div>
        <ul className="flex flex-col gap-3">
          {x.prova.map(([k, d], i) => {
            const on = fets.includes(i);
            return (
              <li key={k} className={`rounded-3xl border-2 transition-colors ${on ? "border-[#2f5bff] bg-[#eef3ff]" : "border-black/10"}`}>
                <label className="flex cursor-pointer items-start gap-5 p-6 md:p-7">
                  <input type="checkbox" checked={on} onChange={() => setFets((f) => (on ? f.filter((q) => q !== i) : [...f, i]))} className="mt-1 h-7 w-7 shrink-0 accent-[#2f5bff]" />
                  <span>
                    <span className="block text-2xl leading-snug">{k}</span>
                    <span className="mt-1.5 block text-lg leading-relaxed text-black/65">{d}</span>
                  </span>
                </label>
                {i === 0 && (
                  <a href={URL_QUEST} target="_blank" rel="noopener noreferrer" className="-mt-3 mb-6 ml-[4.75rem] inline-block text-lg font-semibold text-[#2f5bff] underline underline-offset-4 md:ml-[5rem]">
                    {x.okB} ↗
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

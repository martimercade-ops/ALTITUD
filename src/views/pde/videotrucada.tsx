"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/common/reveal";
import type { TextosPde } from "@/views/pde/textos";

const CORREU = "andrea.ramos@altitudigital.com";
const MARQUES = Array.from({ length: 60 }, (_, i) => i);

/** Videotrucada de 15 minuts amb l'Andrea: un rellotge amb el quart d'hora il·luminat i un correu ja preparat */
export const Videotrucada = ({ x }: { x: TextosPde }) => {
  const [m, setM] = useState(2);
  const [copiat, setCopiat] = useState(false);
  const href = `mailto:${CORREU}?subject=${encodeURIComponent(x.vtAssumpte)}&body=${encodeURIComponent(x.vtCos.replace("{m}", x.vtMoments[m]).replace(/\n/g, "\r\n"))}`;
  const copia = async () => {
    try {
      await navigator.clipboard.writeText(CORREU);
      setCopiat(true);
      setTimeout(() => setCopiat(false), 2200);
    } catch {
      /* sense permís per copiar: l'adreça es pot seleccionar igualment */
    }
  };

  return (
    <section id="videotrucada" aria-labelledby="pde-vt" className="overflow-hidden bg-[#0b1424] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[minmax(0,30rem)_1fr] lg:gap-20">
        <Reveal className="relative mx-auto aspect-square w-full max-w-[21rem] md:max-w-[30rem]" threshold={0.35}>
          <svg viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 h-full w-full">
            {MARQUES.map((i) => (
              <line
                key={i}
                x1="200"
                y1={i % 5 === 0 ? 6 : 12}
                x2="200"
                y2="27"
                strokeWidth={i <= 15 ? 4 : 2.5}
                strokeLinecap="round"
                transform={`rotate(${i * 6} 200 200)`}
                className={`vt-marca ${i <= 15 ? "vt-marca--on" : ""}`}
                style={{ transitionDelay: `${300 + i * 70}ms` }}
              />
            ))}
          </svg>
          <div className="absolute inset-[11%] overflow-hidden rounded-full bg-[#dfe2e8]">
            <Image src="/assets/altitud/equip/andrea.jpg" alt="Andrea Ramos" fill sizes="(min-width: 768px) 24rem, 17rem" className="object-cover object-top" />
          </div>
          <p className="absolute right-0 top-[56%] rounded-full bg-accent-lime px-5 py-2.5 text-lg font-semibold text-black md:-right-3 md:px-6 md:py-3 md:text-xl">{x.vtMin}</p>
          <p className="absolute bottom-[3%] left-0 rounded-2xl rounded-bl-md bg-white px-5 py-3 leading-tight text-black md:bottom-[5%]">
            <span className="block text-lg font-semibold">Andrea Ramos</span>
            <span className="block text-base text-black/65">{x.vtRol}</span>
          </p>
        </Reveal>

        <div>
          <h2 id="pde-vt" className="text-[2.5rem] font-light leading-[1.04] tracking-tight md:text-6xl">
            {x.vtH1} <span className="block text-accent-lime">{x.vtH2}</span>
          </h2>
          <p className="mt-6 max-w-[34rem] text-xl leading-relaxed text-white/85">{x.vtP}</p>
          <p className="mt-8 text-lg font-semibold">{x.vtSabras}</p>
          <ul className="mt-4 grid gap-3.5 text-xl leading-snug">
            {x.vtLlista.map((q) => (
              <li key={q} className="flex gap-4">
                <span aria-hidden="true" className="mt-[0.55em] h-2.5 w-2.5 shrink-0 rounded-full bg-accent-lime" />
                {q}
              </li>
            ))}
          </ul>

          <fieldset className="mt-10">
            <legend className="text-lg font-semibold">{x.vtQuan}</legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {x.vtMoments.map((k, i) => (
                <label key={k} className={`flex min-h-12 cursor-pointer items-center rounded-full border-2 px-6 text-lg transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-white ${m === i ? "border-white bg-white text-black" : "border-white/35 hover:border-white"}`}>
                  <input type="radio" name="vt-moment" checked={m === i} onChange={() => setM(i)} className="sr-only" />
                  {k}
                </label>
              ))}
            </div>
          </fieldset>

          <a href={href} className="mt-9 inline-flex min-h-16 items-center gap-3.5 rounded-full bg-accent-lime px-9 text-xl font-semibold text-black transition-transform hover:scale-[1.02]">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 fill-none stroke-current" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
              <rect x="2.5" y="6" width="13" height="12" rx="3" />
              <path d="M15.5 10.6 21.5 7v10l-6-3.6z" />
            </svg>
            {x.vtB}
          </a>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-lg text-white/80">
            <span>{x.vtO} <span className="inline-block select-all whitespace-nowrap font-medium text-white">{CORREU}</span></span>
            <button type="button" onClick={copia} aria-live="polite" className="font-semibold text-accent-lime underline underline-offset-4">
              {copiat ? `${x.vtCopiat} ✓` : x.vtCopia}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};

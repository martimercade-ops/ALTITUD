"use client";

import { useEffect, useState } from "react";

/** Cercador que va escrivint les cerques reals del client final, amb el teu negoci al primer resultat */
export const CercaViva = ({ cerques, etiqueta, negoci, frase }: { cerques: string[]; etiqueta: string; negoci: string; frase: string }) => {
  const [i, setI] = useState(0);
  const [n, setN] = useState(cerques[0].length);
  const text = cerques[i];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ple = n >= text.length;
    const t = setTimeout(
      () => {
        if (!ple) return setN(n + 1);
        setI((i + 1) % cerques.length);
        setN(0);
      },
      ple ? 2600 : 55,
    );
    return () => clearTimeout(t);
  }, [n, i, text, cerques.length]);

  return (
    <div className="rounded-[1.75rem] bg-white p-5 text-[#171717] shadow-[0_40px_90px_rgb(0_0_0/0.45)] md:p-7">
      <p className="text-[15px] font-medium text-black/60">{etiqueta}</p>
      <div aria-hidden="true" className="mt-4 flex h-14 items-center gap-3.5 rounded-full border border-black/15 px-5">
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-none stroke-black/50" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <span className="truncate text-[17px]">
          {text.slice(0, n)}
          <span className="sector-cursor ml-0.5 inline-block h-5 w-0.5 translate-y-1 bg-[#2f5bff]" />
        </span>
      </div>
      <div aria-hidden="true" className="mt-4 rounded-2xl border-2 border-[#2f5bff] bg-[#eef3ff] p-5">
        <p className="text-lg font-semibold leading-snug text-[#2f5bff]">{negoci}</p>
        <p className="mt-1.5 text-[15px] leading-snug text-black/70">{frase}</p>
      </div>
      {["w-3/5", "w-2/5"].map((w) => (
        <div key={w} aria-hidden="true" className="mt-5 px-5">
          <span className={`block h-3 rounded-full bg-black/12 ${w}`} />
          <span className="mt-2.5 block h-2.5 w-5/6 rounded-full bg-black/[0.07]" />
        </div>
      ))}
      <ul className="mt-6 flex flex-wrap gap-2 border-t border-black/10 pt-5">
        {cerques.map((c, k) => (
          <li key={c} className={`rounded-full px-3.5 py-1.5 text-[14px] transition-colors duration-500 ${k === i ? "bg-[#2f5bff] text-white" : "bg-black/[0.06] text-black/70"}`}>{c}</li>
        ))}
      </ul>
    </div>
  );
};

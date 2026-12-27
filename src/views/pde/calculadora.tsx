"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { PDE_GRUPS, PDE_MIDES, formatEuros, type MidaId, type PdeSolucio, type SectorId } from "@/data/mocks/pde";
import type { Lang } from "@/i18n/config";
import { track } from "@/lib/analytics";
import { BOOKING_URL, sendContact } from "@/lib/send-contact";
import { EV_MIDA } from "@/views/pde/mida";
import { URL_QUEST, euros, type TextosPde } from "@/views/pde/textos";

type Estat = "idle" | "enviant" | "fet" | "error" | "contacte";

const ajutDe = (s: PdeSolucio, cost: number) => Math.min(Math.round((cost * s.pct) / 100), s.max);
const camp = "h-16 w-full rounded-2xl border-2 border-black/15 bg-white px-5 text-lg outline-none transition-colors placeholder:text-black/50 focus:border-[#2f5bff]";
const pill = (on: boolean) => `min-h-[3.25rem] rounded-full border-2 px-5 text-lg transition-colors ${on ? "border-[#2f5bff] bg-[#2f5bff] text-white" : "border-black/15 bg-white hover:border-black/40"}`;

export const CalculadoraPde = ({ x, lang, privacitat }: { x: TextosPde; lang: Lang; privacitat: string }) => {
  const [mida, setMida] = useState<MidaId>("micro");
  const [sector, setSector] = useState<SectorId | null>(null);
  const [triades, setTriades] = useState<Record<string, number>>({ ia: 5000, web: 4000 });
  const [v, setV] = useState({ nom: "", contacte: "", empresa: "", company_url: "" });
  const [estat, setEstat] = useState<Estat>("idle");
  const fet = useRef<HTMLDivElement>(null);
  const usat = useRef(false);

  const m = PDE_MIDES.find((q) => q.id === mida)!;
  const llista = PDE_GRUPS.filter((g) => g.id === "tots" || g.id === sector).flatMap((g) => (g.id === "tots" ? [] : g.items)).concat(PDE_GRUPS[0].items);
  const sel = llista.filter((s) => s.id in triades);
  const plena = sel.length >= m.sol;
  const inversio = sel.reduce((a, s) => a + triades[s.id], 0);
  const suma = sel.reduce((a, s) => a + ajutDe(s, triades[s.id]), 0);
  const ajut = Math.min(suma, m.max);
  const tu = inversio - ajut;
  const pct = inversio ? (ajut / inversio) * 100 : 0;
  const e = (n: number) => euros(n, lang);

  const toca = () => {
    if (usat.current) return;
    usat.current = true;
    track("pde_calculadora");
  };
  // En canviar de mida, si hi ha massa solucions es queden les primeres que hi caben
  const canviaMida = (id: MidaId) => {
    const n = PDE_MIDES.find((q) => q.id === id)!.sol;
    setMida(id);
    setTriades((t) => Object.fromEntries(Object.entries(t).slice(0, n)));
  };
  const canviaSector = (id: SectorId | null) => {
    toca();
    setSector(id);
    const ok = new Set(PDE_GRUPS.filter((g) => g.id === "tots" || g.id === id).flatMap((g) => g.items.map((s) => s.id)));
    setTriades((t) => Object.fromEntries(Object.entries(t).filter(([k]) => ok.has(k))));
  };
  const alterna = (s: PdeSolucio) => {
    toca();
    setTriades((t) => {
      if (!(s.id in t)) return { ...t, [s.id]: s.cost };
      const n = { ...t };
      delete n[s.id];
      return n;
    });
  };

  useEffect(() => {
    const f = (ev: Event) => canviaMida((ev as CustomEvent<MidaId>).detail);
    window.addEventListener(EV_MIDA, f);
    return () => window.removeEventListener(EV_MIDA, f);
  }, []);
  useEffect(() => {
    if (estat === "fet") fet.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [estat]);

  const resum = [
    x.waMsg,
    `${m.nom[lang]} (${m.treb} ${x.treballadors})`,
    ...sel.map((s) => `- ${s.nom[lang]}: ${e(triades[s.id])} (${x.ajut.toLowerCase()} ${e(ajutDe(s, triades[s.id]))})`),
    `${x.resH}: ${e(ajut)}`,
  ].join("\n");

  const envia = async (ev: FormEvent) => {
    ev.preventDefault();
    if (estat === "enviant") return;
    const c = v.contacte.trim(), correu = c.includes("@");
    if (correu ? !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c) : c.replace(/\D/g, "").length < 6) return setEstat("contacte");
    setEstat("enviant");
    try {
      await sendContact({
        name: v.nom,
        company: v.empresa,
        email: correu ? c : "",
        phone: correu ? "" : c,
        company_url: v.company_url,
        services: sel.map((s) => `${s.nom.ca}: ${formatEuros(triades[s.id])}`.slice(0, 80)),
        message: [`Mida: ${m.nom.ca} (${m.treb} treballadors)`, `Cost total: ${formatEuros(inversio)}`, `Ajut estimat (condicions 2026): ${formatEuros(ajut)}`, `Idioma de la pàgina: ${lang}`].join("\n"),
        source: "Llista PDE 2027",
        subject: `Llista PDE 2027: ${v.empresa || v.nom}`,
      });
      setEstat("fet");
    } catch {
      setEstat("error");
    }
  };

  return (
    <section id="calculadora" aria-labelledby="calc-pde" className="scroll-mt-24 bg-[#f2f4f8]">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <h2 id="calc-pde" className="max-w-[18ch] text-[2.5rem] font-light leading-[1.04] tracking-tight md:text-6xl">{x.calcH}</h2>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-black/70">{x.calcP}</p>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1fr_27rem] lg:gap-12">
          <div className="flex min-w-0 flex-col gap-12">
            <fieldset>
              <legend className="text-2xl">{x.p1}</legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {PDE_MIDES.map((q) => (
                  <button key={q.id} type="button" aria-pressed={q.id === mida} onClick={() => { toca(); canviaMida(q.id); }} className={`${pill(q.id === mida)} font-semibold tabular-nums`}>
                    {q.treb}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-2xl">{x.p2}</legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {PDE_GRUPS.filter((g) => g.id !== "tots").map((g) => (
                  <button key={g.id} type="button" aria-pressed={sector === g.id} onClick={() => canviaSector(g.id as SectorId)} className={pill(sector === g.id)}>
                    {g.nom[lang]}
                  </button>
                ))}
                <button type="button" aria-pressed={sector === null} onClick={() => canviaSector(null)} className={pill(sector === null)}>{x.altre}</button>
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-2xl">{x.p3}</legend>
              <p aria-live="polite" className={plena ? "mt-2 text-lg text-[#2f5bff]" : "sr-only"}>{plena ? x.plena.replace("{n}", String(m.sol)) : ""}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {llista.map((s) => {
                  const on = s.id in triades, cost = triades[s.id] ?? s.cost, a = ajutDe(s, cost), max = Math.ceil(((s.max / s.pct) * 100 * 1.6) / 500) * 500;
                  return (
                    <li key={s.id} className={`rounded-3xl border-2 bg-white transition-colors ${on ? "border-[#2f5bff]" : "border-transparent"} ${!on && plena ? "opacity-50" : ""}`}>
                      <label className="flex min-h-[4.5rem] cursor-pointer items-center gap-4 px-5 py-3 md:px-6">
                        <input type="checkbox" checked={on} disabled={!on && plena} onChange={() => alterna(s)} className="h-6 w-6 shrink-0 accent-[#2f5bff]" />
                        <span className="min-w-0 flex-1 text-xl leading-snug">{s.nom[lang]}</span>
                        <span className="shrink-0 text-right text-lg leading-tight">
                          <strong className="block font-semibold text-[#2f5bff]">{s.pct} %</strong>
                          <span className="text-base text-black/60">max. {e(s.max)}</span>
                        </span>
                      </label>
                      {on && (
                        <div className="px-5 pb-5 md:px-6">
                          <label className="block">
                            <span className="flex flex-wrap items-baseline justify-between gap-x-4 text-lg">
                              <span className="text-black/65">{x.cost} <strong className="ml-1 text-xl font-semibold tabular-nums text-black">{e(cost)}</strong></span>
                              <span className="text-black/65">{x.ajut} <strong className="ml-1 text-xl font-semibold tabular-nums text-[#2f5bff]">{e(a)}</strong>{a >= s.max && <span className="ml-2">({x.sostre})</span>}</span>
                            </span>
                            <input type="range" min={300} max={max} step={100} value={cost} onChange={(ev) => { toca(); const n = +ev.target.value; setTriades((t) => ({ ...t, [s.id]: n })); }} className="maqueta-hora maqueta-hora--clar mt-2 h-10 w-full cursor-pointer" />
                          </label>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </fieldset>

            {/* Al mòbil, l'import sempre a la vista mentre es tria */}
            <a href="#pde-resultat" className="sticky bottom-4 z-30 mr-16 flex min-h-[4.25rem] items-center justify-between gap-3 rounded-full bg-[#0b1424] py-2 pl-6 pr-3 text-white shadow-2xl lg:hidden">
              <span className="whitespace-nowrap text-2xl tabular-nums text-accent-lime">{e(ajut)}</span>
              <span className="whitespace-nowrap rounded-full bg-white px-4 py-3 text-base font-semibold text-black">{x.veure}</span>
            </a>
          </div>

          {/* Resultat i formulari */}
          <div id="pde-resultat" className="scroll-mt-24 overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-30px_rgb(11_20_36/0.45)]">
            <div aria-live="polite" className="bg-[#0b1424] p-7 text-white md:p-9">
              <p className="text-xl text-white/80">{x.resH}</p>
              <p className="mt-1 text-[4.25rem] font-light leading-none tracking-tight tabular-nums text-accent-lime">{e(ajut)}</p>
              {sel.length === 0 ? (
                <p className="mt-5 text-lg text-white/80">{x.resBuit}</p>
              ) : (
                <>
                  <div aria-hidden="true" className="mt-7 h-4 overflow-hidden rounded-full bg-white/20">
                    <div className="h-full rounded-full bg-accent-lime transition-[width] duration-500" style={{ width: `${pct}%` }} />
                  </div>
                  <dl className="mt-5 flex flex-col gap-2 text-lg">
                    {[[x.inv, inversio], [x.gov, ajut], [x.tu, tu]].map(([k, n], i) => (
                      <div key={k} className={`flex items-baseline justify-between gap-4 ${i === 2 ? "border-t border-white/20 pt-3 text-xl font-semibold" : "text-white/85"}`}>
                        <dt>{k}</dt>
                        <dd className="tabular-nums">{e(n as number)}</dd>
                      </div>
                    ))}
                  </dl>
                  {suma > m.max && <p className="mt-4 text-lg text-accent-lime">{x.topall.replace("{x}", e(suma)).replace("{y}", e(m.max))}</p>}
                  {tu >= 600 && (
                    <p className="mt-6 rounded-2xl bg-white/10 p-5 text-lg leading-snug">
                      {x.quotes} <strong className="mt-1 block text-3xl font-semibold tabular-nums">{e(Math.ceil(tu / 12))} <span className="text-lg font-normal">{x.mes}</span></strong>
                      <span className="mt-2 block text-base text-white/75">{x.quotesPeu}</span>
                    </p>
                  )}
                </>
              )}
              <p className="mt-5 text-base leading-snug text-white/75">{x.avis}</p>
            </div>

            <div className="bg-white p-7 md:p-9">
              {estat === "fet" ? (
                <div ref={fet} role="status">
                  <h3 className="text-3xl font-light tracking-tight">{x.okH}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-black/70">{x.okP}</p>
                  <a href={URL_QUEST} target="_blank" rel="noopener noreferrer" className="mt-6 flex min-h-16 items-center justify-center rounded-full bg-[#2f5bff] px-6 text-center text-lg font-semibold text-white">{x.okB} ↗</a>
                  <p className="mt-3 text-center text-base text-black/65">{x.okP2}</p>
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="mt-5 block text-center text-lg font-medium underline underline-offset-4">{x.okC}</a>
                </div>
              ) : (
                <form onSubmit={envia}>
                  <h3 className="text-[1.75rem] font-light leading-tight tracking-tight">{x.formH}</h3>
                  <p className="mt-2 text-lg leading-snug text-black/70">{x.formP}</p>
                  <p className="mt-4 text-lg font-semibold leading-snug text-[#2f5bff]">{x.jaSon}</p>
                  <div className="mt-5 flex flex-col gap-3">
                    <input aria-label={x.nom} placeholder={x.nom} autoComplete="name" required maxLength={100} value={v.nom} onChange={(ev) => setV({ ...v, nom: ev.target.value })} className={camp} />
                    <input aria-label={x.contacte} placeholder={x.contacte} required maxLength={120} aria-invalid={estat === "contacte"} aria-describedby="pde-avis" value={v.contacte} onChange={(ev) => { setV({ ...v, contacte: ev.target.value }); if (estat === "contacte") setEstat("idle"); }} className={camp} />
                    <input aria-label={x.empresa} placeholder={`${x.empresa} (${x.opcional})`} autoComplete="organization" maxLength={150} value={v.empresa} onChange={(ev) => setV({ ...v, empresa: ev.target.value })} className={camp} />
                  </div>
                  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="hp-zx-pde">Deixa-ho buit</label>
                    <input id="hp-zx-pde" name="hp-zx-pde" type="text" tabIndex={-1} autoComplete="new-password" data-lpignore="true" data-1p-ignore value={v.company_url} onChange={(ev) => setV({ ...v, company_url: ev.target.value })} />
                  </div>
                  <p id="pde-avis" role="alert" className={estat === "contacte" || estat === "error" ? "mt-3 text-lg text-red-700" : "sr-only"}>
                    {estat === "contacte" ? x.malContacte : estat === "error" ? x.error : ""}
                  </p>
                  <button type="submit" disabled={estat === "enviant"} className="mt-5 min-h-16 w-full rounded-full bg-[#2f5bff] px-6 text-xl font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60">
                    {estat === "enviant" ? x.enviant : x.envia}
                  </button>
                  <a href={`https://wa.me/376670222?text=${encodeURIComponent(resum)}`} target="_blank" rel="noopener noreferrer" className="mt-4 block text-center text-lg font-medium text-[#0f7a40] underline underline-offset-4">{x.wa}</a>
                  <p className="mt-4 text-center text-base text-black/60">
                    {x.priv1} <Link href={privacitat} className="underline underline-offset-2">{x.priv2}</Link>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

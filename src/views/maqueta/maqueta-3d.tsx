"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { COLOR_ESTAT, PISOS, FONS, type Estat, type Pis } from "@/lib/maqueta/dades";
import type { Escena, Vista } from "@/lib/maqueta/escena";

/** Ordres que arriben des de fora de la maqueta (la prova de foc) */
export type Prova = "sol" | "lliures" | "interior";
export const demanaProva = (p: Prova) => window.dispatchEvent(new CustomEvent("maqueta:prova", { detail: p }));

const HORA_INICI = 20.6;
const NOM_ESTAT: Record<Estat, string> = { lliure: "Lliure", reservat: "Reservat", venut: "Venut" };

const Planol = ({ pis }: { pis: Pis }) => {
  const W = pis.w, m = 0.3;
  return (
    <svg viewBox={`${-W / 2 - m} ${-FONS / 2 - m} ${W + m * 2} ${FONS + 2.6 + m * 2}`} className="h-auto w-full" role="img" aria-label={`Pis ${pis.id}`}>
      {pis.estances.map((e) => (
        <g key={e.nom}>
          <rect x={e.x - e.w / 2} y={e.z - e.d / 2} width={e.w} height={e.d} fill={e.tipus === "bany" ? "#e6eef5" : "#faf6ef"} stroke="#0b1424" strokeWidth={0.14} />
          <text x={e.x} y={e.z + 0.2} textAnchor="middle" fontSize={0.62} fontWeight={600} fill="#0b1424">
            {(e.w * e.d * 0.94).toFixed(0)} m²
          </text>
        </g>
      ))}
      <rect x={-W / 2 + 0.25} y={FONS / 2 - 0.2} width={W - 0.5} height={2.5} fill="#e9f5cf" stroke="#0b1424" strokeWidth={0.07} strokeDasharray="0.3 0.2" />
      <rect x={-W / 2 + 0.1} y={-FONS / 2 + 0.1} width={W - 0.2} height={FONS - 0.2} fill="none" stroke="#0b1424" strokeWidth={0.3} />
    </svg>
  );
};

const Boto = ({ actiu, children, ...p }: { actiu?: boolean; children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    type="button"
    aria-pressed={actiu}
    {...p}
    className={`inline-flex h-12 shrink-0 items-center gap-2 rounded-full px-5 text-base font-medium transition-colors ${actiu ? "bg-accent-lime text-black" : "text-white hover:bg-white/15"}`}
  >
    {children}
  </button>
);

const VIDRE = "border border-white/15 bg-[#0b1424]/90 shadow-2xl";

export const Maqueta3D = ({ parlem, poster }: { parlem: string; poster: string }) => {
  const { t } = useI18n();
  const marc = useRef<HTMLDivElement>(null);
  const caixa = useRef<HTMLDivElement>(null);
  const esc = useRef<Escena | null>(null);
  const [llest, setLlest] = useState(false);
  const [falla, setFalla] = useState(false);
  const [vista, setVista] = useState<Vista>("edifici");
  const [id, setId] = useState<string | null>(null);
  const [hora, setHora] = useState(HORA_INICI);
  const [hivern, setHivern] = useState(false);
  const [dorm, setDorm] = useState(0);
  const [nomes, setNomes] = useState(false);
  const demanat = useRef({ vista, id, hora, hivern });
  useEffect(() => {
    demanat.current = { vista, id, hora, hivern };
  }, [vista, id, hora, hivern]);
  const pis = id ? PISOS.find((p) => p.id === id)! : null;
  const llista = useMemo(() => PISOS.filter((p) => (!dorm || p.dorm === dorm) && (!nomes || p.estat === "lliure")), [dorm, nomes]);

  const tria = useCallback((nou: string | null) => {
    setId(nou);
    setVista((v) => {
      const seg: Vista = v === "pis" ? "edifici" : v;
      esc.current?.vista(seg, nou);
      return seg;
    });
  }, []);
  const canvia = useCallback((v: Vista, nou?: string | null) => {
    setVista(v);
    if (nou !== undefined) setId(nou);
    esc.current?.vista(v, nou);
  }, []);
  const posaHora = useCallback((h: number) => {
    setHora(h);
    esc.current?.hora(h);
  }, []);

  // Càrrega només quan la maqueta és a prop de la pantalla
  useEffect(() => {
    const el = marc.current, c = caixa.current;
    if (!el || !c) return;
    let mort = false, iniciat = false, visible = false;
    const mobil = window.innerWidth < 900 || matchMedia("(pointer: coarse)").matches;
    const inicia = async () => {
      if (iniciat) return;
      iniciat = true;
      try {
        const { creaEscena } = await import("@/lib/maqueta/escena");
        if (mort) return;
        const e = await creaEscena(c, {
          mobil,
          quiet: matchMedia("(prefers-reduced-motion: reduce)").matches,
          hora: HORA_INICI,
          nomEstanca: t,
          alTriar: (x) => tria(x),
        });
        if (mort) return e.destrueix();
        esc.current = e;
        // el que s'hagi tocat mentre carregava també compta
        const d = demanat.current;
        e.hora(d.hora);
        e.hivern(d.hivern);
        if (d.vista !== "edifici" || d.id) e.vista(d.vista, d.id);
        e.visible(visible);
        requestAnimationFrame(() => requestAnimationFrame(() => !mort && setLlest(true)));
      } catch {
        setFalla(true);
      }
    };
    const io = new IntersectionObserver(
      ([x]) => {
        visible = x.isIntersecting;
        if (visible) void inicia();
        esc.current?.visible(x.isIntersecting);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      mort = true;
      io.disconnect();
      esc.current?.destrueix();
      esc.current = null;
    };
  }, [t, tria]);

  useEffect(() => {
    esc.current?.filtra(dorm || nomes ? new Set(llista.map((p) => p.id)) : null);
  }, [llista, dorm, nomes, llest]);

  useEffect(() => {
    const f = (ev: Event) => {
      const p = (ev as CustomEvent<Prova>).detail;
      marc.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setDorm(p === "lliures" ? 3 : 0);
      setNomes(p === "lliures");
      if (p === "sol") {
        canvia("edifici", null);
        posaHora(18);
      } else if (p === "lliures") {
        canvia("edifici", null);
        posaHora(11);
      } else {
        posaHora(12.5);
        canvia("pis", "2.2");
      }
    };
    window.addEventListener("maqueta:prova", f);
    return () => window.removeEventListener("maqueta:prova", f);
  }, [canvia, posaHora]);

  const rellotge = `${Math.floor(hora)}:${String(Math.round((hora % 1) * 60) % 60).padStart(2, "0")}`;

  return (
    <div ref={marc} className="relative isolate h-[calc(100svh-6.5rem)] min-h-[560px] scroll-mt-[5.75rem] w-full overflow-hidden bg-[#0b1424] text-white md:h-[calc(100svh-7.25rem)] md:max-h-[1000px] md:rounded-[2rem]">
      <Image src={poster} alt={t("Edifici de mostra en 3D amb els interiors il·luminats i les muntanyes nevades al fons")} fill priority sizes="(max-width: 767px) 170vh, 100vw" className={`object-cover transition-opacity duration-1000 ${llest ? "opacity-0" : ""}`} />
      <div ref={caixa} aria-hidden="true" className={`absolute inset-0 transition-opacity duration-1000 ${llest ? "" : "opacity-0"}`} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_42%,transparent_58%,rgb(4_9_20/0.5))]" />

      {!llest && !falla && (
        <p className={`absolute left-1/2 top-5 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full px-6 py-3 text-lg ${VIDRE}`}>
          <span className="h-3 w-3 animate-ping rounded-full bg-accent-lime" /> {t("Carregant la maqueta…")}
        </p>
      )}

      {/* Llista de pisos */}
      <div className={`absolute left-5 top-5 hidden w-[19rem] rounded-3xl p-5 lg:block ${VIDRE} ${vista === "pis" ? "lg:hidden" : ""}`}>
        <div className="flex gap-1.5">
          {[0, 2, 3].map((d) => (
            <button key={d} type="button" aria-pressed={dorm === d} onClick={() => setDorm(d)} className={`h-11 flex-1 rounded-full text-base font-medium ${dorm === d ? "bg-white text-black" : "bg-white/10 hover:bg-white/20"}`}>
              {d ? `${d} ${t("dorm.")}` : t("Tots")}
            </button>
          ))}
        </div>
        <label className="mt-3 flex cursor-pointer items-center gap-3 text-base">
          <input type="checkbox" checked={nomes} onChange={(e) => setNomes(e.target.checked)} className="h-5 w-5 accent-[#b6f13a]" />
          {t("Només els lliures")}
        </label>
        <ul className="mt-3 max-h-[min(calc(100svh-25rem),25rem)] overflow-y-auto pr-1 [scrollbar-color:rgba(255,255,255,.3)_transparent] [scrollbar-width:thin]">
          {[...llista].reverse().map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => tria(id === p.id ? null : p.id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[1.05rem] ${id === p.id ? "bg-accent-lime text-black" : "hover:bg-white/10"}`}>
                <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: COLOR_ESTAT[p.estat] }} />
                <span className="sr-only">{t(NOM_ESTAT[p.estat])}</span>
                <strong className="w-9 font-semibold">{p.id}</strong>
                <span className="opacity-80">{p.dorm} {t("dorm.")}</span>
                <span className="ml-auto opacity-80">{p.m2} m²</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Fitxa del pis */}
      {pis && (
        <div className={`absolute inset-x-3 bottom-[8.75rem] z-10 max-h-[56%] overflow-y-auto rounded-3xl p-5 md:inset-x-auto md:bottom-auto md:right-5 md:top-5 md:max-h-[calc(100%-9.5rem)] md:w-[21.5rem] ${VIDRE}`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-base text-white/80">
                <span className="h-3 w-3 rounded-full" style={{ background: COLOR_ESTAT[pis.estat] }} /> {t(NOM_ESTAT[pis.estat])}
              </p>
              <h3 className="mt-1 text-4xl font-light tracking-tight">{t("Pis")} {pis.id}</h3>
            </div>
            <button type="button" onClick={() => canvia("edifici", null)} aria-label={t("Tancar la fitxa")} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl leading-none hover:bg-white/20">×</button>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[[`${pis.m2} m²`, "Superfície"], [`${pis.terrassa} m²`, "Terrassa"], [String(pis.dorm), "Dormitoris"]].map(([v, k]) => (
              <div key={k} className="flex flex-col-reverse rounded-2xl bg-white/10 px-1 py-3">
                <dt className="text-[0.95rem] text-white/75">{t(k)}</dt>
                <dd className="text-xl font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={() => canvia(vista === "pis" ? "edifici" : "pis", pis.id)} className="mt-4 flex h-14 w-full items-center justify-center rounded-full bg-accent-lime text-lg font-semibold text-black transition-transform hover:scale-[1.02]">
            {vista === "pis" ? t("Tornar a l'edifici") : t("Obrir el pis per dins")}
          </button>
          <div className="mt-4 hidden rounded-2xl bg-white p-3 md:block">
            <Planol pis={pis} />
          </div>
          <div className="mt-4 hidden md:block">
            <p className="text-base text-white/80">{t("El missatge que rebries:")}</p>
            <p className="mt-2 rounded-2xl rounded-tl-sm bg-[#d9fdd3] px-4 py-3 text-[1.05rem] leading-snug text-[#111b21]">
              {t("Hola! M'interessa el pis")} <strong>{pis.id}</strong> ({pis.dorm} {t("dorm.")}, {pis.m2} m²). {t("El puc veure?")}
            </p>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="absolute inset-x-3 bottom-3 flex flex-col items-center gap-2 md:bottom-5">
        <div className={`flex w-full max-w-[38rem] items-center gap-4 rounded-full px-5 py-2.5 ${VIDRE}`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 shrink-0 text-accent-lime" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {hora > 20 || hora < 7 ? <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" /> : <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5" /></>}
          </svg>
          <input type="range" min={7} max={22} step={0.1} value={hora} onChange={(e) => posaHora(+e.target.value)} aria-label={t("Hora del dia")} aria-valuetext={rellotge} className="maqueta-hora h-8 min-w-0 flex-1 cursor-pointer" />
          <output className="w-14 text-right text-lg font-medium tabular-nums">{rellotge}</output>
        </div>
        <div className={`flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none] ${VIDRE}`}>
          <Boto actiu={vista === "edifici" && !id} onClick={() => canvia("edifici", null)}>{t("Edifici")}</Boto>
          <Boto actiu={vista === "plantes"} onClick={() => canvia("plantes", null)}>{t("Per plantes")}</Boto>
          <Boto actiu={vista === "estat"} onClick={() => canvia("estat", null)}>{t("Disponibilitat")}</Boto>
          <Boto actiu={vista === "pis"} onClick={() => canvia("pis", id ?? "2.2")}>{t("Per dins")}</Boto>
          <Boto
            actiu={hivern}
            onClick={() => {
              setHivern(!hivern);
              esc.current?.hivern(!hivern);
            }}
          >
            {t("Hivern")}
          </Boto>
          <span className="hidden gap-1 md:flex">
            <button type="button" aria-label={t("Allunyar")} onClick={() => esc.current?.zoom(-1)} className="h-12 w-12 rounded-full text-2xl hover:bg-white/15">−</button>
            <button type="button" aria-label={t("Acostar")} onClick={() => esc.current?.zoom(1)} className="h-12 w-12 rounded-full text-2xl hover:bg-white/15">+</button>
          </span>
        </div>
      </div>

      {!pis && (
        <div className="pointer-events-none absolute right-5 top-5 hidden max-w-[17rem] rounded-3xl px-5 py-4 text-[1.05rem] leading-snug md:block border border-white/15 bg-[#0b1424]/85">
          {t("Arrossega per girar. Toca un pis per obrir-lo.")}
          <span className="mt-1 block text-white/80">{t("Edifici de mostra")}</span>
        </div>
      )}
      <a href={parlem} className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-5 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-black">{t("Vull una maqueta així")}</a>
    </div>
  );
};

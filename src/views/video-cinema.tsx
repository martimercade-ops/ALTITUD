"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/client";

const B = "/assets/altitud/projectes/henkan-cuina";

const TEXT = {
  ca: { et: "Projecte d'interiorisme", titol: "Hi ha espais que s'han de recórrer.", text: "Una cuina de Henkan Spaces, l'estudi d'interiorisme de la Massana, explicada en 37 segons.", cta: "Veure el projecte", so: "Activa el so", mut: "Silencia", play: "Reprodueix el vídeo", pausa: "Pausa el vídeo" },
  es: { et: "Proyecto de interiorismo", titol: "Hay espacios que se tienen que recorrer.", text: "Una cocina de Henkan Spaces, el estudio de interiorismo de La Massana, contada en 37 segundos.", cta: "Ver el proyecto", so: "Activar el sonido", mut: "Silenciar", play: "Reproducir el vídeo", pausa: "Pausar el vídeo" },
  fr: { et: "Projet d'intérieur", titol: "Certains espaces se parcourent.", text: "Une cuisine signée Henkan Spaces, le studio d'architecture d'intérieur de La Massana, racontée en 37 secondes.", cta: "Voir le projet", so: "Activer le son", mut: "Couper le son", play: "Lire la vidéo", pausa: "Mettre en pause" },
  en: { et: "Interior design project", titol: "Some spaces need to be walked through.", text: "A kitchen by Henkan Spaces, the interior design studio in La Massana, told in 37 seconds.", cta: "See the project", so: "Turn sound on", mut: "Mute", play: "Play the video", pausa: "Pause the video" },
} as const;

/** Vídeo horitzontal a tota l'amplada: només es carrega i es reprodueix quan es veu */
export const VideoCinema = ({ ambEnllac = true, fons = "bg-[#0b1424]" }: { ambEnllac?: boolean; fons?: string }) => {
  const { lang } = useI18n();
  const x = TEXT[lang];
  const video = useRef<HTMLVideoElement>(null);
  const pausat = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [vist, setVist] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return v.pause();
        if (quiet || pausat.current) return;
        if (!v.src) v.src = window.innerWidth < 768 ? `${B}-m.mp4` : `${B}.mp4`;
        v.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const alterna = () => {
    const v = video.current;
    if (!v) return;
    if (!v.paused) {
      pausat.current = true;
      return v.pause();
    }
    pausat.current = false;
    if (!v.src) v.src = window.innerWidth < 768 ? `${B}-m.mp4` : `${B}.mp4`;
    v.play().catch(() => {});
  };

  const boto = "flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black";

  return (
    <section aria-label={`Henkan Spaces · ${x.et}`} className={`${fons} px-4 py-16 md:px-8 md:py-24`}>
      <div className="relative mx-auto aspect-[4/5] max-w-[100rem] overflow-hidden rounded-[28px] bg-[#191512] text-white sm:aspect-video md:rounded-[40px]">
        <picture>
          <source media="(max-width: 767px)" srcSet={`${B}-m.webp`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${B}.webp`} alt="Cuina de Henkan Spaces amb illa de pedra, fusta de roure i línies de llum" width={1920} height={1080} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[72%_50%] sm:object-center" />
        </picture>
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => { setPlaying(true); setVist(true); }}
          onPause={() => setPlaying(false)}
          className={`absolute inset-0 h-full w-full object-cover object-[72%_50%] transition-opacity duration-700 sm:object-center ${vist ? "opacity-100" : "opacity-0"}`}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(0_0_0/0.72))]" />
        <div className="absolute right-4 top-4 flex gap-2 md:right-8 md:top-8">
          <button type="button" onClick={alterna} aria-label={playing ? x.pausa : x.play} className={boto}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}</svg>
          </button>
          <button type="button" onClick={() => { const v = video.current; if (v) { v.muted = !v.muted; setMuted(v.muted); } }} aria-label={muted ? x.so : x.mut} className={boto}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" />{muted ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}</svg>
          </button>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-6 p-6 md:flex-row md:items-end md:justify-between md:p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/75">Henkan Spaces · {x.et}</p>
            <h2 className="mt-4 max-w-[18ch] text-[2rem] font-light leading-[1.04] tracking-tight md:text-[3.25rem]">{x.titol}</h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/80 md:text-base">{x.text}</p>
          </div>
          {ambEnllac && (
            <Link href="/projectes/henkan" className="inline-flex h-12 shrink-0 items-center gap-3 self-start rounded-full bg-white pl-6 pr-2 text-sm font-semibold text-black transition-transform hover:scale-[1.02] md:self-auto">
              {x.cta}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">→</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

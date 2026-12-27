"use client";

import { useEffect, useState } from "react";
import { GoogleMark } from "@/views/reviews";

/** Ressenyes de Google que van apareixent en una cantonada */
export const ReviewToasts = ({ items, side = "right" }: { items: { name: string; text: string }[]; side?: "left" | "right" }) => {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (closed || !items.length) return;
    let t: ReturnType<typeof setTimeout>;
    const cycle = (first: boolean) => {
      t = setTimeout(
        () => {
          setShown(true);
          t = setTimeout(() => {
            setShown(false);
            t = setTimeout(() => {
              setI((v) => (v + 1) % items.length);
              cycle(false);
            }, 600);
          }, 6000);
        },
        first ? 4000 : 2500,
      );
    };
    cycle(true);
    return () => clearTimeout(t);
  }, [closed, items.length]);

  if (closed || !items.length) return null;
  const r = items[i];
  return (
    <aside
      aria-live="polite"
      aria-label="Ressenya de Google"
      className={`fixed bottom-20 ${side === "left" ? "left-6" : "right-6"} z-[65] hidden w-[340px] transition-all duration-500 sm:block ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="relative rounded-2xl border border-black/5 bg-white p-4 pr-9 text-black shadow-[0_20px_50px_rgb(11_20_36/0.25)]">
        <button
          type="button"
          onClick={() => setClosed(true)}
          aria-label="Tancar les ressenyes"
          className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full text-black/35 hover:bg-black/5 hover:text-black"
        >
          ×
        </button>
        <div className="flex items-center gap-2">
          <GoogleMark />
          <span className="text-[13px] font-semibold">{r.name}</span>
          <span className="ml-auto flex gap-0.5 pr-1" aria-label="5 estrelles">
            {[0, 1, 2, 3, 4].map((s) => (
              <svg key={s} viewBox="0 0 20 20" className="h-3 w-3 fill-[#fbbc04]" aria-hidden="true">
                <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" />
              </svg>
            ))}
          </span>
        </div>
        <p className="mt-2 line-clamp-3 text-[13px] leading-snug text-black/70">{r.text}</p>
      </div>
    </aside>
  );
};

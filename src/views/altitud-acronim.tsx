import { getI18n } from "@/i18n/server";
import { Reveal } from "@/components/common/reveal";
import type { LletraAltitud } from "@/data/mocks/altitud";

interface AltitudAcronimProps {
  id: string;
  eyebrow: string;
  titol: string;
  muted: string;
  intro: string;
  items: LletraAltitud[];
  /** Text de la vuitena targeta, la que tanca el cim */
  tancament: string;
  fosc?: boolean;
}

/** ALTITUD en gran, lletra a lletra, amb el significat de cadascuna */
export const AltitudAcronim = ({ id, eyebrow, titol, muted, intro, items, tancament, fosc = false }: AltitudAcronimProps) => {
  const { t } = getI18n();
  const paraula = items.map((i) => i.lletra).join("");

  return (
    <section
      aria-labelledby={id}
      className={`altd relative overflow-hidden px-5 py-24 md:px-8 md:py-32 ${fosc ? "altd-fosc bg-[#0b1424] text-white" : "text-[#171717]"}`}
    >
      {fosc && (
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_70%_at_15%_0%,rgb(47_91_255/0.28),transparent_70%),radial-gradient(45%_60%_at_100%_100%,rgb(46_155_255/0.18),transparent_70%)]" />
      )}

      <div className="relative z-10 mx-auto max-w-[88rem]">
        <Reveal className="reveal-up max-w-3xl">
          <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${fosc ? "text-white/50" : "text-black/45"}`}>{t(eyebrow)}</p>
          <h2 id={id} className="mt-4 text-[2rem] font-light leading-[1.08] tracking-tight md:text-[2.9rem]">
            {t(titol)} <span className={fosc ? "text-white/45" : "text-black/40"}>{t(muted)}</span>
          </h2>
          <p className={`mt-6 max-w-xl text-[16px] leading-relaxed ${fosc ? "text-white/70" : "text-black/60"}`}>{t(intro)}</p>
        </Reveal>

        {/* La paraula, que s'encén lletra a lletra */}
        <Reveal className="altd-mot mt-14 md:mt-20" threshold={0.3}>
          <p aria-label={paraula} className="flex justify-between font-light leading-[0.8] tracking-tight text-[clamp(4.2rem,17vw,15rem)]">
            {items.map((it, i) => (
              <span key={i} aria-hidden="true" className="altd-l" style={{ ["--i" as string]: i }}>
                {it.lletra}
              </span>
            ))}
          </p>
        </Reveal>

        {/* Una targeta per lletra */}
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
          {items.map((it, i) => (
            <Reveal
              as="li"
              key={i}
              className={`altd-card reveal-up group relative flex flex-col overflow-hidden rounded-3xl p-7 ${
                fosc ? "bg-white/[0.04] ring-1 ring-white/10" : "bg-white ring-1 ring-black/[0.06] shadow-[0_18px_40px_-28px_rgb(11_20_36/0.35)]"
              }`}
              style={{ transitionDelay: `${(i % 4) * 90}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <span aria-hidden="true" className="altd-inicial text-[4.5rem] font-light leading-none tracking-tight">
                  {it.lletra}
                </span>
                {it.fase && (
                  <span className={`mt-2 rounded-full px-3 py-1 text-[11px] font-medium ${fosc ? "bg-white/10 text-white/70" : "bg-black/[0.05] text-black/55"}`}>
                    {t(it.fase)}
                  </span>
                )}
              </div>
              <h3 className="mt-6 text-[1.35rem] font-normal tracking-tight">{t(it.paraula)}</h3>
              <p className={`mt-3 text-[15px] leading-relaxed ${fosc ? "text-white/65" : "text-black/60"}`}>{t(it.text)}</p>
            </Reveal>
          ))}

          {/* La vuitena: el cim */}
          <Reveal
            as="li"
            className="reveal-up relative flex flex-col justify-end overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#1f4bff,#0b1424_85%)] p-7 text-white"
            style={{ transitionDelay: "270ms" }}
          >
            <svg aria-hidden="true" viewBox="0 0 200 120" className="absolute right-0 top-0 h-28 w-48 opacity-30">
              <path d="M0 120 L70 30 L95 60 L130 10 L200 120 Z" fill="none" stroke="#fff" strokeWidth="1.5" />
              <circle cx="130" cy="10" r="4" fill="#fff" />
            </svg>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">{paraula}</p>
            <p className="mt-4 text-[1.35rem] font-light leading-snug tracking-tight">{t(tancament)}</p>
          </Reveal>
        </ol>
      </div>
    </section>
  );
};

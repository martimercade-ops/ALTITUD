import Link from "next/link";

/**
 * Capçalera del blog (índex): fons fosc amb llums que es mouen, títol gran amb paraula destacada,
 * temes i l'article destacat en una targeta de vidre.
 */
type Props = {
  eyebrow: string;
  titleA: string;
  titleB: string;
  intro: string;
  temes: string[];
  destacat: { href: string; categoria: string; titol: string; meta: string; cta: string; etiqueta: string };
  stats: { n: string; l: string }[];
};

export const BlogHero = ({ eyebrow, titleA, titleB, intro, temes, destacat, stats }: Props) => (
  <section className="blog-hero relative isolate overflow-hidden bg-[#070d19] px-6 pb-20 pt-32 text-white md:px-10 md:pb-28 md:pt-44">
    {/* Llums i textura */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <span className="blog-orb left-[-10%] top-[-20%] h-[38rem] w-[38rem] bg-[#2b72e2]/45" />
      <span className="blog-orb blog-orb--b right-[-15%] top-[10%] h-[32rem] w-[32rem] bg-[#c6f432]/20" />
      <span className="blog-orb blog-orb--c bottom-[-30%] left-[30%] h-[30rem] w-[30rem] bg-[#7c4dff]/30" />
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />
    </div>

    <div className="mx-auto grid max-w-6xl items-end gap-12 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <p className="blog-in flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-lime" />
          {eyebrow}
        </p>
        <h1 className="blog-in mt-6 text-[2.6rem] font-light leading-[1.02] tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-[4.6rem]">
          {titleA}{" "}
          <span className="bg-gradient-to-r from-accent-lime via-[#8ff0c7] to-[#6aa8ff] bg-clip-text font-normal text-transparent">{titleB}</span>
        </h1>
        <p className="blog-in mt-8 max-w-xl text-lg leading-relaxed text-white/75 [animation-delay:160ms]">{intro}</p>
        <ul className="blog-in mt-8 flex flex-wrap gap-2 [animation-delay:240ms]">
          {temes.map((t) => (
            <li key={t} className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-sm text-white/80 backdrop-blur">
              {t}
            </li>
          ))}
        </ul>
        <dl className="blog-in mt-10 flex gap-10 [animation-delay:320ms]">
          {stats.map((s) => (
            <div key={s.l}>
              <dt className="sr-only">{s.l}</dt>
              <dd className="text-3xl font-light tabular-nums">{s.n}</dd>
              <dd className="mt-1 text-xs uppercase tracking-[0.2em] text-white/50">{s.l}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Link
        href={destacat.href}
        className="blog-in group relative block overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.06] p-8 backdrop-blur-xl transition-transform duration-500 [animation-delay:200ms] hover:-translate-y-1 md:p-10"
      >
        <span aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-lime/30 blur-3xl transition-opacity duration-500 group-hover:opacity-80" />
        <span className="relative inline-flex items-center gap-2 rounded-full bg-accent-lime px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-black">
          ★ {destacat.etiqueta}
        </span>
        <p className="relative mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#8fb6ff]">{destacat.categoria}</p>
        <h2 className="relative mt-3 text-[1.7rem] font-light leading-snug tracking-tight md:text-[2rem]">{destacat.titol}</h2>
        <p className="relative mt-5 text-sm text-white/55">{destacat.meta}</p>
        <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold">
          {destacat.cta}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </Link>
    </div>
  </section>
);

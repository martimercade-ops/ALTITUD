import Image from "next/image";
import { SiteNav } from "@/views/site-nav";
import { SiteFooter } from "@/views/site-footer";
import { getI18n } from "@/i18n/server";
import { footerContent } from "@/data/mocks/contact";
import { GOOGLE_REVIEWS, homeContent, homeNav } from "@/data/mocks/home";
import { PDE_GRUPS } from "@/data/mocks/pde";
import { CalculadoraPde } from "@/views/pde/calculadora";
import { TriaMida } from "@/views/pde/mida";
import { Preparat } from "@/views/pde/preparat";
import { Videotrucada } from "@/views/pde/videotrucada";
import { TEXTOS_PDE, URL_CATALEG, URL_SOLUCIONS, URL_TANCAMENT, euros } from "@/views/pde/textos";

/** Ressenyes reals de Google de clients de web, SEO i continguts */
const RESSENYES = ["Ainoa Almacellas", "Hotel NIU", "Jaime Ribolleda"];

export const PdePagina = () => {
  const { t, T, h, lang } = getI18n();
  const x = TEXTOS_PDE[lang];
  const ressenyes = homeContent.reviews.items.filter((r) => RESSENYES.includes(r.name));
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: x.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const h2 = "text-[2.5rem] font-light leading-[1.04] tracking-tight md:text-6xl";
  const enllac = [URL_CATALEG, GOOGLE_REVIEWS, null, null];

  return (
    <div lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <SiteNav {...T(homeNav)} homeHref={h("/")} navLabel={t("Principal")} />
      <main id="top" className="lletra-llegible w-full bg-white text-[#171717]">
        {/* Capçalera: la promesa i la primera pregunta */}
        <section aria-labelledby="pde-title" className="relative overflow-hidden bg-[#0b1424] text-white">
          <div className="pde-zoom absolute inset-0">
            <Image src="/assets/altitud/nevado-3.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[50%_65%]" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(95deg,rgb(11_20_36/0.94),rgb(11_20_36/0.78)_50%,rgb(11_20_36/0.3))]" />
          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-32 md:px-10 md:pt-40 lg:min-h-svh lg:grid-cols-[1fr_27rem] lg:gap-16 lg:pb-20">
            <div>
              <p className="inline-flex items-center gap-3 rounded-full bg-white/15 px-5 py-2.5 text-base leading-snug md:text-lg">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ffb020]" />
                {x.estat}
              </p>
              <h1 id="pde-title" className="mt-7 max-w-[15ch] text-[2.75rem] font-light leading-[1.02] tracking-tight sm:text-6xl xl:text-[5rem]">
                {x.h1a} <strong className="whitespace-nowrap font-semibold text-accent-lime">{x.h1b}</strong> {x.h1c}
              </h1>
              <p className="mt-7 max-w-[36rem] text-xl leading-relaxed text-white/90">{x.sub}</p>
            </div>
            <TriaMida x={x} lang={lang} />
          </div>
        </section>

        {/* Confiança: tot es pot comprovar */}
        <ul className="bg-[#0b1424] text-white">
          <li className="mx-auto max-w-7xl px-5 pb-12 md:px-10">
            <ul className="grid gap-x-10 gap-y-7 border-t border-white/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
              {x.conf.map(([a, b], i) => {
                const c = (
                  <>
                    <strong className="block text-2xl font-semibold">{a}{enllac[i] && <span aria-hidden="true" className="ml-1.5 text-accent-lime">↗</span>}</strong>
                    <span className="mt-1 block text-lg leading-snug text-white/80">{b}</span>
                  </>
                );
                return <li key={a}>{enllac[i] ? <a href={enllac[i]!} target="_blank" rel="noopener noreferrer" className="block underline-offset-4 hover:underline">{c}</a> : c}</li>;
              })}
            </ul>
          </li>
        </ul>

        <CalculadoraPde x={x} lang={lang} privacitat={h("/privacy-policy")} />

        {/* Per ordre d'arribada */}
        <section aria-labelledby="pde-ordre" className="bg-[#0b1424] text-white">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <h2 id="pde-ordre" className={`max-w-[20ch] ${h2}`}>{x.ordreH}</h2>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-white/85">{x.ordreP}</p>
            <ol className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-8">
              {x.linia.map(([any, a, b], i) => (
                <li key={any} className={`border-t-4 pt-6 ${i === 2 ? "border-accent-lime" : "border-white/30"}`}>
                  <p className={`text-6xl font-light tracking-tight ${i === 2 ? "text-accent-lime" : ""}`}>{any}</p>
                  <p className="mt-4 text-2xl leading-snug">{a}</p>
                  <p className="mt-2 text-lg leading-relaxed text-white/80">{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Preparat x={x} />

        {/* Qui fa què */}
        <section aria-labelledby="pde-qui" className="bg-[#f2f4f8]">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <h2 id="pde-qui" className={`max-w-[20ch] ${h2}`}>{x.quiH}</h2>
            <ol className="mt-14 border-b border-black/15">
              {x.qui.map(([k, tu, nos], i) => (
                <li key={k} className="grid gap-5 border-t border-black/15 py-8 lg:grid-cols-[17rem_1fr_1.25fr] lg:gap-10">
                  <h3 className="text-3xl font-light tracking-tight"><span className="mr-3 tabular-nums text-[#2f5bff]">{i + 1}</span>{k}</h3>
                  <p className="text-xl leading-snug text-black/70"><span className="mb-1 block text-base font-semibold text-black/60">{x.quiTu}</span>{tu}</p>
                  <p className="text-xl leading-snug"><span className="mb-1 block text-base font-semibold text-[#2f5bff]">{x.quiNos}</span>{nos}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Catàleg oficial */}
        <section aria-labelledby="pde-cat" className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <h2 id="pde-cat" className={`max-w-[22ch] ${h2}`}>{x.catH}</h2>
            <p className="mt-6 text-xl leading-relaxed text-black/70">
              {x.catP} <a href={URL_CATALEG} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#2f5bff] underline underline-offset-4">{x.catL} ↗</a>
            </p>
            <div className="mt-12 gap-14 lg:columns-2">
              {PDE_GRUPS.map((g) => (
                <table key={g.id} className="mb-12 w-full break-inside-avoid text-left text-lg">
                  <caption className="pb-3 text-left text-2xl">{g.nom[lang]}</caption>
                  <thead className="sr-only"><tr><th>{g.nom[lang]}</th><th>{x.colAjut}</th><th>{x.colMax}</th></tr></thead>
                  <tbody>
                    {g.items.map((s) => (
                      <tr key={s.id} className="border-t border-black/12">
                        <td className="py-3.5 pr-4 leading-snug">{s.nom[lang]}</td>
                        <td className="w-16 whitespace-nowrap py-3.5 text-right font-semibold text-[#2f5bff]">{s.pct} %</td>
                        <td className="w-28 whitespace-nowrap py-3.5 pl-3 text-right tabular-nums">{euros(s.max, lang)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ))}
            </div>
          </div>
        </section>

        {/* Ressenyes */}
        <section aria-labelledby="pde-ress" className="bg-[#f2f4f8]">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <h2 id="pde-ress" className={h2}>{x.resenyesH}</h2>
            <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
              {ressenyes.map((r) => (
                <figure key={r.name}>
                  <p aria-label="5/5" className="text-2xl tracking-widest text-[#e09a00]">★★★★★</p>
                  <blockquote className="mt-4 text-xl leading-relaxed">{r.text}</blockquote>
                  <figcaption className="mt-4 text-lg font-semibold">{r.name}</figcaption>
                </figure>
              ))}
            </div>
            <a href={GOOGLE_REVIEWS} target="_blank" rel="noopener noreferrer" className="mt-12 inline-block text-xl font-semibold text-[#2f5bff] underline underline-offset-4">{x.resenyesL} ↗</a>
          </div>
        </section>

        {/* Preguntes */}
        <section aria-labelledby="pde-faq" className="bg-white">
          <div className="mx-auto max-w-5xl px-5 py-20 md:px-10 md:py-28">
            <h2 id="pde-faq" className={h2}>{x.faqH}</h2>
            <div className="mt-12 border-b border-black/15">
              {x.faq.map(([q, a]) => (
                <details key={q} className="group border-t border-black/15 py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-2xl leading-snug">
                    {q}
                    <span aria-hidden="true" className="text-3xl font-light text-[#2f5bff] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 max-w-3xl text-xl leading-relaxed text-black/70">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Videotrucada x={x} />

        {/* Tancament */}
        <section className="bg-[#2f5bff] text-white">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <h2 className={`max-w-[18ch] ${h2}`}>{x.fiH}</h2>
            <p className="mt-6 text-xl leading-relaxed">{x.fiP}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href="#calculadora" className="inline-flex min-h-16 items-center rounded-full bg-accent-lime px-9 text-xl font-semibold text-black transition-transform hover:scale-[1.02]">{x.fiB}</a>
              <a href="tel:+376670222" className="text-xl font-medium underline underline-offset-4">{x.truca}: +376 670 222</a>
            </div>
            <p className="mt-14 text-base text-white/85">
              {x.fonts}{" "}
              <a href={URL_SOLUCIONS} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">andorra-digital.com</a>,{" "}
              <a href={URL_TANCAMENT} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">govern.ad</a>
            </p>
          </div>
        </section>

        <SiteFooter content={T(footerContent)} />
      </main>
    </div>
  );
};

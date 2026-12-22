import Link from "next/link";
import { getI18n } from "@/i18n/server";
import type { Service } from "@/data/mocks/services";

/** Targetes amb els plans mensuals d'un servei. Els textos ja arriben traduïts. */
export const ServicePlans = ({ service, parlem }: { service: Service; parlem: string }) => {
  const { t, lang } = getI18n();
  const { plans = [], plansLink } = service;
  const num = (n: number) => new Intl.NumberFormat(lang, { useGrouping: "always" } as Intl.NumberFormatOptions).format(n);
  return (
    <section id="plans" aria-labelledby="plans-title" className="mx-auto -mt-4 max-w-6xl scroll-mt-28 px-6 pb-20 md:px-10 md:pb-24">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-small">{t("Plans i preus")}</p>
      <h2 id="plans-title" className="mt-4 max-w-[22ch] text-[2rem] font-light leading-[1.08] tracking-tight md:text-[2.75rem]">
        {service.plansTitle ?? t("Tria quanta cura necessita la teva web.")}
      </h2>
      <p className="mt-5 max-w-3xl text-base text-black/60">{service.plansNote ?? t("Sense permanència. Preus sense IGI.")}</p>
      {plans.some((p) => p.yearly) && (
        <p className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-accent-lime px-5 py-3 text-base text-black">
          <strong className="font-semibold">{t("Oferta anual 10+2")}</strong>
          <span>{t("Pagues 10 mesos de cop i en tens 12.")}</span>
        </p>
      )}
      {plansLink && (
        <Link href={plansLink.href} className="mt-3 block w-fit text-base font-medium underline decoration-black/25 underline-offset-4 hover:decoration-black">
          {plansLink.label} →
        </Link>
      )}
      <ul className={`mt-12 grid gap-5 ${plans.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
        {plans.map((p) => {
          const f = p.featured;
          return (
            <li key={p.id} className={`flex flex-col rounded-3xl p-8 ${f ? "bg-[#0b1424] text-white" : "border border-black/10 bg-white"}`}>
              <div className="flex min-h-7 items-center justify-between gap-3">
                <h3 className="text-xl font-medium tracking-tight">{p.name}</h3>
                {f && <span className="rounded-full bg-accent-lime px-3 py-1 text-xs font-semibold text-black">{t("Recomanat")}</span>}
              </div>
              <p className={`mt-3 text-[0.95rem] leading-relaxed lg:min-h-12 ${f ? "text-white/70" : "text-black/60"}`}>{p.ideal}</p>
              <p className="mt-6 flex flex-wrap items-baseline gap-1.5">
                {p.unic && <span className={f ? "text-white/70" : "text-black/60"}>{p.unic}</span>}
                <span className="text-5xl font-light tracking-tight">{p.price ? `${num(p.price)} €` : t("A mida")}</span>
                {p.price && !p.unic && <span className={f ? "text-white/70" : "text-black/60"}>{t("/mes")}</span>}
              </p>
              <p className={`mt-2 text-sm lg:min-h-10 ${f ? "text-white/70" : "text-black/60"}`}>
                {p.price && p.yearly ? (
                  <>
                    <strong className={`font-semibold ${f ? "text-white" : "text-black"}`}>10+2: {num(p.yearly)} €{t("/any")}</strong> · {t("t'estalvies")} {num(p.price * 12 - p.yearly)} €
                  </>
                ) : (
                  p.nota
                )}
              </p>
              <p className={`mt-6 border-t pt-6 font-medium ${f ? "border-white/15 text-accent-lime" : "border-black/10"}`}>{p.changes}</p>
              <ul className="mt-4 mb-8 flex flex-col gap-3">
                {p.features.map((x) => (
                  <li key={x} className={`flex gap-3 text-[0.95rem] leading-snug ${f ? "text-white/85" : "text-black/70"}`}>
                    <svg aria-hidden="true" viewBox="0 0 20 20" className={`mt-0.5 h-4 w-4 shrink-0 ${f ? "text-accent-lime" : "text-[#2f5bff]"}`}>
                      <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {x}
                  </li>
                ))}
              </ul>
              <Link
                href={`${parlem}&pla=${p.id}`}
                aria-label={`${t("Vull aquest pla")}: ${p.name}`}
                className={`mt-auto inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition-transform hover:scale-[1.02] ${f ? "bg-accent-lime text-black" : "bg-black text-white"}`}
              >
                {t("Vull aquest pla")}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

/** Taula comparativa dels plans. Al mòbil, el nom de cada fila va a sobre dels tres valors. */
export const ServiceCompare = ({ service, parlem }: { service: Service; parlem: string }) => {
  const { t } = getI18n();
  const { plans = [], compare: rows = [], extras, bons } = service;
  const cols = plans.length === 2 ? "grid-cols-2" : "grid-cols-3";
  const span = plans.length === 2 ? "col-span-2" : "col-span-3";
  const cel = (i: number) => `px-2 py-3 text-center align-middle md:px-4 md:py-4 ${plans[i].featured ? "bg-[#eef2ff]" : ""}`;
  return (
    <section id="comparativa" aria-labelledby="compare-title" className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-32 md:px-10 md:pb-40">
      <h2 id="compare-title" className="text-[1.75rem] font-light leading-[1.08] tracking-tight md:text-[2.25rem]">{t("Què entra a cada pla")}</h2>
      <div className="mt-8 overflow-clip rounded-3xl border border-black/10 bg-white">
        <table role="table" className="block w-full border-collapse text-sm md:table md:text-[0.95rem]">
          <thead role="rowgroup" className="block md:table-header-group">
            <tr role="row" className={`grid ${cols} md:table-row`}>
              <th role="columnheader" scope="col" className="sr-only md:not-sr-only md:w-[40%] md:px-8 md:py-5 md:text-left md:font-medium md:text-black/60">{t("Servei")}</th>
              {plans.map((p, i) => (
                <th key={p.id} role="columnheader" scope="col" className={`${cel(i)} font-medium`}>
                  <span className="block text-base md:text-lg">{p.name}</span>
                  <span className="block text-xs font-normal text-black/60 md:text-sm">{p.price} €{t("/mes")}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block md:table-row-group">
            {rows.map((r) => (
              <tr key={r.label} role="row" className={`grid ${cols} border-t border-black/10 md:table-row`}>
                <th role="rowheader" scope="row" className={`${span} bg-paper px-4 py-2.5 text-left font-medium md:bg-transparent md:px-8 md:py-4 md:font-normal`}>{r.label}</th>
                {r.values.map((v, i) => (
                  <td key={plans[i].id} role="cell" className={cel(i)}>
                    {typeof v === "string" ? v : v ? (
                      <>
                        <svg aria-hidden="true" viewBox="0 0 20 20" className="mx-auto h-5 w-5 text-[#2f5bff]">
                          <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="sr-only">{t("Inclòs")}</span>
                      </>
                    ) : (
                      <>
                        <span aria-hidden="true" className="text-black/35">—</span>
                        <span className="sr-only">{t("No inclòs")}</span>
                      </>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {extras && (
        <div className="mt-8">
          <h3 className="text-lg font-medium tracking-tight">{t("Va a part")}</h3>
          <dl className="mt-3 grid gap-x-10 md:grid-cols-2">
            {extras.map((e) => (
              <div key={e.label} className="flex justify-between gap-4 border-b border-black/10 py-3 text-[0.95rem]">
                <dt className="text-black/70">{e.label}</dt>
                <dd className="text-right font-medium">{e.price}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {bons && (
        <div id="hores" className="mt-20 scroll-mt-28">
          <h2 className="text-[1.75rem] font-light leading-[1.08] tracking-tight md:text-[2.25rem]">{t("Només vols canvis puntuals? Paga per hores.")}</h2>
          <p className="mt-4 max-w-3xl text-base text-black/60">{t("Sense quota mensual. Es paga per avançat i les hores del bo duren 12 mesos. Preus sense IGI.")}</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {bons.map((b) => (
              <li key={b.id} className="flex flex-col rounded-3xl border border-black/10 bg-white p-7">
                <h3 className="text-lg font-medium tracking-tight">{b.name}</h3>
                <p className="mt-4 text-4xl font-light tracking-tight">{b.price} €</p>
                <p className="mt-2 text-sm text-black/60">{b.hour} € {t("per hora")}</p>
                <Link href={`${parlem}&pla=${b.id}`} aria-label={`${t("Demanar")}: ${b.name}`} className="mt-6 inline-flex h-11 items-center justify-center rounded-full border border-black/20 px-6 text-sm font-semibold hover:border-black">
                  {t("Demanar")}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};

/** Preguntes freqüents del servei, amb dades FAQPage */
export const ServiceFaqs = ({ faqs }: { faqs: NonNullable<Service["faqs"]> }) => {
  const { t } = getI18n();
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section aria-labelledby="service-faq" className="mx-auto max-w-4xl px-6 py-24 md:px-10 md:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <h2 id="service-faq" className="text-[2rem] font-light leading-[1.08] tracking-tight md:text-[2.75rem]">{t("Preguntes freqüents")}</h2>
      <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
        {faqs.map((f) => (
          <details key={f.q} className="group py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium">
              {f.q}
              <span aria-hidden="true" className="text-2xl font-light transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-4 text-[16px] leading-relaxed text-black/65">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

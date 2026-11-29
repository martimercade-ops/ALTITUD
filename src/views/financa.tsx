import Link from "next/link";
import { SiteNav } from "@/views/site-nav";
import { SiteFooter } from "@/views/site-footer";
import { getI18n } from "@/i18n/server";
import { footerContent } from "@/data/mocks/contact";
import { homeNav } from "@/data/mocks/home";
import { siteConfig } from "@/lib/site";

/** Finançament 0%: pagar la web, la botiga, el CRM o el pla de màrqueting a terminis, sense interessos */
type L = "ca" | "es";

const TX = {
  ca: {
    ruta: "/financament",
    title: "Finançament sense interessos fins a 12 mesos: web, botiga online i CRM | Altitud Digital",
    description:
      "Paga la teva web, botiga online, CRM a mida o projecte digital en fins a 12 quotes mensuals, sense interessos sense préstecs bancaris. Per contracte i gir bancari. Finançament directe d'Altitud Digital per a empreses d'Andorra.",
    eyebrow: "Finançament 0%",
    h1a: "El teu projecte ara,",
    h1b: "fins a 12 mesos sense interessos.",
    intro:
      "No cal que esperis a tenir tot el pressupost per fer la web nova, la botiga online o el CRM que necessites. Ho finances directament amb nosaltres, en fins a 12 quotes mensuals, sense interessos i sense préstecs bancaris. Tot queda per contracte i les quotes es cobren per gir bancari.",
    cta: "Demana el teu pla de pagament",
    ctaHref: "/parlem",
    punts: [
      ["0% d'interessos", "Pagues el mateix preu que al comptat, repartit en quotes."],
      ["Tot per contracte", "Signem un contracte amb l'import, les quotes i les dates: sense sorpreses per a ningú."],
      ["Fins a 12 mesos", "Tries entre 3 i 12 quotes mensuals, segons el projecte i el teu flux de caixa."],
      ["Gir bancari", "Les quotes es cobren cada mes per gir bancari al teu compte, sense haver de recordar-te'n."],
    ] as [string, string][],
    queH: "Què pots finançar",
    que: [
      "Pàgines web i botigues online (WordPress, WooCommerce, Shopify, PrestaShop o a mida)",
      "CRM i ERP a mida i automatitzacions amb IA",
      "Xatbots amb intel·ligència artificial",
      "Branding i identitat visual",
      "Producció de vídeo, fotografia i pòdcast",
      "Plans de llançament per a empreses noves",
    ],
    comH: "Com funciona",
    com: [
      ["Ens expliques el projecte", "Fem una reunió i et preparem el pressupost tancat."],
      ["Triem les quotes", "Tries en quants mesos ho vols pagar, fins a 12, sense interessos."],
      ["Signem el contracte", "Hi consta l'import, les quotes i el compte per al gir bancari. Amb la primera quota posem el projecte en marxa."],
      ["Gir mensual", "Cada mes es cobra la quota per gir bancari fins a completar l'import."],
    ] as [string, string][],
    pdeH: "I si a més tens l'ajut PDE?",
    pdeP: "Els ajuts del Programa de Digitalització d'Empreses cobreixen entre el 30% i el 50% de solucions com la web, el SEO o la IA. Pots finançar amb nosaltres la part que no cobreix l'ajut i pagar-la poc a poc.",
    pdeLink: "Veure els ajuts PDE",
    pdeHref: "/ajuts-pde",
    condH: "Condicions",
    cond: [
      "Per a projectes a partir de 600 € (IVA/IGI no inclòs).",
      "De 3 a 12 quotes mensuals iguals, sense interessos ni comissions d'obertura.",
      "La primera quota es paga en signar el contracte i les següents per gir bancari el dia 5 de cada mes.",
      "Contracte de finançament signat per les dues parts, amb l'import, el calendari de quotes i les dades bancàries.",
      "Pots avançar el pagament quan vulguis, sense cap penalització.",
      "Per a empreses i autònoms amb activitat a Andorra. La concessió està subjecta a la nostra aprovació.",
      "La propietat del projecte (dominis, codi, accessos) es transfereix en completar el pagament.",
    ],
    faqH: "Preguntes freqüents",
    faq: [
      ["Té algun cost el finançament?", "No. És sense interessos: pagues el mateix que pagaries al comptat, repartit en quotes mensuals."],
      ["En quants mesos ho puc pagar?", "De 3 a 12 mesos, en quotes iguals. Ho acordem amb tu en preparar el pressupost."],
      ["Com es paga?", "Tot queda per contracte i les quotes es cobren cada mes per gir bancari al compte de la teva empresa. No has de demanar cap préstec: el finançament és directe amb Altitud Digital."],
      ["Hi ha import mínim?", "Sí, el finançament és per a projectes a partir de 600 €."],
      ["Puc pagar abans d'hora?", "Sí, pots avançar quotes o liquidar l'import pendent quan vulguis, sense penalització."],
      ["Puc finançar serveis mensuals com les xarxes socials?", "Els serveis mensuals ja es paguen mes a mes. El finançament és per a projectes amb un import inicial, com una web, una botiga o un CRM."],
    ] as [string, string][],
  },
  es: {
    ruta: "/es/financiacion",
    title: "Financiación sin intereses hasta 12 meses: web, tienda online y CRM | Altitud Digital",
    description:
      "Paga tu web, tienda online, CRM a medida o proyecto digital en hasta 12 cuotas mensuales, sin intereses sin préstamos bancarios. Por contrato y giro bancario. Financiación directa de Altitud Digital para empresas de Andorra.",
    eyebrow: "Financiación 0%",
    h1a: "Tu proyecto ahora,",
    h1b: "hasta 12 meses sin intereses.",
    intro:
      "No hace falta esperar a tener todo el presupuesto para hacer la web nueva, la tienda online o el CRM que necesitas. Lo financias directamente con nosotros, en hasta 12 cuotas mensuales, sin intereses y sin préstamos bancarios. Todo queda por contrato y las cuotas se cobran por giro bancario.",
    cta: "Pide tu plan de pago",
    ctaHref: "/es/contacto",
    punts: [
      ["0% de intereses", "Pagas el mismo precio que al contado, repartido en cuotas."],
      ["Todo por contrato", "Firmamos un contrato con el importe, las cuotas y las fechas: sin sorpresas para nadie."],
      ["Hasta 12 meses", "Eliges entre 3 y 12 cuotas mensuales, según el proyecto y tu flujo de caja."],
      ["Giro bancario", "Las cuotas se cobran cada mes por giro bancario en tu cuenta, sin tener que acordarte."],
    ] as [string, string][],
    queH: "Qué puedes financiar",
    que: [
      "Páginas web y tiendas online (WordPress, WooCommerce, Shopify, PrestaShop o a medida)",
      "CRM y ERP a medida y automatizaciones con IA",
      "Chatbots con inteligencia artificial",
      "Branding e identidad visual",
      "Producción de vídeo, fotografía y podcast",
      "Planes de lanzamiento para empresas nuevas",
    ],
    comH: "Cómo funciona",
    com: [
      ["Nos cuentas el proyecto", "Hacemos una reunión y te preparamos el presupuesto cerrado."],
      ["Elegimos las cuotas", "Eliges en cuántos meses lo quieres pagar, hasta 12, sin intereses."],
      ["Firmamos el contrato", "Incluye el importe, las cuotas y la cuenta para el giro bancario. Con la primera cuota ponemos el proyecto en marcha."],
      ["Giro mensual", "Cada mes se cobra la cuota por giro bancario hasta completar el importe."],
    ] as [string, string][],
    pdeH: "¿Y si además tienes la ayuda PDE?",
    pdeP: "Las ayudas del Programa de Digitalització d'Empreses cubren entre el 30% y el 50% de soluciones como la web, el SEO o la IA. Puedes financiar con nosotros la parte que no cubre la ayuda y pagarla poco a poco.",
    pdeLink: "Ver las ayudas PDE",
    pdeHref: "/es/ayudas-pde-andorra",
    condH: "Condiciones",
    cond: [
      "Para proyectos a partir de 600 € (IVA/IGI no incluido).",
      "De 3 a 12 cuotas mensuales iguales, sin intereses ni comisiones de apertura.",
      "La primera cuota se paga al firmar el contrato y las siguientes por giro bancario el día 5 de cada mes.",
      "Contrato de financiación firmado por ambas partes, con el importe, el calendario de cuotas y los datos bancarios.",
      "Puedes adelantar el pago cuando quieras, sin ninguna penalización.",
      "Para empresas y autónomos con actividad en Andorra. La concesión está sujeta a nuestra aprobación.",
      "La propiedad del proyecto (dominios, código, accesos) se transfiere al completar el pago.",
    ],
    faqH: "Preguntas frecuentes",
    faq: [
      ["¿Tiene algún coste la financiación?", "No. Es sin intereses: pagas lo mismo que pagarías al contado, repartido en cuotas mensuales."],
      ["¿En cuántos meses lo puedo pagar?", "De 3 a 12 meses, en cuotas iguales. Lo acordamos contigo al preparar el presupuesto."],
      ["¿Cómo se paga?", "Todo queda por contrato y las cuotas se cobran cada mes por giro bancario en la cuenta de tu empresa. No tienes que pedir ningún préstamo: la financiación es directa con Altitud Digital."],
      ["¿Hay importe mínimo?", "Sí, la financiación es para proyectos a partir de 600 €."],
      ["¿Puedo pagar antes?", "Sí, puedes adelantar cuotas o liquidar el importe pendiente cuando quieras, sin penalización."],
      ["¿Puedo financiar servicios mensuales como las redes sociales?", "Los servicios mensuales ya se pagan mes a mes. La financiación es para proyectos con un importe inicial, como una web, una tienda o un CRM."],
    ] as [string, string][],
  },
};

export const financaMeta = (lang: L) => ({ title: TX[lang].title, description: TX[lang].description, url: TX[lang].ruta });

export const FinancaPage = ({ lang = "ca" }: { lang?: L }) => {
  const x = TX[lang];
  const { t, T, h } = getI18n();
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${siteConfig.url}${x.ruta}`,
    mainEntity: x.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <div lang={lang}>
      <SiteNav {...T(homeNav)} homeHref={h("/")} navLabel={t("Principal")} cta={{ label: lang === "ca" ? "Parlem" : "Contacto", href: x.ctaHref }} />
      <main id="top" className="w-full bg-hero-page text-[#171717]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />

        <section className="blog-hero relative isolate overflow-hidden bg-[#070d19] px-6 pb-20 pt-36 text-white md:px-10 md:pb-28 md:pt-44">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <span className="blog-orb left-[-10%] top-[-20%] h-[36rem] w-[36rem] bg-[#c6f432]/25" />
            <span className="blog-orb blog-orb--b right-[-10%] top-[20%] h-[30rem] w-[30rem] bg-[#2b72e2]/40" />
          </div>
          <div className="mx-auto max-w-5xl">
            <p className="blog-in flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-lime" />
              {x.eyebrow}
            </p>
            <h1 className="blog-in mt-6 text-[2.6rem] font-light leading-[1.05] tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-[4.4rem]">
              {x.h1a}{" "}
              <span className="bg-gradient-to-r from-accent-lime to-[#8ff0c7] bg-clip-text font-normal text-transparent">{x.h1b}</span>
            </h1>
            <p className="blog-in mt-8 max-w-2xl text-lg leading-relaxed text-white/75 [animation-delay:160ms]">{x.intro}</p>
            <Link href={x.ctaHref} className="blog-in mt-10 inline-block rounded-full bg-accent-lime px-8 py-4 font-semibold text-black [animation-delay:240ms]">
              {x.cta}
            </Link>
            <ul className="blog-in mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [animation-delay:320ms]">
              {x.punts.map(([tt, d]) => (
                <li key={tt} className="rounded-3xl border border-white/15 bg-white/[0.05] p-6 backdrop-blur">
                  <span className="text-xl">{tt}</span>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2 md:px-10">
          <div className="rounded-3xl bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            <h2 className="text-[1.6rem] font-light tracking-tight">{x.queH}</h2>
            <ul className="mt-6 space-y-3">
              {x.que.map((l) => (
                <li key={l} className="flex gap-3 text-[16px] leading-relaxed text-black/70">
                  <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f5bff]" />
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            <h2 className="text-[1.6rem] font-light tracking-tight">{x.comH}</h2>
            <ol className="mt-6 space-y-4">
              {x.com.map(([tt, d], i) => (
                <li key={tt} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-lime text-sm font-semibold text-black">{i + 1}</span>
                  <span>
                    <span className="block text-[16px] font-medium">{tt}</span>
                    <span className="text-[15px] text-black/60">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20 md:px-10">
          <div className="rounded-3xl bg-[#0b1424] p-8 text-white md:flex md:items-center md:justify-between md:gap-10 md:p-12">
            <div>
              <h2 className="text-[1.6rem] font-light tracking-tight md:text-[2rem]">{x.pdeH}</h2>
              <p className="mt-3 max-w-2xl text-white/70">{x.pdeP}</p>
            </div>
            <Link href={x.pdeHref} className="mt-6 inline-block shrink-0 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold md:mt-0">
              {x.pdeLink} →
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 pb-16 md:px-10">
          <h2 className="text-[1.75rem] font-light tracking-tight md:text-[2.25rem]">{x.condH}</h2>
          <ul className="mt-6 space-y-3 rounded-3xl border border-black/[0.08] p-8">
            {x.cond.map((c) => (
              <li key={c} className="flex gap-3 text-[15px] leading-relaxed text-black/70">
                <span aria-hidden="true" className="mt-[0.1em] text-[#2f5bff]">✓</span>
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-4xl px-6 pb-24 md:px-10">
          <h2 className="text-[1.75rem] font-light tracking-tight md:text-[2.25rem]">{x.faqH}</h2>
          <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
            {x.faq.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium">
                  {q}
                  <span aria-hidden="true" className="text-2xl font-light transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[16px] leading-relaxed text-black/65">{a}</p>
              </details>
            ))}
          </div>
        </section>
        <SiteFooter content={T(footerContent)} />
      </main>
    </div>
  );
};

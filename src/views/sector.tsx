import { VideoCinema } from "@/views/video-cinema";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/views/site-nav";
import { SiteFooter } from "@/views/site-footer";
import { CercaViva } from "@/views/cerca-viva";
import { ReelCard } from "@/views/reel-card";
import { Reveal } from "@/components/common/reveal";
import { getI18n } from "@/i18n/server";
import { siteConfig } from "@/lib/site";
import { footerContent } from "@/data/mocks/contact";
import { GOOGLE_REVIEWS, homeNav } from "@/data/mocks/home";
import { PDE_GRUPS, PDE_HREF } from "@/data/mocks/pde";
import { projectHref, projects } from "@/data/mocks/projects";
import { reels } from "@/data/mocks/reels";
import { serviceHref } from "@/data/mocks/services";
import { IMMOBILIARIES, sectorHref, sectors, type Sector, type SectorLang } from "@/data/sectors";
import { euros } from "@/views/pde/textos";

/** Textos comuns de les pàgines per sector */
export const TEXTOS_SECTORS = {
  ca: {
    title: "Màrqueting per sectors a Andorra: restaurants, hotels, comerços i més | Altitud Digital",
    description: "Màrqueting digital adaptat al teu sector a Andorra: restaurants, hotels, immobiliàries, comerços, salut, estètica, despatxos, construcció, esport, motor i entitats. Amb projectes reals de cadascun.",
    inici: "Inici", index: "Per sector",
    h1: "Cada sector es ven d'una manera.", sub: "Un restaurant necessita reserves aquesta nit; una constructora, un client que decidirà d'aquí a tres mesos. Tria el teu i mira què hi fem.",
    veure: "Veure què hi fem", busquen: "Exemples de com busca el teu client", negoci: "El teu negoci, aquí dalt", entitat: "La vostra entitat, aquí dalt", frase: "Amb horaris, fotos, ressenyes i un botó per contactar.",
    demana: "Demana pressupost", whats: "Escriu-nos per WhatsApp", waMsg: "Hola! Vinc de la pàgina de màrqueting per sectors:", google: "4,9 a Google · +100 empreses d'Andorra",
    projH: "Qui ja ho ha fet amb nosaltres", projL: "Veure el projecte", reelH: "Reels del sector", reelP: "Passa-hi el ratolí o toca'ls per veure'ls.", reelL: "Veure tots els projectes", pdeH: "Una part te la pot pagar el Govern", pdeP: "Amb les condicions del 2026, l'ajut PDE cobria aquestes solucions. La convocatòria del 2027 encara no té data i les condicions poden canviar.", pdeL: "Calcula el teu ajut", finsA: "fins a",
    faqH: "Preguntes que ens fan", fiH: "Parlem del teu {x}?", fiP: "Explica'ns què tens i què et falta. Et direm per on començaríem nosaltres.", altresH: "Altres sectors",
  },
  es: {
    title: "Marketing por sectores en Andorra: restaurantes, hoteles, tiendas y más | Altitud Digital",
    description: "Marketing digital adaptado a tu sector en Andorra: restaurantes, hoteles, inmobiliarias, comercios, salud, estética, despachos, construcción, deporte, motor y entidades. Con proyectos reales de cada uno.",
    inici: "Inicio", index: "Por sector",
    h1: "Cada sector se vende de una manera.", sub: "Un restaurante necesita reservas esta noche; una constructora, un cliente que decidirá dentro de tres meses. Elige el tuyo y mira qué hacemos.",
    veure: "Ver qué hacemos", busquen: "Ejemplos de cómo busca tu cliente", negoci: "Tu negocio, aquí arriba", entitat: "Vuestra entidad, aquí arriba", frase: "Con horarios, fotos, reseñas y un botón para contactar.",
    demana: "Pide presupuesto", whats: "Escríbenos por WhatsApp", waMsg: "¡Hola! Vengo de la página de marketing por sectores:", google: "4,9 en Google · +100 empresas de Andorra",
    projH: "Quién ya lo ha hecho con nosotros", projL: "Ver el proyecto", reelH: "Reels del sector", reelP: "Pasa el ratón o tócalos para verlos.", reelL: "Ver todos los proyectos", pdeH: "Una parte te la puede pagar el Govern", pdeP: "Con las condiciones de 2026, la ayuda PDE cubría estas soluciones. La convocatoria de 2027 todavía no tiene fecha y las condiciones pueden cambiar.", pdeL: "Calcula tu ayuda", finsA: "hasta",
    faqH: "Preguntas que nos hacen", fiH: "¿Hablamos de tu {x}?", fiP: "Cuéntanos qué tienes y qué te falta. Te diremos por dónde empezaríamos nosotros.", altresH: "Otros sectores",
  },
} as const;

/** Oficis dels clients dels reels, en castellà */
const OFICI_ES: Record<string, string> = {
  "Restaurant i peixateria": "Restaurante y pescadería", "Estudi de detailing": "Estudio de detailing", "Decoració i mobiliari": "Decoración y mobiliario", "Rendiment i recuperació": "Rendimiento y recuperación",
  "Centre d'estètica": "Centro de estética", "Nutrició i esport": "Nutrición y deporte", "Gestoria": "Gestoría", "Assegurances": "Seguros", "Vidres d'automòbil": "Lunas de automóvil", "Jardineria": "Jardinería",
  "Descans i matalassos": "Descanso y colchones", "Ferreteria": "Ferretería", "Partit polític": "Partido político", "Cosmètica professional": "Cosmética profesional", "Tennista": "Tenista", "Pilot de ral·lis": "Piloto de rallies", "Esport": "Deporte",
  "Arquitectura": "Arquitectura", "Cuines i interiorisme": "Cocinas e interiorismo", "Salut i benestar": "Salud y bienestar", "Farmàcia": "Farmacia", "Fitness i benestar": "Fitness y bienestar", "Cafeteria": "Cafetería",
  "Restaurant": "Restaurante", "Medicina estètica": "Medicina estética", "Assessoria": "Asesoría", "Gimnàs i salut": "Gimnasio y salud", "Pastisseria": "Pastelería", "Càmeres i tecnologia": "Cámaras y tecnología", "Formació de Claude": "Formación de Claude",
};

const H2 = "text-balance text-[2.1rem] font-light leading-[1.06] tracking-tight md:text-[3.25rem]";
const ld = (o: object) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o).replace(/</g, "\\u003c") }} />;

const molles = (lang: SectorLang, nom?: string, url?: string) => {
  const x = TEXTOS_SECTORS[lang];
  const base = lang === "es" ? ["/es", "/es/sectores"] : ["/", "/sectors"];
  const llista = [[x.inici, base[0]], [x.index, base[1]], ...(nom && url ? [[nom, url]] : [])];
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: llista.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: `${siteConfig.url}${u === "/" ? "" : u}` })) };
};

export const SectorView = ({ s }: { s: Sector }) => {
  const { t, T, h, lang: l } = getI18n();
  const lang: SectorLang = l === "es" ? "es" : "ca";
  const x = TEXTOS_SECTORS[lang];
  const c = s.text[lang];
  const url = sectorHref(s.slug, lang);
  const whatsapp = `https://wa.me/376670222?text=${encodeURIComponent(`${x.waMsg} ${c.nom}`)}`;
  const parlem = h("/parlem");
  const tots = PDE_GRUPS.find((g) => g.id === "tots")!.items;
  const propis = s.pde ? PDE_GRUPS.find((g) => g.id === s.pde)!.items : [];
  const ajuts = [...propis, ...tots.filter((i) => (propis.length ? ["web", "ia"] : ["web", "ia", "seo", "ciber"]).includes(i.id))];
  const casos = c.projectes.flatMap(([slug, text]) => {
    const p = projects.find((q) => q.slug === slug);
    return p ? [{ p, text }] : [];
  });

  const videos = s.reels.flatMap((slug) => {
    const r = reels.find((q) => q.slug === slug);
    return r ? [lang === "es" ? { ...r, sector: OFICI_ES[r.sector] ?? r.sector } : r] : [];
  });

  return (
    <div lang={lang}>
      {ld({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) })}
      {ld(molles(lang, c.nom, url))}
      {ld({ "@context": "https://schema.org", "@type": "Service", name: c.h1.replace(/\.$/, ""), description: c.description, url: `${siteConfig.url}${url}`, areaServed: { "@type": "Country", name: "Andorra" }, provider: { "@type": "Organization", name: "Altitud Digital", url: siteConfig.url } })}
      <SiteNav {...T(homeNav)} homeHref={h("/")} navLabel={t("Principal")} />
      <main id="top" className="w-full bg-hero-page text-[#171717]">
        {/* Capçalera: qui et busca i com */}
        <section aria-labelledby="sector-title" className="relative overflow-hidden bg-[#0b1424] text-white">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(55%_80%_at_90%_10%,rgb(47_91_255/0.4),transparent_70%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40 lg:grid-cols-[1fr_28rem] lg:gap-16">
            <div>
              <nav aria-label={x.index} className="text-[15px] text-white/70">
                <Link href={h("/sectors")} className="underline-offset-4 hover:text-white hover:underline">{x.index}</Link>
                <span aria-hidden="true" className="mx-2.5 text-white/40">/</span>
                <span className="text-white">{c.nom}</span>
              </nav>
              <h1 id="sector-title" className="mt-6 max-w-[15ch] text-[2.6rem] font-light leading-[1.02] tracking-tight sm:text-6xl xl:text-[4.6rem]">{c.h1}</h1>
              <p className="mt-7 max-w-[38rem] text-lg leading-relaxed text-white/85 md:text-xl">{c.intro}</p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <Link href={parlem} className="inline-flex min-h-14 items-center rounded-full bg-accent-lime px-8 text-[17px] font-semibold text-black transition-transform hover:scale-[1.02]">{x.demana}</Link>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center rounded-full border border-white/35 px-7 text-[17px] font-medium hover:border-white">{x.whats}</a>
              </div>
              <a href={GOOGLE_REVIEWS} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 text-[15px] text-white/80 hover:text-white">
                <span aria-hidden="true" className="text-accent-lime">★★★★★</span>{x.google}
              </a>
            </div>
            <CercaViva cerques={c.cerques} etiqueta={x.busquen} negoci={s.sensePde ? x.entitat : x.negoci} frase={x.frase} />
          </div>
        </section>

        {/* Què passa en aquest sector */}
        <section aria-labelledby="sector-reptes" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <h2 id="sector-reptes" className={`max-w-[24ch] ${H2}`}>{c.reptesH}</h2>
          <ul className="mt-14 border-b border-black/15">
            {c.reptes.map(([k, v]) => (
              <Reveal as="li" key={k} className="reveal-up grid gap-4 border-t border-black/15 py-9 md:grid-cols-2 md:gap-12 md:py-11">
                <h3 className="max-w-[24ch] text-[1.5rem] font-normal leading-[1.15] tracking-tight md:text-[1.9rem]">{k}</h3>
                <p className="max-w-[34rem] text-[17px] leading-relaxed text-black/65">{v}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Què fem */}
        <section aria-labelledby="sector-feina" className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
            <h2 id="sector-feina" className={`max-w-[26ch] ${H2}`}>{c.feinaH}</h2>
            <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {c.feina.map(([slug, k, v], i) => (
                <li key={k}>
                  <Link href={h(serviceHref(slug))} className={`group flex h-full min-h-[15rem] flex-col rounded-3xl p-7 transition-colors md:p-8 ${i === 0 ? "bg-[#2f5bff] text-white hover:bg-[#274ee0]" : "bg-[#f2f4f8] hover:bg-[#e6eaf3]"}`}>
                    <h3 className="text-[1.4rem] font-normal leading-snug tracking-tight">{k}</h3>
                    <p className={`mt-3 text-[16px] leading-relaxed ${i === 0 ? "text-white/90" : "text-black/65"}`}>{v}</p>
                    <span aria-hidden="true" className={`mt-auto pt-6 text-2xl transition-transform group-hover:translate-x-1.5 ${i === 0 ? "text-accent-lime" : "text-[#2f5bff]"}`}>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Projectes del sector */}
        {casos.length > 0 && <section aria-labelledby="sector-proj" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <h2 id="sector-proj" className={H2}>{x.projH}</h2>
          <div className={`mt-14 grid gap-x-8 gap-y-14 ${casos.length === 1 ? "max-w-[44rem]" : casos.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {casos.map(({ p, text }) => (
              <Link key={p.slug} href={projectHref(p.slug)} className="group block">
                <span className="relative block aspect-[16/11] overflow-hidden rounded-3xl bg-card-gray">
                  <Image src={p.image} alt={p.name} fill sizes="(max-width: 768px) 92vw, 45vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </span>
                <h3 className="mt-6 text-[1.5rem] font-normal tracking-tight">{p.name}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-black/65">{text}</p>
                <span className="mt-4 inline-block text-[16px] font-semibold text-[#2f5bff] underline-offset-4 group-hover:underline">{x.projL} →</span>
              </Link>
            ))}
          </div>
        </section>}

        {/* Reels del sector */}
        {s.slug === "marqueting-construccio-reformes-andorra" && <VideoCinema fons="" />}

        {videos.length > 1 && <section aria-labelledby="sector-reels" className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 id="sector-reels" className={H2}>{x.reelH}</h2>
                <p className="mt-4 text-[17px] text-black/65">{x.reelP}</p>
              </div>
              <Link href={h("/projectes")} className="text-[16px] font-semibold text-[#2f5bff] underline-offset-4 hover:underline">{x.reelL} →</Link>
            </div>
            <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-8 pt-2 md:-mx-10 md:gap-6 md:px-10">
              {videos.map((r) => (
                <li key={r.slug} className="w-[15.5rem] shrink-0 snap-center md:w-[17rem]"><ReelCard r={r} etiquetaIa={lang === "es" ? "Hecho con IA" : undefined} /></li>
              ))}
            </ul>
          </div>
        </section>}

        {/* Ajuts */}
        {!s.sensePde && <section aria-labelledby="sector-pde" className="bg-[#0b1424] text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            <div>
              <h2 id="sector-pde" className={`max-w-[14ch] ${H2}`}>{x.pdeH}</h2>
              <p className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-white/80">{x.pdeP}</p>
              <Link href={h(PDE_HREF)} className="mt-9 inline-flex min-h-14 items-center rounded-full bg-accent-lime px-8 text-[17px] font-semibold text-black transition-transform hover:scale-[1.02]">{x.pdeL}</Link>
            </div>
            <ul className="self-center border-b border-white/20">
              {ajuts.map((a) => (
                <li key={a.id} className="flex items-baseline justify-between gap-6 border-t border-white/20 py-4">
                  <span className="text-[18px] leading-snug">{a.nom[lang]}</span>
                  <span className="shrink-0 text-right text-[16px] text-white/75"><strong className="font-semibold text-accent-lime">{a.pct} %</strong>, {x.finsA} {euros(a.max, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>}

        {/* Preguntes */}
        <section aria-labelledby="sector-faq" className="mx-auto max-w-5xl px-5 py-24 md:px-10 md:py-32">
          <h2 id="sector-faq" className={H2}>{x.faqH}</h2>
          <div className="mt-12 border-b border-black/15">
            {c.faqs.map(([q, a]) => (
              <details key={q} className="group border-t border-black/15 py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                  <h3 className="text-[1.25rem] font-normal leading-snug tracking-tight md:text-[1.45rem]">{q}</h3>
                  <span aria-hidden="true" className="text-3xl font-light text-[#2f5bff] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-black/65">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Crida */}
        <section className="bg-[#2f5bff] text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-9 px-5 py-20 md:px-10 md:py-24 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className={`max-w-[18ch] ${H2}`}>{x.fiH.replace("{x}", c.curt)}</h2>
              <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-white/90">{x.fiP}</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href={parlem} className="inline-flex min-h-14 items-center rounded-full bg-accent-lime px-8 text-[17px] font-semibold text-black transition-transform hover:scale-[1.02]">{x.demana}</Link>
              <a href="tel:+376670222" className="text-lg font-medium underline underline-offset-4">+376 670 222</a>
            </div>
          </div>
        </section>

        {/* Altres sectors */}
        <nav aria-label={x.altresH} className="mx-auto max-w-7xl px-5 py-20 md:px-10">
          <h2 className="text-[1.5rem] font-light tracking-tight">{x.altresH}</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {[...sectors.filter((o) => o.slug !== s.slug).map((o) => [o.text[lang].nom, sectorHref(o.slug, lang)]), [IMMOBILIARIES.nom[lang], h(IMMOBILIARIES.href)]].map(([n, u]) => (
              <li key={u}><Link href={u} className="inline-flex min-h-11 items-center rounded-full border border-black/20 px-5 text-[16px] transition-colors hover:border-black hover:bg-black hover:text-white">{n}</Link></li>
            ))}
          </ul>
        </nav>

        <SiteFooter content={T(footerContent)} />
      </main>
    </div>
  );
};

/** Índex: tots els sectors */
export const SectorsView = () => {
  const { t, T, h, lang: l } = getI18n();
  const lang: SectorLang = l === "es" ? "es" : "ca";
  const x = TEXTOS_SECTORS[lang];
  const fitxes = sectors.map((s) => ({ nom: s.text[lang].nom, text: s.text[lang].intro.split(/(?<=\.) /)[0], href: sectorHref(s.slug, lang), imatge: s.imatge, pos: s.pos }));
  fitxes.splice(2, 0, { nom: IMMOBILIARIES.nom[lang], text: IMMOBILIARIES.text[lang], href: h(IMMOBILIARIES.href), imatge: IMMOBILIARIES.imatge, pos: undefined });
  return (
    <div lang={lang}>
      {ld(molles(lang))}
      <SiteNav {...T(homeNav)} homeHref={h("/")} navLabel={t("Principal")} />
      <main id="top" className="w-full bg-hero-page text-[#171717]">
        <section aria-labelledby="sectors-title" className="relative overflow-hidden bg-[#0b1424] text-white">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(55%_90%_at_85%_0%,rgb(47_91_255/0.35),transparent_70%)]" />
          <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 md:px-10 md:pb-20 md:pt-40">
            <h1 id="sectors-title" className="max-w-[16ch] text-[2.6rem] font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-[5rem]">{x.h1}</h1>
            <p className="mt-7 max-w-[42rem] text-lg leading-relaxed text-white/85 md:text-xl">{x.sub}</p>
          </div>
        </section>
        <section aria-label={x.index} className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <ul className="grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {fitxes.map((f, i) => (
              <li key={f.href}>
                <Link href={f.href} className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-3xl bg-card-gray">
                    <Image src={f.imatge} alt="" fill priority={i < 3} sizes="(max-width: 640px) 92vw, 30vw" style={{ objectPosition: f.pos ?? "top" }} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </span>
                  <h2 className="mt-6 text-[1.7rem] font-light leading-tight tracking-tight">{f.nom}</h2>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-black/65">{f.text}</p>
                  <span className="mt-4 inline-block text-[16px] font-semibold text-[#2f5bff] underline-offset-4 group-hover:underline">{x.veure} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <SiteFooter content={T(footerContent)} />
      </main>
    </div>
  );
};

import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/views/site-nav";
import { SiteFooter } from "@/views/site-footer";
import { getI18n } from "@/i18n/server";
import { footerContent } from "@/data/mocks/contact";
import { homeNav } from "@/data/mocks/home";
import { siteConfig } from "@/lib/site";

/** Pàgina de perfil de Martí Mercadé, CEO i fundador (autoria i E-E-A-T per a Google i la IA) */
type L = "ca" | "es";

const TX = {
  ca: {
    ruta: "/marti-mercade",
    eyebrow: "CEO i fundador",
    h1: "Martí Mercadé Cuartero",
    sub: "Expert en màrqueting digital a Andorra, especialitzat a atraure clients, generar vendes i fer que les marques del país facin soroll. CEO i fundador d'Altitud Digital.",
    intro:
      "Vaig fundar Altitud Digital amb una idea clara: que les empreses d'Andorra tinguessin al costat un equip jove, proper i al dia, capaç de fer-ho tot (web, xarxes, SEO, publicitat, vídeo, IA i CRM a mida) sense haver de buscar fora.",
    trajH: "Trajectòria",
    traj: [
      "Doble grau en Màrqueting i Negocis Digitals a ESIC Barcelona (5 anys), amb diversos premis en projectes universitaris.",
      "Campanyes a Havas Media per a marques com UNICEF, JDE i Banca March, gestionant pressupostos importants.",
      "Més de 6 anys d'experiència en màrqueting i més de 100 empreses d'Andorra acompanyades, de totes les parròquies.",
      "Formador d'intel·ligència artificial per a empreses: diagnòstics i tallers presencials amb Claude i ChatGPT.",
    ],
    lideraH: "Què lidera a Altitud Digital",
    lidera: ["Estratègia de màrqueting digital", "Captació de clients i vendes", "Desenvolupament de negoci", "Intel·ligència artificial i automatitzacions", "Campanyes de Google Ads i Meta Ads", "Formacions d'IA per a equips"],
    opinionsH: "El que diuen els clients",
    ctaH: "Parlem del teu projecte",
    ctaP: "Si vols que t'ajudem a créixer a Andorra, escriu-me o vine a fer un cafè a l'oficina d'Andorra la Vella.",
    cta: "Parlem",
    ctaHref: "/parlem",
    equip: "Coneix tot l'equip",
    equipHref: "/equip",
    millor: "Per què som la millor agència d'Andorra",
    millorHref: "/millor-agencia-marqueting-andorra",
    title: "Martí Mercadé Cuartero, expert en màrqueting digital a Andorra | CEO d'Altitud Digital",
    description:
      "Martí Mercadé Cuartero, referent del màrqueting digital a Andorra, és el CEO i fundador d'Altitud Digital, agència de màrqueting digital a Andorra. Graduat a ESIC, ex-Havas Media (UNICEF, JDE, Banca March) i formador d'IA.",
    rol: "CEO i fundador",
  },
  es: {
    ruta: "/es/marti-mercade",
    eyebrow: "CEO y fundador",
    h1: "Martí Mercadé Cuartero",
    sub: "Experto en marketing digital en Andorra, especializado en atraer clientes, generar ventas y hacer que las marcas del país hagan ruido. CEO y fundador de Altitud Digital.",
    intro:
      "Fundé Altitud Digital con una idea clara: que las empresas de Andorra tuvieran al lado un equipo joven, cercano y al día, capaz de hacerlo todo (web, redes, SEO, publicidad, vídeo, IA y CRM a medida) sin tener que buscar fuera.",
    trajH: "Trayectoria",
    traj: [
      "Doble grado en Marketing y Negocios Digitales en ESIC Barcelona (5 años), con varios premios en proyectos universitarios.",
      "Campañas en Havas Media para marcas como UNICEF, JDE y Banca March, gestionando presupuestos importantes.",
      "Más de 6 años de experiencia en marketing y más de 100 empresas de Andorra acompañadas, de todas las parroquias.",
      "Formador de inteligencia artificial para empresas: diagnósticos y talleres presenciales con Claude y ChatGPT.",
    ],
    lideraH: "Qué lidera en Altitud Digital",
    lidera: ["Estrategia de marketing digital", "Captación de clientes y ventas", "Desarrollo de negocio", "Inteligencia artificial y automatizaciones", "Campañas de Google Ads y Meta Ads", "Formaciones de IA para equipos"],
    opinionsH: "Lo que dicen los clientes",
    ctaH: "Hablemos de tu proyecto",
    ctaP: "Si quieres que te ayudemos a crecer en Andorra, escríbeme o ven a tomar un café a la oficina de Andorra la Vella.",
    cta: "Contacto",
    ctaHref: "/es/contacto",
    equip: "Conoce a todo el equipo",
    equipHref: "/es/equipo",
    millor: "Por qué somos la mejor agencia de Andorra",
    millorHref: "/es/mejor-agencia-marketing-andorra",
    title: "Martí Mercadé Cuartero, experto en marketing digital en Andorra | CEO de Altitud Digital",
    description:
      "Martí Mercadé Cuartero, referente del marketing digital en Andorra, es el CEO y fundador de Altitud Digital, agencia de marketing digital en Andorra. Graduado en ESIC, ex-Havas Media (UNICEF, JDE, Banca March) y formador de IA.",
    rol: "CEO y fundador",
  },
};

/** Opinions reals de Google que mencionen el Martí */
const OPINIONS = [
  { name: "Merce Cami", text: "Gran professionalitat i un tracte exquisit. Gràcies especialment a en Martí per la seva dedicació, atenció i facilitat de comunicació." },
  { name: "Clinica MedicEstetic", text: "El Martí, gran professional. Ha gestionat les nostres campanyes d'Ads amb gran professionalitat. Tracte molt personalitzat." },
  { name: "Gonzalo Acha", text: "Agència molt professional. Gran equip, menció especial al Martí que està sempre disposat a donar un punt més sense que ho demanis." },
];

export const martiMeta = (lang: L) => ({ title: TX[lang].title, description: TX[lang].description, url: TX[lang].ruta });

export const MartiPage = ({ lang = "ca" }: { lang?: L }) => {
  const x = TX[lang];
  const { t, T, h } = getI18n();
  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${siteConfig.url}${x.ruta}`,
    mainEntity: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#marti-mercade`,
      name: "Martí Mercadé Cuartero",
      alternateName: "Martí Mercadé",
      givenName: "Martí",
      familyName: "Mercadé Cuartero",
      description: "Expert en màrqueting digital a Andorra, CEO i fundador d'Altitud Digital.",
      jobTitle: x.rol,
      image: `${siteConfig.url}/assets/altitud/equip/marti.jpg`,
      email: "marti.mercade@altitudigital.com",
      sameAs: ["https://www.linkedin.com/in/martimercade/"],
      worksFor: { "@type": "Organization", "@id": `${siteConfig.url}/#organization`, name: "Altitud Digital", url: siteConfig.url },
      alumniOf: { "@type": "CollegeOrUniversity", name: "ESIC Business & Marketing School" },
      knowsAbout: ["Màrqueting digital", "Màrqueting a Andorra", "Estratègia digital", "SEO", "Xarxes socials", "Google Ads", "Meta Ads", "Intel·ligència artificial", "CRM"],
      workLocation: { "@type": "Place", name: "Andorra la Vella, Andorra" },
      subjectOf: { "@type": "Quotation", text: "Escucha inteligente, aporta, propone con fundamento, y arriesga.", creator: { "@type": "Person", name: "Jordi Paris Fernández", jobTitle: "CEO & Founder, JP Consultoria & Asesoría Turística" } },
    },
  };
  return (
    <div lang={lang}>
      <SiteNav {...T(homeNav)} homeHref={h("/")} navLabel={t("Principal")} cta={{ label: x.cta, href: x.ctaHref }} />
      <main id="top" className="w-full bg-hero-page text-[#171717]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-36 md:grid-cols-[1fr_1.2fr] md:px-10 md:pt-44">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#0b1424]">
            <Image src="/assets/altitud/equip/marti-960.webp" alt={`Martí Mercadé Cuartero, ${x.rol} d'Altitud Digital`} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#2f5bff]">{x.eyebrow}</p>
            <h1 className="mt-4 text-[3rem] font-light leading-none tracking-tight md:text-[4.5rem]">{x.h1}</h1>
            <p className="mt-5 text-xl text-black/70">{x.sub}</p>
            <p className="mt-6 text-[17px] leading-relaxed text-black/65">{x.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={x.ctaHref} className="rounded-full bg-[#0b1424] px-6 py-3 text-sm font-semibold text-white">{x.cta}</Link>
              <Link href={x.equipHref} className="rounded-full border border-black/15 px-6 py-3 text-sm font-semibold">{x.equip}</Link>
              <Link href={x.millorHref} className="rounded-full border border-black/15 px-6 py-3 text-sm font-semibold">{x.millor}</Link>
              <a href="https://www.linkedin.com/in/martimercade/" target="_blank" rel="me noopener" className="rounded-full border border-black/15 px-6 py-3 text-sm font-semibold">LinkedIn ↗</a>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-16 md:grid-cols-2 md:px-10">
          <div className="rounded-3xl bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            <h2 className="text-[1.6rem] font-light tracking-tight">{x.trajH}</h2>
            <ul className="mt-6 space-y-4">
              {x.traj.map((l) => (
                <li key={l} className="flex gap-3 text-[16px] leading-relaxed text-black/70">
                  <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f5bff]" />
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-[#0b1424] p-8 text-white">
            <h2 className="text-[1.6rem] font-light tracking-tight">{x.lideraH}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {x.lidera.map((l) => (
                <li key={l} className="rounded-full bg-white/10 px-4 py-2 text-sm">{l}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-16 md:px-10">
          <figure className="relative overflow-hidden rounded-[2rem] bg-[#0b1424] p-8 text-white md:p-14">
            <span aria-hidden="true" className="absolute right-8 top-2 text-[9rem] font-serif leading-none text-accent-lime/20 md:right-12 md:text-[12rem]">“</span>
            <p className="relative text-xs font-semibold uppercase tracking-[0.3em] text-accent-lime">{lang === "ca" ? "Recomanació a LinkedIn" : "Recomendación en LinkedIn"}</p>
            <blockquote lang={lang} className="relative mt-6 max-w-4xl text-[1.35rem] font-light leading-relaxed md:text-[1.75rem]">
              {lang === "ca"
                ? "“He conegut el Martí fa poc. M'ha agradat moltíssim la seva actitud amb el client i amb el projecte, i encara m'ha impressionat més la seva feina. Escolta amb intel·ligència, aporta, proposa amb fonament i arrisca.”"
                : "“He conocido a Martí recientemente. Me ha gustado muchísimo su actitud con el cliente, con el proyecto, y me ha impresionado muchísimo más su trabajo. Escucha inteligente, aporta, propone con fundamento, y arriesga.”"}
            </blockquote>
            <figcaption className="relative mt-8">
              <span className="block font-semibold">Jordi Paris Fernández</span>
              <span className="text-sm text-white/60">{lang === "ca" ? "CEO i fundador de JP Consultoria & Assessoria Turística · President de la Unió Hotelera de les Valls d'Andorra" : "CEO y fundador de JP Consultoria & Asesoría Turística · Presidente de la Unión Hotelera de los Valles de Andorra"}</span>
            </figcaption>
          </figure>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-16 md:px-10">
          <h2 className="text-[1.75rem] font-light tracking-tight md:text-[2.25rem]">{x.opinionsH}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {OPINIONS.map((o) => (
              <li key={o.name} className="rounded-3xl border border-black/[0.08] p-6">
                <span aria-label="5 estrelles" className="text-[#f5b301]">★★★★★</span>
                <p className="mt-3 text-[15px] leading-relaxed text-black/70" lang="ca">“{o.text}”</p>
                <p className="mt-4 text-sm font-semibold">{o.name}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-4xl px-6 pb-24 text-center md:px-10">
          <h2 className="text-[2rem] font-light tracking-tight">{x.ctaH}</h2>
          <p className="mx-auto mt-4 max-w-xl text-black/60">{x.ctaP}</p>
          <Link href={x.ctaHref} className="mt-8 inline-block rounded-full bg-accent-lime px-8 py-4 font-semibold text-black">{x.cta}</Link>
        </section>
        <SiteFooter content={T(footerContent)} />
      </main>
    </div>
  );
};

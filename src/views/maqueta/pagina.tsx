import Image from "next/image";
import Link from "next/link";
import { getI18n } from "@/i18n/server";
import { SiteNav } from "@/views/site-nav";
import { SiteFooter } from "@/views/site-footer";
import { Reveal } from "@/components/common/reveal";
import { footerContent } from "@/data/mocks/contact";
import { homeNav, PARLEM_HREF } from "@/data/mocks/home";
import { serviceHref, services, type Service } from "@/data/mocks/services";
import { ServiceFaqs, ServicePlans } from "@/views/service-plans";
import { Maqueta3D } from "@/views/maqueta/maqueta-3d";
import { ProvaFoc } from "@/views/maqueta/prova-foc";
import { Calculadora } from "@/views/maqueta/calculadora";

const CONFIANCA = ["4,9 sobre 5 a Google", "Més de 100 empreses d'Andorra", "Preu tancat abans de començar", "Tu aproves el model abans de publicar-lo"];

const BENEFICIS = [
  { t: "Vens sense pis pilot", x: "No has d'esperar que hi hagi parets per ensenyar el pis." },
  { t: "Et truca gent que ja ha triat", x: "Saben la planta, els metres i on toca el sol. Parleu de comprar, no de plànols." },
  { t: "Arribes a qui és lluny", x: "Des de Barcelona, Tolosa o Madrid veuen el mateix que a la teva oficina." },
  { t: "Deixes de respondre sempre el mateix", x: "Metres, orientació, què queda lliure: la resposta ja hi és, a qualsevol hora." },
  { t: "Tothom ensenya el mateix", x: "Web, anuncis i comercials van amb la mateixa disponibilitat, sempre al dia." },
  { t: "Tens imatges per a la campanya", x: "De la maqueta en surten vistes de dia, de nit i nevades per als anuncis i les xarxes." },
];

const COMPARA: [string, string, string][] = [
  ["Triar pis", "Una taula amb codis", "Tocar-lo a l'edifici"],
  ["Entendre l'espai", "Un plànol en blanc i negre", "El pis obert i moblat"],
  ["Saber si hi toca el sol", "Preguntar-ho", "Moure l'hora del dia"],
  ["Saber què queda lliure", "Trucar", "Verd, groc o vermell"],
  ["Demanar informació", "Un formulari i esperar", "Un WhatsApp amb el pis triat"],
];

const DUBTES = [
  { q: "«Ja tinc renders.»", a: "Perfecte, els aprofitem. Un render ensenya una vista. La maqueta deixa que cadascú trobi el seu pis." },
  { q: "«Ja ho porta la immobiliària.»", a: "Els contactes li arriben a ella, amb el pis ja triat. Li poses la feina més fàcil." },
  { q: "«Encara és aviat.»", a: "Si ja tens plànols, és el moment. Fins que hi hagi pis pilot, no tens res més per ensenyar." },
  { q: "«I si no m'agrada?»", a: "Et mostrem el model abans de publicar-lo. Si pagues en tres parts, la segona és quan l'aproves." },
];

const Fletxa = () => <span aria-hidden="true">→</span>;

export const MaquetaPagina = ({ service: serviceCa }: { service: Service }) => {
  const { t, T, h } = getI18n();
  const service = T(serviceCa);
  const parlem = h(`${PARLEM_HREF}?servei=${service.slug}`);
  const wa = `https://wa.me/376670222?text=${encodeURIComponent(t("Hola! Us vull enviar els plànols d'una promoció per saber què costaria la maqueta 3D."))}`;
  const altres = T(services.filter((s) => ["marketing-immobiliari", "audiovisual", "chatbots-ia", "xarxes-socials", "seo-sem"].includes(s.slug)));
  const titol = "text-[2.25rem] font-light leading-[1.06] tracking-tight md:text-[3.25rem]";
  const cta = "inline-flex min-h-14 py-3 leading-tight items-center justify-center gap-3 rounded-full px-7 text-lg font-semibold transition-transform hover:scale-[1.02]";

  return (
    <>
      <SiteNav {...T(homeNav)} homeHref={h("/")} navLabel={t("Principal")} />
      <main id="top" className="w-full bg-hero-page text-[#171717]">
        <div className="bg-[#0b1424]">
          <section aria-labelledby="service-title" className="mx-auto max-w-[100rem] px-6 pb-10 pt-32 text-white md:px-10 md:pt-40">
            <div className="grid items-end gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <h1 id="service-title" className="text-[2.75rem] font-light leading-[1.02] tracking-tight sm:text-6xl xl:text-[5rem]">{service.headline}</h1>
              <div>
                <p className="text-xl leading-relaxed text-white/85">{service.intro}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={wa} target="_blank" rel="noopener" className={`${cta} bg-accent-lime text-black`}>{t("Envia'ns els plànols")} <Fletxa /></a>
                  <Link href="#plans" className={`${cta} border border-white/35 text-white hover:border-white`}>{t("Veure plans i preus")}</Link>
                </div>
              </div>
            </div>
          </section>
          <div className="mx-auto max-w-[116rem] md:px-5">
            <Maqueta3D parlem={parlem} poster={serviceCa.image} />
          </div>
          <ul className="mx-auto flex max-w-[100rem] flex-wrap justify-center gap-x-10 gap-y-3 px-6 pt-9 text-lg text-white/90">
            {CONFIANCA.map((c) => (
              <li key={c} className="flex items-center gap-3"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-lime" />{t(c)}</li>
            ))}
          </ul>
          <ProvaFoc />
        </div>

        {/* Beneficis */}
        <section aria-labelledby="benef-title" className="mx-auto max-w-[100rem] px-6 py-24 md:px-10 md:py-32">
          <Reveal className="reveal-photo relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-card-gray md:aspect-[2/1]">
            <Image src="/assets/altitud/serveis/interior-pis.jpg" alt={t("Saló d'un pis amb finestral, sofà gris i llibreria")} fill sizes="(max-width: 1600px) 96vw, 1520px" className="object-cover object-[50%_60%]" />
            <div aria-hidden="true" className="absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <p className="absolute inset-x-0 bottom-0 z-[1] max-w-[24ch] p-6 text-[1.9rem] font-light leading-[1.08] tracking-tight text-white md:p-12 md:text-6xl">
              {t("El teu client compra això. No li facis comprar un PDF.")}
            </p>
          </Reveal>
          <p className="mt-3 text-base text-black/60">{t("Foto")}: Paintit.ai Interior Design, Unsplash</p>
          <h2 id="benef-title" className={`mt-16 max-w-[18ch] md:mt-24 ${titol}`}>{t("Què hi guanyes tu, com a promotor.")}</h2>
          <ul className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFICIS.map((b) => (
              <li key={b.t} className="border-t-2 border-black pt-6">
                <h3 className="text-2xl font-medium leading-snug tracking-tight md:text-[1.75rem]">{t(b.t)}</h3>
                <p className="mt-3 text-xl leading-relaxed text-black/70">{t(b.x)}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* PDF contra maqueta */}
        <section aria-labelledby="comp-title" className="mx-auto max-w-6xl px-6 pb-24 md:px-10 md:pb-32">
          <h2 id="comp-title" className={`max-w-[20ch] ${titol}`}>{t("El mateix comprador, dues experiències.")}</h2>
          <table className="mt-10 block w-full text-left text-lg md:table md:text-xl">
            <thead className="sr-only md:not-sr-only md:table-header-group">
              <tr>
                <th scope="col" className="w-[30%] pb-4 pr-4 font-normal text-black/60">{t("El comprador vol")}</th>
                <th scope="col" className="w-[33%] pb-4 pr-4 font-normal text-black/60">{t("Amb el dossier")}</th>
                <th scope="col" className="rounded-t-3xl bg-accent-lime px-6 py-4 font-semibold">{t("Amb la maqueta")}</th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {COMPARA.map(([q, a, b]) => (
                <tr key={q} className="mb-5 grid overflow-hidden rounded-3xl border border-black/10 md:mb-0 md:table-row md:rounded-none md:border-x-0 md:border-b-0">
                  <th scope="row" className="px-5 pb-1 pt-5 font-semibold md:px-0 md:py-5 md:pr-4">{t(q)}</th>
                  <td className="px-5 pb-4 text-black/60 md:px-0 md:py-5 md:pr-4"><span className="md:hidden">{t("Dossier")}: </span>{t(a)}</td>
                  <td className="bg-[#f1fbd9] px-5 py-4 font-medium md:px-6 md:py-5"><span className="md:hidden">{t("Maqueta")}: </span>{t(b)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <Calculadora />

        <div className="lletra-gran pt-24 md:pt-32">
          <ServicePlans service={service} parlem={parlem} />
        </div>

        {/* Objeccions */}
        <section aria-labelledby="dubtes-title" className="bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <h2 id="dubtes-title" className={titol}>{t("Potser estàs pensant…")}</h2>
            <dl className="mt-12 grid gap-x-14 gap-y-11 md:grid-cols-2">
              {DUBTES.map((d) => (
                <div key={d.q}>
                  <dt className="text-2xl font-medium tracking-tight md:text-[1.75rem]">{t(d.q)}</dt>
                  <dd className="mt-3 text-xl leading-relaxed text-black/70">{t(d.a)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Com treballem */}
        <section aria-labelledby="steps-title" className="bg-[#0b1424] text-white">
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <h2 id="steps-title" className={`max-w-[20ch] ${titol}`}>{t("Dels plànols a la maqueta, en quatre passos.")}</h2>
            <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {service.steps.map((s, i) => (
                <li key={s.title} className="border-t border-white/25 pt-6">
                  <span className="text-4xl font-light text-accent-lime">{i + 1}</span>
                  <h3 className="mt-4 text-2xl font-medium">{s.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-white/80">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="lletra-gran">{service.faqs && <ServiceFaqs faqs={service.faqs} />}</div>

        {/* Tancament */}
        <section aria-labelledby="fi-title" className="px-4 pb-24 md:px-10 md:pb-32">
          <div className="relative mx-auto max-w-[100rem] overflow-hidden rounded-[2rem] bg-[#0b1424] text-white">
            <Image src={serviceCa.image} alt="" fill sizes="96vw" className="object-cover opacity-55" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0b1424] via-[#0b1424]/75 to-transparent" />
            <div className="relative px-7 py-20 md:px-16 md:py-28">
              <h2 id="fi-title" className="max-w-[17ch] text-[2.5rem] font-light leading-[1.04] tracking-tight md:text-6xl">{t("La teva promoció, així. Comencem pels plànols.")}</h2>
              <p className="mt-6 max-w-xl text-xl leading-relaxed text-white/90">{t("Envia'ns el que tinguis, encara que sigui un PDF. Et diem què falta i quant costa, sense compromís.")}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={wa} target="_blank" rel="noopener" className={`${cta} bg-accent-lime text-black`}>{t("Envia els plànols per WhatsApp")} <Fletxa /></a>
                <Link href={parlem} className={`${cta} bg-white text-black`}>{t("Demana pressupost")}</Link>
              </div>
            </div>
          </div>
        </section>

        <nav aria-label={t("Altres serveis")} className="mx-auto max-w-6xl px-6 pb-24 md:px-10 md:pb-32">
          <p className="text-2xl font-light tracking-tight">{t("I per portar-hi compradors:")}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {altres.map((s) => (
              <li key={s.slug}>
                <Link href={h(serviceHref(s.slug))} className="inline-flex min-h-14 py-3 leading-tight items-center gap-2 rounded-full border border-black/20 px-6 text-lg transition-colors hover:border-black hover:bg-black hover:text-white">{s.name} <Fletxa /></Link>
              </li>
            ))}
          </ul>
        </nav>
        <SiteFooter content={T(footerContent)} />
      </main>
    </>
  );
};

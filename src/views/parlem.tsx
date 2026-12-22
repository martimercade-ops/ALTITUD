import { getI18n } from "@/i18n/server";
import { Tx } from "@/i18n/client";
import { SiteNav } from "@/views/site-nav";
import { SiteFooter } from "@/views/site-footer";
import { LogoMarquee } from "@/views/logo-marquee";
import { ParlemForm } from "@/views/parlem-form";
import { ParlemEscena, ParlemTitol } from "@/views/parlem-escena";
import { ReviewToasts } from "@/views/pde-extres";
import Image from "next/image";
import { footerContent } from "@/data/mocks/contact";
import { homeContent, homeNav } from "@/data/mocks/home";
import { services } from "@/data/mocks/services";
import { BOOKING_URL } from "@/lib/send-contact";


export const ParlemView = () => {
  const { t, T, h } = getI18n();
  const { contact } = footerContent;
  const tel = contact.phone.replace(/\s/g, "");
  return (
    <>
      <SiteNav {...T(homeNav)} homeHref={h("/")} navLabel={t("Principal")} />
      <main id="top" className="w-full bg-[#0b1424] text-white">
        <section
          aria-labelledby="parlem-title"
          className="relative flex items-center overflow-hidden px-6 pb-24 pt-32 md:px-10 md:pt-40 lg:min-h-svh lg:px-12 lg:pb-16 lg:pt-28"
        >
          <ParlemEscena />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <ParlemTitol id="parlem-title" />
              <p className="form-entra mt-8 max-w-sm text-xl font-light leading-snug text-white/75 md:text-2xl" style={{ animationDelay: "700ms" }}>
                <Tx>Explica&apos;ns el teu repte. Et responem en 24 h.</Tx>
              </p>
              <div className="form-entra mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/60" style={{ animationDelay: "850ms" }}>
                <a href={`tel:${tel}`} className="hover:text-accent-lime">{contact.phone}</a>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/30" />
                <a href={`https://wa.me/${tel.replace("+", "")}?text=${encodeURIComponent(t("Hola! Vinc de la web d'Altitud Digital i voldria més informació."))}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent-lime">WhatsApp</a>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/30" />
                <a href={`mailto:${contact.email}`} className="hover:text-accent-lime">{contact.email}</a>
              </div>

              <div className="hidden lg:block">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener"
                className="form-entra group mt-10 flex max-w-md items-center gap-5 rounded-2xl border border-white/12 bg-white/[0.05] p-4 pr-5 backdrop-blur-md transition-colors hover:border-accent-lime/60 hover:bg-white/[0.08]"
                style={{ animationDelay: "1000ms" }}
              >
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-accent-lime/70">
                  <Image src="/assets/altitud/equip/marti.jpg" alt="Martí Mercadé" fill sizes="64px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-lime"><Tx>Parla amb el CEO</Tx></span>
                  <span className="mt-1 block text-lg leading-snug text-white"><Tx>Reserva 20 minuts amb en Martí</Tx></span>
                  <span className="mt-0.5 block text-sm text-white/60"><Tx>Videotrucada o cafè a l&apos;oficina.</Tx></span>
                </span>
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-lime text-black transition-transform group-hover:translate-x-1">→</span>
              </a>
              </div>
            </div>

            <div>
              <ParlemForm
                services={services.map((s) => ({ slug: s.slug, label: t(s.name), plans: [...(s.plans ?? []), ...(s.bons ?? [])].map((p) => ({ id: p.id, name: t(p.name) })) }))}
                options={["Web i botiga online", "Xarxes socials i vídeo", "SEO i publicitat", "IA, chatbots i CRM", "Marca i disseny"].map(t)}
                unsureLabel={t("No ho sé, assessoreu-me")}
              />
              <div className="lg:hidden">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener"
                className="form-entra group mt-10 flex max-w-md items-center gap-5 rounded-2xl border border-white/12 bg-white/[0.05] p-4 pr-5 backdrop-blur-md transition-colors hover:border-accent-lime/60 hover:bg-white/[0.08]"
                style={{ animationDelay: "1000ms" }}
              >
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-accent-lime/70">
                  <Image src="/assets/altitud/equip/marti.jpg" alt="Martí Mercadé" fill sizes="64px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-lime"><Tx>Parla amb el CEO</Tx></span>
                  <span className="mt-1 block text-lg leading-snug text-white"><Tx>Reserva 20 minuts amb en Martí</Tx></span>
                  <span className="mt-0.5 block text-sm text-white/60"><Tx>Videotrucada o cafè a l&apos;oficina.</Tx></span>
                </span>
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-lime text-black transition-transform group-hover:translate-x-1">→</span>
              </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 pt-20 text-center md:pt-28">
          <p className="mx-auto max-w-3xl text-[1.6rem] font-light leading-[1.25] tracking-tight md:text-[2.25rem]">
            <Tx>Som el partner de confiança de les empreses que aposten per</Tx>{" "}
            <span className="text-accent-lime"><Tx>créixer de manera contínua</Tx></span>.
          </p>
        </section>
        <LogoMarquee content={T(homeContent.logos)} />

        <SiteFooter content={T(footerContent)} />
        <ReviewToasts side="left" items={homeContent.reviews.items.filter((r) => r.text.length < 190)} />
      </main>
    </>
  );
};

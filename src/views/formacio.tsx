import Image from "next/image";
import { getI18n } from "@/i18n/server";
import { Reveal } from "@/components/common/reveal";

const A = "/assets/altitud/equip";

/** Només estudis confirmats per cada persona de l'equip */
const ESTUDIS = [
  {
    centre: "ESIC",
    detall: "Business & Marketing School · Barcelona",
    titol: "Doble grau en Màrqueting i Negocis Digitals",
    nota: "5 anys de formació",
    nom: "Martí Mercadé",
    rol: "CEO",
    foto: `${A}/marti.jpg`,
  },
  {
    centre: "UB",
    detall: "Universitat de Barcelona",
    titol: "Màster en màrqueting",
    nota: "A més, graduada en Sociologia",
    nom: "Andrea Ramos",
    rol: "Project Manager",
    foto: `${A}/andrea.jpg`,
  },
  {
    centre: "IEFC",
    detall: "Institut d'Estudis Fotogràfics de Catalunya",
    titol: "Fotografia i edició fotogràfica",
    nota: "A més, curs de Meta Ads a l'Institut Màrqueting",
    nom: "Maria Socias",
    rol: "Content Creator",
    foto: `${A}/maria.jpg`,
  },
];

/** Formació de l'equip: una llista editorial, una fila per persona */
export const Formacio = () => {
  const { t } = getI18n();
  return (
    <section aria-labelledby="formacio-title" className="border-t border-black/10 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[88rem]">
        <Reveal className="reveal-up grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="formacio-title" className="text-[2.1rem] font-light leading-[1.06] tracking-tight md:text-[3.5rem] lg:col-span-7">
            {t("Talent amb formació.")} <span className="block text-black/35">{t("I ofici de cada dia.")}</span>
          </h2>
          <p className="max-w-[44ch] text-[16px] leading-relaxed text-black/60 md:text-[17px] lg:col-span-5 lg:justify-self-end">
            {t("Màrqueting, negocis digitals, sociologia i fotografia: tot el que hem estudiat, al servei del teu projecte.")}
          </p>
        </Reveal>

        <ul className="mt-14 border-b border-black/15 md:mt-20">
          {ESTUDIS.map((e, i) => (
            <Reveal as="li" key={e.nom} className="reveal-up group relative border-t border-black/15" style={{ transitionDelay: `${i * 110}ms` }}>
              <span aria-hidden="true" className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-[#2f5bff] transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
              <div className="grid gap-6 py-9 md:grid-cols-12 md:items-center md:gap-8 md:py-12">
                <div className="md:col-span-4">
                  <p className="text-[3.25rem] font-extralight leading-none tracking-tight transition-colors duration-500 group-hover:text-[#2f5bff] md:text-[4.5rem]">{t(e.centre)}</p>
                  <p className="mt-3 text-[14px] text-black/60">{t(e.detall)}</p>
                </div>
                <div className="md:col-span-5">
                  <p className="text-[1.3rem] font-normal leading-snug tracking-tight md:text-[1.6rem]">{t(e.titol)}</p>
                  <p className="mt-2 text-[15px] text-black/60">{t(e.nota)}</p>
                </div>
                <div className="flex items-center gap-4 md:col-span-3 md:w-[13rem] md:justify-self-end">
                  <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-full bg-black/5">
                    <Image src={e.foto} alt="" fill sizes="112px" className="object-cover object-top" />
                  </span>
                  <span>
                    <span className="block text-[16px] font-medium">{e.nom}</span>
                    <span className="block text-[14px] text-black/60">{e.rol}</span>
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

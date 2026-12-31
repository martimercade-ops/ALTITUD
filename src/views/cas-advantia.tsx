"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Reveal } from "@/components/common/reveal";
import { useI18n } from "@/i18n/client";

const CLAUDE = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";
const TERRA = "#d97757";

const Espurna = ({ className }: { className: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill={TERRA}>
    <path d={CLAUDE} />
  </svg>
);

const TEORIA = [
  "Què és la IA, com funciona i què pot fer per la seva feina.",
  "Com protegir la informació dels clients i evitar-ne un mal ús.",
  "Trucs per treure més partit a Claude cada dia.",
];

const AREES = [
  { nom: "Fiscal i comptable", q: "Resumeix aquesta normativa en cinc punts i digue'm a qui afecta.", a: "Aquí tens els cinc punts. Contrasta'ls amb el text oficial abans d'enviar-los al client." },
  { nom: "Laboral", q: "Redacta un correu clar amb els documents que falten per fer una alta.", a: "Fet. He deixat el nom del treballador en blanc perquè l'omplis tu." },
  { nom: "Legal", q: "Compara aquestes dues versions del contracte i marca'm els canvis.", a: "Hi ha tres canvis: termini, penalització i renovació. Revisa bé el segon." },
];

const Video = () => {
  const { t } = useI18n();
  const ref = useRef<HTMLVideoElement>(null);
  const [vist, setVist] = useState(false);
  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[23rem] overflow-hidden rounded-[2rem] bg-black shadow-[0_50px_90px_-40px_rgb(60_35_20/0.55)]">
      <video
        ref={ref}
        src="/assets/altitud/reels/advantia.mp4"
        poster="/assets/altitud/reels/advantia-formadora.webp"
        aria-label={t("Equip d'Advantia durant la formació de Claude")}
        controls={vist}
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {!vist && (
        <button
          type="button"
          aria-label={t("Reprodueix el vídeo de la formació a Advantia")}
          onClick={() => {
            setVist(true);
            void ref.current?.play().catch(() => {});
          }}
          className="group absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-black/75 via-black/10 to-transparent p-6 text-left text-white"
        >
          <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-black transition-transform duration-300 group-hover:scale-110">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 size-8 fill-current"><path d="M7 4.5v15l12.5-7.5z" /></svg>
          </span>
          <span className="text-lg font-medium leading-tight">{t("Mira el vídeo de la formació")}</span>
          <span className="mt-1 text-sm text-white/70">Advantia · 52 s</span>
        </button>
      )}
    </div>
  );
};

const Practica = () => {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const x = AREES[i];
  return (
    <div className="flex h-full flex-col rounded-3xl bg-[#1f1e1b] p-7 text-white md:p-9">
      <p className="text-sm font-medium text-[#f0a184]">{t("Pràctica")}</p>
      <h3 className="mt-3 text-2xl font-light leading-tight tracking-tight">{t("Tallers en grups petits, per àrees")}</h3>
      <div role="group" aria-label={t("Tallers en grups petits, per àrees")} className="mt-6 flex flex-wrap gap-2">
        {AREES.map((a, n) => (
          <button
            key={a.nom}
            type="button"
            aria-pressed={n === i}
            onClick={() => setI(n)}
            className={`rounded-full px-4 py-2 text-sm transition-colors ${n === i ? "bg-white text-black" : "bg-white/10 text-white/80 hover:bg-white/20"}`}
          >
            {t(a.nom)}
          </button>
        ))}
      </div>
      <div key={i} aria-live="polite" className="method-fase mt-7 flex min-h-[13rem] flex-1 flex-col gap-4 text-[15px] leading-relaxed">
        <p className="max-w-[88%] self-end rounded-2xl rounded-br-md bg-white/10 px-4 py-3">{t(x.q)}</p>
        <div className="flex max-w-[94%] gap-3">
          <Espurna className="mt-1 size-5 shrink-0" />
          <p className="text-white/85">{t(x.a)}</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-white/55">{t("Exemples il·lustratius")}</p>
    </div>
  );
};

/** Cas real de les formacions: Advantia i Claude (pàgina de formacions, en tots els idiomes) */
export const CasAdvantia = ({ parlem }: { parlem: string }) => {
  const { t } = useI18n();
  return (
    <section id="advantia" aria-labelledby="advantia-title" className="scroll-mt-20 bg-[#f4efe6] px-6 py-24 text-[#1f1e1b] md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <Reveal className="reveal-up">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex h-20 items-center rounded-2xl bg-white px-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/altitud/clients/color/advantia.webp" alt="Advantia Assessors" width={740} height={383} className="h-[3.6rem] w-auto" />
              </span>
              <span aria-hidden="true" className="text-2xl font-light text-black/40">×</span>
              <span className="flex h-20 items-center gap-3 rounded-2xl bg-white px-6">
                <Espurna className="size-7" />
                <svg role="img" aria-label="Claude" viewBox="0 0 97 24" className="h-6 w-auto" fill="#1f1e1b" fillRule="evenodd"><path d="M13.623 20.222c-3.417 0-5.753-1.901-6.855-4.827a12.992 12.992 0 01-.838-4.772c0-4.907 2.206-8.315 7.08-8.315 3.275 0 5.297 1.425 6.448 4.826h1.402l-.19-4.69C18.709 1.18 16.258.543 13.276.543c-4.2 0-7.775 1.874-9.763 5.254a11.357 11.357 0 00-1.511 5.872c0 3.753 1.777 7.08 5.113 8.926a11.95 11.95 0 005.943 1.398c3.254 0 5.835-.617 8.122-1.697l.593-5.172h-1.43c-.858 2.362-1.88 3.78-3.574 4.534-.831.373-1.88.564-3.146.564zm14.74-17.914L28.499 0h-.967L23.23 1.29v.699l1.907.882v16.142c0 1.1-.565 1.344-2.043 1.528v1.18h7.319v-1.18c-1.484-.184-2.042-.428-2.042-1.528V2.315l-.007-.007zm29.104 19.685h.565l4.95-.937v-1.208l-.695-.054c-1.157-.109-1.457-.346-1.457-1.29V9.897l.137-2.763h-.783l-4.678.672v1.181l.457.082c1.266.183 1.64.536 1.64 1.419v7.67c-1.212.937-2.369 1.527-3.744 1.527-1.525 0-2.471-.774-2.471-2.58V9.905l.136-2.763h-.804l-4.684.672v1.181l.484.082c1.266.183 1.64.536 1.64 1.418v7.08c0 3 1.703 4.426 4.412 4.426 2.07 0 3.765-1.1 5.038-2.627L57.474 22l-.007-.007zm-13.602-9.55c0-3.836-2.043-5.309-5.733-5.309-3.254 0-5.616 1.344-5.616 3.57 0 .666.238 1.175.721 1.528l2.478-.326c-.109-.746-.163-1.201-.163-1.391 0-1.263.674-1.901 2.042-1.901 2.022 0 3.044 1.419 3.044 3.7v.746l-5.106 1.527c-1.702.462-2.67.863-3.316 1.8a3.386 3.386 0 00-.476 1.9c0 2.172 1.497 3.706 4.057 3.706 1.852 0 3.493-.835 4.922-2.416.51 1.581 1.294 2.416 2.69 2.416 1.13 0 2.15-.455 3.063-1.344l-.272-.937a4.363 4.363 0 01-1.178.163c-.783 0-1.157-.617-1.157-1.826v-5.607zm-6.536 7.378c-1.396 0-2.26-.808-2.26-2.226 0-.964.456-1.528 1.43-1.854l4.139-1.31v3.965c-1.321.997-2.097 1.425-3.31 1.425zm43.095 1.235v-1.208l-.701-.054c-1.158-.109-1.45-.346-1.45-1.29V2.308L78.409 0h-.974l-4.302 1.29v.699l1.906.882V8.18a6.024 6.024 0 00-3.656-1.046c-4.276 0-7.612 3.245-7.612 8.098 0 3.998 2.397 6.761 6.346 6.761 2.042 0 3.819-.99 4.922-2.525l-.136 2.525h.571l4.95-.937zm-8.96-12.313c2.043 0 3.575 1.181 3.575 3.353v6.11a4.91 4.91 0 01-3.547 1.425c-2.928 0-4.412-2.308-4.412-5.39 0-3.462 1.695-5.498 4.385-5.498zm19.424 3.055c-.381-1.792-1.484-2.81-3.016-2.81-2.288 0-3.874 1.717-3.874 4.18 0 3.646 1.934 6.008 5.059 6.008a5.858 5.858 0 005.03-2.953l.913.245c-.408 3.163-3.281 5.525-6.808 5.525-4.14 0-6.992-3.054-6.992-7.399 0-4.378 3.098-7.46 7.237-7.46 3.09 0 5.27 1.853 5.97 5.07l-10.783 3.3V14.05l7.264-2.247v-.006z" /></svg>
              </span>
            </div>
            <p className="mt-10 text-sm font-medium text-[#a8482a]">{t("Cas real")}</p>
            <h2 id="advantia-title" className="mt-3 max-w-[14ch] text-[2.4rem] font-light leading-[1.04] tracking-tight md:text-[3.5rem]">
              {t("Advantia ja treballa amb Claude.")}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-black/70">
              {t("Vam formar les 19 persones d'aquesta assessoria d'Andorra la Vella per millorar els seus processos i crear automatitzacions per al dia a dia. Primer la teoria, després la pràctica i, al final, els seus propis projectes.")}
            </p>
          </Reveal>
          <Video />
        </div>

        <div className="mt-20 grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col rounded-3xl bg-white p-7 md:p-9">
            <p className="text-sm font-medium text-[#a8482a]">{t("Teoria")}</p>
            <h3 className="mt-3 text-2xl font-light leading-tight tracking-tight">{t("Entendre-ho abans de fer-ho servir")}</h3>
            <ul className="mt-6 flex flex-1 flex-col justify-around divide-y divide-black/10">
              {TEORIA.map((x) => (
                <li key={x} className="py-5 text-[17px] leading-relaxed text-black/75">{t(x)}</li>
              ))}
            </ul>
          </div>
          <Practica />
        </div>

        <div className="mt-5 flex flex-col gap-8 rounded-3xl bg-[#d97757] p-7 md:flex-row md:items-end md:justify-between md:p-10">
          <div>
            <h3 className="text-[1.75rem] font-normal leading-tight tracking-tight md:text-[2.1rem]">{t("I al final, els protagonistes van ser ells")}</h3>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed">
              {t("L'últim dia, cadascú va presentar el seu projecte davant de tothom. Ara, gairebé tot l'equip fa servir Claude cada dia.")}
            </p>
          </div>
          <Link href={parlem} className="inline-flex h-12 shrink-0 items-center gap-3 self-start rounded-full bg-[#1f1e1b] pl-6 pr-2 text-sm font-semibold text-white transition-transform hover:scale-[1.02] md:self-auto">
            {t("Vull formar el meu equip")}
            <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">→</span>
          </Link>
        </div>
        <p className="mt-6 text-xs text-black/60">{t("Formació feta en col·laboració amb Westlabs.")} {t("Claude és una marca d'Anthropic.")}</p>
      </div>
    </section>
  );
};

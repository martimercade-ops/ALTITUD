"use client";

import { useEffect, useRef, useState } from "react";

const CLAUDE = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";

/** Les eines de Claude que es van treballar a la formació i com serveixen a un equip */
const EINES = [
  { nom: "Projectes", titol: "Un espai per a cada àrea", que: "Cada departament hi té les seves instruccions i els seus documents, i Claude respon a partir d'aquí.", equip: "Laboral no barreja res amb comptabilitat, i qui s'incorpora troba tota la informació al mateix lloc.", d: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" },
  { nom: "Skills", titol: "La manera de fer del despatx, desada", que: "S'explica un cop com es fa una tasca i Claude ho repeteix sempre igual.", equip: "Dinou persones escriuen correus i informes amb el mateix to i el mateix format.", d: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" },
  { nom: "Connectors", titol: "Claude, connectat a les vostres eines", que: "Consulta el correu i els documents de l'empresa amb el compte de cadascú.", equip: "Trobar aquell correu de fa tres mesos és una pregunta, no mitja hora de cerca.", d: "M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5" },
  { nom: "Cowork", titol: "Feines llargues, delegades", que: "Treballa amb les carpetes de l'ordinador: ordena, creua dades i prepara documents.", equip: "Classificar un trimestre de factures deixa de ser una tarda sencera.", d: "M4 5h16v11H4zM2 20h20M9 9l2 2 4-4" },
  { nom: "Tasques programades", titol: "El que es fa sol", que: "Una tasca que s'engega el dia i l'hora que toca, sense que ningú hi pensi.", equip: "Dilluns a primera hora, el resum de venciments ja espera a l'equip.", d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2" },
  { nom: "Chrome", titol: "Claude dins del navegador", que: "Llegeix la pàgina oberta, navega i omple formularis amb una persona al davant.", equip: "Baixar les factures d'un portal, una per una, ja no ho ha de fer ningú.", d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM12 8.5h8M9 13.7L5 7M15 13.7L11 21" },
  { nom: "Artefactes", titol: "Eines pròpies, sense programar", que: "D'una conversa en surt una calculadora, una llista de control o un formulari que funciona.", equip: "Cada àrea es fa la seva i la comparteix amb la resta.", d: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" },
  { nom: "Memòria", titol: "Recorda com treballes", que: "Guarda el context i les preferències de cada persona.", equip: "No cal tornar a explicar cada matí qui ets, què fas ni com ho vols.", d: "M6 4h12v17l-6-4-6 4z" },
  { nom: "Xat", titol: "El punt de partida", que: "Preguntar, resumir, traduir i redactar amb les teves paraules.", equip: "Ningú comença amb el full en blanc: hi ha un esborrany i una persona que el revisa.", d: "M4 5h16v11H9l-5 4z" },
];

const N = EINES.length;
const pos = (i: number) => {
  const a = (i / N) * Math.PI * 2 - Math.PI / 2;
  return { x: +(50 + 40 * Math.cos(a)).toFixed(2), y: +(50 + 40 * Math.sin(a)).toFixed(2) };
};

export const EinesClaude = () => {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [manual, setManual] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Va passant sola per les eines fins que algú en tria una
  useEffect(() => {
    if (manual || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % N), 4500);
    return () => window.clearInterval(id);
  }, [manual, visible]);

  const e = EINES[i];
  return (
    <section ref={ref} aria-labelledby="eines-title" className="overflow-hidden bg-[#f4efe6] px-6 py-24 text-[#1f1e1b] md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <h2 id="eines-title" className="text-[2.6rem] font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.5rem]">
            19 persones, un company de feina nou.
          </h2>
          <div>
            <ul aria-hidden="true" className={`ec-equip flex flex-wrap gap-2 ${visible ? "ec-equip--on" : ""}`}>
              {Array.from({ length: 19 }, (_, n) => (
                <li key={n} style={{ ["--i" as string]: n }} className="grid size-9 place-items-center rounded-full bg-[#1f1e1b] text-white">
                  <svg viewBox="0 0 24 24" className="size-4 fill-current"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0z" /></svg>
                </li>
              ))}
              <li style={{ ["--i" as string]: 19 }} className="grid size-9 place-items-center rounded-full bg-white">
                <svg viewBox="0 0 24 24" className="size-5" fill="#d97757"><path d={CLAUDE} /></svg>
              </li>
            </ul>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-black/70">
              Tres àrees, nou eines de Claude i un objectiu: que cadascú en tragués profit a la seva taula, no en una presentació.
            </p>
          </div>
        </div>

        <div className="mt-16 grid items-center gap-12 lg:mt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div role="group" aria-label="Eines de Claude" className="relative mx-auto aspect-square w-full max-w-[36rem]">
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#1f1e1b" strokeOpacity="0.14" strokeWidth="0.25" />
              <circle cx="50" cy="50" r="25" fill="none" stroke="#1f1e1b" strokeOpacity="0.1" strokeWidth="0.25" strokeDasharray="1 1.4" className="ec-gira" />
              {EINES.map((x, n) => (
                <line key={x.nom} x1="50" y1="50" x2={pos(n).x} y2={pos(n).y} stroke="#d97757" strokeWidth={n === i ? 0.6 : 0.2} strokeOpacity={n === i ? 1 : 0.35} className="transition-all duration-500" />
              ))}
            </svg>
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 grid size-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_30px_60px_-25px_rgb(120_60_30/0.5)]">
              <svg viewBox="0 0 24 24" className="ec-batec size-1/2" fill="#d97757"><path d={CLAUDE} /></svg>
            </div>
            {EINES.map((x, n) => {
              const p = pos(n);
              const on = n === i;
              return (
                <button
                  key={x.nom}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setManual(true);
                    setI(n);
                  }}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  className="group absolute flex w-24 -translate-x-1/2 -translate-y-7 flex-col items-center gap-1.5"
                >
                  <span className={`grid size-14 place-items-center rounded-full transition-all duration-300 sm:size-16 ${on ? "scale-110 bg-[#d97757] text-[#1f1e1b]" : "bg-[#1f1e1b] text-white group-hover:bg-[#3a3833]"}`}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current sm:size-7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={x.d} /></svg>
                  </span>
                  <span className={`rounded-full bg-[#f4efe6] px-1.5 text-center text-xs leading-tight sm:text-sm ${on ? "font-semibold" : "text-black/70"}`}>{x.nom}</span>
                </button>
              );
            })}
          </div>

          <div aria-live={manual ? "polite" : "off"} className="min-h-[24rem] sm:min-h-[21rem]">
            <div key={i} className="method-fase">
              <p className="text-base font-medium text-[#a8482a]">{e.nom}</p>
              <h3 className="mt-2 text-[2rem] font-light leading-[1.08] tracking-tight md:text-[2.75rem]">{e.titol}</h3>
              <p className="mt-5 text-lg leading-relaxed text-black/70">{e.que}</p>
              <div className="mt-7 rounded-3xl bg-white p-6">
                <p className="text-sm font-medium text-black/60">Com serviria a un equip</p>
                <p className="mt-2 text-lg leading-relaxed">{e.equip}</p>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-10 text-sm text-black/60">Els usos són exemples per entendre cada eina. Formació feta en col·laboració amb Westlabs. Claude és una marca d&apos;Anthropic.</p>
      </div>
    </section>
  );
};

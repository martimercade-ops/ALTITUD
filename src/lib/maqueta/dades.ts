/** Edifici de mostra: no correspon a cap promoció real. Mides en metres. */
export type Estat = "lliure" | "reservat" | "venut";

export interface Estanca {
  nom: string;
  x: number;
  z: number;
  w: number;
  d: number;
  tipus: "sala" | "cuina" | "dorm" | "bany" | "pas";
}

export interface Pis {
  id: string;
  planta: number;
  /** Centre en X i amplada */
  x: number;
  w: number;
  dorm: number;
  m2: number;
  terrassa: number;
  estat: Estat;
  estances: Estanca[];
}

export const ALT = 3.1;
export const FONS = 10.4;
/** Desplaçament lateral de cada planta, per donar moviment a la façana */
export const DESPL = [0, 0.7, -0.5, 0.6, 0];

/** Distribució interior a partir de l'amplada. z positiu = façana sud */
const distribueix = (w: number): Estanca[] => {
  const g = 0.25;
  const iw = w - g * 2;
  const x0 = -iw / 2;
  const zn = -FONS / 2 + g;
  const dn = 4.1;
  const zs = zn + dn;
  const ds = FONS - g * 2 - dn;
  const talls: [string, Estanca["tipus"], number][] =
    w > 11
      ? [["Dormitori 1", "dorm", 0.31], ["Bany", "bany", 0.17], ["Dormitori 2", "dorm", 0.25], ["Dormitori 3", "dorm", 0.27]]
      : [["Dormitori 1", "dorm", 0.42], ["Bany", "bany", 0.22], ["Dormitori 2", "dorm", 0.36]];
  const out: Estanca[] = [];
  let x = x0;
  for (const [nom, tipus, p] of talls) {
    const ww = iw * p;
    out.push({ nom, tipus, x: x + ww / 2, z: zn + dn / 2, w: ww, d: dn });
    x += ww;
  }
  const wc = iw * 0.34;
  out.push({ nom: "Cuina", tipus: "cuina", x: x0 + wc / 2, z: zs + ds / 2, w: wc, d: ds });
  out.push({ nom: "Sala d'estar", tipus: "sala", x: x0 + wc + (iw - wc) / 2, z: zs + ds / 2, w: iw - wc, d: ds });
  return out;
};

const ESTATS: Record<string, Estat> = { "0.1": "venut", "1.2": "reservat", "1.3": "venut", "2.1": "venut", "3.1": "reservat", "4.1": "reservat" };

const FILES: { x: number; w: number }[][] = [
  [{ x: -11, w: 8 }, { x: -1, w: 12 }, { x: 10, w: 10 }],
  [{ x: -10, w: 10 }, { x: 1, w: 12 }, { x: 11, w: 8 }],
  [{ x: -11, w: 8 }, { x: -1, w: 12 }, { x: 10, w: 10 }],
  [{ x: -10, w: 10 }, { x: 1, w: 12 }, { x: 11, w: 8 }],
  [{ x: -6.2, w: 12 }, { x: 5.8, w: 12 }],
];

export const PISOS: Pis[] = FILES.flatMap((fila, planta) =>
  fila.map(({ x, w }, i) => {
    const id = `${planta}.${i + 1}`;
    return {
      id,
      planta,
      x: x + DESPL[planta],
      w,
      dorm: w > 11 ? 3 : 2,
      m2: Math.round(w * FONS * 0.92),
      terrassa: Math.round((planta === 0 ? 4.6 : 2.6) * w * 0.9),
      estat: ESTATS[id] ?? "lliure",
      estances: distribueix(w),
    };
  }),
);

export const COLOR_ESTAT: Record<Estat, string> = { lliure: "#35c06a", reservat: "#f2b233", venut: "#e0483d" };

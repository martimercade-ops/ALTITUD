/**
 * Cerques on el web del client és el primer resultat web de Google (sota mapa i anuncis).
 * Comprovat a mà l'1 de gener de 2027, a Andorra i sense personalització.
 * Abans de canviar o afegir res, torna-ho a mirar i actualitza la data.
 */
export const DATA_POSICIONS = "1 de gener de 2027";

export interface Posicions {
  slug: string;
  nom: string;
  url: string;
  color: string;
  cerques: string[];
  /** Què hem treballat */
  feina: string;
  extra?: string;
}

export const posicions: Posicions[] = [
  {
    slug: "auro-jardiners",
    nom: "Auró Jardiners",
    url: "aurojardiners.com",
    color: "#3f6b3a",
    cerques: [
      "jardineros andorra",
      "jardineros en andorra",
      "mantenimiento de jardines andorra",
      "manteniment jardins andorra",
      "diseño de jardines andorra",
      "limpieza de jardines andorra",
      "centre de jardineria andorra",
    ],
    feina: "Una pàgina per a cada servei i en cada idioma: manteniment, neteja i disseny de jardins.",
  },
  {
    slug: "espai-dor",
    nom: "Espai d'Or",
    url: "espaidor.com",
    color: "#a8841a",
    cerques: ["barberia andorra", "barberia andorra la vella", "peluqueria andorra la vella", "mechas balayage andorra"],
    feina: "Títol i textos amb les paraules que fa servir la gent: barberia, perruqueria i balayage.",
  },
  {
    slug: "medic-estetic",
    nom: "Medic Estetic",
    url: "medicestetic.com",
    color: "#8a6f3c",
    cerques: ["control de pes andorra", "modelat corporal andorra", "tractaments vasculars andorra", "anticel·lulitis andorra"],
    feina: "Una pàgina per a cada tractament, amb títol i descripció pensats per a qui el busca a Andorra.",
  },
  {
    slug: "pintures-marc",
    nom: "Pintures Marc",
    url: "pinturesmarc.es",
    color: "#b08a45",
    cerques: ["pintor andorra", "pintor en andorra", "alta decoracion andorra"],
    feina: "Títol i descripció centrats en «pintor a Andorra», web renovat i una galeria d'obres amb nom propi.",
    extra: "També és el primer al mapa per «pintor andorra».",
  },
];

export const posicionsDe = (slug: string) => posicions.find((p) => p.slug === slug);

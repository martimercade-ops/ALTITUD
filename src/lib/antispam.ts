const a = {
  b: [1, 2],
};
/**
 * Antispam dels formularis de contacte (parlem, PDE, landings /es).
 *
 * Capes, de més barata a més cara:
 *  1. Origen: només s'accepten enviaments fets des de la mateixa web.
 *  2. Mida: res de cossos enormes.
 *  3. Límit d'enviaments per IP, per correu i global.
 *  4. Camp trampa + temps mínim d'ompliment (els robots ho fan en < 1 s).
 *  5. Contingut: enllaços, alfabets estranys i frases típiques de correu brossa.
 *
 * Quan detectem un robot (capes 4 i 5) responem "enviat" igualment,
 * perquè no sàpiga que l'hem enxampat i no ho provi d'una altra manera.
 */

export const MIDA_MAXIMA = 20_000; // bytes
export const TEMPS_MINIM_MS = 2_500;

const HOSTS_PERMESOS = /(^|\.)altitudigital\.com$|\.hostingersite\.com$|^localhost(:\d+)?$|^127\.0\.0\.1(:\d+)?$/i;

/** L'enviament ve d'una pàgina de la nostra web? */
export const origenValid = (headers: Headers) => {
  const site = headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  const origen = headers.get("origin") ?? headers.get("referer");
  if (!origen) return false;
  try {
    return HOSTS_PERMESOS.test(new URL(origen).host);
  } catch {
    return false;
  }
};

/* ── Límits d'enviament (en memòria: la Web App corre en un sol procés) ── */
type Finestra = { ms: number; max: number };
const LIMITS = {
  ip: [
    { ms: 10 * 60_000, max: 3 },
    { ms: 24 * 3600_000, max: 8 },
  ],
  email: [{ ms: 24 * 3600_000, max: 3 }],
  global: [{ ms: 3600_000, max: 40 }],
} satisfies Record<string, Finestra[]>;

const registres = new Map<string, number[]>();

const supera = (clau: string, finestres: Finestra[], ara: number) => {
  const llarga = Math.max(...finestres.map((f) => f.ms));
  const vist = (registres.get(clau) ?? []).filter((t) => ara - t < llarga);
  registres.set(clau, vist);
  return finestres.some((f) => vist.filter((t) => ara - t < f.ms).length >= f.max);
};

/** Retorna true si cal frenar l'enviament. Si no, el compta. */
export const limitSuperat = (ip: string, email: string, ara = Date.now()) => {
  if (registres.size > 50_000) registres.clear();
  const claus: [string, Finestra[]][] = [
    [`ip:${ip}`, LIMITS.ip],
    [`email:${email.toLowerCase()}`, LIMITS.email],
    ["global", LIMITS.global],
  ];
  if (claus.some(([c, f]) => supera(c, f, ara))) return true;
  for (const [c] of claus) registres.get(c)!.push(ara);
  return false;
};

export const reiniciaLimits = () => registres.clear();

/* ── Contingut ──────────────────────────────────────────────────────── */
const MOLT_SOSPITOS = [
  "casino", "viagra", "cialis", "porn", "escort", "xxx", "betting", "bitcoin", "crypto",
  "cripto", "forex", "binary option", "loan offer", "préstamo rápido", "payday",
  "onlyfans", "telegram:", "whatsapp me at",
];
const PUBLICITAT_BROSSA = [
  "backlink", "guest post", "link building", "rank your website", "first page of google",
  "1st page of google", "increase your traffic", "website traffic", "dear website owner",
  "dear business owner", "dear sir/madam", "i came across your website", "i was checking your website",
  "we can help you rank", "outsourc", "white label", "virtual assistant", "seo audit for free",
  "free seo audit", "improve your google ranking", "lead generation service", "unsubscribe",
  "this is not spam", "primera página de google", "posicionar tu web en la primera",
];

const URL_RE = /\b(?:https?:\/\/|www\.)\S+/gi;

export type Sospita = { punts: number; motius: string[] };

export const analitzaContingut = (c: {
  name: string;
  surname?: string;
  company?: string;
  subject?: string;
  email: string;
  message?: string;
  website?: string;
}): Sospita => {
  const motius: string[] = [];
  let punts = 0;
  const suma = (n: number, motiu: string) => {
    punts += n;
    motius.push(motiu);
  };

  const curts = [c.name, c.surname ?? "", c.company ?? ""].join(" ");
  const tot = [curts, c.subject ?? "", c.message ?? ""].join(" ").toLowerCase();
  const missatge = c.message ?? "";

  if (/https?:\/\/|www\.|\.(?:com|ru|xyz|top|info|click|link)\b/i.test(curts)) suma(6, "enllaç al nom/empresa");
  if (/<a\s|\[url=|\[link=|href=/i.test(missatge)) suma(6, "codi d'enllaç");

  const enllacos = missatge.match(URL_RE)?.length ?? 0;
  if (enllacos >= 3) suma(5, `${enllacos} enllaços`);
  else if (enllacos === 2) suma(2, "2 enllaços");

  if (/[\u0400-\u04FF]/.test(tot)) suma(5, "ciríl·lic");
  if (/[\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/.test(tot)) suma(5, "xinès/japonès/coreà");

  for (const p of MOLT_SOSPITOS) if (tot.includes(p)) suma(5, `«${p}»`);
  for (const p of PUBLICITAT_BROSSA) if (tot.includes(p)) suma(3, `«${p}»`);

  if (c.name.trim().length > 1 && c.name.trim() === (c.company ?? "").trim() && c.name === c.surname) {
    suma(3, "camps repetits");
  }
  if (/^[a-z0-9]{12,}$/i.test(c.name.replace(/\s/g, "")) && /\d/.test(c.name)) suma(4, "nom aleatori");
  if (missatge.length > 40 && missatge === missatge.toUpperCase() && /[A-Z]/.test(missatge)) suma(2, "tot en majúscules");

  return { punts, motius };
};

export const LLINDAR_SPAM = 5;

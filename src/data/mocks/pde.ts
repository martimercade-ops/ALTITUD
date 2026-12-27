/** Dades del PDE. Font: andorra-digital.com/pde/solucions-digitalitzacio (comprovat el 27 de desembre de 2026) */
export const PDE_HREF = "/ajuts-pde";
type Text = { ca: string; es: string; fr: string; en: string };

/** 3000 → «3.000 €» (igual al servidor i al navegador) */
export const formatEuros = (n: number) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €`;

export const PDE_MIDES = [
  { id: "micro", nom: { ca: "Microempresa", es: "Microempresa", fr: "Microentreprise", en: "Micro business" }, treb: "1–5", max: 6000, sol: 6 },
  { id: "petita", nom: { ca: "Petita empresa", es: "Pequeña empresa", fr: "Petite entreprise", en: "Small business" }, treb: "6–25", max: 5500, sol: 5 },
  { id: "mitjana", nom: { ca: "Mitjana empresa", es: "Mediana empresa", fr: "Moyenne entreprise", en: "Medium business" }, treb: "26–100", max: 4000, sol: 4 },
  { id: "gran", nom: { ca: "Gran empresa", es: "Gran empresa", fr: "Grande entreprise", en: "Large business" }, treb: "+100", max: 3000, sol: 3 },
] as const;
export type MidaId = (typeof PDE_MIDES)[number]["id"];

export interface PdeSolucio { id: string; nom: Text; pct: number; max: number; /** Cost d'exemple amb què arrenca la calculadora */ cost: number }
export type SectorId = "comerc" | "hotel" | "restaurant" | "despatx";

/** Les 19 solucions oficials. Altitud Digital surt com a proveïdor homologat a totes 19. */
export const PDE_GRUPS: { id: "tots" | SectorId; nom: Text; items: PdeSolucio[] }[] = [
  {
    id: "tots",
    nom: { ca: "Per a qualsevol empresa", es: "Para cualquier empresa", fr: "Pour toutes les entreprises", en: "For any business" },
    items: [
      { id: "ia", nom: { ca: "Intel·ligència artificial", es: "Inteligencia artificial", fr: "Intelligence artificielle", en: "Artificial intelligence" }, pct: 50, max: 3000, cost: 5000 },
      { id: "web", nom: { ca: "Pàgina web", es: "Página web", fr: "Site web", en: "Website" }, pct: 30, max: 1500, cost: 4000 },
      { id: "seo", nom: { ca: "Posicionament a Google (SEO i SEM)", es: "Posicionamiento en Google (SEO y SEM)", fr: "Référencement Google (SEO et SEM)", en: "Google ranking (SEO and SEM)" }, pct: 30, max: 500, cost: 2000 },
      { id: "ciber", nom: { ca: "Ciberseguretat", es: "Ciberseguridad", fr: "Cybersécurité", en: "Cybersecurity" }, pct: 50, max: 1000, cost: 2000 },
      { id: "bi", nom: { ca: "Anàlisi de dades (BI)", es: "Análisis de datos (BI)", fr: "Analyse de données (BI)", en: "Data analytics (BI)" }, pct: 45, max: 2000, cost: 3000 },
      { id: "nuvol", nom: { ca: "Emmagatzematge i serveis al núvol", es: "Almacenamiento y servicios en la nube", fr: "Stockage et services cloud", en: "Cloud storage and services" }, pct: 45, max: 3000, cost: 3000 },
      { id: "pagaments", nom: { ca: "Gestió electrònica dels pagaments", es: "Gestión electrónica de pagos", fr: "Gestion électronique des paiements", en: "Electronic payment management" }, pct: 30, max: 2000, cost: 3000 },
      { id: "formacio", nom: { ca: "Formació en digitalització", es: "Formación en digitalización", fr: "Formation au numérique", en: "Digital skills training" }, pct: 30, max: 1500, cost: 2000 },
    ],
  },
  {
    id: "comerc",
    nom: { ca: "Comerç", es: "Comercio", fr: "Commerce", en: "Retail" },
    items: [
      { id: "botiga", nom: { ca: "Botiga online", es: "Tienda online", fr: "Boutique en ligne", en: "Online shop" }, pct: 30, max: 1500, cost: 5000 },
    ],
  },
  {
    id: "hotel",
    nom: { ca: "Hotel o allotjament", es: "Hotel o alojamiento", fr: "Hôtel ou hébergement", en: "Hotel or lodging" },
    items: [
      { id: "h-reserva", nom: { ca: "Reserva online", es: "Reserva online", fr: "Réservation en ligne", en: "Online booking" }, pct: 30, max: 2000, cost: 4000 },
      { id: "h-gestio", nom: { ca: "Programari de gestió", es: "Software de gestión", fr: "Logiciel de gestion", en: "Management software" }, pct: 30, max: 3000, cost: 5000 },
      { id: "h-preus", nom: { ca: "Gestió d'ingressos i preus", es: "Gestión de ingresos y precios", fr: "Gestion des revenus et des prix", en: "Revenue and price management" }, pct: 30, max: 2500, cost: 4000 },
      { id: "h-client", nom: { ca: "Atenció al client", es: "Atención al cliente", fr: "Service client", en: "Customer service" }, pct: 30, max: 1500, cost: 3000 },
    ],
  },
  {
    id: "restaurant",
    nom: { ca: "Restaurant o bar", es: "Restaurante o bar", fr: "Restaurant ou bar", en: "Restaurant or bar" },
    items: [
      { id: "r-reserva", nom: { ca: "Reserva online", es: "Reserva online", fr: "Réservation en ligne", en: "Online booking" }, pct: 30, max: 1500, cost: 3000 },
      { id: "r-carta", nom: { ca: "Carta i menú digital", es: "Carta y menú digital", fr: "Carte et menu numériques", en: "Digital menu" }, pct: 30, max: 1000, cost: 1500 },
      { id: "r-gestio", nom: { ca: "Programari de gestió", es: "Software de gestión", fr: "Logiciel de gestion", en: "Management software" }, pct: 30, max: 3000, cost: 4000 },
    ],
  },
  {
    id: "despatx",
    nom: { ca: "Despatx professional", es: "Despacho profesional", fr: "Cabinet professionnel", en: "Professional practice" },
    items: [
      { id: "d-crm", nom: { ca: "Gestió digital (ERP i CRM)", es: "Gestión digital (ERP y CRM)", fr: "Gestion numérique (ERP et CRM)", en: "Digital management (ERP and CRM)" }, pct: 30, max: 3000, cost: 6000 },
      { id: "d-processos", nom: { ca: "Digitalització de processos", es: "Digitalización de procesos", fr: "Digitalisation des processus", en: "Process digitalisation" }, pct: 30, max: 2500, cost: 4000 },
      { id: "d-docs", nom: { ca: "Documents digitals i eines col·laboratives", es: "Documentos digitales y herramientas colaborativas", fr: "Documents numériques et outils collaboratifs", en: "Digital documents and collaboration tools" }, pct: 30, max: 500, cost: 1000 },
    ],
  },
];

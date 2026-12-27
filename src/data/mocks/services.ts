import { methodContent } from "@/data/mocks/method";

export type ServiceGroup = "marketing" | "ia";

export interface ServiceStep {
  title: string;
  text: string;
}

export interface ServicePlan {
  /** Identificador per a l'enllaç al formulari (?pla=) */
  id: string;
  name: string;
  /** Preu en euros, impostos a part: mensual, o únic si hi ha `unic`. Sense preu = a mida */
  price?: number;
  /** Preu si es paga tot l'any de cop (oferta 10+2) */
  yearly?: number;
  /** Text davant d'un preu de pagament únic («Des de») */
  unic?: string;
  /** Línia sota el preu, si no hi ha preu anual */
  nota?: string;
  ideal: string;
  /** Temps de canvis inclòs cada mes */
  changes: string;
  features: string[];
  featured?: boolean;
}

export interface Service {
  slug: string;
  group: ServiceGroup;
  /** Nom curt per al menú i les targetes */
  name: string;
  /** Línia de la targeta de la portada: «Web &» + «e-commerce» */
  prefix: string;
  suffix: string;
  /** Frase curta de la targeta */
  short: string;
  /** Titular de la pàgina del servei */
  headline: string;
  intro: string;
  image: string;
  includes: { title: string; text: string }[];
  steps: ServiceStep[];
  /** Etiquetes dels projectes relacionats (projects.ts → services) */
  projectTags?: string[];
  /** Eines amb què treballem en aquest servei */
  tools?: string[];
  /** Fotos de feina recent feta per l'equip */
  /** Plans mensuals amb preu, si el servei en té */
  plans?: ServicePlan[];
  /** Títol i nota de la secció de plans (si no hi són, els de manteniment) */
  plansTitle?: string;
  plansNote?: string;
  /** Enllaç a un servei relacionat, sota la nota */
  plansLink?: { label: string; href: string };
  /** Bons d'hores de prepagament */
  bons?: { id: string; name: string; price: number; hour: number }[];
  /** Taula comparativa: un valor per pla, en el mateix ordre (true = inclòs, false = no) */
  compare?: { label: string; values: (string | boolean)[] }[];
  /** El que no entra a cap pla i es cobra a part */
  extras?: { label: string; price: string }[];
  faqs?: { q: string; a: string }[];
  gallery?: { src: string; alt: string; client: string; caption: string }[];
}

const BALANZEN = {
  src: `/assets/altitud/cafe-balanzen.jpg`,
  alt: "Croissants, matcha i cafè amb gel sobre una taula negra a Balanzen",
  client: "Balanzen pilates & coffee",
  caption: "Fotografia de producte per a la carta i les xarxes",
};
const ROSTISSERIA = {
  src: `/assets/altitud/rostisseria-cap-de-carrera.jpg`,
  alt: "Pollastre a l'ast, patates i bossa amb el logo de La Rostisseria",
  client: "La Rostisseria · Cap de Carrera",
  caption: "Fotos per al web i targetes de visita",
};

const A = "/assets/altitud";

const STEPS_MARKETING: ServiceStep[] = methodContent.phases.map((p) => ({
  title: p.name,
  text: p.text,
}));

const STEPS_IA: ServiceStep[] = [
  { title: "Diagnòstic", text: "Detectem les tasques repetitives i on la IA pot aportar més valor." },
  { title: "Disseny", text: "Proposem la solució a mida, connectada a les eines que ja fas servir." },
  { title: "Implantació", text: "La posem en marxa, la provem amb casos reals i formem l'equip." },
  { title: "Acompanyament", text: "Revisem el rendiment i la fem evolucionar amb el teu negoci." },
];

const STEPS_MANTENIMENT: ServiceStep[] = [
  { title: "Revisió", text: "Mirem com està la web: versions, plugins, còpies, velocitat i seguretat." },
  { title: "Posada a punt", text: "Fem una còpia completa i ho deixem tot actualitzat i protegit." },
  { title: "Cura mensual", text: "Actualitzem, vigilem i fem els canvis que ens demanis." },
  { title: "Informe", text: "Et diem què hem fet i què convé millorar, sense tecnicismes." },
];

const STEPS_MAQUETA: ServiceStep[] = [
  { title: "Plànols", text: "Ens passes els plànols, les superfícies i la memòria de qualitats. Et diem què falta i tanquem el preu." },
  { title: "Modelatge", text: "Aixequem l'edifici i el seu entorn en 3D i te l'ensenyem perquè el revisis amb l'arquitecte." },
  { title: "Publicació", text: "Hi afegim fitxes, plànols, idiomes i contacte, ho provem al mòbil i ho publiquem." },
  { title: "Seguiment", text: "Actualitzem què està lliure, reservat o venut mentre dura la comercialització." },
];

export const services: Service[] = [
  {
    slug: "consultoria",
    group: "marketing",
    name: "Consultoria estratègica",
    prefix: "Consultoria",
    suffix: "estratègica",
    short: "Saber on posar el temps i els diners.",
    headline: "Abans de fer, decidim bé què fer.",
    intro:
      "Ens asseiem amb tu, mirem com està el teu negoci i et diem amb claredat què funciona, què no i per on començar. Pots quedar-te amb el pla i executar-lo tu, o fer-lo amb nosaltres.",
    image: `${A}/oficina.jpg`,
    includes: [
      { title: "Auditoria digital", text: "Web, xarxes, anuncis i posicionament, revisats amb lupa." },
      { title: "Anàlisi de competència", text: "Què fan els altres a Andorra i on tens espai per destacar." },
      { title: "Pla de màrqueting", text: "Objectius, canals, pressupost i calendari en un document clar." },
      { title: "Digitalització i IA", text: "Quins processos val la pena automatitzar i quins no." },
      { title: "Sessions de seguiment", text: "Revisem els números amb tu cada mes i ajustem." },
      { title: "Ajuts PDE", text: "T'orientem per aprofitar les subvencions del Govern." },
    ],
    tools: ["Google Analytics", "Semrush", "Notion", "Google Workspace"],
    steps: STEPS_MARKETING,
  },
  {
    slug: "marketing-immobiliari",
    group: "marketing",
    name: "Marketing per a immobiliàries",
    prefix: "Marketing 360°",
    suffix: "per a immobiliàries",
    short: "Vendre més immobles abans de tancar l'obra.",
    headline: "Venem més immobles abans de tancar l'obra.",
    intro:
      "El nostre mètode per a promotores i immobiliàries: contingut d'alt impacte, captació de compradors qualificats des del primer dia i una estratègia digital 360° amb IA perquè cada promoció es vengui abans i millor.",
    image: `${A}/serveis/immobiliaries.jpg`,
    includes: [
      { title: "Contingut d'alt impacte", text: "Vídeo, fotografia i dron de la promoció i del seu entorn." },
      { title: "Web de la promoció", text: "Una pàgina pròpia amb galeria, plànols, disponibilitat i contacte." },
      { title: "Captació de compradors", text: "Campanyes a Meta i Google per arribar a compradors qualificats des del primer dia." },
      { title: "Atenció amb IA", text: "Un assistent que respon i filtra els interessats les 24 hores." },
      { title: "Seguiment de contactes", text: "Cada interessat registrat i atès fins a la visita." },
      { title: "Resultats", text: "Informes amb contactes, visites i vendes generades per la campanya." },
    ],
    tools: ["Meta Ads", "Google Ads", "Instagram", "Dron", "WordPress", "Claude"],
    steps: STEPS_MARKETING,
    projectTags: ["Chatbot amb IA"],
  },
  {
    slug: "maqueta-3d-interactiva",
    group: "marketing",
    name: "Maqueta 3D interactiva",
    prefix: "Maqueta 3D",
    suffix: "interactiva",
    short: "Ensenyar els pisos abans de construir-los.",
    headline: "Que triïn pis abans que existeixi l'edifici.",
    intro:
      "Vendre sobre plànol és demanar al comprador que s'imagini casa seva. Amb la maqueta 3D no cal: gira l'edifici, tria la planta, mira el plànol i el sol que hi tocarà, i t'escriu per WhatsApp dient quin pis vol. Tot des del mòbil, sense instal·lar res.",
    image: `${A}/serveis/maqueta-capvespre.jpg`,
    includes: [
      { title: "L'edifici en 3D", text: "El comprador el gira, s'hi acosta i veu on és cada habitatge i cap on mira." },
      { title: "Lliure, reservat o venut", text: "Es filtra per dormitoris i per estat, i no es perd temps amb pisos que ja no hi són." },
      { title: "Fitxa de cada pis", text: "Plànol, superfícies, orientació, terrassa i preu, si el vols ensenyar." },
      { title: "El sol, hora a hora", text: "Es veu com entra la llum segons el mes i l'hora. A Andorra, entre muntanyes, el sol compta." },
      { title: "Contacte per WhatsApp", text: "El missatge ja arriba amb el pis que li interessa. L'equip comercial sap de què parlar." },
      { title: "Per a la web i l'oficina", text: "Un sol enllaç per als anuncis, el portal, la tauleta de l'oficina i el client que és fora." },
    ],
    plansTitle: "Tria fins on vols arribar amb la promoció.",
    plansNote: "Tries pel que necessites, no per la mida: cada habitatge de més són 100 €. La quota mensual només es paga mentre la maqueta estigui publicada. Preus sense IGI.",
    plansLink: { label: "Vols també vídeo, anuncis i captació de compradors? Mira el marketing per a immobiliàries", href: "/serveis/marketing-immobiliari" },
    plans: [
      {
        id: "essencial",
        name: "Essencial",
        price: 2900,
        unic: "Des de",
        nota: "Pagament únic + 60 €/mes mentre estigui publicada",
        ideal: "Per a promocions petites que volen vendre sobre plànol.",
        changes: "Fins a 10 habitatges",
        features: [
          "Maqueta 3D de l'edifici",
          "Fitxa i plànol de cada habitatge",
          "Filtres i disponibilitat actualitzada",
          "Llum del sol per mes i hora",
          "Contacte per WhatsApp",
          "Català i castellà",
        ],
      },
      {
        id: "complet",
        name: "Complet",
        price: 4900,
        unic: "Des de",
        nota: "Pagament únic + 90 €/mes mentre estigui publicada",
        ideal: "La web sencera de la promoció, amb la maqueta al centre.",
        changes: "Fins a 25 habitatges",
        featured: true,
        features: [
          "Tot el que inclou l'Essencial",
          "Visita interior en 3D",
          "Entorn real: relleu, carrers i edificis veïns",
          "Vista d'estiu i d'hivern",
          "Projecte, ubicació, qualitats i galeria",
          "Càlcul orientatiu de la quota",
        ],
      },
      {
        id: "llancament",
        name: "Llançament",
        price: 7900,
        unic: "Des de",
        nota: "Pagament únic + 150 €/mes mentre estigui publicada",
        ideal: "Per sortir al mercat amb la maqueta i la campanya a punt.",
        changes: "Fins a 40 habitatges",
        features: [
          "Tot el que inclou el Complet",
          "Vídeo de presentació de la promoció",
          "5 reels per a Instagram i TikTok",
          "Pàgina de campanya per als anuncis",
          "Primer mes de gestió de Meta Ads (inversió a part)",
          "Francès i anglès",
        ],
      },
    ],
    faqs: [
      { q: "Què necessiteu per començar?", a: "Els plànols, el quadre de superfícies i la memòria de qualitats. Si ja tens renders o el model 3D de l'arquitecte, millor: ho aprofitem." },
      { q: "Quan val la pena fer-la?", a: "Com més aviat millor, quan el projecte ja és clar i encara no hi ha res per visitar. Si l'obra està acabada, normalment surt més a compte fer-hi fotos i vídeo." },
      { q: "Per què el preu és «des de»?", a: "Perquè no costa el mateix un bloc de pisos iguals que un edifici amb cada planta diferent. Mirem els plànols i et passem un preu tancat abans de començar." },
      { q: "I si la promoció té més habitatges?", a: "Cada habitatge de més són 100 €, sigui quin sigui el pla. Si en són molts o es repeteixen, t'ho ajustem al pressupost." },
      { q: "Com es paga?", a: "En dos pagaments, meitat en començar i meitat a l'entrega, o en tres: en començar, quan aproves el model 3D i a l'entrega. La quota mensual comença quan la maqueta es publica i s'acaba quan ens demanes que la retirem." },
      { q: "Què inclou la quota mensual?", a: "L'allotjament, el manteniment i els canvis de disponibilitat i de preus. Els canvis de projecte, com moure envans o afegir un bloc, es pressuposten a part." },
      { q: "Es pot posar a la web que ja tenim?", a: "Sí. Pot anar dins de la teva web o tenir una adreça pròpia per a la promoció." },
      { q: "Som una immobiliària. La podem oferir als nostres promotors?", a: "Sí. Podem treballar amb tu i amb el promotor alhora, i els contactes arriben a qui porta la comercialització." },
    ],
    tools: ["Three.js", "WhatsApp", "Figma", "Claude"],
    steps: STEPS_MAQUETA,
  },
  {
    slug: "web-ecommerce",
    group: "marketing",
    name: "Web & e-commerce",
    prefix: "Web &",
    suffix: "e-commerce",
    short: "Webs que converteixen visites en clients.",
    headline: "Webs que treballen per al teu negoci.",
    intro:
      "Dissenyem i desenvolupem webs i botigues online ràpides, fàcils de gestionar i pensades per convertir. Des d'una web corporativa fins a un e-commerce complet, amb WordPress, WooCommerce, Shopify, PrestaShop o a mida, i plans de manteniment perquè no t'hagis de preocupar de res.",
    image: `${A}/serveis/foto-web-ecommerce.jpg`,
    includes: [
      { title: "Webs corporatives", text: "Una imatge professional que transmet confiança des del primer clic." },
      { title: "Botigues online", text: "Especialistes en Shopify, WooCommerce i PrestaShop: e-commerce preparat per vendre, amb pagaments i gestió d'estoc." },
      { title: "Disseny a mida", text: "Res de plantilles genèriques: cada web reflecteix la teva marca." },
      { title: "Optimització i velocitat", text: "Webs ràpides, adaptades al mòbil i preparades per al SEO." },
      { title: "Manteniment", text: "Actualitzacions, seguretat i canvis quan els necessitis." },
      { title: "Analítica", text: "Mesurem visites i conversions per saber què funciona." },
    ],
    tools: ["WordPress", "Elementor", "WooCommerce", "Shopify", "PrestaShop", "Figma", "Hostinger"],
    steps: STEPS_MARKETING,
    projectTags: ["Web"],
  },
  {
    slug: "manteniment-web",
    group: "marketing",
    name: "Manteniment i seguretat web",
    prefix: "Manteniment",
    suffix: "i seguretat web",
    short: "La teva web al dia, segura i sense maldecaps.",
    headline: "La teva web, sempre a punt.",
    intro:
      "Ens encarreguem de la teva web cada mes: actualitzacions, còpies de seguretat, protecció i els canvis que necessitis. Per a WordPress, WooCommerce i webs a mida, l'hàgim fet nosaltres o no.",
    image: `${A}/codi.jpg`,
    includes: [
      { title: "Actualitzacions", text: "WordPress, plantilla i plugins al dia, i comprovem que tot segueixi funcionant." },
      { title: "Còpies de seguretat", text: "Si alguna cosa falla, recuperem la web a partir de l'última còpia." },
      { title: "Seguretat", text: "Antispam, tallafoc, revisió de malware i certificat SSL a tots els plans." },
      { title: "Vigilància", text: "Un sistema comprova que la web estigui en línia i ens avisa si cau." },
      { title: "Canvis de contingut", text: "Textos, fotos, horaris, preus o productes: ens ho demanes i ho fem." },
      { title: "Velocitat", text: "Netegem i optimitzem perquè la web carregui ràpid, també al mòbil." },
    ],
    plansLink: { label: "T'han hackejat la web o només vols protegir-la? Mira la pàgina de ciberseguretat", href: "/serveis/ciberseguretat" },
    plans: [
      {
        id: "basic",
        name: "Bàsic",
        price: 80,
        yearly: 800,
        ideal: "La teva web al dia i amb la protecció bàsica.",
        changes: "30 minuts de canvis al mes",
        features: [
          "Actualitzacions mensuals",
          "Còpia de seguretat setmanal",
          "Antispam, tallafoc i revisió mensual de malware",
          "Certificat SSL i vigilància de caigudes",
          "Suport per correu, resposta en 48 h laborables",
        ],
      },
      {
        id: "pro",
        name: "Pro",
        price: 130,
        yearly: 1300,
        ideal: "La teva web cuidada i vigilada cada dia.",
        changes: "1 hora de canvis al mes",
        featured: true,
        features: [
          "Actualitzacions setmanals",
          "Còpia de seguretat diària",
          "Antispam, tallafoc i revisió diària de malware",
          "Una neteja l'any si hi ha un atac",
          "Revisió de velocitat i informe mensual",
          "Suport per WhatsApp, resposta en 24 h laborables",
        ],
      },
      {
        id: "illimitat",
        name: "Il·limitat",
        price: 375,
        yearly: 3750,
        ideal: "Demana els canvis que vulguis.",
        changes: "Canvis sense límit, d'un en un",
        features: [
          "Tot el que inclou el pla Pro",
          "Textos, fotos, preus, productes i bàners",
          "Cada canvi, de fins a 1 hora de feina",
          "Actualitzacions provades abans en una còpia",
          "Comprovació de comandes i pagaments",
          "Prioritat: resposta el mateix dia laborable",
        ],
      },
    ],
    compare: [
      { label: "Canvis de textos, fotos o preus", values: ["30 min al mes", "1 h al mes", "Sense límit, d'un en un"] },
      { label: "Actualitzacions de WordPress, plantilla i plugins", values: ["Cada mes", "Cada setmana", "Cada setmana"] },
      { label: "Còpies de seguretat", values: ["Cada setmana", "Cada dia", "Cada dia"] },
      { label: "Certificat SSL", values: [true, true, true] },
      { label: "Vigilància de caigudes", values: [true, true, true] },
      { label: "Antispam i tallafoc", values: [true, true, true] },
      { label: "Revisió de malware", values: ["Cada mes", "Cada dia", "Cada dia"] },
      { label: "Neteja de la web si hi ha un atac", values: ["Pressupost a part", "1 l'any", "1 l'any"] },
      { label: "Revisió de velocitat i informe mensual", values: [false, true, true] },
      { label: "Actualitzacions provades abans en una còpia", values: [false, false, true] },
      { label: "Comprovació de comandes i pagaments", values: [false, false, true] },
      { label: "Suport", values: ["Correu", "WhatsApp", "WhatsApp"] },
      { label: "Temps de resposta", values: ["48 h laborables", "24 h laborables", "El mateix dia laborable"] },
    ],
    extras: [
      { label: "Servidor", price: "100 € l'any" },
      { label: "Domini", price: "30 € l'any" },
      { label: "Hora extra amb pla", price: "50 €" },
      { label: "Pàgines noves i redissenys", price: "Pressupost a part" },
    ],
    bons: [
      { id: "hora", name: "1 hora", price: 60, hour: 60 },
      { id: "bo-5", name: "Bo de 5 hores", price: 275, hour: 55 },
      { id: "bo-10", name: "Bo de 10 hores", price: 500, hour: 50 },
    ],
    faqs: [
      { q: "Hi ha permanència?", a: "No. Els plans són mensuals i et pots donar de baixa quan vulguis. Amb l'oferta 10+2, si pagues l'any de cop, pagues 10 mesos i en tens 12." },
      { q: "Com funcionen els canvis il·limitats?", a: "Ens demanes tants canvis com vulguis i els fem d'un en un, per ordre. Quan n'acabem un, comencem el següent. Cada canvi pot ser de fins a 1 hora de feina. Les pàgines noves, els redissenys i les funcions noves es pressuposten a part." },
      { q: "L'antispam també serveix per al correu?", a: "No. Protegeix els formularis i els comentaris de la web, no la bústia de correu. Si necessites protegir el correu, t'ho mirem a part." },
      { q: "Podeu mantenir una web que no heu fet vosaltres?", a: "Sí. Primer la revisem i, si cal posar-la al dia abans de començar, et passem un pressupost a part." },
      { q: "El domini i el servidor estan inclosos?", a: "No, van a part: el servidor costa 100 € l'any i el domini 30 € l'any. Si ja els tens en un altre lloc, treballem amb el teu proveïdor." },
      { q: "Què passa si necessito més canvis?", a: "Amb un pla, cada hora extra són 50 €. T'avisem sempre abans de començar. Les pàgines noves o els redissenys es pressuposten a part." },
      { q: "Què passa si no mantinc la web?", a: "Un WordPress sense actualitzar és més fàcil d'atacar i, amb el temps, poden fallar els formularis, el disseny o els pagaments." },
    ],
    tools: ["WordPress", "Elementor", "WooCommerce", "Wordfence", "Cloudflare", "Hostinger"],
    steps: STEPS_MANTENIMENT,
  },
  {
    slug: "disseny-ux-ui",
    group: "marketing",
    name: "Disseny UX/UI",
    prefix: "Disseny",
    suffix: "UX/UI",
    short: "Interfícies clares que la gent sap fer servir.",
    headline: "Webs i apps fàcils i agradables de fer servir.",
    intro:
      "Dissenyem l'experiència i la interfície de webs, botigues online i aplicacions: com hi navega l'usuari, què veu primer i com arriba a comprar o a contactar-te, abans d'escriure una sola línia de codi.",
    image: `${A}/serveis/foto-disseny-ux-ui.jpg`,
    includes: [
      { title: "Recerca d'usuari", text: "Entenem qui fa servir el teu web i què hi busca." },
      { title: "Arquitectura i fluxos", text: "Ordenem continguts i camins perquè res costi de trobar." },
      { title: "Wireframes", text: "L'esquelet de cada pantalla, per validar-lo ràpid." },
      { title: "Disseny d'interfície", text: "Pantalles cuidades, coherents amb la teva marca." },
      { title: "Prototips", text: "Un model clicable per provar-lo abans de desenvolupar." },
      { title: "Sistema de disseny", text: "Components i estils reutilitzables per créixer amb ordre." },
    ],
    tools: ["Figma", "FigJam", "Maze", "Hotjar"],
    steps: STEPS_MARKETING,
  },
  {
    slug: "seo-sem",
    group: "marketing",
    name: "SEO, SEM & publicitat digital",
    prefix: "SEO, SEM &",
    suffix: "publicitat digital",
    short: "Més visibilitat, més oportunitats.",
    headline: "Que et trobin quan et busquen.",
    intro:
      "Posicionem la teva empresa a Google i gestionem campanyes de publicitat online a Google, Meta i Bing perquè arribis als clients adequats en el moment adequat, amb cada euro invertit sota control.",
    image: `${A}/serveis/foto-seo-sem.jpg`,
    includes: [
      { title: "SEO", text: "Auditoria, optimització tècnica, continguts i posicionament local." },
      { title: "Google Ads", text: "Campanyes de cerca, display i Shopping orientades a resultats." },
      { title: "Meta Ads", text: "Publicitat a Instagram i Facebook amb segmentació precisa." },
      { title: "Posicionament local", text: "Fitxa de Google optimitzada perquè et trobin a Andorra." },
      { title: "Bing Ads", text: "Campanyes a Microsoft Advertising per arribar a qui cerca des de Bing, Edge i Windows." },
      { title: "Landing pages", text: "Pàgines de destí pensades per convertir el trànsit en contactes." },
      { title: "Informes clars", text: "Saps què s'inverteix, què s'obté i què millorarem." },
    ],
    tools: ["Google Ads", "Meta Ads", "Microsoft Advertising", "Semrush", "Google Search Console", "Google Analytics", "Google Business Profile"],
    steps: STEPS_MARKETING,
    projectTags: ["SEO"],
  },
  {
    slug: "cro-growth",
    group: "marketing",
    name: "CRO i growth",
    prefix: "CRO i",
    suffix: "growth",
    short: "Treure més clients del trànsit que ja tens.",
    headline: "Més vendes sense haver de pagar més anuncis.",
    intro:
      "Mirem on es perden les visites de la teva web o botiga, provem canvis i ens quedem amb els que funcionen. Pas a pas, amb dades, perquè cada visita valgui més.",
    image: `${A}/serveis/foto-cro-growth.jpg`,
    includes: [
      { title: "Analítica ben muntada", text: "Saber d'on venen les vendes i on s'encallen els usuaris." },
      { title: "Optimització de la conversió", text: "Formularis, fitxes de producte i checkout més fàcils." },
      { title: "Tests A/B", text: "Provem dues versions i decidim amb números, no per intuïció." },
      { title: "Embuts de venda", text: "Del primer clic a la compra, i de la compra a repetir." },
      { title: "Email màrqueting", text: "Automatitzacions per recuperar carrets i fidelitzar clients." },
      { title: "Creixement continu", text: "Una llista d'experiments ordenada per impacte, cada mes." },
    ],
    tools: ["Google Analytics", "Hotjar", "Google Tag Manager", "Mailchimp", "Shopify", "WooCommerce"],
    steps: STEPS_MARKETING,
  },
  {
    slug: "email-marketing",
    group: "marketing",
    name: "Email màrqueting",
    prefix: "Email",
    suffix: "màrqueting",
    short: "Vendre més als clients que ja tens.",
    headline: "La teva llista de clients, el canal que més ven.",
    intro:
      "Dissenyem i enviem newsletters i automatitzacions de correu que fan tornar els clients: benvingudes, ofertes, recuperació de carrets i recordatoris. Amb textos en català, castellà i francès i resultats mesurats.",
    image: `${A}/serveis/refugi.jpg`,
    includes: [
      { title: "Newsletters", text: "Disseny i redacció de butlletins amb la imatge de la teva marca." },
      { title: "Automatitzacions", text: "Correus de benvinguda, aniversari, recordatoris i postvenda que s'envien sols." },
      { title: "Carrets abandonats", text: "Recuperem vendes de la botiga online amb seqüències de correu." },
      { title: "Captació de subscriptors", text: "Formularis, pop-ups i landing pages per fer créixer la llista." },
      { title: "Segmentació", text: "Cada client rep el que l'interessa, segons el que compra i on viu." },
      { title: "Informes", text: "Obertures, clics i vendes de cada enviament." },
    ],
    tools: ["Mailchimp", "Brevo", "Klaviyo", "Shopify", "WooCommerce", "Google Analytics"],
    steps: STEPS_MARKETING,
  },
  {
    slug: "xarxes-socials",
    group: "marketing",
    name: "Gestió de xarxes socials",
    prefix: "Gestió de",
    suffix: "xarxes socials",
    short: "Contingut que connecta i genera resultat.",
    headline: "Xarxes socials que fan créixer la teva marca.",
    intro:
      "Gestionem les teves xarxes amb una estratègia clara: planificació, publicació, community management i campanyes perquè la teva audiència es converteixi en clients. És un servei propi, amb la seva proposta: el contingut el pots portar tu o afegir-hi la nostra producció de vídeo i foto.",
    image: `${A}/serveis/foto-xarxes-socials.jpg`,
    includes: [
      { title: "Estratègia de contingut", text: "Calendari editorial alineat amb els objectius del negoci." },
      { title: "Reels i vídeo curt", text: "Peces creatives pensades per a Instagram i TikTok." },
      { title: "Disseny de publicacions", text: "Una línia visual coherent i reconeixible." },
      { title: "Community management", text: "Gestió de comentaris i missatges amb el to de la teva marca." },
      { title: "Configuració de comptes", text: "Creem i optimitzem els perfils i el Business Manager de Meta." },
      { title: "Resultats", text: "Informes mensuals amb el creixement i el que funciona millor." },
    ],
    tools: ["Instagram", "TikTok", "YouTube", "Meta Business Suite", "Meta Ads", "CapCut", "Canva"],
    steps: STEPS_MARKETING,
    projectTags: ["Xarxes socials"],
  },
  {
    slug: "audiovisual",
    group: "marketing",
    name: "Producció audiovisual",
    prefix: "Producció i",
    suffix: "edició audiovisual",
    short: "Vídeo, foto, pòdcast i edició.",
    headline: "Imatges que expliquen la teva història.",
    intro:
      "Produïm vídeo, fotografia i pòdcasts per a la teva marca: reels, vídeos corporatius, sessions de producte i episodis gravats al teu espai. Si ja graves tu, també ens podem encarregar només de l'edició. És un servei independent de la gestió de xarxes, amb la seva pròpia proposta.",
    image: `${A}/cafe-balanzen.jpg`,
    gallery: [ROSTISSERIA],
    includes: [
      { title: "Vídeo", text: "Reels per a TikTok i Instagram, vídeos per a YouTube, corporatius i anuncis, gravats i editats per nosaltres." },
      { title: "Fotografia", text: "Producte, equip i espais: imatges que venen a la web, al catàleg i a les xarxes." },
      { title: "Pòdcast", text: "Producció completa en vídeo i àudio per a YouTube i Spotify, amb talls curts per a TikTok i reels de cada episodi." },
      { title: "Només edició", text: "Tu graves amb el mòbil o la teva càmera i nosaltres ho editem: muntatge, subtítols, color i so." },
      { title: "Postproducció", text: "Color, so, grafismes i subtítols en diversos idiomes." },
      { title: "Packs o per projecte", text: "Sessions puntuals o un volum mensual de peces, amb pressupost a part de les xarxes." },
    ],
    tools: ["Premiere Pro", "After Effects", "Lightroom", "DaVinci Resolve", "CapCut", "Riverside"],
    steps: STEPS_MARKETING,
    projectTags: ["Fotografia corporativa"],
  },
  {
    slug: "branding",
    group: "marketing",
    name: "Branding & disseny gràfic",
    prefix: "Branding &",
    suffix: "disseny gràfic",
    short: "Marques amb identitat que destaquen.",
    headline: "Una marca que es recorda.",
    intro:
      "Creem o renovem la identitat visual de la teva empresa: logotip, colors, tipografia i aplicacions, perquè la teva marca sigui coherent i reconeixible a tot arreu.",
    image: `${A}/rostisseria-cap-de-carrera.jpg`,
    includes: [
      { title: "Logotip", text: "Un símbol propi, versàtil i fàcil de recordar." },
      { title: "Identitat visual", text: "Paleta de colors, tipografies i estil gràfic." },
      { title: "Manual de marca", text: "Les normes per aplicar la marca sempre igual de bé." },
      { title: "Papereria i retolació", text: "Targetes, cartells, aparadors i senyalització." },
      { title: "Disseny per a xarxes", text: "Plantilles i peces coherents amb la identitat." },
      { title: "Packaging", text: "Envasos i etiquetes que destaquen al punt de venda." },
    ],
    tools: ["Illustrator", "Photoshop", "Figma", "InDesign"],
    steps: STEPS_MARKETING,
    projectTags: ["Identitat corporativa"],
  },
  {
    slug: "publicitat-exterior",
    group: "marketing",
    name: "Publicitat exterior",
    prefix: "Publicitat",
    suffix: "exterior",
    short: "Tanques, cartells i retolació que es veuen al carrer.",
    headline: "La teva marca, on passa la gent.",
    intro:
      "Dissenyem i gestionem la publicitat que es veu al carrer: tanques, cartells, lones, aparadors, vehicles i pantalles. Campanyes pensades per a Andorra i coherents amb el que fas a les xarxes i a la web.",
    image: `${A}/serveis/publicitat-exterior.jpg`,
    includes: [
      { title: "Tanques i cartells", text: "Disseny per a tanques, cartelleres i mupis, adaptat a cada format." },
      { title: "Lones i banderoles", text: "Per a façanes, obres, fires i esdeveniments." },
      { title: "Aparadors i vinils", text: "Retolació de botigues que crida l'atenció des del carrer." },
      { title: "Retolació de vehicles", text: "La teva furgoneta o el teu cotxe, convertits en un anunci que es mou." },
      { title: "Pantalles digitals", text: "Anuncis en pantalles de carrer i punts amb molt de pas." },
      { title: "Producció i col·locació", text: "Coordinem la impressió i la instal·lació perquè no t'hagis de preocupar de res." },
    ],
    tools: ["Illustrator", "Photoshop", "InDesign", "Figma"],
    steps: STEPS_MARKETING,
    projectTags: ["Publicitat exterior"],
  },
  {
    slug: "ia-automatitzacions",
    group: "ia",
    name: "IA & automatitzacions",
    prefix: "IA &",
    suffix: "automatitzacions",
    short: "Solucions per estalviar temps i vendre més.",
    headline: "Deixa que la feina repetitiva es faci sola.",
    intro:
      "Connectem les eines del teu negoci i automatitzem processos amb intel·ligència artificial: menys tasques manuals, menys errors i més temps per al que de debò aporta valor.",
    image: `${A}/serveis/foto-ia-automatitzacions.jpg`,
    includes: [
      { title: "Automatització de processos", text: "Fluxos que connecten correu, CRM, fulls de càlcul i més." },
      { title: "Gestió de leads", text: "Cada contacte arriba al lloc correcte i rep resposta a temps." },
      { title: "Informes automàtics", text: "Dades actualitzades sense haver de copiar i enganxar." },
      { title: "Assistents interns", text: "IA que ajuda l'equip a redactar, resumir i cercar informació." },
      { title: "Integracions a mida", text: "Fem parlar entre elles les eines que ja fas servir." },
      { title: "Seguretat i control", text: "Solucions supervisades, documentades i fàcils de mantenir." },
    ],
    tools: ["Claude", "ChatGPT", "n8n", "Make", "Google Workspace"],
    steps: STEPS_IA,
  },
  {
    slug: "video-ia",
    group: "ia",
    name: "Vídeo amb IA",
    prefix: "Vídeo",
    suffix: "amb IA",
    short: "Més vídeos, en menys temps.",
    headline: "Vídeos per a xarxes i anuncis, més ràpid.",
    intro:
      "Combinem la nostra producció amb eines d'intel·ligència artificial per crear més vídeos en menys temps: versions per a cada xarxa, subtítols, veus en off en diversos idiomes i peces per a campanyes.",
    image: `${A}/serveis/foto-video-ia.jpg`,
    includes: [
      { title: "Reels i vídeos curts", text: "Adaptats a cada xarxa i a cada format." },
      { title: "Subtítols automàtics", text: "En català, castellà, francès o anglès." },
      { title: "Veu en off", text: "Locucions en diversos idiomes sense estudi de gravació." },
      { title: "Versions per a anuncis", text: "Diverses variants per provar quina funciona millor." },
      { title: "Edició i postproducció", text: "Retoc, color i so amb acabat professional." },
      { title: "Imatges de suport", text: "Recursos visuals quan no hi ha material gravat." },
    ],
    tools: ["Premiere Pro", "CapCut", "Runway", "ElevenLabs", "Descript"],
    steps: STEPS_IA,
  },
  {
    slug: "fotografia-producte-ia",
    group: "ia",
    name: "Fotografia de producte amb IA",
    prefix: "Fotografia",
    suffix: "de producte amb IA",
    short: "Fotos de catàleg sense sessió d'estudi.",
    headline: "Les fotos del teu producte, creades amb IA.",
    intro:
      "Creem fotografies de producte amb intel·ligència artificial per a botigues online, catàlegs i publicitat. A partir d'unes fotos senzilles del teu producte, el posem sobre fons nets o en escenes reals, amb llum i acabat professional i sense haver de muntar cap sessió d'estudi.",
    image: `${A}/serveis/grandalla.jpg`,
    includes: [
      { title: "Fotos per a e-commerce", text: "Fons blanc o de color, totes iguals, a punt per a Shopify, WooCommerce, PrestaShop o Amazon." },
      { title: "Escenes i ambients", text: "El teu producte en una cuina, un bany, una botiga o a la muntanya, sense moure'l de lloc." },
      { title: "Variants de color i acabat", text: "Totes les versions d'un producte sense fotografiar-les una per una." },
      { title: "Catàlegs i fullets", text: "Imatges coherents per a catàlegs en paper o digitals." },
      { title: "Publicitat i xarxes", text: "Peces per a anuncis de Meta i Google i per a Instagram, en tots els formats." },
      { title: "Revisió humana", text: "Cada imatge la revisa el nostre equip perquè el producte sigui fidel al real." },
    ],
    tools: ["Midjourney", "Photoshop", "Firefly", "Flux", "Lightroom"],
    steps: STEPS_IA,
  },
  {
    slug: "chatbots-ia",
    group: "ia",
    name: "Chatbots amb IA",
    prefix: "Chatbots",
    suffix: "amb IA",
    short: "Atenció al client les 24 hores.",
    headline: "Respon els teus clients a qualsevol hora.",
    intro:
      "Implantem chatbots amb intel·ligència artificial a webs i botigues online: responen dubtes, recomanen productes i capten contactes les 24 hores, amb el to de la teva marca. Ja en funcionen a molts e-commerce.",
    image: `${A}/serveis/foto-chatbots-ia.jpg`,
    includes: [
      { title: "Chatbot per a la web", text: "Respon preguntes freqüents amb la informació del teu negoci." },
      { title: "Chatbot per a e-commerce", text: "Ajuda a triar producte, resol dubtes de comandes i enviaments." },
      { title: "WhatsApp i xarxes", text: "Atenció automàtica als canals on ja parlen els teus clients." },
      { title: "Captació de contactes", text: "Recull dades dels interessats i les envia al teu equip." },
      { title: "Multilingüe", text: "Català, castellà, francès, anglès… segons el teu públic." },
      { title: "Millora contínua", text: "Revisem les converses per fer-lo cada vegada més útil." },
    ],
    tools: ["Claude", "ChatGPT", "WhatsApp Business", "WordPress", "Shopify"],
    steps: STEPS_IA,
  },
  {
    slug: "crm-erp-a-mida",
    group: "ia",
    name: "CRM i ERP a mida",
    prefix: "CRM i ERP",
    suffix: "a mida",
    short: "Eines fetes per al teu negoci.",
    headline: "El programa que el teu negoci necessita, fet a mida.",
    intro:
      "Creem eines de gestió a mida per a la teva empresa: CRM per seguir clients i vendes, ERP per tenir-ho tot connectat i un sistema d'estoc automàtic amb IA que ja fem servir a botigues d'Andorra.",
    image: `${A}/serveis/foto-crm-erp-a-mida.jpg`,
    includes: [
      { title: "CRM a mida", text: "Clients, oportunitats i seguiment comercial en un sol lloc." },
      { title: "ERP a mida", text: "Facturació, compres i operativa connectades entre si." },
      { title: "Estoc automàtic amb IA", text: "L'inventari al dia amb cada venda i avisos de reposició." },
      { title: "Botiga física i online", text: "Un sol estoc i unes mateixes dades per a tots els canals." },
      { title: "Integracions", text: "Connectem el programa amb la web, la botiga i les eines que ja fas servir." },
      { title: "Implantació acompanyada", text: "Ho configurem i formem el teu equip." },
    ],
    tools: ["Claude", "OpenAI", "Notion", "Google Workspace", "Shopify", "WooCommerce"],
    steps: STEPS_IA,
  },
  {
    slug: "ciberseguretat",
    group: "ia",
    name: "Ciberseguretat",
    prefix: "Ciberseguretat",
    suffix: "per a empreses",
    short: "La teva web, els teus comptes i les teves dades, protegits.",
    headline: "Protegeix el que has construït.",
    intro:
      "Revisem i reforcem la seguretat digital del teu negoci: webs, botigues online, correu, comptes de xarxes i dades de clients. Detectem els punts febles, els tanquem i et deixem un pla perquè no et tornin a agafar desprevingut.",
    image: `${A}/serveis/foto-ciberseguretat.jpg`,
    includes: [
      { title: "Auditoria de seguretat", text: "Analitzem la web, el servidor i els comptes per trobar vulnerabilitats." },
      { title: "Web i e-commerce segurs", text: "Actualitzacions, certificats, còpies de seguretat i neteja de malware." },
      { title: "Correu i comptes", text: "Doble factor, contrasenyes i protecció contra el phishing i la suplantació." },
      { title: "Protecció de dades", text: "Bones pràctiques i adaptació a la normativa de protecció de dades." },
      { title: "Formació de l'equip", text: "Aprèn a detectar enganys i a treballar de manera segura." },
      { title: "Monitoratge", text: "Vigilem la web i t'avisem si alguna cosa no va bé." },
    ],
    plansTitle: "Tres maneres de protegir-te.",
    plansNote: "L'antispam protegeix els formularis i els comentaris de la web, no la bústia de correu. Preus sense IGI.",
    plansLink: { label: "Tots els plans de manteniment ja inclouen seguretat: mira'ls", href: "/serveis/manteniment-web" },
    plans: [
      {
        id: "proteccio",
        name: "Només protecció",
        price: 65,
        yearly: 650,
        ideal: "Per a webs que ja tenen qui les actualitzi i les canviï.",
        changes: "Vigilància cada dia",
        featured: true,
        features: ["Antispam als formularis i comentaris", "Tallafoc i accés amb doble factor", "Revisió diària de malware", "Còpia de seguretat diària", "Una neteja l'any si hi ha un atac"],
      },
      {
        id: "neteja",
        name: "Web hackejada",
        price: 390,
        unic: "Des de",
        nota: "Pagament únic, segons l'estat de la web",
        ideal: "Per a webs infectades, que redirigeixen o que han caigut.",
        changes: "Neteja i recuperació",
        features: ["Còpia de l'estat actual", "Neteja del malware", "Canvi d'accessos i contrasenyes", "Tanquem la porta per on han entrat"],
      },
      {
        id: "auditoria",
        name: "Auditoria per a empreses",
        nota: "Et passem un pressupost tancat",
        ideal: "Per saber on ets vulnerable abans que ho descobreixi algú altre.",
        changes: "Web, correu, comptes i ordinadors",
        features: ["Revisió d'accessos i contrasenyes", "Protecció del correu contra la suplantació", "Informe amb les prioritats, sense tecnicismes", "Formació per detectar enganys"],
      },
    ],
    tools: ["Cloudflare", "Wordfence", "Google Workspace", "Microsoft 365", "Hostinger"],
    steps: STEPS_IA,
  },
  {
    slug: "formacions-ia",
    group: "ia",
    name: "Formacions d'IA i màrqueting",
    prefix: "Formacions",
    suffix: "d'IA i màrqueting",
    short: "Equips que treuen partit a les eines digitals.",
    headline: "Formació pràctica perquè el teu equip ho faci sol.",
    intro:
      "Tallers presencials de màrqueting digital i d'intel·ligència artificial, adaptats al nivell de l'equip i amb casos reals del vostre sector: xarxes socials, Google, anuncis i eines d'IA per a la feina de cada dia.",
    image: `${A}/equip.jpg`,
    includes: [
      { title: "Diagnòstic inicial", text: "Analitzem on la IA pot aportar més a la teva empresa." },
      { title: "Tallers presencials", text: "Sessions pràctiques a les teves oficines o a les nostres." },
      { title: "Màrqueting digital", text: "Xarxes socials, Google i anuncis explicats de manera pràctica." },
      { title: "Eines d'IA", text: "Aprèn a fer servir Claude o ChatGPT amb criteri i seguretat." },
      { title: "Casos del teu sector", text: "Exercicis amb tasques reals del teu dia a dia." },
      { title: "Seguiment", text: "Resolem dubtes després de la formació perquè l'ús arreli." },
    ],
    tools: ["Claude", "ChatGPT", "Google Workspace", "Canva"],
    steps: STEPS_IA,
  },
];

export const SERVICE_GROUP_LABEL: Record<ServiceGroup, string> = {
  marketing: "Màrqueting i creativitat",
  ia: "Intel·ligència artificial",
};

export const serviceHref = (slug: string) => `/serveis/${slug}`;

export const findService = (slug: string) => services.find((s) => s.slug === slug);

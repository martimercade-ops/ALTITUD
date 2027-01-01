export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  name: string;
  sector: string;
  summary: string;
  about: string;
  services: string[];
  links: ProjectLink[];
  image: string;
  /** La imatge ja és un muntatge (cartell, foto…): es mostra tal qual, sense portàtil */
  foto?: boolean;
  /** Fotos de la feina feta (fotografia, plats, rodatges…) */
  gallery?: { src: string; alt: string }[];
  /** Cas d'estudi (tot opcional: si no hi és, la pàgina fa servir textos per defecte) */
  /** Quin era el repte del client, en una o dues frases */
  repte?: string;
  /** Com ho hem resolt, en una o dues frases */
  enfoc?: string;
  /** Títol i descripció propis per a Google (si no hi són, es fan amb el nom i «about») */
  seo?: { titol: string; descripcio: string };
  /** Paràgraf final del repte, amb enllaços al web del client dins del text */
  visita?: (string | { text: string; url: string })[];
  /** Text propi per a un servei concret (clau = nom del servei, p. ex. "Web") */
  capitols?: Record<string, string>;
  /** Pantalles de disseny UX/UI (de Figma). format: "mobil" (pantalla de mòbil) o "web" (pàgina d'escriptori) */
  ux?: { src: string; alt: string; format?: "mobil" | "web"; nom?: string }[];
  /** Detalls destacats del projecte (funcionalitats concretes, amb captura) */
  destacats?: { etiqueta?: string; titol: string; text: string; imatge: string; alt: string; punts?: string[]; /** imatge sense marc de navegador (fotos, mockups) */ foto?: boolean }[];
  /** Clip curt (mut i en bucle) que substitueix la captura a la portada del cas */
  clip?: { src: string; poster: string; fons?: string };
  /** Peça 3D amb fons transparent, per al capítol d'animació 3D */
  render?: { src: string; alt: string };
  /** Color d'accent de la marca (si el que s'extreu de la captura no és bo) */
  color?: string;
  /** On és el client (si no hi és: "Andorra") */
  lloc?: string;
  /** Any del projecte */
  any?: string;
  /** Paleta pròpia de la marca (si no, s'extreu de la captura) */
  paleta?: string[];
  /** Arquitectura del web: cada branca del menú, què hi passa i les seves seccions */
  arquitectura?: { nom: string; text: string; seccions?: string[] }[];
  /** Tipografies del sistema de disseny */
  tipografies?: { nom: string; us: string; serif?: boolean }[];
  /** Captures de mòbil (es mostren dins d'un telèfon) */
  mobils?: { src: string; alt: string }[];
  /** Títol i text propis per a la secció de mòbil */
  textMobil?: { titol: string; text: string };
}

const P = "/assets/altitud/projectes";

const web = (url: string): ProjectLink => ({
  label: new URL(url).hostname.replace(/^www\./, ""),
  url,
});

const llista: Project[] = [
  {
    slug: "el-rato",
    lloc: "Andorra la Vella",
    color: "#d9572b",
    ux: [{ src: "/assets/altitud/projectes/ux/el-rato-1.webp", nom: "Inici", alt: "Disseny de la pàgina d'inici d'El Rato a Figma", format: "web" }, { src: "/assets/altitud/projectes/ux/el-rato-2.webp", nom: "Barre House", alt: "Disseny de la pàgina Barre House d'El Rato", format: "web" }, { src: "/assets/altitud/projectes/ux/el-rato-3.webp", nom: "Tarifes", alt: "Disseny de la pàgina de tarifes d'El Rato", format: "web" }],
    name: "El Rato Barre House",
    sector: "Fitness i benestar",
    summary: "Web, xarxes socials i motor de reserves.",
    about: "El primer estudi boutique de barre d'Andorra, al carrer Antic Carrer Major d'Andorra la Vella. Web amb reserva de classes i compra de bons en línia, i gestió de les xarxes socials.",
    services: ["Web", "Xarxes socials", "Motor de reserves", "Disseny UX/UI"],
    links: [web("https://elratobarrehouse.com/")],
    image: `${P}/el-rato.jpg`,
  },
  {
    slug: "projecte-vida",
    lloc: "Andorra la Vella i Escaldes-Engordany",
    name: "Projecte Vida",
    sector: "Salut i prevenció",
    summary: "Campanya de publicitat exterior a Andorra la Vella i Escaldes-Engordany.",
    about: "Dues campanyes de cartells al carrer per a Projecte Vida, amb el Govern d'Andorra i el Comú d'Escaldes-Engordany: «El temps vola» (#modeavióandorra) i «L'addicció no té una cara concreta» (#trencalestigma).",
    services: ["Publicitat exterior"],
    links: [],
    image: `${P}/projecte-vida.jpg`,
    foto: true,
  },
  {
    slug: "espai-dor",
    lloc: "Andorra la Vella",
    color: "#c9a227",
    name: "Espai d'Or",
    sector: "Perruqueria i estètica",
    summary: "Web amb botiga online, chatbot amb IA que reserva cites i SEO.",
    about: "Perruqueria, barberia i estètica a Andorra la Vella, amb botiga online i un assistent amb IA que reserva cites.",
    services: ["Web", "Botiga online", "Chatbot amb IA", "SEO"],
    capitols: {
      SEO: "A Andorra la Vella hi ha moltes barberies i perruqueries, i la majoria de clients nous comencen a Google. Hem treballat el títol i els textos amb les paraules que fan servir, i el web surt primer per barberia, perruqueria i balayage.",
    },
    links: [web("https://espaidor.com/")],
    image: `${P}/espai-dor.jpg`,
  },
  {
    slug: "henkan",
    lloc: "La Massana",
    color: "#9a7452",
    ux: [{ src: "/assets/altitud/projectes/ux/henkan-1.webp", nom: "Inici", alt: "Disseny de la pàgina d'inici de Henkan a Figma", format: "web" }, { src: "/assets/altitud/projectes/ux/henkan-2.webp", nom: "Projectes", alt: "Disseny de la pàgina de projectes de Henkan", format: "web" }, { src: "/assets/altitud/projectes/ux/henkan-3.webp", nom: "Nosaltres", alt: "Disseny de la pàgina Nosaltres de Henkan", format: "web" }],
    name: "Henkan Spaces",
    sector: "Interiorisme",
    summary: "Web, fotografia, vídeo i SEO.",
    about: "Estudi d'interiorisme a La Massana: dissenyen amb sentit i transformen amb encant.",
    services: ["Web", "Fotografia", "Vídeo", "SEO", "Disseny UX/UI"],
    gallery: [
      { src: `${P}/henkan-pla-1.webp`, alt: "Illa de pedra amb tamborets de reixeta i llums penjants, en una cuina de Henkan Spaces" },
      { src: `${P}/henkan-pla-2.webp`, alt: "Aigüera i aixeta sobre el taulell de pedra" },
      { src: `${P}/henkan-pla-3.webp`, alt: "Finestra amb vistes a la vall des de la cuina" },
      { src: `${P}/henkan-pla-4.webp`, alt: "Porta corredissa de fusta i vidre a l'entrada de la cuina" },
    ],
    capitols: {
      Fotografia: "Fotografiem i gravem els seus espais. L'última, una cuina explicada en 37 segons, com si hi entressis: la llum, la fusta i la pedra en són les protagonistes.",
      SEO: "Hem preparat el web perquè Google l'entengui bé: 184 imatges descrites en quatre idiomes, títol i descripció propis per a cada projecte, dades de l'estudi en format estructurat i mapa del web enviat a Google.",
    },
    links: [web("https://henkan-spaces.com/")],
    image: `${P}/henkan.jpg`,
  },
  {
    slug: "enzo-poulat",
    lloc: "França",
    name: "Enzo Poulat Coaching",
    sector: "Entrenador personal",
    summary: "Web.",
    about: "Entrenador personal de força i rendiment, amb coaching en línia i presencial.",
    services: ["Web"],
    links: [web("https://enzopoulatcoaching.com/")],
    image: `${P}/enzo-poulat.jpg`,
  },
  {
    slug: "paula-ayet",
    name: "Paula Ayet Yoga",
    sector: "Ioga i mentoria",
    summary: "Web, arquitectura i disseny UX/UI.",
    about: "Professora de Jivamukti Yoga i mentora a Andorra: mentories per a professores de ioga, retirs, un curs online i un estudi creatiu.",
    repte: "La Paula no és només una professora de ioga: és mentora, organitza retirs a Andorra i a l'estranger, té un curs online i un estudi creatiu. Necessitava un web que ho expliqués tot sense perdre la calma que transmet ella.",
    enfoc: "Vam dissenyar-lo com una revista: una portada que fa d'índex, un sistema de colors on cada camí té el seu to, dues tipografies que conversen i molt d'aire. Tot pensat primer al mòbil, a Figma, abans d'escriure codi.",
    services: ["Web", "Disseny UX/UI"],
    color: "#e48fb5",
    any: "2026",
    capitols: {
      Web: "Un web a mida, ràpid i amb selector d'idioma, amb molt més que pàgines: landing per a cada retir, un curs online amb compra, una àrea privada per a les alumnes i un formulari que li arriba directe. Tot animat amb subtilesa: textos que apareixen línia a línia, marquesines i vídeo de fons.",
      "Disseny UX/UI": "Abans de programar res, vam dibuixar cada pantalla a Figma començant pel mòbil. L'objectiu: que qualsevol persona trobi en dos tocs el que busca, sigui una mentoria, un retir o una classe, i que en cap moment se senti dins d'una botiga.",
    },
    paleta: ["#e9ebd6", "#f5ef8f", "#45975f", "#937463", "#bcc9ce", "#b7a4e0", "#e095c0", "#101010"],
    tipografies: [
      { nom: "ABC Oracle", us: "Titulars, menú i text. Una grotesca neta i lleugera que deixa respirar la pàgina." },
      { nom: "ABC Otto", us: "Preguntes, programes i cursives. El to editorial i càlid de la marca.", serif: true },
    ],
    arquitectura: [
      { nom: "Inici", text: "Una portada que fa d'índex i guia cap a cada camí.", seccions: ["Índex de quatre mons", "Mentoria", "Sobre mi", "Tria el teu camí", "Retirs", "Contacte"] },
      { nom: "Mentorship", text: "Tres programes en acordió, cadascun amb el seu color.", seccions: ["Visionary Practice", "The Aligned CEO", "The Nest"] },
      { nom: "Retreats", text: "Calendari de retirs i una landing pròpia per a cada un.", seccions: ["Andorra", "Normandia", "Noruega", "Edicions passades"] },
      { nom: "Online", text: "Curs Daily Practice: tràiler, testimonis, pràctiques i compra.", seccions: ["Tràiler", "Testimonis", "7 pràctiques", "Compra"] },
      { nom: "AW!ARE", text: "L'estudi creatiu de la Paula: direcció creativa, foto i vídeo.", seccions: ["Galeria", "Serveis"] },
      { nom: "Login", text: "Àrea privada amb els programes, materials i vídeos de cada alumna.", seccions: ["Accés", "Programes", "Materials"] },
    ],
    destacats: [
      {
        etiqueta: "Portada",
        titol: "Un índex, no un bàner",
        text: "En lloc d'una gran foto amb un eslògan, la portada s'obre com l'índex d'una revista: quatre mons de la Paula, cadascun amb una imatge i dues etiquetes. Qui entra entén en un segon tot el que hi trobarà.",
        imatge: "/assets/altitud/projectes/detalls/paula-index.webp",
        alt: "Portada del web de Paula Ayet amb un índex de quatre seccions il·lustrades amb fotos",
        punts: ["About", "Online space", "Natural wonder", "AW!ARE studio"],
      },
      {
        etiqueta: "Missatge",
        titol: "Una frase, un botó",
        text: "Just després, el missatge principal sobre un degradat amb gra, com una foto analògica. Una marquesina anuncia que la mentoria és oberta i un sol botó porta a descobrir-la. Res més competeix per l'atenció.",
        imatge: "/assets/altitud/projectes/detalls/paula-mentoria.webp",
        alt: "Bloc de mentoria amb degradat rosa i verd, text gran i botó Descubre más",
        punts: ["Degradat amb gra", "Marquesina animada", "Una sola crida a l'acció"],
      },
      {
        etiqueta: "Sobre mi",
        titol: "To editorial",
        text: "La història de la Paula es llegeix com una entrevista: foto a mida completa, una línia d'etiquetes en versaletes i el titular que barreja cursiva serif i romana. És on més es nota el diàleg entre les dues tipografies.",
        imatge: "/assets/altitud/projectes/detalls/paula-sobre.webp",
        alt: "Secció Sobre mí amb foto de la Paula fent ioga i text amb titular en cursiva",
        punts: ["Serif + grotesca", "Foto protagonista", "Lectura còmoda"],
      },
      {
        etiqueta: "Pausa",
        titol: "Respira abans de triar",
        text: "Abans de demanar res, el web proposa una pausa: una papallona desenfocada que es mou lentament i una frase curta. És un detall pensat per a una marca de ioga, i funciona com a transició entre conèixer la Paula i triar un camí.",
        imatge: "/assets/altitud/projectes/detalls/paula-respira.webp",
        alt: "Papallona lila desenfocada amb el text Para un momento. Respira.",
        punts: ["Forma animada", "Microcopy amb intenció"],
      },
      {
        etiqueta: "Tria el teu camí",
        titol: "Sis preguntes, sis colors",
        text: "La navegació principal es converteix en preguntes: vols donar forma a la teva visió? Busques una comunitat? Vols uns dies per parar? Cada resposta té el seu color, i aquest color l'acompanya a la pàgina on porta. És el cor del sistema.",
        imatge: "/assets/altitud/projectes/detalls/paula-camins.webp",
        alt: "Sis franges de colors amb preguntes que porten a cada servei de Paula Ayet",
        punts: ["Navegació per intenció", "Color = camí"],
      },
      {
        etiqueta: "Mentorship",
        titol: "Tres programes, un acordió",
        text: "La pàgina de mentories obre amb un vídeo de muntanya i ordena els tres programes en un acordió de colors que es desplega. Així la persona compara sense perdre's i arriba directe a la mentoria que li toca.",
        imatge: "/assets/altitud/projectes/detalls/paula-visionary.webp",
        alt: "Pàgina Let's work together amb vídeo de muntanyes i acordió amb el programa Visionary Practice obert",
        punts: ["Vídeo de fons", "Acordió de colors", "Visionary Practice · Aligned CEO · The Nest"],
      },
      {
        etiqueta: "Retirs",
        titol: "Cada retir, en una fitxa",
        text: "Els retirs s'ordenen per data en franges desplegables. En obrir-ne una apareix una galeria lliscant, la descripció i el botó per anar a la landing. Les dates van en una càpsula blanca perquè es vegin d'un cop d'ull.",
        imatge: "/assets/altitud/projectes/detalls/paula-retirs.webp",
        alt: "Pàgina de retirs amb el retir d'Andorra obert, galeria de fotos i descripció",
        punts: ["Galeria amb fletxes", "Dates en càpsula", "Andorra · Normandia · Noruega"],
      },
      {
        etiqueta: "Edicions passades",
        titol: "El mateix patró, una altra història",
        text: "Les edicions anteriors reprenen el disseny de l'índex de la portada: foto al centre i el nom del lloc a cada costat. Repetir patrons fa que el web se senti coherent i que l'usuari ja sàpiga com llegir-lo.",
        imatge: "/assets/altitud/projectes/detalls/paula-edicions.webp",
        alt: "Llista d'edicions passades de retirs: Natsu, Empordà, Begur i Monells",
        punts: ["Patró reutilitzat", "Natsu · Empordà · Begur · Monells"],
      },
      {
        etiqueta: "Landing de retir",
        titol: "Between Breaths",
        text: "Cada retir té la seva pàgina de venda: capçalera partida entre una foto i un vídeo del llac, marquesina amb el nom de la marca i, a sota, tot el que cal per decidir: el programa, l'allotjament, el dia a dia, qui el guia i la informació pràctica.",
        imatge: "/assets/altitud/projectes/detalls/paula-between-breaths.webp",
        alt: "Landing del retir Between Breaths amb capçalera partida entre foto i vídeo d'un llac",
        punts: ["Capçalera foto + vídeo", "Programa", "Dia a dia", "Info pràctica"],
      },
      {
        etiqueta: "Allotjament",
        titol: "Informació clara, sense soroll",
        text: "Imatges a sang amb el títol en majúscules i, després, el detall en blocs numerats que es despleguen: tipus d'habitació, què inclou, com arribar. La informació hi és tota, però només apareix quan la busques.",
        imatge: "/assets/altitud/projectes/detalls/paula-allotjament.webp",
        alt: "Secció d'allotjament del retir amb foto de muntanyes nevades i blocs numerats",
        punts: ["Imatge a sang", "Blocs numerats", "Revelació progressiva"],
      },
      {
        etiqueta: "Curs online",
        titol: "Daily Practice",
        text: "El curs de set pràctiques es ven des del mateix web: tràiler, preu clar al botó, testimonis en targetes amb els colors de la marca i la llista de pràctiques amb durada i material. Tot el que necessita qui practica des de casa.",
        imatge: "/assets/altitud/projectes/detalls/paula-curs.webp",
        alt: "Testimonis del curs Daily Practice en targetes de colors amb fotos dels alumnes",
        punts: ["Compra directa", "Testimonis", "7 pràctiques"],
      },
      {
        etiqueta: "Àrea privada",
        titol: "Un espai per a les alumnes",
        text: "Les alumnes entren amb el seu compte i hi troben el programa, els materials i els vídeos. El formulari d'accés manté l'estètica del web: fons crema, camps grans i el mateix botó en degradat.",
        imatge: "/assets/altitud/projectes/detalls/paula-area-privada.webp",
        alt: "Finestra d'accés a l'àrea privada amb camps de correu i contrasenya",
        punts: ["Comptes d'alumna", "Programes i vídeos", "Recuperar contrasenya"],
      },
    ],
    mobils: [
      { src: "/assets/altitud/projectes/detalls/paula-mobil-index.webp", alt: "Portada del web de Paula Ayet al mòbil" },
      { src: "/assets/altitud/projectes/detalls/paula-mobil-camins.webp", alt: "Secció Tria el teu camí al mòbil" },
    ],
    ux: [{ src: "/assets/altitud/projectes/ux/paula-ayet-1.webp", nom: "Inici", alt: "Disseny mòbil de la pàgina d'inici de Paula Ayet Yoga a Figma", format: "mobil" }, { src: "/assets/altitud/projectes/ux/paula-ayet-2.webp", nom: "Let's work together", alt: "Disseny mòbil de la pàgina Let's work together", format: "mobil" }, { src: "/assets/altitud/projectes/ux/paula-ayet-3.webp", nom: "Curs", alt: "Disseny mòbil d'una pàgina de curs de Paula Ayet Yoga", format: "mobil" }],
    links: [web("https://www.paulaayet.com/")],
    image: `${P}/paula-ayet.jpg`,
  },
  {
    slug: "blue-ozone",
    lloc: "Escaldes-Engordany",
    name: "Blue Ozone",
    sector: "Clínica de longevitat",
    summary: "Web.",
    about: "Clínica mèdica de longevitat a Escaldes-Engordany, centrada en la prevenció: programes de salut, endocrinologia, exercici físic i estètica regenerativa.",
    services: ["Web"],
    links: [web("https://blueozone.net/")],
    image: `${P}/blue-ozone.jpg`,
  },
  {
    slug: "hostel-andes",
    lloc: "Escaldes-Engordany",
    name: "Hostel Andes",
    sector: "Alberg",
    summary: "Web.",
    about: "Alberg cèntric a Escaldes-Engordany, amb allotjament econòmic per a viatgers, esquiadors i temporers.",
    services: ["Web"],
    links: [web("https://www.hostelandes.com/")],
    image: `${P}/hostel-andes.jpg`,
  },
  {
    slug: "global-house",
    color: "#94703f",
    lloc: "Andorra la Vella",
    any: "2026",
    name: "Global House Andorra",
    sector: "Immobiliària",
    summary: "Nova web immobiliària en 4 idiomes, panell de gestió amb IA i SEO.",
    about: "Agència immobiliària d'Andorra la Vella que acompanya tot el projecte: compra, venda, lloguer, traspassos, assessorament fiscal, inversió internacional, peritatges, taxacions oficials i administració de propietats a totes les parròquies.",
    services: ["Web", "Disseny UX/UI", "SEO"],
    links: [web("https://www.globalhouseandorra.com/es")],
    image: `${P}/global-house.jpg`,
    repte: "La web anterior era difícil de mantenir i cada canvi depenia d'un tècnic. L'agència necessitava un catàleg clar, en quatre idiomes, que pogués actualitzar ella mateixa amb els anuncis que ja escriu per WhatsApp.",
    enfoc: "Vam migrar la web a un allotjament professional amb control de versions, la vam redissenyar de dalt a baix amb estil «Liquid Glass» i vam crear un panell privat amb IA: enganxes el text de l'anunci i la fitxa s'omple sola, amb fotos optimitzades i traducció automàtica.",
    capitols: {
      Web: "Migració a Vercel amb GitHub (cada canvi queda registrat i es pot desfer), domini propi amb HTTPS sense tocar el correu i publicació automàtica en un o dos minuts. Abans de publicar, una revisió automàtica comprova preus, fotos i format de cada fitxa. A més: secció d'obra nova Els Cortals amb les 8 cases, preus, estat i plànols en PDF, pàgina per captar propietaris amb formulari de valoració per WhatsApp, blog i la web sencera en català, castellà, francès i anglès. I un panell /admin en català on l'agència dona d'alta immobles a partir del text de WhatsApp (la IA omple preu, parròquia, habitacions, m² i descripció i avisa si alguna dada es contradiu), edita, marca com a reservat, gestiona el blog i ho tradueix tot automàticament. Amb vídeo tutorial inclòs.",
      "Disseny UX/UI": "Catàleg amb cercador i filtres per operació, parròquia i tipus. Fitxa d'immoble amb mosaic de fotos i visor a pantalla completa, galeria que es llisca al mòbil, dades clau amb icones, descripció en format editorial i contacte directe per WhatsApp i telèfon. Menú, peu, botons i formularis amb estil «Liquid Glass» i microanimacions, pensat per a mòbil, tauleta i ordinador i amb cura de l'accessibilitat.",
      SEO: "Títol i descripció propis per a cada pàgina i idioma, sitemap amb hreflang, dades estructurades de l'agència, de cada anunci, d'articles i de molles de pa, i vista prèvia correcta en compartir a WhatsApp i xarxes. Fotos que es carreguen a mesura que es veuen i logo alleugerit perquè la web vagi ràpida.",
    },
    arquitectura: [
      { nom: "Comprar i llogar", text: "El catàleg d'immobles amb cercador i filtres, i una fitxa completa per a cadascun.", seccions: ["Cercador", "Filtres per operació, parròquia i tipus", "Fitxa d'immoble", "Contacte per WhatsApp"] },
      { nom: "Obra nova", text: "La promoció Els Cortals, amb tot el que cal per decidir.", seccions: ["Portada i xifres clau", "Qualitats", "Galeria", "Taula de les 8 cases amb plànols"] },
      { nom: "Vendre", text: "Una pàgina per captar propietaris.", seccions: ["Avantatges", "Procés de treball", "Formulari de valoració"] },
      { nom: "Blog", text: "Articles per resoldre dubtes de qui compra, ven o lloga a Andorra." },
      { nom: "Panell /admin", text: "Gestió privada de la web amb IA, sense coneixements tècnics.", seccions: ["Alta d'immobles des de WhatsApp", "Edició, reserva i baixa", "Blog", "Traducció automàtica"] },
    ],
  },
  {
    slug: "perfect-home",
    name: "Perfect Home",
    sector: "Immobiliària",
    summary: "Nova web boutique, cercador de propietats connectat al CRM i chatbot amb IA.",
    about: "Immobiliària boutique a Andorra dirigida per Mònica Chapa. Hem fet la nova web: un catàleg d'unes 40 propietats en venda i lloguer amb filtres i fitxes completes, connectat al seu CRM immobiliari, seccions de venda, obra nova, interiorisme i reformes, valoració gratuïta, contacte directe per WhatsApp i un chatbot amb IA que atén a qualsevol hora.",
    services: ["Web", "UX/UI", "Chatbot amb IA"],
    links: [web("https://perfecthomeandorra.com/")],
    image: `${P}/perfect-home.jpg`,
  },
  {
    slug: "la-rostisseria",
    lloc: "Andorra la Vella",
    name: "La Rostisseria",
    sector: "Restauració",
    summary: "Web, fotografia, xarxes socials i targetes de visita.",
    about: "Rostisseria de barri al casc antic d'Andorra la Vella: pollastres a l'ast, carns, amanides i vins.",
    services: ["Web", "Fotografia", "Xarxes socials", "Branding"],
    links: [web("https://larostisseria.ad/")],
    image: `${P}/la-rostisseria.jpg`,
  },
  {
    slug: "erf-assegurances",
    lloc: "Escaldes-Engordany",
    name: "ERF Assegurances",
    sector: "Assegurances",
    summary: "Web.",
    about: "Corredoria d'assegurances a Escaldes-Engordany per a particulars i empreses, amb més de 20 anys d'experiència.",
    services: ["Web"],
    links: [web("https://erfassegurances.com/")],
    image: `${P}/erf-assegurances.jpg`,
  },
  {
    slug: "la-llotja",
    lloc: "Escaldes-Engordany",
    name: "La Llotja",
    sector: "Restauració",
    summary: "Web, vídeo i fotografia.",
    about: "Restaurant i peixateria a Escaldes-Engordany: tries el peix o el marisc fresc i te'l preparen al moment.",
    services: ["Web", "Vídeo", "Fotografia"],
    links: [web("https://lallotjarestaurant.com/")],
    image: `${P}/la-llotja.jpg`,
    gallery: [{ src: `${P}/galeria/la-llotja-musclos.jpg`, alt: "Musclos a la marinera servits en un plat negre a La Llotja" }],
  },
  {
    slug: "la-casa",
    lloc: "Andorra la Vella",
    name: "La Casa Gastrobar",
    sector: "Restauració",
    summary: "Web, fotografia, vídeo i motor de reserves.",
    about: "Gastrobar al cor del casc antic d'Andorra la Vella, amb cuina oberta i terrassa d'estiu.",
    services: ["Web", "Fotografia", "Vídeo", "Motor de reserves"],
    color: "#b89a5e",
    repte: "Un gastrobar amb ànima, en un edifici amb molta història al casc antic, i una cuina d'autor que mereixia ser vista. Calia un web que transmetés tot això i que omplís taules.",
    enfoc: "Vam explicar la història de la casa, vam fotografiar els plats i l'espai, i vam connectar un motor de reserves perquè reservar fos qüestió de segons.",
    capitols: {
      Fotografia: "Sessions a la cuina i a la sala: els plats del xef Ignacio Lostao, l'equip treballant i els racons del local. Imatges pròpies que fan venir gana i que es fan servir al web i a les xarxes.",
    },
    destacats: [
      {
        etiqueta: "Storytelling",
        titol: "La història de la casa",
        text: "L'Edifici Primavera, on abans els veïns compraven pa i dolços, és part del relat. Vam escriure la història de l'edifici amb fotos antigues, perquè qui reserva sàpiga que no és un restaurant qualsevol.",
        imatge: "/assets/altitud/projectes/detalls/lacasa-historia.webp",
        alt: "Secció El edificio del web de La Casa Gastrobar amb una fotografia antiga del carrer",
        punts: ["Història de l'edifici", "Fotografia d'arxiu", "Cuina d'autor catalana i andalusa"],
      },
      {
        etiqueta: "Fotografia gastronòmica",
        titol: "Plats que entren pels ulls",
        text: "Figues amb burrata, vieires, sopa de ceba gratinada… Cada plat fotografiat amb la llum del local, i també el xef i l'equip a la cuina oberta.",
        imatge: "/assets/altitud/projectes/detalls/lacasa-plats.webp",
        alt: "Mosaic de fotografies de plats, de la cuina i del xef de La Casa Gastrobar",
        punts: ["Plats de la carta", "Equip i cuina oberta", "Ambient de sala"],
      },
      {
        etiqueta: "Motor de reserves",
        titol: "Reservar en tres clics",
        text: "Calendari, comensals i hora, dins del mateix web i amb el disseny de La Casa. El client tria dinar o sopar, veu les hores lliures i confirma, sense trucar.",
        imatge: "/assets/altitud/projectes/detalls/lacasa-reserves.webp",
        alt: "Motor de reserves integrat al web de La Casa Gastrobar amb calendari i hores de dinar i sopar",
        punts: ["Dinar i sopar", "Hores lliures en temps real", "Integrat al web"],
      },
    ],
    links: [web("https://lacasa-andorra.com/")],
    image: `${P}/la-casa.jpg`,
  },
  {
    slug: "claudia-moncau",
    lloc: "Barcelona",
    name: "Clàudia Moncau",
    sector: "Ioga i benestar",
    summary: "Web i fotografia.",
    about: "Instructora de ioga i meditació a Barcelona: classes privades, ioga per a empreses i tallers vivencials.",
    services: ["Web", "Fotografia"],
    links: [web("https://claudiamoncau.com/")],
    image: `${P}/claudia-moncau.jpg`,
  },
  {
    slug: "medic-estetic",
    name: "Medic Estetic",
    sector: "Medicina estètica",
    summary: "Web, SEO, xarxes socials i Google Ads.",
    about: "Clínica de medicina estètica avançada a Andorra.",
    services: ["Web", "SEO", "Xarxes socials", "Google Ads"],
    capitols: {
      SEO: "Cada tractament té la seva pàgina, amb un títol i una descripció pensats per a qui el busca a Andorra. Així la clínica surt la primera quan algú ja sap què necessita: control de pes, modelat corporal, tractaments vasculars o anticel·lulitis.",
    },
    links: [web("https://medicestetic.com/")],
    image: `${P}/medic-estetic.jpg`,
  },
  {
    slug: "plexifoto",
    name: "PlexiFoto",
    sector: "Comerç electrònic",
    summary: "Web per dissenyar i comprar quadres de metacrilat.",
    about: "Quadres de metacrilat amb la teva foto, impresos a Andorra.",
    services: ["Web"],
    links: [web("https://plexifoto.com/")],
    image: `${P}/plexifoto.jpg`,
  },
  {
    slug: "auro-jardiners",
    lloc: "Santa Coloma, Andorra la Vella",
    color: "#3f6b3a",
    name: "Auró Jardiners",
    sector: "Jardineria",
    summary: "Web, SEO i xarxes socials.",
    about: "Empresa de jardineria a Andorra: disseny, construcció i manteniment d'espais verds.",
    services: ["Web", "SEO", "Xarxes socials"],
    repte: "Un centre de jardineria amb més d'un centenar d'espècies i obres arreu del país, però amb una web que no ho ensenyava. Volien que el client pogués consultar les plantes des de casa i veure la feina que fan cada dia.",
    enfoc: "Vam convertir el web en una eina: una biblioteca de plantes amb fitxa per a cada espècie i una secció de projectes que explica les obres, fins i tot fase a fase.",
    capitols: {
      Web: "Hem redissenyat el web d'Auró perquè faci de botiga i d'aparador alhora: biblioteca de plantes, botiga online, serveis i un portfoli d'obres reals per parròquia.",
      SEO: "Qui necessita un jardiner no busca «Auró»: busca «jardineros andorra» o «manteniment jardins». Per això cada servei té la seva pàgina i cada idioma la seva versió. Avui el seu web és el primer resultat en set d'aquestes cerques.",
    },
    destacats: [
      {
        etiqueta: "Biblioteca de plantes",
        titol: "113 espècies, a un clic",
        text: "Una cosa poc habitual en un centre de jardineria d'Andorra: tot el catàleg viu, consultable des del mòbil. Cada planta té la seva imatge, nom comú i científic, i es pot filtrar entre exterior i interior o buscar pel nom.",
        imatge: "/assets/altitud/projectes/detalls/auro-cataleg.webp",
        alt: "Biblioteca de plantes del web d'Auró Jardiners amb una graella de plantes en test",
        punts: ["Filtres exterior / interior", "Cercador instantani", "Nom comú i científic"],
      },
      {
        etiqueta: "Fitxa de cada planta",
        titol: "Tot el que cal saber abans de comprar",
        text: "En clicar una planta s'obre la seva fitxa: descripció, alçada, floració, sol, reg, resistència al fred i creixement, amb consells de cura. I un botó per demanar-la directament per WhatsApp.",
        imatge: "/assets/altitud/projectes/detalls/auro-fitxa.webp",
        alt: "Fitxa del cirerer japonès al web d'Auró Jardiners amb dades de cultiu i consells de cura",
        punts: ["Alçada, floració, sol i reg", "Resistència al fred", "Consells de cura", "Consulta per WhatsApp"],
      },
      {
        etiqueta: "Projectes",
        titol: "La feina del dia a dia, explicada",
        text: "Parcs, places, jardins privats i cobertes vegetals de tot Andorra, cadascun amb la seva fitxa: on és, què s'hi ha fet i les fotos de l'obra. Les obres en marxa també hi surten.",
        imatge: "/assets/altitud/projectes/detalls/auro-projectes.webp",
        alt: "Pàgina de projectes del web d'Auró Jardiners amb obres a Encamp i Andorra la Vella",
        punts: ["Obres públiques i privades", "Localització de cada obra", "Projectes en curs"],
      },
      {
        etiqueta: "Línia del temps",
        titol: "Una obra, fase a fase",
        text: "Per a les obres llargues, com els jardins de Casa de la Vall, hem creat una línia del temps: el client i els veïns poden seguir l'evolució des del moviment de terres fins al resultat final.",
        imatge: "/assets/altitud/projectes/detalls/auro-timeline.webp",
        alt: "Línia del temps de l'obra dels jardins de Casa de la Vall al web d'Auró Jardiners",
        punts: ["Fases amb data i estat", "Galeria de cada fase", "S'actualitza a mesura que avança l'obra"],
      },
    ],
    links: [web("https://aurojardiners.com/")],
    image: `${P}/auro-jardiners.jpg`,
  },
  {
    slug: "pintures-marc",
    paleta: ["#f3eee4", "#c9a563", "#2f6f5c", "#2b4f66", "#0d0d0d"],
    lloc: "Canillo",
    any: "2026",
    color: "#b08a45",
    name: "Pintures Marc",
    sector: "Pintura i alta decoració",
    summary: "Web i SEO.",
    about: "Pintor d'autor a Andorra: estucs venecians, marbres, òxids i textures fetes a mà, i pintura interior i exterior.",
    repte: "En Marc fa parets que semblen marbre, òxid o pedra, però el web l'ensenyava com un pintor més. Calia que es veiés l'ofici i que el trobés qui busca un pintor a Andorra.",
    enfoc: "Hem convertit els seus acabats en una col·lecció: cada obra té nom i número, com en una galeria. I hem centrat el web en la cerca que més li interessa, «pintor a Andorra».",
    services: ["Web", "SEO"],
    seo: {
      titol: "Web i SEO per a Pintures Marc, pintor a Andorra | Altitud Digital",
      descripcio: "Com hem renovat el web de Pintures Marc: galeria d'obres, pressupost en sis preguntes, quatre idiomes i primer resultat web a Google per «pintor andorra».",
    },
    capitols: {
      Web: "Negre i daurat, com el seu logotip. A la portada es pinta amb el cursor, les obres es poden comparar abans i després, i un pressupostador de sis preguntes li fa arribar la petició per WhatsApp o per correu. En quatre idiomes.",
      SEO: "El títol, la descripció i els textos parlen com busca la gent: «pintor andorra», «alta decoració». El web és el primer resultat en aquestes cerques i, al mapa, en Marc també surt primer per «pintor andorra».",
    },
    destacats: [
      {
        etiqueta: "La col·lecció",
        titol: "Cada paret té nom",
        text: "Esmeralda, Glaciar, Óxido Dorado… Les tretze mostres s'ensenyen com obres d'art, amb número i tècnica, i es filtren per tipus d'acabat. Des de cada una es pot demanar pressupost.",
        imatge: "/assets/altitud/projectes/detalls/marc-obres.webp",
        alt: "Dues obres de la galeria de Pintures Marc: Esmeralda, marbre verd, i Glaciar, marbre blanc i blau",
        punts: ["Filtres per tècnica", "Abans i després", "Pressupost des de cada obra"],
      },
    ],
    links: [web("https://pinturesmarc.es/")],
    image: `${P}/pintures-marc.jpg`,
  },
  {
    slug: "federacio-andorrana-d-esqui",
    name: "Federació Andorrana d'Esquí",
    sector: "Esport",
    summary: "Web i programa de gestió de llicències.",
    about: "La federació que impulsa l'esquí i els esports de neu a Andorra.",
    services: ["Web", "Programa de llicències"],
    links: [web("https://www.fae.ad/"), { label: "llicencies.fae.ad", url: "https://llicencies.fae.ad/" }],
    image: `${P}/fae.jpg`,
  },
  {
    slug: "brainworks-center",
    lloc: "Escaldes-Engordany",
    ux: [{ src: "/assets/altitud/projectes/ux/brainworks-1.webp", nom: "Inici", alt: "Disseny de la pàgina d'inici de Brainworks a Figma", format: "web" }, { src: "/assets/altitud/projectes/ux/brainworks-2.webp", nom: "Serveis", alt: "Disseny de la pàgina de serveis de Brainworks a Figma", format: "web" }, { src: "/assets/altitud/projectes/ux/brainworks-3.webp", nom: "El centre", alt: "Disseny de la pàgina El centre de Brainworks a Figma", format: "web" }],
    name: "Brainworks Center",
    sector: "Salut i benestar",
    summary: "Web, xarxes socials i identitat corporativa.",
    about: "Centre d'Andorra per entrenar el cervell i millorar el benestar i el rendiment.",
    services: ["Web", "Xarxes socials", "Identitat corporativa", "Disseny UX/UI"],
    links: [web("https://brainworkscenter.com/")],
    image: `${P}/brainworks.jpg`,
  },
  {
    slug: "farmacia-guitart",
    name: "Farmàcia Guitart",
    sector: "Farmàcia",
    summary: "Web amb botiga en línia i identitat corporativa.",
    about: "Farmàcia i parafarmàcia amb botiga en línia i consell farmacèutic.",
    services: ["Web", "Botiga online", "Identitat corporativa"],
    color: "#1f5134",
    repte: "La farmàcia tenia un logo genèric, una creu vermella com la de qualsevol altra. Volien una marca pròpia, que transmetés confiança i proximitat i que es pogués aplicar a tot: rètol, bates, bosses i botiga online.",
    enfoc: "Vam crear una G que amaga una creu de farmàcia, en un verd profund i elegant, i la vam portar a tots els suports.",
    destacats: [
      {
        etiqueta: "El canvi",
        titol: "D'una creu qualsevol a una marca pròpia",
        text: "La nova G integra la creu de farmàcia dins la inicial de Guitart: es reconeix d'un cop d'ull i no es confon amb cap altra. El verd substitueix el vermell per transmetre calma, salut i confiança.",
        imatge: "/assets/altitud/projectes/detalls/guitart-abans-despres.webp",
        alt: "Logotip antic de la Farmàcia Guitart, una creu vermella de punts, al costat del logotip nou amb la G verda",
        foto: true,
        punts: ["Símbol propi", "Verd corporatiu", "Tipografia neta i espaiada"],
      },
      {
        etiqueta: "Al punt de venda",
        titol: "La marca, dins la farmàcia",
        text: "El logotip en volum darrere el taulell, i la marca aplicada a les bates, les bosses, les targetes i els necessers: tot parla el mateix idioma.",
        imatge: "/assets/altitud/projectes/detalls/guitart-retol.webp",
        alt: "Taulell de la Farmàcia Guitart amb el logotip verd a la paret, una bata, una bossa, una targeta i un neceser amb la marca",
        foto: true,
        punts: ["Rètol en volum", "Bates i uniformes", "Neceser i bossa"],
      },
      {
        etiqueta: "Papereria i packaging",
        titol: "Cada peça parla igual",
        text: "Bosses, carpeta, targetes, sobres, caixes i etiquetes amb el mateix sistema: el símbol sol sobre verd, o la marca completa sobre crema.",
        imatge: "/assets/altitud/projectes/detalls/guitart-papereria.webp",
        alt: "Papereria i packaging de la Farmàcia Guitart: bossa, carpeta, targetes, sobres, caixa i pot amb el logotip",
        foto: true,
        punts: ["Bossa i carpeta", "Targetes i sobres", "Caixes i etiquetes"],
      },
    ],
    links: [web("https://farmaciaguitart.com/")],
    image: `${P}/farmacia-guitart.jpg`,
  },
  {
    slug: "hotel-niu",
    lloc: "Encamp",
    name: "Hotel Niu",
    sector: "Hoteleria",
    summary: "Web.",
    about: "Hotel familiar a Encamp, a pocs passos del Funicamp.",
    services: ["Web"],
    links: [web("https://hotelniuandorra.com/")],
    image: `${P}/hotel-niu.jpg`,
  },
  {
    slug: "arrosseria",
    lloc: "Andorra la Vella",
    any: "2026",
    color: "#f9a93e",
    paleta: ["#fbf4e8", "#f9a93e", "#b8321f", "#14626a", "#2f0f01"],
    name: "L'Arrosseria",
    sector: "Restauració",
    summary: "Web en quatre idiomes i SEO.",
    about: "Restaurant d'arrossos i paelles al barri antic d'Andorra la Vella, amb terrassa a la placeta de la font.",
    repte: "Una web de restaurant sol ser una foto, un PDF amb la carta i un telèfon. Aquí volíem que l'arròs entrés pels ulls i que la carta vingués de gust de llegir sencera.",
    enfoc: "Hem convertit la carta en un bany de mar: comences a la sorra amb les racions i vas nedant endins fins als arrossos. Pel camí hi ha onades, peixos i una paella que gira mentre baixes.",
    seo: {
      titol: "L'Arrosseria, restaurant d'arrossos a Andorra: cas d'èxit | Altitud Digital",
      descripcio: "Com hem fet la web de l'Arrosseria, l'arrosseria del barri antic d'Andorra la Vella: carta de paelles i arrossos, quatre idiomes, reserves per WhatsApp i SEO.",
    },
    visita: [
      "Si vols veure-ho en directe, entra a la web de ",
      { text: "l'Arrosseria d'Andorra", url: "https://arrosseriadelbarri.com/" },
      ", mira la carta de ",
      { text: "paelles i arrossos a Andorra la Vella", url: "https://arrosseriadelbarri.com/arrossos.html" },
      " o, si sou una colla, la pàgina de ",
      { text: "paella per a grups", url: "https://arrosseriadelbarri.com/grups.html" },
      ".",
    ],
    services: ["Web", "SEO"],
    capitols: {
      Web: "Una web en català, castellà, francès i anglès, amb vídeo a la portada, la carta completa amb preus i la història de la casa. Per reservar, omples un formulari curt i s'obre el WhatsApp amb el missatge ja escrit.",
      SEO: "Textos i títols pensats per a qui busca on menjar paella o un bon arròs a Andorra la Vella, en els quatre idiomes, i respostes clares a les preguntes que la gent fa abans de reservar.",
    },
    clip: { src: `${P}/arrosseria-clip.mp4`, poster: `${P}/arrosseria-clip-poster.webp`, fons: "#0d0501" },
    destacats: [
      {
        etiqueta: "La carta",
        titol: "Una carta per capbussar‑s'hi",
        text: "L'aigua es mou de veritat: les onades arriben a la sorra, els peixos s'aparten del cursor i, si toques la pantalla, es fan ones. A mesura que baixes, el mar es torna més fosc i profund.",
        imatge: `${P}/arrosseria-carta.webp`,
        alt: "Inici de la carta de l'Arrosseria: la sorra, les onades i el mar turquesa",
        punts: ["Aigua en temps real", "Peixos que reaccionen", "Mòbil i ordinador"],
      },
      {
        etiqueta: "Els arrossos",
        titol: "La paella canvia amb el plat",
        text: "Al costat dels arrossos hi sura una paella que gira a poc a poc. Quan passes per sobre de l'arròs negre, la paella es torna negra: veus el plat abans de demanar-lo.",
        imatge: `${P}/arrosseria-arrossos.webp`,
        alt: "Secció Arrossos amb una paella de marisc surant a l'aigua i la llista de plats amb preus",
        punts: ["Carta en text, no en PDF", "Preus fàcils de canviar"],
      },
      {
        etiqueta: "On som",
        titol: "Un mapa del barri fet a mida",
        text: "Un mapa il·lustrat del barri antic que dibuixa el camí des de cada aparcament fins a la porta. I si vas amb temps, proposa un tomb amb història abans de seure a taula.",
        imatge: `${P}/arrosseria-mapa.webp`,
        alt: "Mapa il·lustrat del barri antic d'Andorra la Vella amb una ruta a peu fins a l'Arrosseria",
        punts: ["Rutes des de l'aparcament", "Passeig de 15 minuts", "Enllaç a Google Maps"],
      },
    ],
    links: [web("https://arrosseriadelbarri.com/")],
    image: `${P}/arrosseria.jpg`,
  },
  {
    slug: "kett-projectes",
    lloc: "Encamp",
    any: "2026",
    color: "#b08a48",
    paleta: ["#fbfcfa", "#efe8da", "#d6ccb8", "#b08a48", "#333333"],
    name: "Kett Projectes",
    sector: "Construcció i reformes",
    summary: "Web en quatre idiomes amb animacions 3D.",
    about: "Constructora d'Encamp que fa obra nova, reformes, rehabilitacions, façanes, pladur, alumini i fusteria a Andorra i a Espanya.",
    repte: "Les webs de construcció s'assemblen molt: quatre fotos, una llista de serveis i un telèfon. Aquí volíem que, només entrar, es notés que són gent d'obra.",
    enfoc: "Hem portat l'obra a la pantalla. Una grua treballa a la portada, una casa de pedra s'aixeca totxo a totxo mentre expliquem com treballen i una cinta mètrica avança a mesura que baixes.",
    services: ["Web", "Animació 3D"],
    capitols: {
      Web: "Una web en català, castellà, francès i anglès, amb els serveis ben explicats i fotos reals de les seves obres. El formulari pregunta què necessites, on és l'obra i deixa adjuntar fotos de l'espai, perquè la primera trucada ja vagi al gra.",
      "Animació 3D": "La grua, l'estructura i la casa són renders 3D fets per a aquesta web. El carro de la grua es mou i la càrrega es balanceja amb el seu propi pes.",
    },
    clip: { src: `${P}/kett-casa.mp4`, poster: `${P}/kett-casa-poster.webp`, fons: "#fbfcfa" },
    render: { src: `${P}/kett-grua.webp`, alt: "Render 3D d'una grua amb un edifici en construcció" },
    destacats: [
      {
        etiqueta: "Procés",
        titol: "De la idea a les claus, en set segons",
        text: "Els quatre passos de la feina de Kett s'expliquen amb una casa que es construeix sola: fonaments, parets, teulada i acabats de pedra. Cada pas s'il·lumina quan l'obra hi arriba.",
        imatge: `${P}/kett-casa.webp`,
        alt: "Secció «De la idea a les claus» amb una casa de pedra en 3D i els quatre passos",
        punts: ["Render 3D", "Sincronitzat amb el text"],
      },
      {
        etiqueta: "Obres",
        titol: "Un mur que cau per ensenyar la feina",
        text: "Les fotos de les obres comencen tapades per una paret de totxos. Quan hi arribes, la paret s'ensorra peça a peça i descobreix la feina real que hi ha al darrere.",
        imatge: `${P}/kett-totxos.webp`,
        alt: "Secció «Les nostres obres» amb parets de totxos que comencen a caure",
        punts: ["Física real", "Fotos pròpies", "Cinta mètrica de progrés"],
      },
    ],
    links: [],
    image: `${P}/kett-projectes.jpg`,
  },
  {
    slug: "beta-assegurances",
    lloc: "La Massana",
    name: "Beta Assegurances",
    sector: "Assegurances",
    summary: "Web.",
    about: "Corredoria d'assegurances a Andorra, amb pressupost en línia.",
    services: ["Web"],
    links: [web("https://beta-assegurances.com/")],
    image: `${P}/beta-assegurances.jpg`,
  },
  {
    slug: "psicosalut",
    name: "Psicosalut",
    sector: "Psicologia",
    summary: "Web i fotografia corporativa.",
    about: "Centre de psicologia a Andorra.",
    services: ["Web", "Fotografia corporativa"],
    links: [web("https://psicosalut.ad/")],
    image: `${P}/psicosalut.jpg`,
  },
  {
    slug: "olympus-race",
    lloc: "Canillo",
    name: "Olympus Race",
    sector: "Esdeveniments esportius",
    summary: "Web i SEO.",
    about: "La cursa d'obstacles d'Andorra, al cor de Canillo.",
    services: ["Web", "SEO"],
    links: [web("https://olympusrace.com/")],
    image: `${P}/olympus-race.jpg`,
  },
  {
    slug: "relaxia",
    lloc: "Andorra la Vella",
    any: "2026",
    color: "#b98d37",
    paleta: ["#faf9f5", "#f3eee2", "#e3c27a", "#b98d37", "#11110d"],
    name: "Relaxia",
    sector: "Mobles i descans",
    summary: "Web i xarxes socials.",
    about: "Botiga de sofàs, matalassos i mobles al carrer de la Sardana, al centre d'Andorra la Vella.",
    repte: "Un sofà es tria tocant-lo. El repte era que la web fes venir ganes de seure-hi i portés la gent a la botiga, sense semblar un altre catàleg de mobles.",
    enfoc: "Hem deixat parlar les peces: fotos grans dels sofàs de la botiga, molt d'espai, el negre i l'or del logotip i una idea senzilla per jugar-hi. Toques un coixí i canvia el sofà.",
    seo: {
      titol: "Relaxia, botiga de sofàs i matalassos a Andorra: cas d'èxit | Altitud Digital",
      descripcio: "Com hem fet la web de Relaxia, la botiga de sofàs, matalassos i mobles d'Andorra la Vella: coixins que canvien el sofà, catàleg amb consulta per WhatsApp i reels.",
    },
    visita: [
      "Per provar els coixins tu mateix, entra a la web de ",
      { text: "Relaxia", url: "https://relaxiandorra.com/" },
      ", fes una ullada al ",
      { text: "catàleg de matalassos a Andorra", url: "https://relaxiandorra.com/cataleg/" },
      " o mira ",
      { text: "les marques que hi trobaràs", url: "https://relaxiandorra.com/marques/" },
      ".",
    ],
    services: ["Web", "Xarxes socials"],
    capitols: {
      Web: "Una portada amb el vídeo de la botiga i tres paraules: «Seu. Respira. Queda't.» A partir d'aquí, tot és fàcil de trobar: què venen, quines marques tenen, l'horari i com arribar-hi. I sempre a un toc de WhatsApp.",
      "Xarxes socials": "Reels gravats a la mateixa botiga, amb els sofàs i els matalassos que hi pots provar. Vídeo vertical, proper i sense decorats.",
    },
    clip: { src: `${P}/relaxia-clip.mp4`, poster: `${P}/relaxia-clip-poster.webp`, fons: "#faf9f5" },
    destacats: [
      {
        etiqueta: "Els coixins",
        titol: "Toca un coixí i canvia el sofà",
        text: "Verd molsa, blau nit, cru, grafit o sorra. Cada coixí porta el teixit d'un sofà de la botiga: el toques i apareix en gran. Si t'agrada, el botó obre WhatsApp amb el color ja escrit.",
        imatge: `${P}/relaxia-coixins.webp`,
        alt: "Sofà de color cru amb un mostrari de teixits i cinc coixins per triar el color, a la web de Relaxia",
        punts: ["Cinc sofàs reals", "Missatge ja escrit", "Mòbil i ordinador"],
      },
      {
        etiqueta: "La portada",
        titol: "Les peces, en gran",
        text: "Sofàs, matalassos, taules i mobles, cadascun amb la seva foto. Poques paraules i imatges prou grans per veure la trama del teixit.",
        imatge: `${P}/relaxia-colleccions.webp`,
        alt: "Portada de Relaxia amb un sofà blau, un llit, una taula de menjador i un moble de fusta amb llum",
        punts: ["Fotos grans", "Molt d'espai", "Fàcil de recórrer"],
      },
      {
        etiqueta: "El catàleg",
        titol: "Del matalàs a la conversa",
        text: "Els models s'ordenen per tipus i per marca. Al costat de cada un hi ha «Demanar informació», que obre WhatsApp amb el nom del producte. Així la botiga sap de què parla el client abans de respondre.",
        imatge: `${P}/relaxia-cataleg.webp`,
        alt: "Catàleg de matalassos de Relaxia amb filtres per marca i un enllaç per demanar informació de cada model",
        punts: ["Per tipus i per marca", "Consulta per WhatsApp"],
      },
      {
        etiqueta: "El detall",
        titol: "Un sofà dibuixat amb fil d'or",
        text: "Quan arribes al final, una línia daurada dibuixa un sofà amb els seus botons i coixins. Surt de l'or del logotip, com la corba que l'abraça al menú.",
        imatge: `${P}/relaxia-sofa.webp`,
        alt: "Peu de la web de Relaxia amb un sofà clàssic dibuixat amb una línia daurada",
        punts: ["Il·lustració a mida", "Es dibuixa en baixar"],
      },
    ],
    mobils: [
      { src: `${P}/relaxia-mobil-inici.webp`, alt: "Portada de Relaxia al mòbil amb el vídeo de la botiga i el lema «Seu. Respira. Queda't.»" },
      { src: `${P}/relaxia-mobil-qui-som.webp`, alt: "Pàgina Qui som de Relaxia al mòbil amb un sofà verd" },
    ],
    textMobil: {
      titol: "També es mira des del sofà",
      text: "Molta gent busca sofà amb el telèfon a la mà. Al mòbil, el vídeo omple la pantalla, els coixins es toquen amb el dit i el WhatsApp sempre queda a prop.",
    },
    links: [web("https://relaxiandorra.com/")],
    image: `${P}/relaxia.jpg`,
  },
  {
    slug: "advantia",
    lloc: "Andorra la Vella",
    any: "2026",
    color: "#d9006c",
    paleta: ["#f4efe6", "#f2b8d3", "#d97757", "#d9006c", "#1f1e1b"],
    name: "Advantia Assessors",
    sector: "Assessoria",
    summary: "Formació de Claude per a 19 persones.",
    about: "Assessoria d'Andorra la Vella especialitzada en fiscalitat, comptabilitat, laboral i creació d'empreses.",
    repte: "Una assessoria treballa amb normes que canvien i amb dades molt delicades. L'equip volia guanyar temps amb la IA, però fent-la servir bé i sense posar en risc la informació dels clients.",
    enfoc: "Vam començar per la teoria i la protecció de dades, vam continuar amb tallers petits per àrees i vam acabar amb l'equip presentant els seus propis projectes. Tot, en col·laboració amb Westlabs.",
    seo: {
      titol: "Formació de Claude a Advantia Assessors, Andorra: cas d'èxit | Altitud Digital",
      descripcio: "Com vam formar l'equip d'Advantia, assessoria d'Andorra la Vella, en l'ús de Claude: teoria, protecció de dades, tallers per àrees i projectes propis.",
    },
    visita: [
      "Vols fer el mateix amb el teu equip? Mira com són les nostres ",
      { text: "formacions d'IA a Andorra", url: "https://altitudigital.com/serveis/formacions-ia" },
      ".",
    ],
    services: ["Formació d'IA"],
    capitols: {
      "Formació d'IA": "Dinou persones, de zero a treballar amb Claude. Una primera sessió en línia amb tot l'equip, tallers presencials en grups petits i una jornada final tots junts. L'objectiu: millorar els seus processos i crear automatitzacions per al dia a dia. Ara, gairebé tot l'equip fa servir Claude cada dia.",
    },
    destacats: [
      {
        etiqueta: "Teoria",
        titol: "Entendre-ho abans de fer-ho servir",
        text: "Què és la IA, com funciona i què pot fer per la seva feina. I una part clau en una assessoria: com protegir la informació dels clients i evitar-ne un mal ús.",
        imatge: `${P}/advantia-formadora.webp`,
        alt: "Formadora somrient al costat d'una pantalla amb el capítol Artefactes",
        punts: ["Conceptes clars", "Protecció de dades"],
        foto: true,
      },
      {
        etiqueta: "Pràctica",
        titol: "Tallers petits, per àrees",
        text: "Fiscal i comptable, laboral i legal. Cada grup amb el seu ordinador i els seus casos: provar, preguntar i tornar-ho a provar.",
        imatge: `${P}/advantia-practica-b.webp`,
        alt: "Dues persones treballant amb els portàtils durant el taller, una d'elles somrient",
        punts: ["Fiscal i comptable", "Laboral", "Legal"],
        foto: true,
      },
      {
        etiqueta: "Projectes",
        titol: "I al final, els protagonistes van ser ells",
        text: "L'últim dia, cadascú va presentar el seu projecte davant de tothom. Idees seves, pensades per a la seva feina.",
        imatge: `${P}/advantia-protagonista.webp`,
        alt: "Participant de la formació somrient mentre escolta els projectes",
        punts: ["Projectes propis", "Automatitzacions"],
        foto: true,
      },
    ],
    links: [web("https://www.advantia.ad/")],
    image: `${P}/advantia-taller.jpg`,
    foto: true,
  },
];

/** Projectes per ordre alfabètic */
/** Projectes que van primer (en aquest ordre); la resta, per ordre alfabètic */
const PRIMERS = ["federacio-andorrana-d-esqui", "relaxia", "advantia"];

export const projects: Project[] = [...llista].sort((a, b) => {
  const pa = PRIMERS.indexOf(a.slug), pb = PRIMERS.indexOf(b.slug);
  if (pa !== -1 || pb !== -1) return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
  return a.name.localeCompare(b.name, "ca", { sensitivity: "base" });
});

export const projectHref = (slug: string) => `/projectes/${slug}`;

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectNeighbours = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
};

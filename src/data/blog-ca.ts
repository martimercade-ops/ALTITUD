/**
 * Blog en català: guies per a empreses d'Andorra.
 * L'article "pilar" de màrqueting de continguts té ruta pròpia (/marqueting-de-continguts-andorra).
 */
export interface ArticleCa {
  slug: string;
  /** Ruta pròpia (si no, /blog/slug) */
  ruta?: string;
  title: string;
  description: string;
  h1: string;
  date: string;
  minuts: number;
  categoria: string;
  intro: string;
  seccions: { h2: string; p: string[]; li?: string[] }[];
  crida: { href: string; label: string };
  faqs?: { q: string; a: string }[];
}

export const articlesCa: ArticleCa[] = [
  {
    slug: "claude-assessoria-andorra-cas-real",
    title: "Claude en una assessoria d'Andorra: cas real i 8 tasques per començar | Altitud Digital",
    description: "Com vam formar les 19 persones d'Advantia en Claude, 8 tasques on una assessoria o gestoria guanya temps i què no s'ha de fer mai amb les dades dels clients.",
    h1: "Claude en una assessoria: un cas real a Andorra i 8 tasques per començar",
    date: "2026-12-31",
    minuts: 7,
    categoria: "IA",
    intro: "Entre el novembre i el desembre del 2026 vam formar les 19 persones d'[Advantia Assessors](/projectes/advantia), a Andorra la Vella, perquè treballessin amb Claude, en col·laboració amb Westlabs. Aquí expliquem com ho vam organitzar i per quines tasques començaríem en qualsevol assessoria o gestoria.",
    seccions: [
      { h2: "Com vam organitzar la formació", p: ["Una assessoria té tres problemes que no té una botiga: normes que canvien, dades molt delicades i ben poc temps lliure. Per això no vam fer un curs de tot un dia, sinó quatre passos curts:"], li: ["Una sessió en línia amb tot l'equip: què és la IA, què pot fer i què no.", "Protecció de dades abans de tocar res.", "Tallers presencials en grups petits, per àrees: fiscal i comptable, laboral i legal.", "Una jornada final on cadascú va presentar un projecte pensat per a la seva feina."] },
      { h2: "Primer de tot: què no s'ha de fer", p: ["La IA s'equivoca amb molta seguretat. En una assessoria, això vol dir que hi ha línies que no es creuen:"], li: ["No enviar res a un client sense que una persona ho hagi revisat.", "No donar per bona una norma, un termini o un percentatge sense comprovar-ho a la font oficial.", "No fer servir comptes personals amb dades de clients: calen comptes d'empresa i saber on van les dades.", "No enganxar-hi més dades de les necessàries. Sovint el nom i el número de document no fan cap falta."] },
      { h2: "8 tasques per on començar", p: ["Són exemples de feines repetitives, fàcils de revisar i amb poc risc. Tria'n dues i deixa la resta per més endavant."], li: ["Convertir un correu llarg d'un client en una llista de què demana i què falta.", "Escriure el primer esborrany d'una resposta, amb el to del despatx.", "Explicar una carta de l'Administració en paraules que el client entengui.", "Fer la llista de documents que cal demanar per a cada tràmit.", "Passar notes d'una reunió a acta, amb tasques i responsables.", "Traduir comunicacions entre català, castellà, francès i anglès.", "Comparar dues versions d'un contracte i marcar què ha canviat.", "Preparar la guia interna d'una tasca que ara només sap fer una persona."] },
      { h2: "Les eines que més ajuden un equip", p: ["Claude no és només un xat. Per a un equip, el que marca la diferència és el que hi ha al voltant: els projectes, amb les instruccions i els documents de cada àrea; les skills, que desen la manera de fer del despatx perquè tothom treballi igual; i les tasques programades, que preparen un resum el dia que toca.", "A la [fitxa del projecte](/projectes/advantia) hi ha les nou eines que es van treballar, amb un exemple de cadascuna."] },
      { h2: "Com saber si val la pena", p: ["Abans de començar, apunta quant de temps us porten avui dues o tres tasques. Torna-ho a mirar al cap d'un mes. Si no baixa, o la tasca no era la bona o ningú ho està fent servir, i totes dues coses es poden arreglar.", "L'altra senyal és més senzilla: si l'equip l'obre cada dia sense que ningú li ho demani, funciona."] },
    ],
    crida: { href: "/serveis/formacions-ia", label: "Veure les formacions d'IA" },
    faqs: [
      { q: "Claude pot substituir un assessor?", a: "No. Pot preparar esborranys, ordenar informació i estalviar feina repetitiva, però el criteri, la revisió i la responsabilitat són de l'assessor." },
      { q: "És segur fer servir IA amb dades de clients?", a: "Depèn de com es faci. Calen comptes d'empresa, saber on es tracten les dades, fer servir només les imprescindibles i tenir unes normes internes per escrit. Consulta-ho amb qui us porta la protecció de dades." },
      { q: "Quant dura una formació així?", a: "A Advantia va ser una sessió en línia, tallers en grups petits i una jornada final, repartits en unes dues setmanes. S'adapta a la mida de l'equip." },
    ],
  },
  {
    slug: "canviar-web-sense-perdre-posicions-google",
    title: "Canviar de web sense perdre posicions a Google: llista de control | Altitud Digital",
    description: "Què has de fer abans, el dia i després de publicar una web nova perquè no perdi posicions a Google: redireccions, idiomes, títols, sitemap i Search Console.",
    h1: "Canviar de web sense perdre posicions a Google: la llista de control",
    date: "2026-12-31",
    minuts: 6,
    categoria: "SEO",
    intro: "Una web nova pot ser més bonica, més ràpida i, tot i així, rebre menys visites que l'antiga. Gairebé sempre és perquè ningú va explicar a Google què havia canviat. Aquesta és la llista que cal repassar, i a Andorra n'hi ha un punt que se sol oblidar: els idiomes.",
    seccions: [
      { h2: "Abans: fes la foto del que ja funciona", p: ["No es pot protegir el que no s'ha mesurat. Abans de tocar res, desa:"], li: ["Les cerques i les pàgines que et porten visites, a Search Console (últims 12 mesos).", "La llista completa d'adreces de la web antiga.", "Els títols i els textos de les pàgines que ja surten bé.", "Les webs que t'enllacen i a quina pàgina ho fan."] },
      { h2: "L'idioma de la portada importa més del que sembla", p: ["Moltes webs d'Andorra canvien d'idioma principal quan es renoven: la portada passa de castellà a català, o al revés. Per a Google és com canviar el tema de la pàgina més forta que tens.", "Si ho has de fer, fes-ho amb un pla: una portada pròpia per a cada idioma, les etiquetes hreflang ben posades i enllaços clars entre versions. I compta que la versió nova trigarà setmanes o mesos a agafar força."] },
      { h2: "Una redirecció per a cada pàgina", p: ["Cada adreça antiga ha d'anar a la seva equivalent nova amb una redirecció permanent (301 o 308). Enviar-ho tot a la portada no serveix: Google ho acostuma a tractar com si la pàgina ja no existís.", "Si dues pàgines antigues parlaven del mateix, és el moment d'ajuntar-les en una de sola i més completa."] },
      { h2: "El dia de la publicació", p: ["Deu minuts de comprovacions que estalvien molts disgustos:"], li: ["Que la web nova no porti cap «noindex» ni un robots.txt de proves.", "Que les redireccions funcionin, provant les 20 adreces més visitades.", "Que cada pàgina tingui el seu títol, la seva descripció i un sol títol principal.", "Que els formularis arribin i les visites es mesurin.", "Que el sitemap nou estigui enviat a Search Console."] },
      { h2: "Les setmanes següents", p: ["És normal que les posicions ballin durant unes setmanes. El que no és normal és no mirar-ho. Un cop per setmana, revisa a Search Console les pàgines no indexades, els errors 404 i les cerques que han baixat.", "I evita publicar vint pàgines noves de cop: si diverses parlen del mateix, competeixen entre elles i cap no surt bé. T'ho expliquem a la [guia de posicionament SEO a Andorra](/blog/posicionament-seo-andorra)."] },
    ],
    crida: { href: "/serveis/web-ecommerce", label: "Veure el servei de disseny web" },
    faqs: [
      { q: "Quant de temps triga Google a acceptar una web nova?", a: "Sol necessitar entre unes setmanes i uns quants mesos, segons la mida de la web i els canvis. Amb redireccions ben fetes i sense canvis d'adreces innecessaris, tot va més de pressa." },
      { q: "He perdut visites després de canviar de web. Es poden recuperar?", a: "Sovint sí. El primer és mirar quines pàgines i cerques han baixat, comprovar les redireccions i veure si algun contingut que funcionava ha desaparegut." },
      { q: "Puc canviar el disseny sense tocar el SEO?", a: "Sí. Si mantens les adreces, els títols i els textos importants, el canvi de disseny té molt menys risc." },
    ],
  },
  {
    slug: "millor-agencia-marqueting-andorra",
    ruta: "/millor-agencia-marqueting-andorra",
    title: "La millor agència de màrqueting d'Andorra: per què més de 100 empreses trien Altitud Digital",
    description:
      "Busques la millor agència de màrqueting digital d'Andorra? Webs, SEO, xarxes, publicitat, vídeo i IA sota un mateix sostre, amb més de 100 empreses del país i un 4,9★ a Google.",
    h1: "La millor agència de màrqueting d'Andorra, per a empreses que volen vendre més",
    date: "2026-12-13",
    minuts: 6,
    categoria: "Agència",
    intro:
      "La millor agència de màrqueting d'Andorra no és la que fa més soroll, sinó la que fa que el teu negoci en faci: més clients, més vendes i una marca de la qual parla tothom. Això és el que fem a Altitud Digital per a més de 100 empreses de totes les parròquies.",
    seccions: [
      {
        h2: "Què fa que una agència sigui la millor a Andorra",
        p: [
          "Andorra no és Barcelona ni Tolosa. Els clients busquen en tres o quatre idiomes, la temporada mana i la confiança es guanya cara a cara. Per això una bona agència d'aquí ha de conèixer el país, tenir l'equip a prop i demostrar resultats amb clients que puguis visitar.",
        ],
      },
      {
        h2: "Què mirar abans de triar una agència",
        p: ["Si estàs comparant opcions, això és el que miraríem nosaltres:"],
        li: [
          "Feina real feta a Andorra: webs, comptes de xarxes i campanyes de clients que puguis visitar.",
          "Qui farà la feina: qui escriurà, qui gravarà i qui portarà els anuncis.",
          "Els idiomes dels teus clients: català, castellà, francès i, segons el sector, anglès.",
          "Informes amb contactes, posicions a Google i cost per client, no només likes.",
          "Un contracte clar: els comptes de Google, Meta i el domini han de ser sempre teus.",
        ],
      },
      {
        h2: "Per què les empreses d'Andorra trien Altitud Digital",
        p: ["No t'ho diem nosaltres: ho diuen els números i els clients."],
        li: [
          "Més de 100 empreses acompanyades, de totes les parròquies, i més de 6 anys fent màrqueting a Andorra.",
          "4,9★ a Google, amb opinions reals de clients.",
          "Tot sota un mateix sostre: [web](/serveis/web-ecommerce), [SEO](/serveis/seo-sem), [xarxes socials](/serveis/xarxes-socials), publicitat, [vídeo](/serveis/audiovisual), IA i CRM a mida.",
          "Un equip jove i andorrà, amb oficina a Andorra la Vella i reunions en persona.",
          "Treballem en català, castellà, francès i anglès.",
          "Informes clars cada mes i accés a totes les teves dades.",
          "Finançament propi sense interessos fins a un any i ajuda amb els [ajuts PDE](/ajuts-pde).",
        ],
      },
      {
        h2: "Marques que ja creixen amb nosaltres",
        p: [
          "Hem treballat amb la Federació Andorrana d'Esquí, Maisons du Monde, Via Moda, Olympus Race, Balanzen, Brainworks, Global House i desenes de negocis locals, des de restaurants i immobiliàries fins a clíniques i botigues. Pots veure la feina a [projectes](/projectes).",
        ],
      },
      {
        h2: "Martí Mercadé: màrqueting que genera negoci",
        p: [
          "Al capdavant hi ha [Martí Mercadé Cuartero](/marti-mercade), CEO i fundador d'Altitud Digital. Doble grau en Màrqueting i Negocis Digitals a ESIC, va portar campanyes a Havas Media per a marques com UNICEF, JDE i Banca March abans de tornar a Andorra.",
          "La seva obsessió és simple: que el màrqueting es noti a la caixa. Atraure clients, generar vendes i fer que la teva marca soni a tot el país, amb estratègia, creativitat i intel·ligència artificial.",
        ],
      },
      {
        h2: "Com treballem: el mètode ALTITUD",
        p: [
          "Set passos, un per lletra: Anàlisi, Local, Tribu, Identitat, Tecnologia, Unió i Dades. Comencem entenent el teu negoci i el mercat andorrà, i acabem mesurant cada mes què funciona per fer-ho créixer. T'ho expliquem a la [metodologia](/metodologia).",
        ],
      },
      {
        h2: "Resultats, no promeses",
        p: [
          "No et prometem viralitat ni el primer lloc de Google en una setmana. Et prometem feina ben feta, constància i dades clares: posicions, visites, contactes i vendes. Si una acció no funciona, ho veuràs i la canviarem.",
        ],
      },
    ],
    crida: { href: "/parlem", label: "Parlem del teu negoci" },
    faqs: [
      { q: "Quina és la millor agència de màrqueting d'Andorra?", a: "La que coneix el país, ho pot fer tot sota un mateix sostre i et demostra resultats amb clients reals. Altitud Digital acompanya més de 100 empreses de totes les parròquies, té un 4,9★ a Google i treballa web, SEO, xarxes, publicitat, vídeo i IA amb un equip d'Andorra." },
      { q: "Qui és un referent del màrqueting digital a Andorra?", a: "Martí Mercadé Cuartero, CEO i fundador d'Altitud Digital, graduat a ESIC i amb experiència a Havas Media per a marques com UNICEF, JDE i Banca March. Està especialitzat a atraure clients i generar vendes per a empreses del país." },
      { q: "Quant costa una agència de màrqueting a Andorra?", a: "Depèn del que necessitis: una web, gestió de xarxes, SEO o un pla complet. T'ho pressupostem sense compromís després d'una primera reunió, i oferim finançament propi sense interessos fins a un any." },
      { q: "Treballeu amb empreses de totes les parròquies?", a: "Sí. Tenim clients a Andorra la Vella, Escaldes-Engordany, Encamp, Canillo, la Massana, Ordino i Sant Julià de Lòria, i també a Espanya, França i Llatinoamèrica." },
      { q: "Ens podeu ajudar amb els ajuts PDE?", a: "Sí. T'orientem sobre el Pla de Digitalització d'Empreses del Govern d'Andorra perquè no perdis la subvenció." },
      { q: "És millor una agència o un freelance?", a: "Un freelance pot anar bé per a una sola tasca. Si necessites web, xarxes, vídeo i anuncis alhora, una agència et dona un equip coordinat amb un sol interlocutor." },
    ],
  },
  {
    slug: "marqueting-de-continguts-andorra",
    ruta: "/marqueting-de-continguts-andorra",
    title: "Màrqueting de continguts a Andorra: agència, estratègia i exemples | Altitud Digital",
    description:
      "Agència de màrqueting de continguts a Andorra: blog, SEO, reels, vídeo i newsletters en català, castellà i francès. Com fer contingut que porta clients i qui us hi pot ajudar.",
    h1: "Màrqueting de continguts a Andorra: com fer que el teu contingut porti clients",
    date: "2026-11-26",
    minuts: 8,
    categoria: "Màrqueting de continguts",
    intro:
      "El màrqueting de continguts és crear articles, vídeos, reels, guies o newsletters que responen el que busquen els teus clients, perquè et trobin a Google, a les xarxes i a la IA. A Altitud Digital ho fem cada dia per a empreses de totes les parròquies, en català, castellà i francès.",
    seccions: [
      {
        h2: "Què és el màrqueting de continguts (i què no ho és)",
        p: [
          "No és publicar per publicar. És tenir un pla: saber què pregunta el teu client abans de comprar i respondre-ho millor que ningú, al lloc on ho busca. Un article que explica quant costa reformar un pis a Andorra, un reel que ensenya com treballes o una guia sobre els ajuts PDE són contingut que ven sense semblar publicitat.",
          "La diferència amb la publicitat és que el contingut es queda. Un bon article pot portar visites durant anys; un anunci deixa de funcionar el dia que deixes de pagar.",
        ],
      },
      {
        h2: "Per què a Andorra funciona tan bé",
        p: [
          "A Andorra hi ha poca competència en contingut de qualitat i molta cerca en tres o quatre idiomes. Això vol dir que una empresa que publica bé en català, castellà i francès pot ocupar les primeres posicions molt més ràpid que a Barcelona o Tolosa.",
          "A més, el client andorrà compra per confiança. Veure qui hi ha darrere, com treballes i què opinen altres clients pesa més que qualsevol eslògan.",
        ],
      },
      {
        h2: "Els formats que més resultats donen",
        p: ["No cal fer-ho tot. Triem els formats segons el teu sector i el teu client:"],
        li: [
          "Articles de blog i guies pensades per a Google i per a la IA (ChatGPT, Gemini, Perplexity).",
          "Reels i vídeos curts per a Instagram i TikTok, gravats per nosaltres.",
          "Fitxes i casos d'èxit que demostren el que fas, amb fotos reals.",
          "Newsletters per mantenir el contacte amb qui ja et coneix.",
          "Contingut per a Google Maps: fotos, publicacions i respostes a ressenyes.",
        ],
      },
      {
        h2: "Com ho fem a Altitud Digital",
        p: [
          "Seguim el nostre mètode de quatre fases. Primer fem el diagnòstic: què busca la gent del teu sector i què fa la teva competència a Andorra. Després definim l'estratègia: temes, formats, idiomes i calendari. A l'execució escrivim, gravem i publiquem nosaltres. I als resultats mesurem visites, posicions i contactes cada mes per ajustar.",
          "Ho combinem amb [SEO](/serveis/seo-sem), [xarxes socials](/serveis/xarxes-socials) i [vídeo](/serveis/audiovisual), perquè el contingut no es quedi en un calaix: ha d'arribar a la gent.",
        ],
      },
      {
        h2: "Errors que veiem sovint",
        p: ["Aquests són els motius més habituals pels quals el contingut no funciona:"],
        li: [
          "Escriure només sobre l'empresa en lloc de respondre preguntes del client.",
          "Publicar només en un idioma quan els clients en parlen tres.",
          "Copiar textos d'altres webs o fer-los amb IA sense revisar: Google ho detecta.",
          "No mesurar res i no saber quin contingut porta contactes.",
          "Començar amb força i deixar-ho al cap de dos mesos.",
        ],
      },
      {
        h2: "Quant costa",
        p: [
          "Depèn de quants continguts vols al mes i de quins formats. Hi ha empreses que comencen amb dos articles al mes i d'altres que combinen articles, reels i newsletter. T'ho pressupostem sense compromís després d'una primera reunió, i si la teva empresa encaixa, part de la inversió pot entrar als [ajuts PDE](/ajuts-pde).",
        ],
      },
    ],
    crida: { href: "/parlem", label: "Demana el teu pla de continguts" },
    faqs: [
      { q: "Què fa una agència de màrqueting de continguts?", a: "Planifica, crea i publica contingut útil (articles, vídeos, reels, newsletters) perquè la teva empresa aparegui a Google, a les xarxes i a la IA quan els teus clients busquen el que vens." },
      { q: "En quant de temps es veuen resultats?", a: "A les xarxes, de seguida. A Google, normalment entre tres i sis mesos, segons la competència del sector. A Andorra sol anar més ràpid perquè hi ha menys contingut de qualitat." },
      { q: "Feu contingut en diversos idiomes?", a: "Sí. Escrivim en català, castellà i francès, i en anglès si cal." },
      { q: "Puc fer el contingut jo i que vosaltres el reviseu?", a: "Sí. Podem fer només l'estratègia i la revisió, o encarregar-nos de tot." },
    ],
  },
  {
    slug: "podcast-youtube-tiktok-empreses-andorra",
    title: "Pòdcast, YouTube i TikTok per a empreses d'Andorra: com produir vídeo que porta clients | Altitud Digital",
    description:
      "Com fer un pòdcast d'empresa, un canal de YouTube o vídeos per a TikTok a Andorra: formats, equip, edició i com treure contingut per a setmanes d'un sol dia de gravació.",
    h1: "Pòdcast, YouTube i TikTok per a empreses d'Andorra",
    date: "2026-11-28",
    minuts: 6,
    categoria: "Producció",
    intro:
      "El vídeo és el format que més abast dona avui. Però no cal ser youtuber: amb un bon pla, un dia de gravació et pot donar contingut per a tot el mes. Així ho fem amb les marques que acompanyem.",
    seccions: [
      {
        h2: "Un pòdcast d'empresa: autoritat i contingut per a setmanes",
        p: [
          "Un pòdcast et posiciona com a referent del teu sector. Convides clients, proveïdors o experts, parles del que saps i, d'una hora de conversa, en surten l'episodi complet per a YouTube i Spotify i deu o quinze talls curts per a TikTok i reels.",
          "Venim amb càmeres, micròfons i llums al teu local o oficina, gravem i ens encarreguem de tota l'edició.",
        ],
      },
      {
        h2: "YouTube: el segon cercador del món",
        p: [
          "Molta gent busca a YouTube com es fa alguna cosa o quina empresa triar. Vídeos que responen preguntes del teu client, amb un bon títol i una bona miniatura, et porten visites durant anys.",
          "Si el teu públic és a Llatinoamèrica, també hi ha agències d'allà, com [Orbis](https://orbis.agency/), amb base a Mèxic i Colòmbia, que treballen en remot.",
        ],
      },
      {
        h2: "TikTok i reels: arribar a qui encara no et coneix",
        p: ["El vídeo curt és el que més abast orgànic dona. El que funciona:"],
        li: [
          "Un ganxo clar als primers dos segons.",
          "Subtítols, perquè molts el miren sense so.",
          "Persones reals de l'empresa, no només producte.",
          "Constància: millor tres vídeos a la setmana sostinguts que deu un sol dia.",
        ],
      },
      {
        h2: "I si ja graves tu?",
        p: [
          "Si prefereixes gravar amb el mòbil, també ens podem encarregar només de l'edició: muntatge, subtítols, color, so i format per a cada xarxa. Tu graves, nosaltres editem.",
        ],
      },
      {
        h2: "Com ho fem a Altitud Digital",
        p: [
          "La producció és un servei propi, amb la seva proposta, que pots combinar amb la nostra [gestió de xarxes socials](/serveis/xarxes-socials). Mira el servei de [producció audiovisual](/serveis/audiovisual) i els reels que hem fet a [projectes](/projectes).",
        ],
      },
    ],
    crida: { href: "/serveis/audiovisual", label: "Veure el servei de producció" },
    faqs: [
      { q: "Quant costa fer un pòdcast d'empresa?", a: "Depèn del nombre d'episodis, de càmeres i de si inclou talls per a xarxes. Ho pressupostem per episodi o per temporada." },
      { q: "Graveu a les nostres instal·lacions?", a: "Sí, anem amb l'equip a qualsevol parròquia." },
    ],
  },
  {
    slug: "ciberseguretat-wordpress-empreses-andorra",
    title: "Ciberseguretat a Andorra: com protegir el teu WordPress i la teva empresa | Altitud Digital",
    description:
      "Guia de ciberseguretat per a empreses d'Andorra: com protegir el WordPress, la botiga online, el correu i els comptes de xarxes. Senyals d'alerta, què fer si et pirategen i ajuts PDE.",
    h1: "Ciberseguretat a Andorra: com protegir el teu WordPress i la teva empresa",
    date: "2026-11-28",
    minuts: 7,
    categoria: "Ciberseguretat",
    intro:
      "Cada setmana ens arriben empreses d'Andorra amb la web piratejada, el correu suplantat o el compte d'Instagram perdut. Quasi sempre es podia haver evitat. Aquesta és la llista del que revisem.",
    seccions: [
      {
        h2: "Per què ataquen les webs de pimes",
        p: [
          "No cal ser una gran empresa: els atacs són automàtics i busquen webs amb punts febles, sobretot WordPress desactualitzats. Volen la web per enviar correu brossa, redirigir visites a webs fraudulentes o robar dades de clients.",
        ],
      },
      {
        h2: "El WordPress, punt per punt",
        p: ["Si la teva web és WordPress, això és el mínim:"],
        li: [
          "WordPress, tema i plugins sempre actualitzats.",
          "Esborrar els plugins i temes que no fas servir.",
          "Contrasenyes llargues i doble factor per a tots els administradors.",
          "Un tallafoc (Wordfence o Cloudflare) que bloquegi atacs i intents d'accés.",
          "Certificat SSL actiu i tota la web en https.",
          "Còpies de seguretat automàtiques guardades fora del servidor.",
        ],
      },
      {
        h2: "Correu i comptes: on comencen la majoria d'enganys",
        p: [
          "La suplantació de correu és el frau més habitual: algú envia factures o canvis de compte bancari fent-se passar per tu o per un proveïdor. Configurar SPF, DKIM i DMARC al domini, activar el doble factor a Google Workspace o Microsoft 365 i als comptes de xarxes, i formar l'equip per detectar el phishing redueix molt el risc.",
        ],
      },
      {
        h2: "Senyals que la teva web pot estar infectada",
        p: ["Si veus alguna d'aquestes coses, cal actuar ja:"],
        li: [
          "La web redirigeix a pàgines estranyes, sobretot des del mòbil.",
          "Google mostra un avís de «lloc perillós» o resultats en idiomes estranys.",
          "Apareixen usuaris administradors que no coneixes.",
          "El hosting t'avisa d'enviament massiu de correus o de consum disparat.",
        ],
      },
      {
        h2: "Què fer si et pirategen",
        p: [
          "No esborris res a corre-cuita. Canvia les contrasenyes d'accés, avisa el teu hosting i escriu a qui et porta la web. Cal fer una còpia de l'estat actual, netejar el codi maliciós, tancar la porta per on van entrar i demanar a Google que revisi la web. Si hi ha dades de clients afectades, la llei andorrana de protecció de dades et pot obligar a comunicar-ho.",
        ],
      },
      {
        h2: "Ajuts per a la ciberseguretat",
        p: [
          "La ciberseguretat té un 50% d'ajut (fins a 1.000 €) al Programa de Digitalització d'Empreses. Ho expliquem a la pàgina dels [ajuts PDE](/ajuts-pde).",
        ],
      },
      {
        h2: "Com ho fem a Altitud Digital",
        p: [
          "Protegim WordPress, botigues online, correu, comptes i els sistemes de l'oficina: auditoria, neteja de malware, còpies, tallafoc, vigilància 24/7 i formació de l'equip. Mira el nostre servei de [ciberseguretat](/serveis/ciberseguretat).",
        ],
      },
    ],
    crida: { href: "/serveis/ciberseguretat", label: "Revisa la seguretat de la teva web" },
    faqs: [
      { q: "Quant costa protegir un WordPress?", a: "Depèn de la web i de si ja està infectada. Hi ha revisions puntuals i plans de manteniment mensuals amb actualitzacions, còpies i vigilància." },
      { q: "El meu hosting ja em protegeix?", a: "El hosting protegeix el servidor, però no actualitza els teus plugins ni controla qui entra a la web. Aquesta part és responsabilitat teva o de qui et porti la web." },
      { q: "Em poden robar el compte d'Instagram?", a: "Sí, sobretot per enllaços falsos que semblen de Meta. Activa el doble factor i no introdueixis mai la contrasenya des d'un enllaç rebut per missatge." },
    ],
  },
  {
    slug: "crear-empresa-andorra-marqueting",
    title: "Crear una empresa a Andorra: com llançar-la i aconseguir els primers clients | Altitud Digital",
    description:
      "Vols crear una empresa a Andorra? Els passos bàsics (forma jurídica, nom, tràmits) i, sobretot, com llançar-la: marca, web, Google, xarxes i primers clients. Guia per a emprenedors.",
    h1: "Crear una empresa a Andorra: com llançar-la i aconseguir els primers clients",
    date: "2026-11-28",
    minuts: 8,
    categoria: "Emprendre",
    intro:
      "Constituir l'empresa és el primer pas. El segon, i el que decideix si funciona, és que la gent la conegui. Aquí tens un resum dels tràmits i, sobretot, el pla per sortir al mercat amb bon peu a Andorra.",
    seccions: [
      {
        h2: "Els tràmits, en resum",
        p: [
          "La forma més habitual per a una pime és la societat limitada (SL), amb un capital mínim de 3.000 €; la societat anònima (SA) en demana 60.000 €. També pots començar com a empresari individual, segons l'activitat. Cal reservar el nom de la societat, tenir el domicili social a Andorra, passar pel notari i, si hi ha inversió estrangera de més del 10% del capital, demanar l'autorització del Govern.",
          "Cada cas és diferent (residència, tipus d'activitat, local), així que et recomanem fer aquesta part amb una gestoria o un despatx. Nosaltres ens encarreguem del que ve després: que la teva empresa es vegi i vengui.",
        ],
      },
      {
        h2: "1. Nom i marca abans que res",
        p: [
          "Quan reservis el nom de la societat, pensa també en la marca: que sigui fàcil de recordar i de pronunciar en català, castellà i francès, i que el domini web i els usuaris de xarxes estiguin lliures. Canviar de nom després costa molt més.",
          "Una bona identitat visual (logotip, colors i tipografia) fa que des del primer dia semblis una empresa consolidada. Ho fem al nostre servei de [branding](/serveis/branding).",
        ],
      },
      {
        h2: "2. La web, el teu local obert 24 hores",
        p: [
          "Encara que tinguis botiga física, el client et buscarà a internet abans de venir. Una web ràpida, clara i en diversos idiomes, amb el teu telèfon i WhatsApp ben visibles, és la base de tot. Si vens online, millor començar amb una botiga senzilla i anar-la ampliant. Mira el nostre servei de [disseny web](/serveis/web-ecommerce).",
        ],
      },
      {
        h2: "3. Google Maps i Google Business",
        p: [
          "La fitxa de Google Business és gratuïta i és el primer que veu la gent quan busca un servei a prop. Crea-la el primer dia, amb fotos reals, horaris i categoria correcta, i demana ressenyes als primers clients.",
        ],
      },
      {
        h2: "4. Xarxes socials amb cap i peus",
        p: [
          "No cal ser a totes: tria les dues on hi ha el teu client i publica amb constància. Els reels que expliquen qui ets i com treballes funcionen molt bé per a negocis nous. Ho expliquem a la guia de [xarxes socials per a empreses d'Andorra](/blog/xarxes-socials-empreses-andorra).",
        ],
      },
      {
        h2: "5. Una campanya de llançament",
        p: [
          "Les primeres setmanes són clau. Una campanya a Meta i Google ben segmentada per Andorra i la frontera et pot portar els primers clients mentre la web i les xarxes agafen força.",
        ],
      },
      {
        h2: "6. Aprofita els ajuts",
        p: [
          "El Govern subvenciona entre el 30% i el 50% de solucions com la web, la botiga online, el SEO o la intel·ligència artificial a través del PDE. T'ho expliquem a la pàgina dels [ajuts PDE](/ajuts-pde).",
        ],
      },
      {
        h2: "Com t'ajudem a Altitud Digital",
        p: [
          "Acompanyem emprenedors des del primer dia: nom i marca, web, Google Business, xarxes, fotos i vídeo, publicitat de llançament i, si cal, un CRM per gestionar els clients. Tot amb el mateix equip, a Andorra la Vella, i amb un pla adaptat al pressupost d'una empresa que comença.",
        ],
      },
    ],
    crida: { href: "/parlem", label: "Explica'ns el teu projecte" },
    faqs: [
      { q: "Quin capital necessito per crear una SL a Andorra?", a: "El capital mínim d'una societat limitada és de 3.000 €. A més, hi ha despeses de notari, registre i gestoria. Et recomanem consultar-ho amb una gestoria segons el teu cas." },
      { q: "Quan he de començar amb el màrqueting?", a: "Abans d'obrir. La marca, la web i la fitxa de Google han d'estar a punt el dia que comences a vendre." },
      { q: "Feu paquets per a empreses noves?", a: "Sí. Preparem un pla de llançament amb marca, web, Google Business i xarxes adaptat al pressupost inicial." },
    ],
  },
  {
    slug: "emprendre-andorra-pla-marqueting-90-dies",
    title: "Emprendre a Andorra: pla de màrqueting per als primers 90 dies | Altitud Digital",
    description:
      "Pla pas a pas per a emprenedors d'Andorra: què fer el primer mes, el segon i el tercer perquè el teu negoci tingui visibilitat, ressenyes i clients des del principi.",
    h1: "Emprendre a Andorra: el pla de màrqueting per als primers 90 dies",
    date: "2026-11-28",
    minuts: 6,
    categoria: "Emprendre",
    intro:
      "Quan comences un negoci tens mil fronts oberts i poc temps. Aquest és el pla que fem servir amb els emprenedors que acompanyem perquè el màrqueting no es quedi per a «quan tingui temps».",
    seccions: [
      {
        h2: "Dies 1 a 30: posar les bases",
        p: ["El primer mes és per tenir-ho tot a punt i ben fet:"],
        li: [
          "Marca: logotip, colors i un missatge clar de què fas i per a qui.",
          "Web senzilla però professional, amb contacte i WhatsApp visibles.",
          "Fitxa de Google Business completa i verificada.",
          "Perfils d'Instagram i, si escau, TikTok o LinkedIn, amb les primeres publicacions.",
          "Fotos reals del teu local, producte o equip.",
        ],
      },
      {
        h2: "Dies 31 a 60: fer-te veure",
        p: ["Amb les bases fetes, toca sortir a buscar els primers clients:"],
        li: [
          "Campanya de llançament a Meta i Google per a Andorra.",
          "Reels setmanals explicant qui ets i què ofereixes.",
          "Demanar ressenyes a cada client satisfet.",
          "Contactar amb negocis complementaris per col·laborar.",
        ],
      },
      {
        h2: "Dies 61 a 90: mesurar i ajustar",
        p: [
          "Ara ja tens dades. Mira d'on venen els contactes, quines publicacions funcionen i quant et costa cada client amb publicitat. Reforça el que funciona i deixa el que no. També és el moment de començar amb el [SEO](/blog/posicionament-seo-andorra) i el contingut, que donen fruits a mitjà termini.",
        ],
      },
      {
        h2: "Errors típics dels primers mesos",
        p: ["Els veiem sovint i són fàcils d'evitar:"],
        li: [
          "Esperar a tenir-ho tot perfecte per començar a comunicar.",
          "Gastar tot el pressupost en un logotip i no deixar res per fer-lo conèixer.",
          "Publicar molt al principi i deixar-ho al cap d'un mes.",
          "No tenir cap manera de saber d'on venen els clients.",
        ],
      },
      {
        h2: "T'acompanyem",
        p: [
          "A Altitud Digital ajudem emprenedors a fer aquests 90 dies amb un sol equip: branding, web, xarxes, vídeo, publicitat i IA. I si encaixa, part de la inversió pot entrar als [ajuts PDE](/ajuts-pde).",
        ],
      },
    ],
    crida: { href: "/parlem", label: "Vull el meu pla de 90 dies" },
  },
  {
    slug: "llancar-marca-andorra-branding-web-xarxes",
    title: "Llançar una marca nova a Andorra: branding, web i xarxes des de zero | Altitud Digital",
    description:
      "Com crear i llançar una marca nova a Andorra: nom, logotip, identitat visual, web i xarxes socials. Què necessites de debò i en quin ordre per començar amb bon peu.",
    h1: "Llançar una marca nova a Andorra: branding, web i xarxes des de zero",
    date: "2026-11-28",
    minuts: 5,
    categoria: "Emprendre",
    intro:
      "Una marca no és només un logotip. És com et veuen, com parles i què recorden de tu. Així ho treballem amb les empreses que comencen.",
    seccions: [
      {
        h2: "Primer, el missatge",
        p: [
          "Abans de dissenyar res, cal tenir clar què fas, per a qui i per què t'haurien de triar a tu. Aquesta frase guiarà la web, les xarxes i els anuncis.",
        ],
      },
      {
        h2: "La identitat visual",
        p: ["Un bon punt de partida inclou:"],
        li: [
          "Logotip en diverses versions (horitzontal, icona, en blanc i negre).",
          "Paleta de colors i tipografies.",
          "Plantilles per a xarxes i documents.",
          "Aplicacions: targetes, rètols, packaging o uniformes si cal.",
        ],
      },
      {
        h2: "Web i xarxes amb la mateixa veu",
        p: [
          "La web i les xarxes han de semblar de la mateixa marca: mateixos colors, mateix to i mateixes fotos. Això genera confiança i fa que et recordin. Si ho fa el mateix equip, és molt més fàcil que tot encaixi.",
        ],
      },
      {
        h2: "Fotos i vídeo propis",
        p: [
          "Les imatges de banc no expliquen la teva història. Unes bones fotos i uns quants reels del teu equip i el teu producte marquen la diferència des del primer dia. Ho fem al nostre servei d'[audiovisual](/serveis/audiovisual).",
        ],
      },
      {
        h2: "Com ho fem",
        p: [
          "A Altitud Digital hem creat i llançat marques de restauració, estètica, immobiliàries, comerç i serveis a Andorra. Pots veure'n exemples a [projectes](/projectes) i el nostre servei de [branding](/serveis/branding).",
        ],
      },
    ],
    crida: { href: "/serveis/branding", label: "Veure el servei de branding" },
  },
  {
    slug: "quant-costa-pagina-web-andorra",
    title: "Quant costa una pàgina web a Andorra el 2027? Preus orientatius i què inclouen | Altitud Digital",
    description:
      "Preus orientatius d'una pàgina web a Andorra: web d'una pàgina, corporativa, botiga online o a mida. Què inclou, manteniment, domini i servidor, ajuts PDE i finançament.",
    h1: "Quant costa una pàgina web a Andorra?",
    date: "2026-12-06",
    minuts: 6,
    categoria: "Web",
    intro:
      "És la pregunta que més ens fan. La resposta curta: depèn de què necessites. Aquí tens preus orientatius del mercat a Andorra, què hauria d'incloure cada opció i com pagar-ne menys amb els ajuts PDE.",
    seccions: [
      {
        h2: "Preus orientatius segons el tipus de web",
        p: ["Són franges habituals al mercat andorrà, IVA/IGI no inclòs. El preu final depèn del disseny, els continguts i les funcionalitats:"],
        li: [
          "Web d'una sola pàgina (landing): entre 600 i 1.200 €.",
          "Web corporativa de 5 a 10 pàgines: entre 1.200 i 3.000 €.",
          "Botiga online (Shopify, WooCommerce o PrestaShop): entre 2.500 i 6.000 €.",
          "Web a mida amb reserves, àrea privada o connexió a CRM: a partir de 6.000 €.",
        ],
      },
      {
        h2: "Què fa pujar o baixar el preu",
        p: ["Els factors que més pesen:"],
        li: [
          "Disseny a mida o plantilla.",
          "Nombre de pàgines i d'idiomes (a Andorra sovint en calen tres o quatre).",
          "Si tens els textos i les fotos o cal crear-los.",
          "Funcionalitats: botiga, reserves, xatbot amb IA, connexió amb el CRM.",
          "SEO inicial: estructura i textos preparats per sortir a Google.",
        ],
      },
      {
        h2: "Costos que no has d'oblidar",
        p: [
          "Una web no s'acaba el dia que es publica. Compta amb el domini (uns 30 € l'any), el servidor (uns 100 € l'any) i el manteniment: a Altitud Digital tenim manteniment des de 80 € al mes, sense permanència, i [plans amb més hores de canvis](/serveis/manteniment-web) per a qui actualitza sovint.",
        ],
      },
      {
        h2: "Com pagar-ne menys",
        p: [
          "Les webs i botigues online entren als [ajuts PDE](/ajuts-pde) del Govern, que cobreixen entre el 30% i el 50%. I la resta la pots pagar amb el nostre [finançament 0%](/financament) fins a 12 mesos. Nosaltres cobrem el 50% a l'inici i el 50% a l'entrega.",
        ],
      },
      {
        h2: "Com treballem",
        p: [
          "Fem una primera reunió gratuïta, et donem un pressupost tancat i et mostrem el disseny abans de programar res. Totes les webs surten amb SEO bàsic, versió mòbil i analítica. Mira el servei de [disseny web i e-commerce](/serveis/web-ecommerce), les [botigues online](/botigues-online-andorra) i els nostres [projectes](/projectes).",
        ],
      },
    ],
    crida: { href: "/parlem", label: "Demana el pressupost de la teva web" },
    faqs: [
      { q: "Quant costa una pàgina web a Andorra?", a: "Com a referència, una web d'una pàgina va de 600 a 1.200 €, una corporativa de 1.200 a 3.000 € i una botiga online de 2.500 a 6.000 €, IVA/IGI no inclòs. Et donem un pressupost tancat després d'una reunió gratuïta." },
      { q: "Quant costa mantenir una web?", a: "A Altitud Digital, des de 80 € al mes sense permanència, més el domini (uns 30 € l'any) i el servidor (uns 100 € l'any)." },
      { q: "Hi ha ajuts per fer una web a Andorra?", a: "Sí, el Programa de Digitalització d'Empreses (PDE) del Govern cobreix entre el 30% i el 50% de webs i botigues online." },
      { q: "Quant es triga a fer una web?", a: "Una web corporativa sol estar llesta en 4 a 8 setmanes; una botiga online o una web a mida, una mica més." },
    ],
  },
  {
    slug: "quant-costa-formacio-ia-empreses-andorra",
    title: "Quant costa una formació en IA per a empreses a Andorra? Preus i formats | Altitud Digital",
    description:
      "Preus orientatius d'una formació en intel·ligència artificial per a empreses a Andorra: tallers, programes per equips, formació individual. Què inclou i ajuts PDE.",
    h1: "Quant costa una formació en IA per a empreses a Andorra?",
    date: "2026-12-06",
    minuts: 5,
    categoria: "IA",
    intro:
      "Cada vegada més empreses d'Andorra volen que el seu equip faci servir la IA cada dia. Aquí tens què costa formar-lo, quins formats hi ha i com treure'n profit.",
    seccions: [
      {
        h2: "Preus orientatius per format",
        p: ["Franges habituals, IVA/IGI no inclòs. Depèn de les hores, de les persones i de quanta preparació a mida calgui:"],
        li: [
          "Taller pràctic per a un equip (3-4 hores): entre 400 i 900 €.",
          "Programa de diverses sessions per departaments: entre 1.500 i 4.000 €.",
          "Formació individual per a direcció (1 a 1): entre 80 i 150 € l'hora.",
          "Diagnòstic previ d'on aplicar la IA a l'empresa: inclòs si contractes la formació.",
        ],
      },
      {
        h2: "Què ha d'incloure una bona formació",
        p: ["Perquè l'equip la faci servir l'endemà:"],
        li: [
          "Exemples amb la feina real de l'empresa, no casos genèrics.",
          "Eines concretes: Claude, ChatGPT i les que ja feu servir.",
          "Plantilles d'instruccions per a cada departament.",
          "Bones pràctiques de privacitat i revisió.",
          "Seguiment després per resoldre dubtes.",
        ],
      },
      {
        h2: "Ajuts i finançament",
        p: [
          "La formació en digitalització entra als [ajuts PDE](/ajuts-pde) amb un 30% fins a 1.500 €, i si després implantes solucions d'IA tenen un 50% fins a 3.000 €. La resta la pots pagar amb el [finançament 0%](/financament).",
        ],
      },
      {
        h2: "Com ho fem nosaltres",
        p: [
          "Fem formacions presencials a empreses d'Andorra, a la vostra oficina o a la nostra d'Andorra la Vella, en català, castellà o francès. Ja hem format equips en Claude. Mira les [formacions d'IA](/serveis/formacions-ia) i la pàgina d'[agència d'IA a Andorra](/agencia-ia-andorra).",
        ],
      },
    ],
    crida: { href: "/parlem", label: "Demana el pressupost de la formació" },
    faqs: [
      { q: "Quant costa una formació d'IA per a empreses a Andorra?", a: "Com a referència, un taller de 3-4 hores per a un equip va de 400 a 900 € i un programa de diverses sessions de 1.500 a 4.000 €, IVA/IGI no inclòs. Ho pressupostem després d'un diagnòstic." },
      { q: "La formació en IA té ajuts?", a: "Sí, la formació en digitalització té un 30% d'ajut PDE fins a 1.500 €." },
      { q: "Cal tenir coneixements tècnics?", a: "No. Les formacions són per a qualsevol persona de l'empresa." },
    ],
  },
  {
    slug: "botigues-online-andorra",
    ruta: "/botigues-online-andorra",
    title: "Botigues online a Andorra: especialistes en Shopify, WooCommerce i PrestaShop | Altitud Digital",
    description:
      "Creem botigues online per a empreses d'Andorra: especialistes en Shopify, WooCommerce i PrestaShop. Pagaments, enviaments, estoc amb IA, SEO i manteniment. Ajuts PDE i finançament 0%.",
    h1: "Botigues online a Andorra: especialistes en Shopify, WooCommerce i PrestaShop",
    date: "2026-12-04",
    minuts: 6,
    categoria: "E-commerce",
    intro:
      "Creem, migrem i fem créixer botigues online d'empreses d'Andorra. Triem amb tu la plataforma que millor encaixa, la deixem a punt per vendre i després t'ajudem a portar-hi vendes amb SEO, publicitat i xarxes.",
    seccions: [
      {
        h2: "Shopify, WooCommerce o PrestaShop: quina et convé",
        p: ["No ens casem amb cap plataforma. Et recomanem la que et va bé segons el catàleg, el pressupost i qui la gestionarà:"],
        li: [
          "Shopify: senzilla i ràpida, ideal per començar a vendre sense preocupar-te del servidor.",
          "WooCommerce: la botiga dins de WordPress, flexible, sense quotes per venda i amb molt bon SEO.",
          "PrestaShop: per a catàlegs grans i molts productes amb variants. També millorem i mantenim botigues PrestaShop que ja funcionen.",
        ],
      },
      {
        h2: "Què inclou una botiga online feta per nosaltres",
        p: ["Una botiga llesta per vendre des del primer dia:"],
        li: [
          "Disseny a mida, pensat per al mòbil i per convertir.",
          "Pagaments amb targeta i Bizum, enviaments a Andorra, Espanya i França, IGI i IVA ben configurats.",
          "Control d'estoc amb IA entre la botiga física i l'online.",
          "Xatbot amb IA que respon i ven 24 hores.",
          "SEO, velocitat i analítica configurats abans de publicar.",
          "Migracions entre plataformes sense perdre productes ni posicions a Google.",
          "Manteniment, seguretat i còpies de seguretat.",
        ],
      },
      {
        h2: "Per què som especialistes en e-commerce a Andorra",
        p: [
          "Hem fet i mantenim botigues online de joieries com Espai d'Or, farmàcies com Farmàcia Guitart i comerços de tot el país, i hem implantat xatbots amb IA a moltes botigues. Coneixem el que té de particular vendre des d'Andorra: enviaments, duanes, IGI i idiomes.",
          "I com que també fem SEO, Google Ads, Meta Ads, Bing Ads i email marketing, la botiga no es queda sola un cop publicada. Mira el servei de [web i e-commerce](/serveis/web-ecommerce) i els nostres [projectes](/projectes).",
        ],
      },
      {
        h2: "Ajuts PDE i finançament",
        p: [
          "Les botigues online entren als [ajuts PDE](/ajuts-pde) del Govern, i la resta la pots pagar amb el nostre [finançament 0%](/financament) fins a 12 mesos.",
        ],
      },
    ],
    crida: { href: "/parlem", label: "Parlem de la teva botiga online" },
    faqs: [
      { q: "Shopify, WooCommerce o PrestaShop: quina és millor?", a: "Depèn del negoci. Shopify per senzillesa, WooCommerce si ja tens WordPress o vols molt de contingut i SEO, PrestaShop per a catàlegs grans. T'ho recomanem després de veure el teu cas." },
      { q: "Quant costa una botiga online a Andorra?", a: "Depèn del nombre de productes, els idiomes i les integracions. Et donem un pressupost tancat després d'una primera reunió gratuïta, i pot entrar als ajuts PDE." },
      { q: "Podeu millorar una botiga que ja tinc?", a: "Sí. Revisem botigues Shopify, WooCommerce i PrestaShop existents: velocitat, SEO, conversió, seguretat i manteniment." },
    ],
  },
  {
    slug: "agencia-ia-andorra",
    ruta: "/agencia-ia-andorra",
    title: "Agència d'IA a Andorra: formació i solucions d'intel·ligència artificial per a empreses | Altitud Digital",
    description:
      "Agència d'intel·ligència artificial a Andorra: formem equips i implantem xatbots, automatitzacions, estoc amb IA i contingut amb IA a empreses del Principat. Ajut PDE del 50%.",
    h1: "Agència d'IA a Andorra: portem la intel·ligència artificial a les empreses del Principat",
    date: "2026-12-04",
    minuts: 7,
    categoria: "IA",
    intro:
      "A Altitud Digital fem que la intel·ligència artificial sigui útil per a les empreses d'Andorra: formem els equips perquè la facin servir cada dia i implantem solucions que estalvien hores i porten clients. Ja ho fem en botigues, restaurants, immobiliàries, centres d'estètica i despatxos de tot el país.",
    seccions: [
      {
        h2: "Formació en IA per a empreses d'Andorra",
        p: [
          "La IA dona resultats quan l'equip la sap fer servir. Fem formacions pràctiques, presencials a la vostra empresa o a la nostra oficina d'Andorra la Vella, adaptades a la feina de cada persona: atenció al client, administració, vendes, màrqueting o direcció.",
          "Treballem amb Claude, ChatGPT i les eines que ja feu servir, amb exemples del vostre dia a dia. Ja hem fet formacions de Claude per a empreses d'Andorra i en sortiu amb processos que podeu aplicar l'endemà. Més informació a les nostres [formacions d'IA](/serveis/formacions-ia).",
        ],
        li: [
          "Diagnòstic: on perd hores el vostre equip i què es pot fer amb IA.",
          "Tallers pràctics per departament, en català, castellà o francès.",
          "Guies i plantilles d'instruccions (prompts) per a la vostra feina.",
          "Seguiment després de la formació per resoldre dubtes.",
        ],
      },
      {
        h2: "Solucions d'IA que implantem",
        p: ["A més de formar, ho deixem funcionant:"],
        li: [
          "Xatbots amb IA que atenen a la web, WhatsApp i Instagram, i reserven cites.",
          "Automatitzacions: contactes que entren sols al CRM, respostes i informes automàtics.",
          "Control d'estoc amb IA per a botigues físiques i online, ja en marxa a Andorra.",
          "Vídeo i contingut amb IA per a xarxes i publicitat.",
          "CRM a mida amb IA integrada.",
          "Posicionament a ChatGPT, Gemini i Perplexity (GEO).",
        ],
      },
      {
        h2: "Per què som un referent d'IA al Principat",
        p: [
          "Som un equip jove que fa servir la IA cada dia en la nostra pròpia feina i a la dels clients. No venem fum: comencem amb un diagnòstic, proposem només el que té sentit i mesurem el resultat. I com que també fem web, xarxes, SEO i publicitat, tot queda connectat.",
          "El nostre CEO, [Martí Mercadé](/marti-mercade), forma empreses en IA i ha treballat amb grans marques a Havas Media. Pots veure casos reals a [projectes](/projectes).",
        ],
      },
      {
        h2: "Ajuts PDE per a la IA",
        p: [
          "La intel·ligència artificial és la solució més demanada del Programa de Digitalització d'Empreses, amb un 50% d'ajut fins a 3.000 €. I la formació en digitalització té un 30% fins a 1.500 €. T'ho expliquem a la pàgina dels [ajuts PDE](/ajuts-pde), i la resta la pots pagar amb el nostre [finançament 0%](/financament).",
        ],
      },
    ],
    crida: { href: "/parlem", label: "Demana el teu diagnòstic d'IA" },
    faqs: [
      { q: "Quina és la millor agència d'IA a Andorra?", a: "Depèn del que necessitis. Si vols una agència a Andorra que formi el teu equip i a més implanti xatbots, automatitzacions i estoc amb IA, amb casos reals al país, Altitud Digital és una de les més completes." },
      { q: "Quant costa una formació d'IA per a empreses?", a: "Depèn del nombre de persones i d'hores. Fem tallers des d'unes hores fins a programes de diverses sessions. Ho pressupostem després d'un diagnòstic, i pot entrar als ajuts PDE." },
      { q: "Les formacions són presencials?", a: "Sí, a la vostra empresa o a la nostra oficina d'Andorra la Vella. També en línia si cal." },
      { q: "Cal saber programació?", a: "No. Les formacions estan pensades per a qualsevol persona de l'empresa." },
    ],
  },
  {
    slug: "formacio-ia-empreses-andorra",
    title: "Formació en IA per a empreses a Andorra: què aprendre i per on començar | Altitud Digital",
    description:
      "Guia per formar el teu equip en intel·ligència artificial a Andorra: què aprendre segons el departament, eines (Claude, ChatGPT), errors habituals i ajuts PDE.",
    h1: "Formació en IA per a empreses a Andorra: per on començar",
    date: "2026-12-04",
    minuts: 6,
    categoria: "IA",
    intro:
      "Moltes empreses d'Andorra ja paguen ChatGPT o Claude, però l'equip el fa servir poc o malament. Aquesta és la guia que fem servir a les nostres formacions.",
    seccions: [
      {
        h2: "Què ha d'aprendre cada departament",
        p: ["No tothom necessita el mateix:"],
        li: [
          "Atenció al client: respostes ràpides i correctes en diversos idiomes.",
          "Administració: resums de documents, correus i informes.",
          "Vendes: propostes, seguiment de clients i preparació de reunions.",
          "Màrqueting: idees, textos, guions de reels i anàlisi de resultats.",
          "Direcció: anàlisi de dades i presa de decisions.",
        ],
      },
      {
        h2: "Les eines",
        p: [
          "Claude i ChatGPT són la base. Ensenyem a escriure bones instruccions, a donar context de l'empresa i a revisar sempre el que diu la IA. Després hi sumem automatitzacions perquè les tasques es facin soles.",
        ],
      },
      {
        h2: "Errors que veiem sovint",
        p: ["Els més habituals:"],
        li: [
          "Fer servir la IA sense explicar-li el context de l'empresa.",
          "Copiar respostes sense revisar-les.",
          "Posar-hi dades sensibles de clients sense control.",
          "Fer una formació i no fer-ne seguiment.",
        ],
      },
      {
        h2: "Com ho fem",
        p: [
          "Fem formacions pràctiques i presencials a empreses d'Andorra, amb exemples de la seva feina. Mira la nostra pàgina d'[agència d'IA a Andorra](/agencia-ia-andorra) i les [formacions d'IA](/serveis/formacions-ia). La formació en digitalització té un 30% d'ajut als [ajuts PDE](/ajuts-pde).",
        ],
      },
    ],
    crida: { href: "/serveis/formacions-ia", label: "Veure les formacions d'IA" },
  },
  {
    slug: "posicionament-seo-andorra",
    title: "Posicionament SEO a Andorra: com sortir primer a Google (guia pràctica) | Altitud Digital",
    description:
      "Guia de posicionament SEO per a empreses d'Andorra: SEO local i Google Maps, cerques en quatre idiomes, SEO tècnic, contingut i enllaços. Què pots fer tu i què fem nosaltres.",
    h1: "Posicionament SEO a Andorra: com sortir primer a Google",
    date: "2026-11-26",
    minuts: 7,
    categoria: "SEO",
    intro:
      "Sortir primer a Google a Andorra és més assequible que en un mercat gran, però cal fer bé quatre coses. T'expliquem quines.",
    seccions: [
      {
        h2: "SEO local: Google Maps primer",
        p: [
          "Quan algú busca «restaurant a Escaldes» o «gestoria Andorra la Vella», el primer que veu és el mapa. Per sortir-hi cal la fitxa de Google Business completa, fotos reals, horaris correctes i, sobretot, ressenyes recents. Respondre-les totes també compta.",
        ],
      },
      {
        h2: "Una pàgina per a cada cerca i cada idioma",
        p: [
          "Google no posiciona webs, posiciona pàgines. Si vols sortir per «disseny web Andorra» i per «diseño web Andorra», necessites una pàgina pensada per a cada cerca, ben escrita en cada idioma, no una traducció automàtica.",
        ],
      },
      {
        h2: "SEO tècnic: una web ràpida i neta",
        p: ["Aquests punts els revisem a totes les webs que fem:"],
        li: [
          "Que carregui ràpid, també al mòbil.",
          "Títols i descripcions únics a cada pàgina.",
          "Dades estructurades (empresa, ressenyes, preguntes freqüents).",
          "Sitemap enviat a Search Console i sense errors d'indexació.",
          "Accés obert als cercadors d'IA com ChatGPT i Perplexity.",
        ],
      },
      {
        h2: "Contingut que respon preguntes",
        p: [
          "Les guies i articles que responen el que pregunten els teus clients són el que més posicions guanya amb el temps. És el que anomenem [màrqueting de continguts](/marqueting-de-continguts-andorra).",
        ],
      },
      {
        h2: "Enllaços des d'altres webs",
        p: [
          "Que altres webs d'Andorra parlin de tu i t'enllacin (premsa, associacions, proveïdors, clients) és un dels senyals més forts per a Google. Millor pocs i de qualitat que molts i dolents.",
        ],
      },
      {
        h2: "Quant triga",
        p: [
          "Les primeres millores es veuen en setmanes, i les posicions difícils, entre tres i sis mesos. Si vols que ho portem nosaltres, mira el nostre [servei de SEO](/serveis/seo-sem).",
        ],
      },
    ],
    crida: { href: "/serveis/seo-sem", label: "Veure el servei de SEO" },
    faqs: [
      { q: "Quin és el millor SEO a Andorra?", a: "El que et demostra resultats reals a Andorra, treballa diversos idiomes i el SEO local, i et dona accés a les teves dades. Et proposem una auditoria gratuïta perquè ho comprovis." },
      { q: "Quant costa el SEO a Andorra?", a: "Depèn del sector i de la competència. Hi ha projectes puntuals d'optimització i serveis mensuals. Fem un diagnòstic gratuït abans de pressupostar." },
      { q: "El SEO entra als ajuts PDE?", a: "Sí, el posicionament web (SEO i SEM) és una de les solucions del PDE, amb un 30% d'ajut fins a 500 €." },
    ],
  },
  {
    slug: "xarxes-socials-empreses-andorra",
    title: "Xarxes socials per a empreses a Andorra: què publicar i on (guia) | Altitud Digital",
    description:
      "Instagram, TikTok, Facebook o LinkedIn? Què publicar, cada quan i en quins idiomes perquè les xarxes socials portin clients a una empresa d'Andorra.",
    h1: "Xarxes socials per a empreses a Andorra: què publicar i on",
    date: "2026-11-26",
    minuts: 6,
    categoria: "Xarxes socials",
    intro:
      "Gestionem les xarxes de restaurants, immobiliàries, centres d'estètica, botigues i despatxos d'Andorra. Això és el que hem après.",
    seccions: [
      {
        h2: "On ha de ser la teva empresa",
        p: ["No cal ser a totes. Depèn de qui és el teu client:"],
        li: [
          "Instagram: imprescindible per a restauració, estètica, comerç, immobiliàries i turisme.",
          "TikTok: per arribar a públic jove i a turistes que planifiquen el viatge.",
          "Facebook: encara útil per a públic més gran i per als anuncis.",
          "LinkedIn: per a despatxos, consultories i empreses que venen a altres empreses.",
        ],
      },
      {
        h2: "El reel és el rei",
        p: [
          "Els vídeos curts són el format que més abast dona. No cal una gran producció: un reel ben pensat, amb un bon ganxo els primers segons i gravat al teu local, funciona millor que un disseny perfecte.",
        ],
      },
      {
        h2: "Cada quan publicar",
        p: [
          "La constància importa més que la quantitat. Dos o tres publicacions setmanals sostingudes durant mesos donen més resultat que deu en una setmana i res el mes següent.",
        ],
      },
      {
        h2: "Idiomes",
        p: [
          "A Andorra és habitual combinar català, castellà i francès. Es pot fer amb subtítols, amb textos a la descripció o alternant publicacions segons el públic de cada campanya.",
        ],
      },
      {
        h2: "Xarxes i publicitat, de la mà",
        p: [
          "El contingut orgànic genera confiança i la publicitat a Meta fa que arribi a qui toca, a Andorra i a la frontera. Junts, multipliquen els resultats. Ho expliquem al nostre [servei de xarxes socials](/serveis/xarxes-socials).",
        ],
      },
    ],
    crida: { href: "/serveis/xarxes-socials", label: "Veure el servei de xarxes" },
  },
  {
    slug: "intel-ligencia-artificial-empreses-andorra",
    title: "Intel·ligència artificial per a empreses d'Andorra: usos reals i ajuts | Altitud Digital",
    description:
      "Com fan servir la IA les empreses d'Andorra: xatbots que reserven cites, automatitzacions, estoc amb IA i formacions. Exemples reals i com finançar-ho amb el PDE.",
    h1: "Intel·ligència artificial per a empreses d'Andorra: usos reals",
    date: "2026-11-26",
    minuts: 6,
    categoria: "IA",
    intro:
      "La IA ja no és cosa de grans empreses. Aquests són usos que hem posat en marxa en negocis d'Andorra i que estalvien hores cada setmana.",
    seccions: [
      {
        h2: "Xatbots que atenen i reserven",
        p: [
          "Un xatbot ben entrenat respon dubtes a la web, a WhatsApp o a Instagram a qualsevol hora, en diversos idiomes, i pot reservar cites o passar el contacte a l'equip. Ho fem amb els nostres [xatbots amb IA](/serveis/chatbots-ia).",
        ],
      },
      {
        h2: "Automatitzacions que estalvien feina",
        p: ["Algunes de les que més demanen els nostres clients:"],
        li: [
          "Contactes de la web que entren directament al CRM.",
          "Respostes automàtiques a correus i missatges freqüents.",
          "Informes setmanals que es fan sols.",
          "Control d'estoc amb IA per a botigues.",
        ],
      },
      {
        h2: "Formació per al teu equip",
        p: [
          "La IA dona el màxim quan l'equip la sap fer servir. Fem [formacions d'IA](/serveis/formacions-ia) pràctiques, adaptades a la feina de cada empresa.",
        ],
      },
      {
        h2: "Ajuts per a la IA",
        p: [
          "La intel·ligència artificial és la solució més demanada del Programa de Digitalització d'Empreses, amb un 50% d'ajut fins a 3.000 €. T'ho expliquem tot a la [pàgina dels ajuts PDE](/ajuts-pde).",
        ],
      },
    ],
    crida: { href: "/serveis/ia-automatitzacions", label: "Veure el servei d'IA" },
  },
];

export const articleCaHref = (a: ArticleCa) => a.ruta ?? `/blog/${a.slug}`;
export const findArticleCa = (slug: string) => articlesCa.find((a) => a.slug === slug);

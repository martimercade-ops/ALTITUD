import type { SectorId } from "@/data/mocks/pde";
import { SECTOR_ES, SECTORS_CA, SECTORS_ES_BASE } from "@/i18n/config";

/** Pàgines per sector. Cada sector té textos propis (no plantilles) en català i castellà. */
export type SectorLang = "ca" | "es";

export interface SectorText {
  /** Nom al menú i als enllaços */
  nom: string;
  /** Com l'anomenem dins d'una frase: «Parlem del teu …» */
  curt: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Exemples de cerques que fa el client final */
  cerques: string[];
  reptesH: string;
  reptes: [string, string][];
  feinaH: string;
  /** [slug del servei, títol, text] */
  feina: [string, string, string][];
  /** [slug del projecte, què hi vam fer] */
  projectes: [string, string][];
  faqs: [string, string][];
}

export interface Sector {
  /** Slug català */
  slug: string;
  pde?: SectorId;
  imatge: string;
  /** Enquadrament de la imatge a l'índex */
  pos?: string;
  /** Reels del portfolio (slug) fets per a clients del sector */
  reels: string[];
  /** Sectors que no poden demanar l'ajut PDE a empreses */
  sensePde?: boolean;
  text: Record<SectorLang, SectorText>;
}

const P = "/assets/altitud/projectes";
const R = "/assets/altitud/reels";

export const sectors: Sector[] = [
  {
    slug: "marqueting-restaurants-andorra",
    reels: ["la-llotja", "maison-carne", "el-rollo", "munchies", "the-fucking-cheesecake"],
    pde: "restaurant",
    imatge: `${P}/arrosseria.jpg`,
    text: {
      ca: {
        nom: "Restaurants i hostaleria",
        curt: "restaurant",
        title: "Màrqueting per a restaurants a Andorra: web, reserves i xarxes | Altitud Digital",
        description: "Agència de màrqueting per a restaurants i hostaleria d'Andorra: web amb carta i reserves, Google Maps, fotografia de plats i reels. Hem treballat amb L'Arrosseria, La Llotja i La Rostisseria.",
        h1: "Màrqueting per a restaurants a Andorra.",
        intro: "Qui busca on sopar decideix en un parell de minuts, sovint des del mòbil i ja al carrer. Fem que et trobi, que la carta li vingui de gust i que pugui reservar sense trucar.",
        cerques: ["restaurant andorra la vella", "on menjar arròs a andorra", "restaurante con terraza andorra", "restaurant andorre", "sopar a escaldes"],
        reptesH: "El que passa entre que tenen gana i entren per la porta",
        reptes: [
          ["Google Maps va davant de la web", "Fotos antigues, un horari equivocat o ressenyes sense resposta fan que triïn el del costat abans de veure la teva carta."],
          ["La carta en PDF no es llegeix al mòbil", "S'ha d'ampliar amb els dits, no surt a Google i no es tradueix. Una carta feta com a pàgina web sí."],
          ["Parles amb gent de tres o quatre idiomes", "Veïns, esquiadors i gent que puja a passar el dia. Si la carta només és en un idioma, una part marxa."],
        ],
        feinaH: "Què fem per a restaurants i hostaleria",
        feina: [
          ["web-ecommerce", "Web amb carta i reserves", "La carta és una pàgina que pots actualitzar, en els idiomes que facin falta, i amb la reserva sempre a mà."],
          ["seo-sem", "Google Maps i SEO local", "Posem la fitxa al dia, treballem les cerques del teu tipus de cuina i de la teva parròquia, i t'ajudem a respondre ressenyes."],
          ["audiovisual", "Fotografia i vídeo de plats", "Venim al local a gravar la cuina, la sala i els plats, amb la llum que toca."],
          ["xarxes-socials", "Instagram i reels", "Plats, equip i dia a dia, amb un calendari que aproves abans de publicar."],
          ["chatbots-ia", "Assistent que respon per tu", "Horaris, al·lèrgens, grups i reserves, també quan sou en ple servei."],
          ["branding", "Carta, rètol i targetes", "La mateixa imatge a la porta, a la taula i a la pantalla."],
        ],
        projectes: [
          ["arrosseria", "Web en quatre idiomes i SEO. La carta és un bany de mar que comença a la sorra i acaba als arrossos."],
          ["la-llotja", "Web, vídeo i fotografia per a un restaurant i peixateria d'Escaldes on tries el peix i te'l cuinen."],
          ["la-rostisseria", "Web, fotografia, xarxes i targetes per a la rostisseria del casc antic d'Andorra la Vella."],
        ],
        faqs: [
          ["Puc canviar jo mateix la carta i els preus?", "Sí. Et deixem la carta preparada perquè puguis canviar plats i preus, i t'ensenyem a fer-ho. Si prefereixes no tocar res, ens ho envies i ho fem nosaltres."],
          ["Podeu connectar les reserves que ja faig servir?", "Gairebé sempre. Mirem quin sistema tens i, si permet integrar-se en una web, el posem a la teva. Si no en tens cap, et recomanem el que millor et vagi."],
          ["Cada quant veniu a gravar?", "Depèn del pack. El més habitual és una sessió al mes, d'unes dues hores, d'on surt el contingut de tot el mes. Busquem una estona que no molesti el servei."],
          ["Què és més urgent, la web o Instagram?", "Si la fitxa de Google té errors, comencem per aquí, perquè és el més ràpid d'arreglar. Després, la web amb la carta. Instagram funciona millor quan tot això ja està a lloc."],
        ],
      },
      es: {
        nom: "Restaurantes y hostelería",
        curt: "restaurante",
        title: "Marketing para restaurantes en Andorra: web, reservas y redes | Altitud Digital",
        description: "Agencia de marketing para restaurantes y hostelería de Andorra: web con carta y reservas, Google Maps, fotografía de platos y reels. Hemos trabajado con L'Arrosseria, La Llotja y La Rostisseria.",
        h1: "Marketing para restaurantes en Andorra.",
        intro: "Quien busca dónde cenar decide en un par de minutos, muchas veces desde el móvil y ya en la calle. Hacemos que te encuentre, que la carta le apetezca y que pueda reservar sin llamar.",
        cerques: ["restaurante andorra la vella", "dónde comer arroz en andorra", "restaurante con terraza andorra", "restaurant andorre", "cenar en escaldes"],
        reptesH: "Lo que pasa entre que tienen hambre y entran por la puerta",
        reptes: [
          ["Google Maps va antes que la web", "Fotos antiguas, un horario equivocado o reseñas sin respuesta hacen que elijan el de al lado antes de ver tu carta."],
          ["La carta en PDF no se lee en el móvil", "Hay que ampliarla con los dedos, no sale en Google y no se traduce. Una carta hecha como página web sí."],
          ["Hablas con gente de tres o cuatro idiomas", "Vecinos, esquiadores y gente que sube a pasar el día. Si la carta está en un solo idioma, una parte se va."],
        ],
        feinaH: "Qué hacemos para restaurantes y hostelería",
        feina: [
          ["web-ecommerce", "Web con carta y reservas", "La carta es una página que puedes actualizar, en los idiomas que hagan falta, y con la reserva siempre a mano."],
          ["seo-sem", "Google Maps y SEO local", "Ponemos la ficha al día, trabajamos las búsquedas de tu tipo de cocina y de tu parroquia, y te ayudamos a responder reseñas."],
          ["audiovisual", "Fotografía y vídeo de platos", "Vamos al local a grabar la cocina, la sala y los platos, con la luz que toca."],
          ["xarxes-socials", "Instagram y reels", "Platos, equipo y día a día, con un calendario que apruebas antes de publicar."],
          ["chatbots-ia", "Asistente que responde por ti", "Horarios, alérgenos, grupos y reservas, también cuando estáis en pleno servicio."],
          ["branding", "Carta, rótulo y tarjetas", "La misma imagen en la puerta, en la mesa y en la pantalla."],
        ],
        projectes: [
          ["arrosseria", "Web en cuatro idiomas y SEO. La carta es un baño de mar que empieza en la arena y acaba en los arroces."],
          ["la-llotja", "Web, vídeo y fotografía para un restaurante y pescadería de Escaldes donde eliges el pescado y te lo cocinan."],
          ["la-rostisseria", "Web, fotografía, redes y tarjetas para el asador del casco antiguo de Andorra la Vella."],
        ],
        faqs: [
          ["¿Puedo cambiar yo mismo la carta y los precios?", "Sí. Te dejamos la carta preparada para que puedas cambiar platos y precios, y te enseñamos a hacerlo. Si prefieres no tocar nada, nos lo envías y lo hacemos nosotros."],
          ["¿Podéis conectar las reservas que ya uso?", "Casi siempre. Miramos qué sistema tienes y, si permite integrarse en una web, lo ponemos en la tuya. Si no tienes ninguno, te recomendamos el que mejor te vaya."],
          ["¿Cada cuánto venís a grabar?", "Depende del pack. Lo más habitual es una sesión al mes, de unas dos horas, de la que sale el contenido de todo el mes. Buscamos un rato que no moleste al servicio."],
          ["¿Qué es más urgente, la web o Instagram?", "Si la ficha de Google tiene errores, empezamos por ahí, porque es lo más rápido de arreglar. Después, la web con la carta. Instagram funciona mejor cuando todo eso ya está en su sitio."],
        ],
      },
    },
  },
  {
    slug: "marqueting-hotels-andorra",
    reels: ["hotel-niu"],
    pde: "hotel",
    imatge: `${P}/hotel-niu.jpg`,
    text: {
      ca: {
        nom: "Hotels i allotjaments",
        curt: "hotel",
        title: "Màrqueting per a hotels a Andorra: web, reserva directa i SEO | Altitud Digital",
        description: "Agència de màrqueting per a hotels, hostals i apartaments d'Andorra: web amb reserva directa, SEO en quatre idiomes, vídeo i campanyes de temporada. Clients: Hotel Niu i Hostel Andes.",
        h1: "Màrqueting per a hotels i allotjaments a Andorra.",
        intro: "Molts clients et descobreixen en un portal i després busquen el teu nom a Google. Aquell és el moment de convèncer-los perquè reservin directament amb tu.",
        cerques: ["hotel encamp funicamp", "hotel a peu de pistes andorra", "hôtel andorre centre", "hostel barato andorra", "family hotel andorra ski"],
        reptesH: "On es perden les reserves directes",
        reptes: [
          ["Et busquen pel nom i acaben al portal", "Si la teva web va lenta o el botó de reservar costa de trobar, tornen a la plataforma, i tu en pagues la comissió."],
          ["Hivern i estiu demanen missatges diferents", "Esquí, bici, compres o descans: una sola portada per a tot l'any es queda curta la meitat dels mesos."],
          ["El client compara en el seu idioma", "Català, castellà, francès i anglès. Una traducció automàtica es nota i resta confiança just abans de pagar."],
        ],
        feinaH: "Què fem per a hotels, hostals i apartaments",
        feina: [
          ["web-ecommerce", "Web amb reserva directa", "Habitacions, serveis i ubicació ben explicats, i el teu motor de reserves connectat i visible des de qualsevol pàgina."],
          ["seo-sem", "SEO i Google Ads per al teu nom", "Que qui et busca et trobi a tu primer, i que surtis també per zona i per tipus d'estada."],
          ["audiovisual", "Vídeo i fotografia", "Habitacions, esmorzars i entorn en dues temporades, per no vendre neu al juliol."],
          ["xarxes-socials", "Xarxes amb calendari de temporada", "Contingut pensat amb setmanes d'antelació, quan la gent planifica el viatge."],
          ["chatbots-ia", "Recepció virtual amb IA", "Respon aparcament, mascotes, horaris i accés a pistes a qualsevol hora i en l'idioma del client."],
          ["email-marketing", "Correus que fan tornar", "Una proposta a qui ja us coneix, abans que obri el portal."],
        ],
        projectes: [
          ["hotel-niu", "Web per a un hotel familiar d'Encamp, a pocs passos del Funicamp."],
          ["hostel-andes", "Web per a un alberg cèntric d'Escaldes-Engordany, pensat per a viatgers, esquiadors i temporers."],
        ],
        faqs: [
          ["Treballeu amb el motor de reserves que ja tinc?", "Sí, sempre que permeti integrar-se en una web, i la majoria ho permeten. No cal canviar de motor per renovar la pàgina."],
          ["He de deixar els portals de reserves?", "No. Els portals et donen visibilitat. L'objectiu és que qui ja et coneix, o et busca pel nom, reservi directament amb tu."],
          ["En quins idiomes feu la web?", "Català, castellà, francès i anglès. Adaptem els textos a cada idioma, també els que llegeix Google."],
          ["Quan hauríem de començar per arribar a l'hivern?", "Com més aviat millor. El SEO necessita mesos i la gent planifica l'esquí amb antelació. Si anem justos, reforcem amb anuncis mentre el posicionament creix."],
        ],
      },
      es: {
        nom: "Hoteles y alojamientos",
        curt: "hotel",
        title: "Marketing para hoteles en Andorra: web, reserva directa y SEO | Altitud Digital",
        description: "Agencia de marketing para hoteles, hostales y apartamentos de Andorra: web con reserva directa, SEO en cuatro idiomas, vídeo y campañas de temporada. Clientes: Hotel Niu y Hostel Andes.",
        h1: "Marketing para hoteles y alojamientos en Andorra.",
        intro: "Muchos clientes te descubren en un portal y después buscan tu nombre en Google. Ese es el momento de convencerlos para que reserven directamente contigo.",
        cerques: ["hotel encamp funicamp", "hotel a pie de pistas andorra", "hôtel andorre centre", "hostel barato andorra", "family hotel andorra ski"],
        reptesH: "Dónde se pierden las reservas directas",
        reptes: [
          ["Te buscan por el nombre y acaban en el portal", "Si tu web va lenta o el botón de reservar cuesta de encontrar, vuelven a la plataforma, y tú pagas la comisión."],
          ["Invierno y verano piden mensajes distintos", "Esquí, bici, compras o descanso: una sola portada para todo el año se queda corta la mitad de los meses."],
          ["El cliente compara en su idioma", "Catalán, castellano, francés e inglés. Una traducción automática se nota y resta confianza justo antes de pagar."],
        ],
        feinaH: "Qué hacemos para hoteles, hostales y apartamentos",
        feina: [
          ["web-ecommerce", "Web con reserva directa", "Habitaciones, servicios y ubicación bien explicados, y tu motor de reservas conectado y visible desde cualquier página."],
          ["seo-sem", "SEO y Google Ads para tu nombre", "Que quien te busca te encuentre a ti primero, y que salgas también por zona y por tipo de estancia."],
          ["audiovisual", "Vídeo y fotografía", "Habitaciones, desayunos y entorno en dos temporadas, para no vender nieve en julio."],
          ["xarxes-socials", "Redes con calendario de temporada", "Contenido pensado con semanas de antelación, cuando la gente planifica el viaje."],
          ["chatbots-ia", "Recepción virtual con IA", "Responde aparcamiento, mascotas, horarios y acceso a pistas a cualquier hora y en el idioma del cliente."],
          ["email-marketing", "Correos que hacen volver", "Una propuesta a quien ya os conoce, antes de que abra el portal."],
        ],
        projectes: [
          ["hotel-niu", "Web para un hotel familiar de Encamp, a pocos pasos del Funicamp."],
          ["hostel-andes", "Web para un albergue céntrico de Escaldes-Engordany, pensado para viajeros, esquiadores y temporeros."],
        ],
        faqs: [
          ["¿Trabajáis con el motor de reservas que ya tengo?", "Sí, siempre que permita integrarse en una web, y la mayoría lo permiten. No hace falta cambiar de motor para renovar la página."],
          ["¿Tengo que dejar los portales de reservas?", "No. Los portales te dan visibilidad. El objetivo es que quien ya te conoce, o te busca por el nombre, reserve directamente contigo."],
          ["¿En qué idiomas hacéis la web?", "Catalán, castellano, francés e inglés. Adaptamos los textos a cada idioma, también los que lee Google."],
          ["¿Cuándo tendríamos que empezar para llegar al invierno?", "Cuanto antes mejor. El SEO necesita meses y la gente planifica el esquí con antelación. Si vamos justos, reforzamos con anuncios mientras el posicionamiento crece."],
        ],
      },
    },
  },
  {
    slug: "marqueting-comercos-andorra",
    reels: ["galaxy-andorra", "tribeca", "ferreteria-principat", "balanzen", "farmacia-guitart"],
    pde: "comerc",
    imatge: `${P}/plexifoto.jpg`,
    text: {
      ca: {
        nom: "Comerços i botigues",
        curt: "comerç",
        title: "Màrqueting per a comerços i botigues a Andorra | Altitud Digital",
        description: "Agència de màrqueting per a comerços d'Andorra: portem gent a la botiga i vendes a la web. Google Maps, Meta Ads, reels de producte, botiga online i estoc automàtic amb IA.",
        h1: "Màrqueting per a comerços i botigues a Andorra.",
        intro: "La gent mira el producte al mòbil abans de baixar a l'avinguda. Si et troben, saben què tens i a quina hora obres, entren. Si no, compren al costat o en línia.",
        cerques: ["botiga de fotografia andorra", "comprar perfum andorra preu", "tienda deportes andorra la vella", "magasin andorre ouvert dimanche", "regal original andorra"],
        reptesH: "Què li costa vendes a un comerç d'aquí",
        reptes: [
          ["El client compara preus abans de pujar", "Qui ve de fora ja ha mirat els productes des de casa. Si el teu catàleg no surt enlloc, no entres a la llista."],
          ["Les campanyes tenen dates fixes", "Nadal, rebaixes, ponts i Black Friday. Qui prepara la campanya la mateixa setmana arriba tard i paga més car cada clic."],
          ["Dos estocs que no quadren", "Vendre a la web una cosa que s'acaba d'endur algú a la botiga fa perdre diners i un client."],
        ],
        feinaH: "Què fem per a comerços i botigues",
        feina: [
          ["seo-sem", "Google Maps i anuncis locals", "Fitxa completa, horaris de festius al dia i campanyes per a qui ja és a Andorra o hi pujarà el cap de setmana."],
          ["web-ecommerce", "Botiga online o catàleg", "Shopify, WooCommerce o PrestaShop. I si només vols que vegin què tens, un catàleg senzill."],
          ["crm-erp-a-mida", "Estoc automàtic amb IA", "Una venda a la botiga es descompta a la web, i t'avisa abans de quedar-te sense gènere."],
          ["xarxes-socials", "Reels de producte", "Novetats, comparatives i gent real de l'equip explicant el que ven."],
          ["fotografia-producte-ia", "Fotos de producte amb IA", "Imatges netes per a tot el catàleg, sense muntar un estudi cada vegada que arriba gènere."],
          ["publicitat-exterior", "Cartells i aparador", "La mateixa campanya al carrer, a la vitrina i al mòbil."],
        ],
        projectes: [
          ["plexifoto", "Web per dissenyar i comprar quadres de metacrilat amb la teva foto, impresos a Andorra."],
          ["farmacia-guitart", "Botiga en línia i una marca nova que s'aplica igual al rètol, a les bosses i a la web."],
          ["espai-dor", "Botiga online dins la web d'una perruqueria i centre d'estètica, amb assistent que reserva cites."],
        ],
        faqs: [
          ["Necessito una botiga online o en tinc prou amb un catàleg?", "Si el teu client compra gairebé sempre en persona, un catàleg amb bones fotos i el telèfon pot ser suficient per començar. Si tens clients de fora que repeteixen, val la pena vendre en línia. T'ho direm clar abans de fer cap pressupost."],
          ["Es pot unir l'estoc de la botiga i el de la web?", "Sí. Depèn del programa de caixa que facis servir. El revisem i et diem si es pot connectar directament o si cal fer una integració a mida."],
          ["Puc fer anuncis només per a gent que és a Andorra?", "Sí. Podem limitar els anuncis al país, a una parròquia o a zones properes com l'Alt Urgell i la Cerdanya, i canviar-ho segons la temporada."],
          ["Amb quant temps s'ha de preparar una campanya de Nadal?", "Nosaltres recomanem tenir-la dissenyada a l'octubre. Així hi ha temps de fotografiar el producte, provar anuncis i arribar al desembre amb el que funciona."],
        ],
      },
      es: {
        nom: "Comercios y tiendas",
        curt: "comercio",
        title: "Marketing para comercios y tiendas en Andorra | Altitud Digital",
        description: "Agencia de marketing para comercios de Andorra: llevamos gente a la tienda y ventas a la web. Google Maps, Meta Ads, reels de producto, tienda online y stock automático con IA.",
        h1: "Marketing para comercios y tiendas en Andorra.",
        intro: "La gente mira el producto en el móvil antes de bajar a la avenida. Si te encuentran, saben qué tienes y a qué hora abres, entran. Si no, compran al lado o en línea.",
        cerques: ["tienda de fotografía andorra", "comprar perfume andorra precio", "tienda deportes andorra la vella", "magasin andorre ouvert dimanche", "regalo original andorra"],
        reptesH: "Qué le cuesta ventas a un comercio de aquí",
        reptes: [
          ["El cliente compara precios antes de subir", "Quien viene de fuera ya ha mirado los productos desde casa. Si tu catálogo no sale en ningún sitio, no entras en la lista."],
          ["Las campañas tienen fechas fijas", "Navidad, rebajas, puentes y Black Friday. Quien prepara la campaña la misma semana llega tarde y paga más caro cada clic."],
          ["Dos stocks que no cuadran", "Vender en la web algo que acaba de llevarse alguien en la tienda hace perder dinero y un cliente."],
        ],
        feinaH: "Qué hacemos para comercios y tiendas",
        feina: [
          ["seo-sem", "Google Maps y anuncios locales", "Ficha completa, horarios de festivos al día y campañas para quien ya está en Andorra o subirá el fin de semana."],
          ["web-ecommerce", "Tienda online o catálogo", "Shopify, WooCommerce o PrestaShop. Y si solo quieres que vean lo que tienes, un catálogo sencillo."],
          ["crm-erp-a-mida", "Stock automático con IA", "Una venta en la tienda se descuenta en la web, y te avisa antes de quedarte sin género."],
          ["xarxes-socials", "Reels de producto", "Novedades, comparativas y gente real del equipo explicando lo que vende."],
          ["fotografia-producte-ia", "Fotos de producto con IA", "Imágenes limpias para todo el catálogo, sin montar un estudio cada vez que llega género."],
          ["publicitat-exterior", "Carteles y escaparate", "La misma campaña en la calle, en la vitrina y en el móvil."],
        ],
        projectes: [
          ["plexifoto", "Web para diseñar y comprar cuadros de metacrilato con tu foto, impresos en Andorra."],
          ["farmacia-guitart", "Tienda en línea y una marca nueva que se aplica igual en el rótulo, en las bolsas y en la web."],
          ["espai-dor", "Tienda online dentro de la web de una peluquería y centro de estética, con asistente que reserva citas."],
        ],
        faqs: [
          ["¿Necesito una tienda online o me basta con un catálogo?", "Si tu cliente compra casi siempre en persona, un catálogo con buenas fotos y el teléfono puede ser suficiente para empezar. Si tienes clientes de fuera que repiten, vale la pena vender en línea. Te lo diremos claro antes de hacer ningún presupuesto."],
          ["¿Se puede unir el stock de la tienda y el de la web?", "Sí. Depende del programa de caja que uses. Lo revisamos y te decimos si se puede conectar directamente o si hace falta una integración a medida."],
          ["¿Puedo hacer anuncios solo para gente que está en Andorra?", "Sí. Podemos limitar los anuncios al país, a una parroquia o a zonas cercanas como el Alt Urgell y la Cerdanya, y cambiarlo según la temporada."],
          ["¿Con cuánto tiempo hay que preparar una campaña de Navidad?", "Nosotros recomendamos tenerla diseñada en octubre. Así hay tiempo de fotografiar el producto, probar anuncios y llegar a diciembre con lo que funciona."],
        ],
      },
    },
  },
  {
    slug: "marqueting-cliniques-salut-andorra",
    reels: ["brainworks", "farmacia-guitart", "ara"],
    imatge: `${P}/brainworks.jpg`,
    text: {
      ca: {
        nom: "Clíniques i salut",
        curt: "centre",
        title: "Màrqueting per a clíniques i centres de salut a Andorra | Altitud Digital",
        description: "Màrqueting per a clíniques, psicòlegs, fisioterapeutes i farmàcies d'Andorra: web clara, SEO per especialitat, cita en línia i xarxes amb criteri. Clients: Brainworks, Psicosalut i Farmàcia Guitart.",
        h1: "Màrqueting per a clíniques i centres de salut a Andorra.",
        intro: "Qui busca un professional de la salut necessita confiança abans que un descompte. L'ajudem a entendre què fas, qui l'atendrà i com demanar hora.",
        cerques: ["psicòleg andorra", "fisioterapeuta escaldes", "clínica dental andorra la vella", "psychologue andorre", "nutricionista andorra"],
        reptesH: "Per què costa omplir l'agenda, encara que treballis bé",
        reptes: [
          ["El boca-orella ja no va sol", "Encara que et recomanin, la persona busca el teu nom. Si no hi troba qui ets i què tractes, dubta."],
          ["Es parla de l'especialitat i no del problema", "El pacient escriu «em fa mal l'esquena». Una web plena de termes tècnics no surt en aquella cerca."],
          ["El telèfon sona quan estàs atenent", "Les trucades perdudes són visites perdudes. Demanar hora en línia les recull."],
        ],
        feinaH: "Què fem per a professionals de la salut",
        feina: [
          ["web-ecommerce", "Web que tranquil·litza", "Equip amb nom i cara, una pàgina per tractament i un camí clar per demanar hora."],
          ["seo-sem", "SEO per tractament i parròquia", "Una pàgina ben feta per a cada motiu de consulta, escrita amb paraules de pacient i revisada per tu."],
          ["chatbots-ia", "Cita i dubtes pràctics", "L'assistent resol horaris, preus i com arribar, i deriva a una persona tot el que és clínic."],
          ["audiovisual", "Vídeo i foto de l'equip", "Veure qui t'atendrà redueix molt la distància de la primera visita."],
          ["branding", "Identitat pròpia", "Una marca que no s'assembli a la creu o al somriure de sempre."],
          ["xarxes-socials", "Divulgació amb criteri", "Contingut útil i sobri. Res no es publica sense el vistiplau del professional."],
        ],
        projectes: [
          ["brainworks-center", "Web, xarxes i identitat per a un centre d'entrenament cerebral d'Andorra."],
          ["psicosalut", "Web i fotografia corporativa per a un centre de psicologia."],
          ["farmacia-guitart", "Una G que amaga una creu de farmàcia, aplicada a rètol, bates, bosses i botiga en línia."],
        ],
        faqs: [
          ["Qui escriu els textos dels tractaments?", "Els escrivim nosaltres a partir d'una conversa amb tu i els revises abans de publicar. El criteri clínic és sempre teu."],
          ["Es pot demanar hora des de la web?", "Sí. Podem connectar la teva agenda si el programa ho permet, o posar un formulari curt que arribi directament a recepció."],
          ["Com tracteu les dades dels pacients?", "La web demana només el necessari per contactar. No recollim informació clínica per formulari ni per xat, i et deixem preparats els avisos de privacitat perquè els revisi el teu assessor."],
          ["Té sentit fer anuncis en salut?", "En alguns casos, sí, sobretot a Google, on la persona ja busca ajuda. Evitem promeses de resultats i missatges alarmistes, que a més les plataformes solen rebutjar."],
        ],
      },
      es: {
        nom: "Clínicas y salud",
        curt: "centro",
        title: "Marketing para clínicas y centros de salud en Andorra | Altitud Digital",
        description: "Marketing para clínicas, psicólogos, fisioterapeutas y farmacias de Andorra: web clara, SEO por especialidad, cita en línea y redes con criterio. Clientes: Brainworks, Psicosalut y Farmàcia Guitart.",
        h1: "Marketing para clínicas y centros de salud en Andorra.",
        intro: "Quien busca un profesional de la salud necesita confianza antes que un descuento. Le ayudamos a entender qué haces, quién le atenderá y cómo pedir hora.",
        cerques: ["psicólogo andorra", "fisioterapeuta escaldes", "clínica dental andorra la vella", "psychologue andorre", "nutricionista andorra"],
        reptesH: "Por qué cuesta llenar la agenda, aunque trabajes bien",
        reptes: [
          ["El boca a boca ya no va solo", "Aunque te recomienden, la persona busca tu nombre. Si no encuentra quién eres y qué tratas, duda."],
          ["Se habla de la especialidad y no del problema", "El paciente escribe «me duele la espalda». Una web llena de términos técnicos no sale en esa búsqueda."],
          ["El teléfono suena cuando estás atendiendo", "Las llamadas perdidas son visitas perdidas. Pedir hora en línea las recoge."],
        ],
        feinaH: "Qué hacemos para profesionales de la salud",
        feina: [
          ["web-ecommerce", "Web que tranquiliza", "Equipo con nombre y cara, una página por tratamiento y un camino claro para pedir hora."],
          ["seo-sem", "SEO por tratamiento y parroquia", "Una página bien hecha para cada motivo de consulta, escrita con palabras de paciente y revisada por ti."],
          ["chatbots-ia", "Cita y dudas prácticas", "El asistente resuelve horarios, precios y cómo llegar, y deriva a una persona todo lo que es clínico."],
          ["audiovisual", "Vídeo y foto del equipo", "Ver quién te atenderá reduce mucho la distancia de la primera visita."],
          ["branding", "Identidad propia", "Una marca que no se parezca a la cruz o a la sonrisa de siempre."],
          ["xarxes-socials", "Divulgación con criterio", "Contenido útil y sobrio. Nada se publica sin el visto bueno del profesional."],
        ],
        projectes: [
          ["brainworks-center", "Web, redes e identidad para un centro de entrenamiento cerebral de Andorra."],
          ["psicosalut", "Web y fotografía corporativa para un centro de psicología."],
          ["farmacia-guitart", "Una G que esconde una cruz de farmacia, aplicada a rótulo, batas, bolsas y tienda en línea."],
        ],
        faqs: [
          ["¿Quién escribe los textos de los tratamientos?", "Los escribimos nosotros a partir de una conversación contigo y los revisas antes de publicar. El criterio clínico es siempre tuyo."],
          ["¿Se puede pedir hora desde la web?", "Sí. Podemos conectar tu agenda si el programa lo permite, o poner un formulario corto que llegue directamente a recepción."],
          ["¿Cómo tratáis los datos de los pacientes?", "La web pide solo lo necesario para contactar. No recogemos información clínica por formulario ni por chat, y te dejamos preparados los avisos de privacidad para que los revise tu asesor."],
          ["¿Tiene sentido hacer anuncios en salud?", "En algunos casos, sí, sobre todo en Google, donde la persona ya busca ayuda. Evitamos promesas de resultados y mensajes alarmistas, que además las plataformas suelen rechazar."],
        ],
      },
    },
  },
  {
    slug: "marqueting-centres-estetica-andorra",
    reels: ["medic-estetic", "bellacenter", "tribeca"],
    imatge: `${P}/medic-estetic.jpg`,
    text: {
      ca: {
        nom: "Estètica i perruqueria",
        curt: "centre d'estètica",
        title: "Màrqueting per a centres d'estètica i perruqueries a Andorra | Altitud Digital",
        description: "Màrqueting per a centres d'estètica, medicina estètica i perruqueries d'Andorra: Instagram i reels, web amb cita, SEO per tractament i Google Ads. Clients: Medic Estetic i Espai d'Or.",
        h1: "Màrqueting per a centres d'estètica i perruqueries a Andorra.",
        intro: "La decisió comença a Instagram i acaba en una cita. Cuidem tot el camí: el reel que crida l'atenció, la pàgina del tractament i una reserva que no depèn del telèfon.",
        cerques: ["centre estètica andorra la vella", "làser depilació andorra", "peluquería andorra", "medicina estética andorra", "institut de beauté andorre"],
        reptesH: "Tens seguidors, però l'agenda té forats",
        reptes: [
          ["Molts m'agrada i pocs missatges", "Un compte bonic que no explica preu orientatiu, durada ni com reservar es queda en aparador."],
          ["Un sol text per a vint tractaments", "Qui vol una cosa concreta no vol llegir una llista. Cada tractament important mereix la seva pàgina, i Google també ho prefereix."],
          ["Preguntes repetides a deu de la nit", "Quant val, si fa mal, si hi ha hora dissabte. Si no contestes aleshores, l'endemà ja han reservat a un altre lloc."],
        ],
        feinaH: "Què fem per a estètica i perruqueria",
        feina: [
          ["xarxes-socials", "Instagram i reels al centre", "Venim a gravar tractaments, equip i resultats, sempre amb el permís de la clienta."],
          ["web-ecommerce", "Web amb fitxa per tractament", "Què és, per a qui, quant dura i com reservar. I botiga online si vens producte."],
          ["chatbots-ia", "Assistent que dona hora", "Respon i reserva directament a l'agenda, com fa el d'Espai d'Or."],
          ["seo-sem", "SEO i Google Ads per tractament", "Anuncis per al que et deixa més marge, i posicionament per al que es busca tot l'any."],
          ["branding", "Imatge de cabina a pantalla", "Logotip, targetes, bons regal i plantilles que lliguen amb el teu espai."],
          ["email-marketing", "Recordatoris i bons", "Un avís quan toca repetir i una proposta per a les dates fluixes."],
        ],
        projectes: [
          ["medic-estetic", "Web, SEO, xarxes socials i Google Ads per a una clínica de medicina estètica avançada."],
          ["espai-dor", "Web amb botiga online i un assistent amb IA que reserva cites a perruqueria, barberia i estètica."],
        ],
        faqs: [
          ["Es poden publicar fotos d'abans i després?", "Amb el permís per escrit de la persona, sí. Als anuncis de Meta, en canvi, aquestes comparacions estan molt limitades, així que preparem peces diferents per a cada lloc."],
          ["Heu de venir al centre a gravar?", "És el que millor funciona. En una sessió d'unes dues hores gravem diverses peces i després ho editem nosaltres. Si ho prefereixes, també podem editar el que gravis tu."],
          ["L'assistent pot reservar a la meva agenda?", "Si el teu programa de cites permet connectar-s'hi, sí. Ho comprovem abans de començar i, si no és possible, t'expliquem les alternatives."],
          ["He de posar els preus a la web?", "No és obligatori, però ajuda. Un «des de» ja filtra i evita missatges que no porten enlloc."],
        ],
      },
      es: {
        nom: "Estética y peluquería",
        curt: "centro de estética",
        title: "Marketing para centros de estética y peluquerías en Andorra | Altitud Digital",
        description: "Marketing para centros de estética, medicina estética y peluquerías de Andorra: Instagram y reels, web con cita, SEO por tratamiento y Google Ads. Clientes: Medic Estetic y Espai d'Or.",
        h1: "Marketing para centros de estética y peluquerías en Andorra.",
        intro: "La decisión empieza en Instagram y acaba en una cita. Cuidamos todo el camino: el reel que llama la atención, la página del tratamiento y una reserva que no depende del teléfono.",
        cerques: ["centro estética andorra la vella", "depilación láser andorra", "peluquería andorra", "medicina estética andorra", "institut de beauté andorre"],
        reptesH: "Tienes seguidores, pero la agenda tiene huecos",
        reptes: [
          ["Muchos me gusta y pocos mensajes", "Una cuenta bonita que no explica precio orientativo, duración ni cómo reservar se queda en escaparate."],
          ["Un solo texto para veinte tratamientos", "Quien quiere algo concreto no quiere leer una lista. Cada tratamiento importante merece su página, y Google también lo prefiere."],
          ["Preguntas repetidas a las diez de la noche", "Cuánto vale, si duele, si hay hora el sábado. Si no contestas entonces, al día siguiente ya han reservado en otro sitio."],
        ],
        feinaH: "Qué hacemos para estética y peluquería",
        feina: [
          ["xarxes-socials", "Instagram y reels en el centro", "Vamos a grabar tratamientos, equipo y resultados, siempre con el permiso de la clienta."],
          ["web-ecommerce", "Web con ficha por tratamiento", "Qué es, para quién, cuánto dura y cómo reservar. Y tienda online si vendes producto."],
          ["chatbots-ia", "Asistente que da hora", "Responde y reserva directamente en la agenda, como hace el de Espai d'Or."],
          ["seo-sem", "SEO y Google Ads por tratamiento", "Anuncios para lo que te deja más margen, y posicionamiento para lo que se busca todo el año."],
          ["branding", "Imagen de cabina a pantalla", "Logotipo, tarjetas, bonos regalo y plantillas que encajan con tu espacio."],
          ["email-marketing", "Recordatorios y bonos", "Un aviso cuando toca repetir y una propuesta para las fechas flojas."],
        ],
        projectes: [
          ["medic-estetic", "Web, SEO, redes sociales y Google Ads para una clínica de medicina estética avanzada."],
          ["espai-dor", "Web con tienda online y un asistente con IA que reserva citas en peluquería, barbería y estética."],
        ],
        faqs: [
          ["¿Se pueden publicar fotos de antes y después?", "Con el permiso por escrito de la persona, sí. En los anuncios de Meta, en cambio, esas comparaciones están muy limitadas, así que preparamos piezas distintas para cada sitio."],
          ["¿Tenéis que venir al centro a grabar?", "Es lo que mejor funciona. En una sesión de unas dos horas grabamos varias piezas y después las editamos nosotros. Si lo prefieres, también podemos editar lo que grabes tú."],
          ["¿El asistente puede reservar en mi agenda?", "Si tu programa de citas permite conectarse, sí. Lo comprobamos antes de empezar y, si no es posible, te explicamos las alternativas."],
          ["¿Tengo que poner los precios en la web?", "No es obligatorio, pero ayuda. Un «desde» ya filtra y evita mensajes que no llevan a ningún sitio."],
        ],
      },
    },
  },
  {
    slug: "marqueting-assegurances-gestories-andorra",
    reels: ["advantia", "sicoris-gestoria", "erf-assegurances", "mca-assessors"],
    pde: "despatx",
    imatge: `${P}/erf-assegurances.jpg`,
    text: {
      ca: {
        nom: "Assegurances i gestories",
        curt: "despatx",
        title: "Màrqueting per a corredories, gestories i despatxos a Andorra | Altitud Digital",
        description: "Màrqueting per a corredories d'assegurances, gestories, advocats i assessories d'Andorra: web amb pressupost en línia, SEO, vídeo explicatiu, CRM i àrea privada. Clients: ERF i Beta Assegurances.",
        h1: "Màrqueting per a corredories, gestories i despatxos a Andorra.",
        intro: "Vens una cosa que no es pot tocar i que poca gent entén a la primera. Fem que s'entengui, que transmeti serietat i que cada consulta arribi ben ordenada a qui l'ha d'atendre.",
        cerques: ["assegurança cotxe andorra", "gestoria andorra la vella", "crear societat andorra", "seguro médico andorra", "comptable andorre"],
        reptesH: "El que frena un bon despatx",
        reptes: [
          ["Tots els webs diuen el mateix", "Rigor, proximitat, anys d'experiència. Si es pot canviar el logotip i no es nota, no ajuda ningú a triar."],
          ["La consulta arriba incompleta", "Correus i trucades per demanar la data, el model o el document que faltava. Un bon formulari n'estalvia molts."],
          ["Molta gent que es vol instal·lar aquí busca des de fora", "Comparen en castellà, francès i anglès abans de trucar a ningú. Qui ho explica clar en el seu idioma, parteix amb avantatge."],
        ],
        feinaH: "Què fem per a despatxos i corredories",
        feina: [
          ["web-ecommerce", "Web amb pressupost en línia", "Formularis per tipus d'assegurança o de tràmit, que demanen el que cal i res més."],
          ["seo-sem", "SEO de preguntes reals", "Pàgines i guies que responen el que et pregunten cada setmana, en els idiomes del teu client."],
          ["crm-erp-a-mida", "CRM i àrea privada", "Cada expedient amb el seu estat, avisos de venciment i un lloc on el client troba els seus documents."],
          ["ia-automatitzacions", "Tasques repetitives, fora", "Llegir documents, classificar correus o preparar esborranys, amb una persona que ho revisa."],
          ["audiovisual", "Vídeos que ho expliquen", "Un minut per aclarir una cobertura o un tràmit. Serveix per a la web, les xarxes i per respondre clients."],
          ["ciberseguretat", "Protecció de dades i webs", "Còpies, accessos i vigilància per a un negoci que guarda informació sensible."],
        ],
        projectes: [
          ["advantia", "Formació de Claude per a una assessoria: teoria, tallers per àrees i projectes propis."],
          ["erf-assegurances", "Web per a una corredoria d'Escaldes-Engordany amb més de 20 anys d'experiència."],
          ["beta-assegurances", "Web amb pressupost en línia per a particulars i empreses."],
        ],
        faqs: [
          ["Es pot calcular el preu d'una assegurança a la web?", "Podem recollir totes les dades perquè tu responguis amb el preu en una sola resposta. Si la companyia ofereix una connexió per calcular tarifes, també es pot estudiar."],
          ["Com eviteu publicar informació legal equivocada?", "Els continguts tècnics els revises tu abans de publicar i hi posem la data de revisió. Nosaltres hi posem l'ordre, el llenguatge i el SEO."],
          ["Els meus clients podran consultar els seus documents?", "Sí, amb una àrea privada. Cada client entra amb el seu usuari i hi veu només el que és seu."],
          ["Val la pena ser a LinkedIn o Instagram?", "Depèn de qui busques. Per a empreses, LinkedIn i les recomanacions pesen més. Per a particulars, vídeos curts que resolguin dubtes funcionen bé a Instagram."],
        ],
      },
      es: {
        nom: "Seguros y gestorías",
        curt: "despacho",
        title: "Marketing para corredurías, gestorías y despachos en Andorra | Altitud Digital",
        description: "Marketing para corredurías de seguros, gestorías, abogados y asesorías de Andorra: web con presupuesto en línea, SEO, vídeo explicativo, CRM y área privada. Clientes: ERF y Beta Assegurances.",
        h1: "Marketing para corredurías, gestorías y despachos en Andorra.",
        intro: "Vendes algo que no se puede tocar y que poca gente entiende a la primera. Hacemos que se entienda, que transmita seriedad y que cada consulta llegue bien ordenada a quien la tiene que atender.",
        cerques: ["seguro coche andorra", "gestoría andorra la vella", "crear sociedad andorra", "seguro médico andorra", "comptable andorre"],
        reptesH: "Lo que frena a un buen despacho",
        reptes: [
          ["Todas las webs dicen lo mismo", "Rigor, cercanía, años de experiencia. Si se puede cambiar el logotipo y no se nota, no ayuda a nadie a elegir."],
          ["La consulta llega incompleta", "Correos y llamadas para pedir la fecha, el modelo o el documento que faltaba. Un buen formulario ahorra muchos."],
          ["Mucha gente que quiere instalarse aquí busca desde fuera", "Comparan en castellano, francés e inglés antes de llamar a nadie. Quien lo explica claro en su idioma, parte con ventaja."],
        ],
        feinaH: "Qué hacemos para despachos y corredurías",
        feina: [
          ["web-ecommerce", "Web con presupuesto en línea", "Formularios por tipo de seguro o de trámite, que piden lo que hace falta y nada más."],
          ["seo-sem", "SEO de preguntas reales", "Páginas y guías que responden lo que te preguntan cada semana, en los idiomas de tu cliente."],
          ["crm-erp-a-mida", "CRM y área privada", "Cada expediente con su estado, avisos de vencimiento y un sitio donde el cliente encuentra sus documentos."],
          ["ia-automatitzacions", "Tareas repetitivas, fuera", "Leer documentos, clasificar correos o preparar borradores, con una persona que lo revisa."],
          ["audiovisual", "Vídeos que lo explican", "Un minuto para aclarar una cobertura o un trámite. Sirve para la web, las redes y para responder a clientes."],
          ["ciberseguretat", "Protección de datos y webs", "Copias, accesos y vigilancia para un negocio que guarda información sensible."],
        ],
        projectes: [
          ["advantia", "Formación de Claude para una asesoría: teoría, talleres por áreas y proyectos propios."],
          ["erf-assegurances", "Web para una correduría de Escaldes-Engordany con más de 20 años de experiencia."],
          ["beta-assegurances", "Web con presupuesto en línea para particulares y empresas."],
        ],
        faqs: [
          ["¿Se puede calcular el precio de un seguro en la web?", "Podemos recoger todos los datos para que tú respondas con el precio en una sola respuesta. Si la compañía ofrece una conexión para calcular tarifas, también se puede estudiar."],
          ["¿Cómo evitáis publicar información legal equivocada?", "Los contenidos técnicos los revisas tú antes de publicar y ponemos la fecha de revisión. Nosotros ponemos el orden, el lenguaje y el SEO."],
          ["¿Mis clientes podrán consultar sus documentos?", "Sí, con un área privada. Cada cliente entra con su usuario y ve solo lo que es suyo."],
          ["¿Vale la pena estar en LinkedIn o Instagram?", "Depende de a quién buscas. Para empresas, LinkedIn y las recomendaciones pesan más. Para particulares, los vídeos cortos que resuelven dudas funcionan bien en Instagram."],
        ],
      },
    },
  },
  {
    slug: "marqueting-construccio-reformes-andorra",
    reels: ["magnesi-arquitectes", "auro-jardiners", "mobalpa"],
    imatge: `${P}/kett-projectes.jpg`,
    text: {
      ca: {
        nom: "Construcció i reformes",
        curt: "negoci",
        title: "Màrqueting per a construcció, reformes i interiorisme a Andorra | Altitud Digital",
        description: "Màrqueting per a constructores, reformes, jardineria i interiorisme a Andorra: web amb obres reals, seguiment en vídeo, SEO i maquetes 3D. Clients: Kett Projectes, Auró Jardiners i Henkan.",
        h1: "Màrqueting per a construcció, reformes i interiorisme a Andorra.",
        intro: "La teva millor publicitat són les obres acabades, i gairebé sempre es queden al mòbil de l'encarregat. Les convertim en la raó perquè et truquin a tu.",
        cerques: ["reformes andorra", "constructora andorra obra nova", "reforma baño andorra precio", "interiorista andorra", "jardiner andorra"],
        reptesH: "Bones obres que ningú no veu",
        reptes: [
          ["Quatre fotos i una llista de serveis", "Qui es gastarà diners en una reforma vol veure casos com el seu: abans, durant, després i quant va durar."],
          ["Pressupostos que no van enlloc", "Visites i números per a gent que només tempteja. Demanar metres, zona i terminis abans de quedar en descarta molts."],
          ["Tothom demana gent de confiança", "I la confiança es comprova a Google. Sense ressenyes ni obres publicades, et quedes amb qui ja et coneixia."],
        ],
        feinaH: "Què fem per a constructores, reformes i interiorisme",
        feina: [
          ["web-ecommerce", "Web amb fitxa per obra", "Cada projecte amb fotos, fases, materials i zona. És el que mira el client i el que llegeix Google."],
          ["audiovisual", "Seguiment d'obra en vídeo", "Passem en els moments clau i en surt un vídeo del procés i peces curtes per a xarxes."],
          ["maqueta-3d-interactiva", "Maquetes 3D i animació", "Per ensenyar un edifici o una reforma abans que existeixi."],
          ["seo-sem", "SEO per tipus de feina", "Banys, façanes, cobertes o jardins: una pàgina per a cada cosa que vols que t'encarreguin."],
          ["crm-erp-a-mida", "Pressupostos i obres ordenats", "Del primer contacte a la factura, amb avisos per fer el seguiment de cada pressupost."],
          ["xarxes-socials", "Instagram d'obra", "Detalls, ofici i equip. El que tu veus cada dia, a la resta els sorprèn."],
        ],
        projectes: [
          ["kett-projectes", "Una grua treballa a la portada i una casa de pedra s'aixeca totxo a totxo mentre baixes. En quatre idiomes."],
          ["auro-jardiners", "Biblioteca de plantes amb fitxa per espècie i obres explicades fase a fase."],
          ["henkan", "Web, fotografia, vídeo i SEO per a un estudi d'interiorisme de la Massana."],
          ["pintures-marc", "Galeria d'obres, pressupost en sis preguntes i primer resultat web a Google per «pintor andorra»."],
        ],
        faqs: [
          ["No tinc bones fotos de les obres. Podem començar?", "Sí. Fem una selecció i millorem el que tens, i fotografiem dues o tres obres acabades. Amb pocs projectes ben explicats n'hi ha prou per sortir."],
          ["Puc afegir obres noves a la web?", "Sí. Et deixem una fitxa preparada per omplir amb fotos i quatre dades. També ens les pots enviar per WhatsApp i les publiquem nosaltres."],
          ["Una animació 3D no farà que la web vagi lenta?", "Si es fa bé, no. Es carrega quan cal, es prova en mòbils normals i hi ha una versió lleugera per a qui la necessiti."],
          ["Sou també per a promotores d'obra nova?", "Sí. Per vendre promocions tenim un servei específic per a immobiliàries i promotores, amb web de la promoció, captació de compradors i maqueta 3D."],
        ],
      },
      es: {
        nom: "Construcción y reformas",
        curt: "empresa",
        title: "Marketing para construcción, reformas e interiorismo en Andorra | Altitud Digital",
        description: "Marketing para constructoras, reformas, jardinería e interiorismo en Andorra: web con obras reales, seguimiento en vídeo, SEO y maquetas 3D. Clientes: Kett Projectes, Auró Jardiners y Henkan.",
        h1: "Marketing para construcción, reformas e interiorismo en Andorra.",
        intro: "Tu mejor publicidad son las obras acabadas, y casi siempre se quedan en el móvil del encargado. Las convertimos en la razón para que te llamen a ti.",
        cerques: ["reformas andorra", "constructora andorra obra nueva", "reforma baño andorra precio", "interiorista andorra", "jardinero andorra"],
        reptesH: "Buenas obras que nadie ve",
        reptes: [
          ["Cuatro fotos y una lista de servicios", "Quien va a gastarse dinero en una reforma quiere ver casos como el suyo: antes, durante, después y cuánto duró."],
          ["Presupuestos que no van a ningún sitio", "Visitas y números para gente que solo tantea. Pedir metros, zona y plazos antes de quedar descarta a muchos."],
          ["Todo el mundo pide gente de confianza", "Y la confianza se comprueba en Google. Sin reseñas ni obras publicadas, te quedas con quien ya te conocía."],
        ],
        feinaH: "Qué hacemos para constructoras, reformas e interiorismo",
        feina: [
          ["web-ecommerce", "Web con ficha por obra", "Cada proyecto con fotos, fases, materiales y zona. Es lo que mira el cliente y lo que lee Google."],
          ["audiovisual", "Seguimiento de obra en vídeo", "Pasamos en los momentos clave y sale un vídeo del proceso y piezas cortas para redes."],
          ["maqueta-3d-interactiva", "Maquetas 3D y animación", "Para enseñar un edificio o una reforma antes de que exista."],
          ["seo-sem", "SEO por tipo de trabajo", "Baños, fachadas, cubiertas o jardines: una página para cada cosa que quieres que te encarguen."],
          ["crm-erp-a-mida", "Presupuestos y obras ordenados", "Del primer contacto a la factura, con avisos para hacer el seguimiento de cada presupuesto."],
          ["xarxes-socials", "Instagram de obra", "Detalles, oficio y equipo. Lo que tú ves cada día, a los demás les sorprende."],
        ],
        projectes: [
          ["kett-projectes", "Una grúa trabaja en la portada y una casa de piedra se levanta ladrillo a ladrillo mientras bajas. En cuatro idiomas."],
          ["auro-jardiners", "Biblioteca de plantas con ficha por especie y obras explicadas fase a fase."],
          ["henkan", "Web, fotografía, vídeo y SEO para un estudio de interiorismo de La Massana."],
          ["pintures-marc", "Galería de obras, presupuesto en seis preguntas y primer resultado web en Google por «pintor andorra»."],
        ],
        faqs: [
          ["No tengo buenas fotos de las obras. ¿Podemos empezar?", "Sí. Hacemos una selección y mejoramos lo que tienes, y fotografiamos dos o tres obras acabadas. Con pocos proyectos bien explicados basta para salir."],
          ["¿Puedo añadir obras nuevas a la web?", "Sí. Te dejamos una ficha preparada para rellenar con fotos y cuatro datos. También nos las puedes enviar por WhatsApp y las publicamos nosotros."],
          ["¿Una animación 3D no hará que la web vaya lenta?", "Si se hace bien, no. Se carga cuando hace falta, se prueba en móviles normales y hay una versión ligera para quien la necesite."],
          ["¿Trabajáis también con promotoras de obra nueva?", "Sí. Para vender promociones tenemos un servicio específico para inmobiliarias y promotoras, con web de la promoción, captación de compradores y maqueta 3D."],
        ],
      },
    },
  },
  {
    slug: "marqueting-esport-gimnasos-andorra",
    reels: ["albert-llovera", "fah", "el-rato", "pedro-martinez", "princesport", "balanzen"],
    imatge: `${P}/olympus-race.jpg`,
    text: {
      ca: {
        nom: "Esport i esdeveniments",
        curt: "projecte esportiu",
        title: "Màrqueting esportiu a Andorra: gimnasos, federacions i curses | Altitud Digital",
        description: "Màrqueting per a gimnasos, estudis, entrenadors, federacions i esdeveniments esportius d'Andorra: reserves, inscripcions, vídeo i xarxes. Clients: FAE, Olympus Race i El Rato.",
        h1: "Màrqueting per a gimnasos, federacions i esdeveniments esportius.",
        intro: "A l'esport hi ha energia de sobres; el que falta és ordre: classes, bons, llicències, inscripcions. Fem que apuntar-s'hi sigui fàcil i que les imatges facin la resta.",
        cerques: ["gimnàs andorra la vella", "cursa obstacles andorra", "entrenador personal andorra", "yoga andorra", "trail andorre inscription"],
        reptesH: "Entre les ganes i la inscripció",
        reptes: [
          ["Reservar per missatge no escala", "Mentre són deu alumnes, WhatsApp va bé. Amb cinquanta, es perden places, canvis i pagaments."],
          ["El pic dura un cap de setmana", "Una cursa genera moltíssim contingut en dos dies. Sense un pla per gravar-lo i publicar-lo, desapareix fins a l'any següent."],
          ["Públics molt diferents en una sola web", "Esportistes, famílies, patrocinadors i premsa. Cadascú ha de trobar la seva porta a la primera."],
        ],
        feinaH: "Què fem per a esport i esdeveniments",
        feina: [
          ["web-ecommerce", "Reserves, bons i inscripcions", "Horaris, classes i pagament des del mòbil, sense intercanviar missatges."],
          ["audiovisual", "Vídeo de la prova o de la classe", "Gravem el dia i en surten el resum, les peces curtes i el material per a la propera edició."],
          ["xarxes-socials", "Xarxes abans, durant i després", "Compte enrere, directe i record. Tres moments amb objectius diferents."],
          ["crm-erp-a-mida", "Gestió de llicències i socis", "Altes, renovacions i dades al seu lloc, com el programa que vam fer per a la Federació d'Esquí."],
          ["seo-sem", "SEO i campanyes d'inscripció", "Perquè et trobin tot l'any i per omplir les últimes places."],
          ["disseny-ux-ui", "Disseny UX/UI", "Primer el recorregut de l'usuari a Figma i després el codi. Es nota quan algú ha de comprar un bo amb pressa."],
        ],
        projectes: [
          ["federacio-andorrana-d-esqui", "Web i programa de gestió de llicències per a la federació que impulsa els esports de neu."],
          ["olympus-race", "Web i SEO per a la cursa d'obstacles d'Andorra, al cor de Canillo."],
          ["el-rato", "Web amb reserva de classes i compra de bons per al primer estudi boutique de barre d'Andorra."],
        ],
        faqs: [
          ["Podeu integrar el sistema d'inscripcions que ja fem servir?", "Sí, si permet enllaçar-lo o integrar-lo. Si no us convenç, comparem opcions i us diem quina encaixa amb el vostre volum."],
          ["Treballeu amb entrenadors personals i professors?", "Sí. Hem fet webs per a entrenadors i professores de ioga, com Enzo Poulat, Paula Ayet i Clàudia Moncau. Una web senzilla i ben posicionada ja canvia molt."],
          ["Podeu cobrir l'esdeveniment el mateix dia?", "Sí, si ho planifiquem abans. Acordem què gravem, qui hi haurà i quines peces han de sortir aquell mateix vespre."],
          ["Com ens pot ajudar amb els patrocinadors?", "Amb una pàgina pròpia, dades de visites i xarxes ben presentades i vídeo de l'última edició. És el material que et demanaran."],
        ],
      },
      es: {
        nom: "Deporte y eventos",
        curt: "proyecto deportivo",
        title: "Marketing deportivo en Andorra: gimnasios, federaciones y carreras | Altitud Digital",
        description: "Marketing para gimnasios, estudios, entrenadores, federaciones y eventos deportivos de Andorra: reservas, inscripciones, vídeo y redes. Clientes: FAE, Olympus Race y El Rato.",
        h1: "Marketing para gimnasios, federaciones y eventos deportivos.",
        intro: "En el deporte sobra energía; lo que falta es orden: clases, bonos, licencias, inscripciones. Hacemos que apuntarse sea fácil y que las imágenes hagan el resto.",
        cerques: ["gimnasio andorra la vella", "carrera obstáculos andorra", "entrenador personal andorra", "yoga andorra", "trail andorre inscription"],
        reptesH: "Entre las ganas y la inscripción",
        reptes: [
          ["Reservar por mensaje no escala", "Mientras son diez alumnos, WhatsApp va bien. Con cincuenta, se pierden plazas, cambios y pagos."],
          ["El pico dura un fin de semana", "Una carrera genera muchísimo contenido en dos días. Sin un plan para grabarlo y publicarlo, desaparece hasta el año siguiente."],
          ["Públicos muy distintos en una sola web", "Deportistas, familias, patrocinadores y prensa. Cada uno tiene que encontrar su puerta a la primera."],
        ],
        feinaH: "Qué hacemos para deporte y eventos",
        feina: [
          ["web-ecommerce", "Reservas, bonos e inscripciones", "Horarios, clases y pago desde el móvil, sin intercambiar mensajes."],
          ["audiovisual", "Vídeo de la prueba o de la clase", "Grabamos el día y salen el resumen, las piezas cortas y el material para la próxima edición."],
          ["xarxes-socials", "Redes antes, durante y después", "Cuenta atrás, directo y recuerdo. Tres momentos con objetivos distintos."],
          ["crm-erp-a-mida", "Gestión de licencias y socios", "Altas, renovaciones y datos en su sitio, como el programa que hicimos para la Federació d'Esquí."],
          ["seo-sem", "SEO y campañas de inscripción", "Para que te encuentren todo el año y para llenar las últimas plazas."],
          ["disseny-ux-ui", "Diseño UX/UI", "Primero el recorrido del usuario en Figma y después el código. Se nota cuando alguien tiene que comprar un bono con prisa."],
        ],
        projectes: [
          ["federacio-andorrana-d-esqui", "Web y programa de gestión de licencias para la federación que impulsa los deportes de nieve."],
          ["olympus-race", "Web y SEO para la carrera de obstáculos de Andorra, en el corazón de Canillo."],
          ["el-rato", "Web con reserva de clases y compra de bonos para el primer estudio boutique de barre de Andorra."],
        ],
        faqs: [
          ["¿Podéis integrar el sistema de inscripciones que ya usamos?", "Sí, si permite enlazarlo o integrarlo. Si no os convence, comparamos opciones y os decimos cuál encaja con vuestro volumen."],
          ["¿Trabajáis con entrenadores personales y profesores?", "Sí. Hemos hecho webs para entrenadores y profesoras de yoga, como Enzo Poulat, Paula Ayet y Clàudia Moncau. Una web sencilla y bien posicionada ya cambia mucho."],
          ["¿Podéis cubrir el evento el mismo día?", "Sí, si lo planificamos antes. Acordamos qué grabamos, quién estará y qué piezas tienen que salir esa misma noche."],
          ["¿Cómo nos puede ayudar con los patrocinadores?", "Con una página propia, datos de visitas y redes bien presentados y vídeo de la última edición. Es el material que te van a pedir."],
        ],
      },
    },
  },
  {
    slug: "marqueting-automocio-andorra",
    imatge: `${R}/ice-car-center.webp`,
    pos: "50% 38%",
    reels: ["ice-car-center", "tass-glass"],
    text: {
      ca: {
        nom: "Automoció i tallers",
        curt: "negoci",
        title: "Màrqueting per a tallers i concessionaris a Andorra | Altitud Digital",
        description: "Màrqueting per a tallers, concessionaris, detailing i vidres d'automòbil a Andorra: reels del procés, Google Maps, cita en línia i catàleg de vehicles. Clients: Ice Car Center i Tass Glass.",
        h1: "Màrqueting per a tallers, concessionaris i detailing a Andorra.",
        intro: "Quan s'encén un pilot o es trenca una lluna, la gent agafa el mòbil i truca al primer que li sembla de fiar. Fem que siguis tu, i que la resta de l'any també es recordin de tu.",
        cerques: ["taller mecànic andorra la vella", "canviar lluna cotxe andorra", "detailing andorra", "coches segunda mano andorra", "pneus neige andorre"],
        reptesH: "Per què truquen a un altre taller",
        reptes: [
          ["La urgència es resol al mapa", "Si la fitxa de Google no diu l'horari real, el telèfon i què repares, la trucada se l'emporta el següent de la llista."],
          ["La feina bona no es veu", "Un poliment o una lluna ben posada costen d'explicar amb paraules. En vídeo s'entenen en deu segons."],
          ["Tot arriba la mateixa setmana", "Amb la primera nevada tothom vol canviar pneumàtics. Avisar abans reparteix la feina i t'omple els dies fluixos."],
        ],
        feinaH: "Què fem per al sector del motor",
        feina: [
          ["xarxes-socials", "Reels del procés", "Abans i després, detalls i explicacions curtes amb la gent del taller. És el contingut que més costa deixar de mirar."],
          ["seo-sem", "Google Maps i cerques urgents", "Fitxa al dia i anuncis per a lluna, bateria, pneumàtics o el servei que t'interessi més."],
          ["web-ecommerce", "Web amb cita o catàleg", "Demanar hora amb el model i la matrícula, o un catàleg de vehicles que puguis actualitzar tu."],
          ["crm-erp-a-mida", "Avisos de revisió i ITV", "Cada client amb el seu cotxe, l'última visita i un recordatori quan toca tornar."],
          ["chatbots-ia", "Respostes fora d'horari", "Preus orientatius, disponibilitat i cita, encara que tinguis les mans plenes de greix."],
          ["publicitat-exterior", "Rètols i vehicles retolats", "El teu cotxe de cortesia ja circula per tot el país. Que es vegi de qui és."],
        ],
        projectes: [],
        faqs: [
          ["Es pot demanar hora indicant el cotxe i l'avaria?", "Sí. Fem un formulari curt amb model, matrícula i què li passa, i si cal una foto. Així saps què t'arriba abans que entri per la porta."],
          ["Podeu connectar el meu estoc de vehicles amb la web?", "Si el teu programa permet exportar o connectar les dades, sí. Si no, fem un catàleg senzill on puges el cotxe amb fotos, quilòmetres i preu."],
          ["Molesteu gaire quan veniu a gravar?", "No. Seguim una feina que ja tinguis prevista i gravem mentre treballes. Normalment en una sessió surt material per a diversos vídeos."],
          ["Funciona fer anuncis per al canvi de pneumàtics?", "Funciona millor si es comença unes setmanes abans del fred. Preparem la campanya a la tardor i ajustem la inversió segons la previsió de neu."],
        ],
      },
      es: {
        nom: "Automoción y talleres",
        curt: "negocio",
        title: "Marketing para talleres y concesionarios en Andorra | Altitud Digital",
        description: "Marketing para talleres, concesionarios, detailing y lunas de automóvil en Andorra: reels del proceso, Google Maps, cita en línea y catálogo de vehículos. Clientes: Ice Car Center y Tass Glass.",
        h1: "Marketing para talleres, concesionarios y detailing en Andorra.",
        intro: "Cuando se enciende un piloto o se rompe una luna, la gente coge el móvil y llama al primero que le parece de fiar. Hacemos que seas tú, y que el resto del año también se acuerden de ti.",
        cerques: ["taller mecánico andorra la vella", "cambiar luna coche andorra", "detailing andorra", "coches segunda mano andorra", "pneus neige andorre"],
        reptesH: "Por qué llaman a otro taller",
        reptes: [
          ["La urgencia se resuelve en el mapa", "Si la ficha de Google no dice el horario real, el teléfono y qué reparas, la llamada se la lleva el siguiente de la lista."],
          ["El buen trabajo no se ve", "Un pulido o una luna bien puesta cuestan de explicar con palabras. En vídeo se entienden en diez segundos."],
          ["Todo llega la misma semana", "Con la primera nevada todo el mundo quiere cambiar neumáticos. Avisar antes reparte el trabajo y te llena los días flojos."],
        ],
        feinaH: "Qué hacemos para el sector del motor",
        feina: [
          ["xarxes-socials", "Reels del proceso", "Antes y después, detalles y explicaciones cortas con la gente del taller. Es el contenido que más cuesta dejar de mirar."],
          ["seo-sem", "Google Maps y búsquedas urgentes", "Ficha al día y anuncios para luna, batería, neumáticos o el servicio que más te interese."],
          ["web-ecommerce", "Web con cita o catálogo", "Pedir hora con el modelo y la matrícula, o un catálogo de vehículos que puedas actualizar tú."],
          ["crm-erp-a-mida", "Avisos de revisión e ITV", "Cada cliente con su coche, la última visita y un recordatorio cuando toca volver."],
          ["chatbots-ia", "Respuestas fuera de horario", "Precios orientativos, disponibilidad y cita, aunque tengas las manos llenas de grasa."],
          ["publicitat-exterior", "Rótulos y vehículos rotulados", "Tu coche de cortesía ya circula por todo el país. Que se vea de quién es."],
        ],
        projectes: [],
        faqs: [
          ["¿Se puede pedir hora indicando el coche y la avería?", "Sí. Hacemos un formulario corto con modelo, matrícula y qué le pasa, y si hace falta una foto. Así sabes qué te llega antes de que entre por la puerta."],
          ["¿Podéis conectar mi stock de vehículos con la web?", "Si tu programa permite exportar o conectar los datos, sí. Si no, hacemos un catálogo sencillo donde subes el coche con fotos, kilómetros y precio."],
          ["¿Molestáis mucho cuando venís a grabar?", "No. Seguimos un trabajo que ya tengas previsto y grabamos mientras trabajas. Normalmente de una sesión sale material para varios vídeos."],
          ["¿Funciona hacer anuncios para el cambio de neumáticos?", "Funciona mejor si se empieza unas semanas antes del frío. Preparamos la campaña en otoño y ajustamos la inversión según la previsión de nieve."],
        ],
      },
    },
  },
  {
    slug: "marqueting-llar-decoracio-andorra",
    pde: "comerc",
    imatge: `${R}/maisons-du-monde.webp`,
    pos: "50% 45%",
    reels: ["maisons-du-monde", "relaxia", "mobalpa", "ferreteria-principat"],
    text: {
      ca: {
        nom: "Llar i decoració",
        curt: "comerç",
        title: "Màrqueting per a botigues de mobles i decoració a Andorra | Altitud Digital",
        description: "Màrqueting per a mobles, cuines, matalassos, decoració i ferreteries d'Andorra: reels a la botiga, catàleg, campanyes i cita a l'exposició. Clients: Maisons du Monde, Mobalpa i Relaxia.",
        h1: "Màrqueting per a llar, mobles i decoració a Andorra.",
        intro: "Un sofà, una cuina o un matalàs no es compren per impuls. La gent hi dona voltes durant setmanes, i nosaltres fem que hi pensi amb la teva botiga al cap.",
        cerques: ["botiga mobles andorra", "matalassos andorra", "cocinas a medida andorra", "decoració nadal andorra", "magasin meubles andorre"],
        reptesH: "Una compra lenta amb molts dubtes pel mig",
        reptes: [
          ["Primer miren, després visiten", "Desen idees al mòbil i comparen mides. Si no poden veure què tens, passen per l'exposició d'un altre."],
          ["El producte necessita context", "Un moble sobre fons blanc no diu res. En una habitació de veritat, amb algú que l'explica, sí."],
          ["Entre la visita i la compra passen dies", "Qui se'n va amb un «m'ho penso» sovint no torna perquè ningú no li ha escrit."],
        ],
        feinaH: "Què fem per a botigues de llar i decoració",
        feina: [
          ["audiovisual", "Vídeo a l'exposició", "Recorreguts, consells de l'equip i novetats de temporada, gravats a la teva botiga."],
          ["xarxes-socials", "Instagram i reels amb idees", "Com triar un matalàs, com aprofitar una cuina petita. Contingut que la gent es desa."],
          ["web-ecommerce", "Catàleg amb mides i cita", "Fitxes clares, disponibilitat i un botó per reservar una visita amb un assessor."],
          ["email-marketing", "Seguiment del pressupost", "Un correu a temps amb el que van mirar, i un altre quan hi ha una bona ocasió."],
          ["seo-sem", "Google Ads per intenció", "Anuncis per a qui ja busca «cuina a mida» o «canapè 150», amb una zona i un pressupost controlats."],
          ["fotografia-producte-ia", "Ambients amb IA", "El teu producte real en diferents ambients, sense haver de muntar cada habitació."],
        ],
        projectes: [
          ["relaxia", "Toques un coixí i canvia el sofà. Web i reels per a una botiga de sofàs i matalassos d'Andorra la Vella."],
          ["henkan", "Web, fotografia, vídeo i SEO per a un estudi d'interiorisme de la Massana."],
        ],
        faqs: [
          ["He de vendre en línia si venc mobles o cuines?", "No sempre. En productes a mida, el més útil és un bon catàleg i demanar cita. En parament, tèxtil o ferreteria, la botiga online té més sentit."],
          ["Qui surt als vídeos?", "Preferiblement algú de l'equip, perquè dona confiança. L'ajudem amb el guió i a deixar-se anar. Si no hi ha ningú que vulgui, ho resolem amb veu en off i imatges del producte."],
          ["Formo part d'una cadena. Podeu adaptar-vos a la seva imatge?", "Sí. Treballem amb el manual de marca que tinguis i fem contingut local: la teva botiga, el teu equip i les teves dates."],
          ["Quines campanyes funcionen durant l'any?", "Nadal, rebaixes, canvi d'armari i l'època de mudances d'estiu solen ser bons moments. Preparem un calendari anual i decidim on val la pena invertir."],
        ],
      },
      es: {
        nom: "Hogar y decoración",
        curt: "comercio",
        title: "Marketing para tiendas de muebles y decoración en Andorra | Altitud Digital",
        description: "Marketing para muebles, cocinas, colchones, decoración y ferreterías de Andorra: reels en la tienda, catálogo, campañas y cita en la exposición. Clientes: Maisons du Monde, Mobalpa y Relaxia.",
        h1: "Marketing para hogar, muebles y decoración en Andorra.",
        intro: "Un sofá, una cocina o un colchón no se compran por impulso. La gente le da vueltas durante semanas, y nosotros hacemos que lo piense con tu tienda en la cabeza.",
        cerques: ["tienda muebles andorra", "colchones andorra", "cocinas a medida andorra", "decoración navidad andorra", "magasin meubles andorre"],
        reptesH: "Una compra lenta con muchas dudas por medio",
        reptes: [
          ["Primero miran, después visitan", "Guardan ideas en el móvil y comparan medidas. Si no pueden ver lo que tienes, pasan por la exposición de otro."],
          ["El producto necesita contexto", "Un mueble sobre fondo blanco no dice nada. En una habitación de verdad, con alguien que lo explica, sí."],
          ["Entre la visita y la compra pasan días", "Quien se va con un «me lo pienso» muchas veces no vuelve porque nadie le ha escrito."],
        ],
        feinaH: "Qué hacemos para tiendas de hogar y decoración",
        feina: [
          ["audiovisual", "Vídeo en la exposición", "Recorridos, consejos del equipo y novedades de temporada, grabados en tu tienda."],
          ["xarxes-socials", "Instagram y reels con ideas", "Cómo elegir un colchón, cómo aprovechar una cocina pequeña. Contenido que la gente se guarda."],
          ["web-ecommerce", "Catálogo con medidas y cita", "Fichas claras, disponibilidad y un botón para reservar una visita con un asesor."],
          ["email-marketing", "Seguimiento del presupuesto", "Un correo a tiempo con lo que miraron, y otro cuando hay una buena ocasión."],
          ["seo-sem", "Google Ads por intención", "Anuncios para quien ya busca «cocina a medida» o «canapé 150», con una zona y un presupuesto controlados."],
          ["fotografia-producte-ia", "Ambientes con IA", "Tu producto real en distintos ambientes, sin tener que montar cada habitación."],
        ],
        projectes: [
          ["relaxia", "Tocas un cojín y cambia el sofá. Web y reels para una tienda de sofás y colchones de Andorra la Vella."],
          ["henkan", "Web, fotografía, vídeo y SEO para un estudio de interiorismo de La Massana."],
        ],
        faqs: [
          ["¿Tengo que vender en línea si vendo muebles o cocinas?", "No siempre. En productos a medida, lo más útil es un buen catálogo y pedir cita. En menaje, textil o ferretería, la tienda online tiene más sentido."],
          ["¿Quién sale en los vídeos?", "Preferiblemente alguien del equipo, porque da confianza. Le ayudamos con el guion y a soltarse. Si no hay nadie que quiera, lo resolvemos con voz en off e imágenes del producto."],
          ["Formo parte de una cadena. ¿Podéis adaptaros a su imagen?", "Sí. Trabajamos con el manual de marca que tengas y hacemos contenido local: tu tienda, tu equipo y tus fechas."],
          ["¿Qué campañas funcionan durante el año?", "Navidad, rebajas, cambio de armario y la época de mudanzas de verano suelen ser buenos momentos. Preparamos un calendario anual y decidimos dónde vale la pena invertir."],
        ],
      },
    },
  },
  {
    slug: "comunicacio-entitats-institucions-andorra",
    imatge: `${P}/projecte-vida.jpg`,
    sensePde: true,
    reels: ["fah", "ciutadans-compromesos"],
    text: {
      ca: {
        nom: "Entitats i institucions",
        curt: "projecte",
        title: "Comunicació per a entitats, associacions i institucions a Andorra | Altitud Digital",
        description: "Comunicació per a associacions, federacions, institucions i partits d'Andorra: campanyes de carrer, vídeo, web i xarxes. Hem treballat amb Projecte Vida, la FAE, la FAH i Ciutadans Compromesos.",
        h1: "Comunicació per a entitats i institucions d'Andorra.",
        intro: "Quan el missatge és per a tot un país, ha de ser clar per a tothom: l'avi, l'adolescent i qui acaba d'arribar. L'ordenem i el portem al carrer, al mòbil i a la premsa.",
        cerques: ["associacions andorra", "fer-se voluntari andorra", "ajuda addiccions andorra", "federació andorrana inscripcions", "eleccions comunals andorra"],
        reptesH: "Missatges importants que passen desapercebuts",
        reptes: [
          ["Massa informació en un sol cartell", "Logotips, dates, lemes i telèfons competint. Al carrer hi ha dos segons, i només hi cap una idea."],
          ["Molts públics i un sol pressupost", "Cal decidir a qui es parla primer. Intentar arribar a tothom amb la mateixa peça acostuma a no arribar a ningú."],
          ["Quan s'acaba la campanya, no en queda res", "Sense una pàgina, un vídeo i dades, l'any següent es torna a començar de zero."],
        ],
        feinaH: "Què fem per a entitats i institucions",
        feina: [
          ["publicitat-exterior", "Campanyes de carrer", "Concepte, lema i disseny de cartells i marquesines, pensats per llegir-se caminant."],
          ["audiovisual", "Vídeo i entrevistes", "Testimonis, actes i peces curtes, amb subtítols per a qui mira sense so."],
          ["web-ecommerce", "Web clara i accessible", "Tràmits, actes i documents fàcils de trobar, amb bon contrast i textos entenedors."],
          ["xarxes-socials", "Xarxes amb criteri", "Un calendari compartit, aprovació prèvia i un protocol per als comentaris delicats."],
          ["crm-erp-a-mida", "Socis, llicències i quotes", "Un programa a mida per deixar enrere els fulls de càlcul, com el de la Federació d'Esquí."],
          ["formacions-ia", "Formació per a l'equip", "Sessions pràctiques perquè pugueu mantenir els canals vosaltres mateixos."],
        ],
        projectes: [
          ["projecte-vida", "Dues campanyes de cartells al carrer: «El temps vola» i «L'addicció no té una cara concreta»."],
          ["federacio-andorrana-d-esqui", "Web i programa de gestió de llicències per a la federació que impulsa els esports de neu."],
        ],
        faqs: [
          ["Treballeu amb partits polítics?", "Sí, com a professionals de la comunicació. Hi posem el vídeo, el disseny i l'estratègia de canals; el contingut i les idees són del client."],
          ["Podeu adaptar-vos als nostres tràmits de contractació?", "Sí. Preparem pressupostos detallats per partides, amb terminis i responsables, perquè els pugueu presentar a junta o a l'administració."],
          ["Teniu en compte l'accessibilitat?", "Sí: contrast, mida de lletra, subtítols, textos alternatius i llenguatge entenedor. Si necessiteu complir una norma concreta, digueu-nos-ho a l'inici i ho treballem des del disseny."],
          ["Tenim poc pressupost. Per on comencem?", "Per una sola idea ben dita i un sol lloc on enviar la gent. Després decidim si el millor canal és el carrer, les xarxes o els mitjans."],
        ],
      },
      es: {
        nom: "Entidades e instituciones",
        curt: "proyecto",
        title: "Comunicación para entidades, asociaciones e instituciones en Andorra | Altitud Digital",
        description: "Comunicación para asociaciones, federaciones, instituciones y partidos de Andorra: campañas de calle, vídeo, web y redes. Hemos trabajado con Projecte Vida, la FAE, la FAH y Ciutadans Compromesos.",
        h1: "Comunicación para entidades e instituciones de Andorra.",
        intro: "Cuando el mensaje es para todo un país, tiene que ser claro para todos: el abuelo, el adolescente y quien acaba de llegar. Lo ordenamos y lo llevamos a la calle, al móvil y a la prensa.",
        cerques: ["asociaciones andorra", "hacerse voluntario andorra", "ayuda adicciones andorra", "federació andorrana inscripcions", "eleccions comunals andorra"],
        reptesH: "Mensajes importantes que pasan desapercibidos",
        reptes: [
          ["Demasiada información en un solo cartel", "Logotipos, fechas, lemas y teléfonos compitiendo. En la calle hay dos segundos, y solo cabe una idea."],
          ["Muchos públicos y un solo presupuesto", "Hay que decidir a quién se habla primero. Intentar llegar a todos con la misma pieza suele no llegar a nadie."],
          ["Cuando acaba la campaña, no queda nada", "Sin una página, un vídeo y datos, al año siguiente se vuelve a empezar de cero."],
        ],
        feinaH: "Qué hacemos para entidades e instituciones",
        feina: [
          ["publicitat-exterior", "Campañas de calle", "Concepto, lema y diseño de carteles y marquesinas, pensados para leerse caminando."],
          ["audiovisual", "Vídeo y entrevistas", "Testimonios, actos y piezas cortas, con subtítulos para quien mira sin sonido."],
          ["web-ecommerce", "Web clara y accesible", "Trámites, actos y documentos fáciles de encontrar, con buen contraste y textos comprensibles."],
          ["xarxes-socials", "Redes con criterio", "Un calendario compartido, aprobación previa y un protocolo para los comentarios delicados."],
          ["crm-erp-a-mida", "Socios, licencias y cuotas", "Un programa a medida para dejar atrás las hojas de cálculo, como el de la Federació d'Esquí."],
          ["formacions-ia", "Formación para el equipo", "Sesiones prácticas para que podáis mantener los canales vosotros mismos."],
        ],
        projectes: [
          ["projecte-vida", "Dos campañas de carteles en la calle: «El temps vola» y «L'addicció no té una cara concreta»."],
          ["federacio-andorrana-d-esqui", "Web y programa de gestión de licencias para la federación que impulsa los deportes de nieve."],
        ],
        faqs: [
          ["¿Trabajáis con partidos políticos?", "Sí, como profesionales de la comunicación. Ponemos el vídeo, el diseño y la estrategia de canales; el contenido y las ideas son del cliente."],
          ["¿Podéis adaptaros a nuestros trámites de contratación?", "Sí. Preparamos presupuestos detallados por partidas, con plazos y responsables, para que los podáis presentar en junta o en la administración."],
          ["¿Tenéis en cuenta la accesibilidad?", "Sí: contraste, tamaño de letra, subtítulos, textos alternativos y lenguaje comprensible. Si tenéis que cumplir una norma concreta, decídnoslo al principio y lo trabajamos desde el diseño."],
          ["Tenemos poco presupuesto. ¿Por dónde empezamos?", "Por una sola idea bien dicha y un solo sitio al que enviar a la gente. Después decidimos si el mejor canal es la calle, las redes o los medios."],
        ],
      },
    },
  },
];

/** Les immobiliàries ja tenen pàgina pròpia dins de serveis: hi enllacem en lloc de duplicar-la */
export const IMMOBILIARIES = {
  href: "/serveis/marketing-immobiliari",
  imatge: "/assets/altitud/serveis/immobiliaries.jpg",
  nom: { ca: "Immobiliàries i promotores", es: "Inmobiliarias y promotoras" },
  text: {
    ca: "Vendre o llogar abans: vídeo i dron, web de la promoció i captació de compradors qualificats.",
    es: "Vender o alquilar antes: vídeo y dron, web de la promoción y captación de compradores cualificados.",
  },
} as const;

export const sectorHref = (slug: string, lang: SectorLang = "ca") => (lang === "es" ? `${SECTORS_ES_BASE}/${SECTOR_ES[slug]}` : `${SECTORS_CA}/${slug}`);
export const findSector = (slug: string) => sectors.find((s) => s.slug === slug);
export const findSectorEs = (slugEs: string) => sectors.find((s) => SECTOR_ES[s.slug] === slugEs);
/** Projectes que no surten a les targetes però que també són d'un sector */
const ALTRES_PROJECTES: Record<string, string> = {
  "federacio-andorrana-d-esqui": "marqueting-esport-gimnasos-andorra",
  "henkan": "marqueting-construccio-reformes-andorra",
  "la-casa": "marqueting-restaurants-andorra",
  "enzo-poulat": "marqueting-esport-gimnasos-andorra",
  "paula-ayet": "marqueting-esport-gimnasos-andorra",
  "claudia-moncau": "marqueting-esport-gimnasos-andorra",
};

/** Pàgina de sector d'un projecte (per enllaçar-hi des de la seva fitxa) */
export const sectorDeProjecte = (projecte: string): string | null => {
  if (["global-house", "perfect-home"].includes(projecte)) return IMMOBILIARIES.href;
  const s = findSector(ALTRES_PROJECTES[projecte] ?? "") ?? sectors.find((q) => q.text.ca.projectes[0]?.[0] === projecte) ?? sectors.find((q) => q.text.ca.projectes.some(([slug]) => slug === projecte));
  return s ? sectorHref(s.slug) : null;
};

/** Entrades del menú, en l'ordre en què es mostren */
export const sectorsMenu = [
  ...sectors.slice(0, 2).map((s) => ({ label: s.text.ca.nom, href: sectorHref(s.slug) })),
  { label: IMMOBILIARIES.nom.ca, href: IMMOBILIARIES.href },
  ...sectors.slice(2).map((s) => ({ label: s.text.ca.nom, href: sectorHref(s.slug) })),
];

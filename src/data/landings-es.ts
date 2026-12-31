/**
 * Pàgines en castellà pensades per a les cerques locals reals (Search Console):
 * «agencia marketing andorra», «agencia seo andorra», «diseño web andorra»…
 * Cada pàgina té contingut propi; no són traduccions automàtiques.
 */

const A = "/assets/altitud";

export interface LandingEs {
  /** Ruta dins /es ("" = /es) */
  slug: string;
  /** Pàgina catalana equivalent (hreflang) */
  ca?: string;
  /** Nom curt per als enllaços entre pàgines */
  nom: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** Servei per preseleccionar al formulari de /parlem */
  servei?: string;
  incluye: { title: string; text: string }[];
  /** Bloc de text llarg: per què nosaltres / com ho fem */
  porQue: { title: string; paragraphs: string[] };
  /** Guia per a qui està comparant (text que abans eren articles del blog) */
  guia?: { title: string; seccions: { h2: string; p: string[]; li?: string[] }[] };
  /** Projectes a mostrar (slugs de projects.ts) */
  projectes: string[];
  faqs: { q: string; a: string }[];
}

export const landingsEs: LandingEs[] = [
  {
    slug: "mejor-agencia-marketing-andorra",
    ca: "/millor-agencia-marqueting-andorra",
    nom: "Mejor agencia de marketing",
    title: "La mejor agencia de marketing de Andorra: por qué más de 100 empresas eligen Altitud Digital",
    description:
      "¿Buscas la mejor agencia de marketing digital de Andorra? Web, SEO, redes, publicidad, vídeo e IA bajo un mismo techo, con más de 100 empresas del país y un 4,9★ en Google.",
    eyebrow: "Agencia de marketing · Andorra",
    h1: "La mejor agencia de marketing de Andorra, para empresas que quieren vender más.",
    intro:
      "La mejor agencia de marketing de Andorra no es la que más ruido hace, sino la que hace que tu negocio lo haga: más clientes, más ventas y una marca de la que habla todo el país. Es lo que hacemos en Altitud Digital para más de 100 empresas de todas las parroquias.",
    image: `${A}/equip.jpg`,
    imageAlt: "Equipo de Altitud Digital, agencia de marketing digital en Andorra la Vella",
    incluye: [
      { title: "+100 empresas de Andorra", text: "Más de 6 años acompañando a negocios de todas las parroquias: restaurantes, inmobiliarias, clínicas, tiendas, federaciones y marcas internacionales." },
      { title: "4,9★ en Google", text: "Opiniones reales de clientes que destacan el trato cercano, la rapidez y los resultados." },
      { title: "Todo bajo un mismo techo", text: "Web, SEO, redes sociales, publicidad, vídeo, IA y CRM a medida. Un solo equipo y una sola estrategia." },
      { title: "Equipo andorrano y cercano", text: "Oficina en Andorra la Vella, reuniones en persona y un equipo joven que conoce el país y su gente." },
      { title: "En cuatro idiomas", text: "Trabajamos en catalán, castellano, francés e inglés, porque en Andorra tus clientes buscan en todos ellos." },
      { title: "Marketing que vende", text: "Nos medimos por clientes, ventas y negocio, no por likes. Cada acción tiene un objetivo claro." },
      { title: "Inteligencia artificial", text: "Chatbots, automatizaciones y contenido con IA para que vendas más con menos trabajo." },
      { title: "Datos claros cada mes", text: "Informes que se entienden y acceso a todas tus cuentas. Los datos son tuyos." },
    ],
    porQue: {
      title: "Martí Mercadé y el método ALTITUD",
      paragraphs: [
        "Al frente está Martí Mercadé Cuartero, CEO y fundador de Altitud Digital. Doble grado en Marketing y Negocios Digitales en ESIC, llevó campañas en Havas Media para marcas como UNICEF, JDE y Banca March antes de volver a Andorra. Su obsesión es simple: que el marketing se note en la caja. Atraer clientes, generar ventas y hacer que tu marca suene en todo el país.",
        "Trabajamos con el método ALTITUD, siete pasos, uno por letra: Análisis, Local, Tribu, Identidad, Tecnología, Unión y Datos. Empezamos entendiendo tu negocio y el mercado andorrano, y terminamos midiendo cada mes qué funciona para hacerlo crecer.",
        "Han confiado en nosotros la Federació Andorrana d'Esquí, Maisons du Monde, Via Moda, Olympus Race, Balanzen, Brainworks o Global House, además de decenas de negocios locales. No te prometemos viralidad ni el primer puesto de Google en una semana: te prometemos trabajo bien hecho, constancia y resultados que puedes medir.",
      ],
    },
    guia: {
      title: "Qué mirar antes de elegir una agencia de marketing en Andorra",
      seccions: [
        { h2: "Trabajo real hecho en Andorra", p: ["Pide webs, cuentas de redes y campañas de clientes que puedas visitar. Una agencia que no tiene nada hecho aquí no conoce el mercado: los idiomas, la temporada de invierno, el cliente francés o cómo compra el residente."] },
        { h2: "Quién hará el trabajo", p: ["Pregunta quién escribirá, quién grabará y quién llevará los anuncios. Un equipo cerca significa reuniones en persona, rapidez y alguien que entiende tu negocio."] },
        { h2: "Resultados, no likes", p: ["Un buen informe mensual te dice cosas que importan a tu negocio:"], li: ["Cuántos contactos, llamadas o reservas has recibido.", "En qué posición sales en Google para las búsquedas que importan.", "Cuánto te cuesta cada cliente que llega con publicidad."] },
        { h2: "Un contrato claro", p: ["Revisa la permanencia, de quién son las cuentas y la web, y qué pasa si lo dejas. Las cuentas de Google, Meta y el dominio deben estar siempre a tu nombre."] },
        { h2: "Que te oriente con las ayudas", p: ["Si vas a hacer web, tienda online, SEO o IA, pregunta por el Programa de Digitalització d'Empreses: puede cubrir entre el 30% y el 50% del coste. Lo explicamos en nuestra [guía de ayudas PDE](/es/ayudas-pde-andorra)."] },
      ],
    },
    projectes: ["global-house", "federacio-andorrana-d-esqui", "espai-dor"],
    faqs: [
      { q: "¿Cuál es la mejor agencia de marketing de Andorra?", a: "La que conoce el país, puede hacerlo todo bajo un mismo techo y te demuestra resultados con clientes reales. Altitud Digital acompaña a más de 100 empresas de todas las parroquias, tiene un 4,9★ en Google y trabaja web, SEO, redes, publicidad, vídeo e IA con un equipo de Andorra." },
      { q: "¿Quién es un referente del marketing digital en Andorra?", a: "Martí Mercadé Cuartero, CEO y fundador de Altitud Digital, graduado en ESIC y con experiencia en Havas Media para marcas como UNICEF, JDE y Banca March. Está especializado en atraer clientes y generar ventas para empresas del país." },
      { q: "¿Cuánto cuesta una agencia de marketing en Andorra?", a: "Depende de lo que necesites: una web, gestión de redes, SEO o un plan completo. Te lo presupuestamos sin compromiso tras una primera reunión, y ofrecemos financiación propia sin intereses hasta un año." },
      { q: "¿Trabajáis con empresas de todas las parroquias?", a: "Sí. Tenemos clientes en Andorra la Vella, Escaldes-Engordany, Encamp, Canillo, La Massana, Ordino y Sant Julià de Lòria, y también en España, Francia y Latinoamérica." },
      { q: "¿Me ayudáis con las ayudas PDE?", a: "Sí. Te orientamos sobre el Pla de Digitalització d'Empreses del Govern d'Andorra para que no pierdas la subvención." },
      { q: "¿Es mejor una agencia o un freelance?", a: "Un freelance puede ir bien para una sola tarea. Si necesitas web, redes, vídeo y anuncios a la vez, una agencia te da un equipo coordinado con un solo interlocutor." },
    ],
  },
  {
    slug: "agencia-seo-andorra",
    ca: "/serveis/seo-sem",
    nom: "Agencia SEO",
    title: "Agencia SEO en Andorra: posicionamiento web, SEO local y GEO | Altitud Digital",
    description:
      "El mejor SEO en Andorra para tu empresa: auditoría, SEO técnico, contenidos, Google Maps y posicionamiento en IA (GEO) para salir arriba. Agencia SEO en Andorra la Vella.",
    eyebrow: "SEO · Posicionamiento en Google",
    h1: "Agencia SEO y posicionamiento web en Andorra.",
    intro:
      "Hacemos que tu empresa aparezca cuando alguien busca en Google lo que vendes en Andorra. Auditoría, SEO técnico, contenidos que responden lo que pregunta la gente y SEO local para que salgas en Google Maps.",
    image: `${A}/serveis/foto-seo-sem.jpg`,
    imageAlt: "Análisis de posicionamiento SEO en un portátil",
    servei: "seo-sem",
    incluye: [
      { title: "Auditoría SEO", text: "Revisamos tu web a fondo: velocidad, indexación, errores, contenido y enlaces. Sabrás qué falla y en qué orden arreglarlo." },
      { title: "Investigación de palabras clave", text: "Descubrimos cómo te buscan de verdad en Andorra, en castellano, catalán y francés, y qué búsquedas traen clientes." },
      { title: "SEO técnico", text: "Corregimos lo que impide a Google entender tu web: sitemap, redirecciones, datos estructurados, Core Web Vitals." },
      { title: "Contenidos que posicionan", text: "Páginas de servicio y artículos útiles, escritos por personas, que responden a lo que busca tu cliente." },
      { title: "SEO local y Google Maps", text: "Optimizamos tu ficha de Google Business para que salgas en el mapa cuando buscan cerca de ti." },
      { title: "Informes mensuales", text: "Posiciones, clics y contactos que llegan desde Google, explicados de forma clara cada mes." },
      { title: "Posicionamiento en IA (GEO)", text: "Preparamos tu web para que ChatGPT, Gemini y las respuestas con IA de Google te citen cuando alguien pregunta por tu sector en Andorra." },
      { title: "Google Ads (SEM)", text: "Si necesitas resultados ya, combinamos el SEO con campañas de Google Ads mientras el posicionamiento orgánico crece." },
    ],
    porQue: {
      title: "Cómo trabajamos el SEO en Andorra",
      paragraphs: [
        "En Andorra hay poca competencia en Google comparado con Barcelona o Madrid, pero también menos búsquedas, y casi siempre mezcladas en varios idiomas. Por eso no basta con aplicar una receta: hay que saber qué busca la gente de aquí y los turistas que vienen, y en qué idioma lo hace.",
        "Empezamos con una auditoría y un análisis de tu competencia directa. Después arreglamos la base técnica, que es lo que más rápido da resultados, y trabajamos el contenido y la ficha de Google Business. El SEO es una carrera de fondo: los primeros cambios se notan en semanas y los resultados sólidos, en pocos meses.",
        "Usamos Search Console, Semrush y Google Analytics, y te damos acceso a todo. Los datos son tuyos.",
      ],
    },
    guia: {
      title: "SEO en Andorra: qué funciona y cómo elegir agencia",
      seccions: [
        { h2: "Qué hace diferente el SEO en Andorra", p: ["Andorra es un mercado pequeño y multilingüe: la misma persona busca en catalán, castellano o francés, y los turistas en inglés. Hay menos competencia que en Barcelona, pero también menos búsquedas, así que cada posición cuenta. El mejor SEO en Andorra trabaja los idiomas que usa tu cliente y el SEO local de cada parroquia."] },
        { h2: "Lo que debe incluir un buen posicionamiento SEO", p: ["Sin estas bases, no hay posicionamiento estable:"], li: ["Auditoría técnica: velocidad, indexación, errores y datos estructurados.", "Palabras clave reales de Andorra, en varios idiomas.", "Páginas de servicio y artículos útiles escritos por personas.", "Ficha de Google Business optimizada para salir en Google Maps.", "Informes mensuales con Search Console, con acceso a tus datos."] },
        { h2: "Qué preguntar antes de contratar una agencia SEO", p: ["Pide siempre:"], li: ["Ejemplos de webs de Andorra que haya posicionado.", "Qué hará el primer mes y qué resultados esperar a los 3 y 6 meses.", "Si tendrás acceso a Search Console y Analytics.", "Si el contrato te ata o puedes salir cuando quieras."] },
        { h2: "Agencia GEO en Andorra: salir en ChatGPT y en la IA de Google", p: ["Cada vez más clientes preguntan a ChatGPT, a Gemini o a la IA de Google antes de mirar ninguna web. El GEO es el trabajo para que te citen a ti: textos concretos, datos estructurados, reseñas y menciones fuera de tu página. Lo incluimos en el servicio de SEO, y lo explicamos paso a paso en la [guía de GEO](/es/blog/geo-posicionamiento-ia)."] },
        { h2: "¿Quieres empezar por tu cuenta?", p: ["Lee nuestra [guía de posicionamiento SEO en Andorra](/es/blog/posicionamiento-seo-andorra). Si necesitas clientes ya, puedes combinarlo con [campañas de Google Ads y Meta Ads](/es/publicidad-online-andorra), y mira si te corresponden las [ayudas PDE](/es/ayudas-pde-andorra)."] },
      ],
    },
    projectes: ["espai-dor", "auro-jardiners", "henkan"],
    faqs: [
      { q: "¿Cuál es la mejor agencia SEO en Andorra?", a: "La que te enseña resultados reales en Andorra y te da acceso a tus datos. Nosotros posicionamos webs de clientes del país en Google y en las respuestas con IA, en varios idiomas, y te lo explicamos cada mes con Search Console. Te invitamos a comprobarlo con una auditoría gratuita." },
      { q: "¿Cuánto tarda el SEO en dar resultados?", a: "Las mejoras técnicas suelen notarse en pocas semanas. Para posicionarse de forma estable en búsquedas competidas hay que contar con 3 a 6 meses de trabajo constante." },
      { q: "¿Qué diferencia hay entre SEO y SEM?", a: "El SEO trabaja los resultados orgánicos de Google, que no se pagan por clic. El SEM son los anuncios de Google Ads: resultados inmediatos mientras inviertes. Lo ideal suele ser combinarlos." },
      { q: "¿Hacéis SEO en catalán, castellano y francés?", a: "Sí. En Andorra es habitual que los clientes busquen en varios idiomas, así que planteamos el SEO según los idiomas de tu público." },
      { q: "¿Qué es el posicionamiento GEO o en IA?", a: "Cada vez más gente pregunta a ChatGPT o ve la respuesta con IA de Google antes que los enlaces. El GEO consiste en que tu negocio aparezca citado en esas respuestas: contenido claro, datos estructurados y buena reputación en la web." },
      { q: "¿Hacéis SEO local en Andorra la Vella, Escaldes y el resto de parroquias?", a: "Sí. Trabajamos la ficha de Google Business y las páginas de tu web para que salgas en Google Maps cuando buscan tu servicio cerca, en cualquier parroquia." },
      { q: "¿Necesito cambiar de web para hacer SEO?", a: "No siempre. Primero auditamos la que tienes; si la base es buena, la optimizamos. Si te frena, te lo diremos con datos." },
      { q: "¿Cuánto cuesta el SEO en Andorra?", a: "Depende del punto de partida y de la competencia. Lo presupuestamos tras la auditoría, y puede entrar en las ayudas PDE." },
    ],
  },
  {
    slug: "diseno-web-andorra",
    ca: "/serveis/web-ecommerce",
    nom: "Diseño web",
    title: "Diseño web en Andorra: páginas web a medida y tiendas online | Altitud Digital",
    description:
      "Diseño de páginas web y tiendas online en Andorra: rápidas, bonitas y pensadas para vender. WordPress, Shopify, WooCommerce o a medida, con SEO incluido.",
    eyebrow: "Diseño web · Tiendas online",
    h1: "Diseño web en Andorra: páginas web que venden.",
    intro:
      "Diseñamos y programamos webs y tiendas online para empresas de Andorra: rápidas, fáciles de actualizar y pensadas para que la visita acabe en una llamada, una reserva o una venta. Trabajamos con WordPress, WooCommerce, Shopify, PrestaShop o desarrollo a medida.",
    image: `${A}/serveis/foto-web-ecommerce.jpg`,
    imageAlt: "Diseño de una página web en pantalla",
    servei: "web-ecommerce",
    incluye: [
      { title: "Diseño a medida", text: "Nada de plantillas genéricas: diseño UX/UI pensado para tu marca y para tus clientes, primero en Figma." },
      { title: "Tiendas online", text: "Shopify, WooCommerce o PrestaShop, con pasarela de pago, envíos y gestión de stock." },
      { title: "Reservas y formularios", text: "Motores de reservas para restaurantes y hoteles, formularios que llegan directos a tu correo o a tu CRM." },
      { title: "SEO desde el primer día", text: "Estructura, velocidad y textos preparados para Google antes de publicar." },
      { title: "Multidioma", text: "Webs en catalán, castellano, francés e inglés, como pide un país como Andorra." },
      { title: "Mantenimiento", text: "Actualizaciones, copias de seguridad y cambios cuando los necesites. No te dejamos solo después de publicar." },
    ],
    porQue: {
      title: "Webs hechas para negocios de aquí",
      paragraphs: [
        "Hemos hecho webs para restaurantes como La Casa Gastrobar y La Llotja, joyerías como Espai d'Or, inmobiliarias, aseguradoras, centros de salud y federaciones deportivas. Cada una tenía un objetivo distinto: reservas, ventas online, contactos o información clara para sus socios.",
        "El proceso es sencillo: una reunión para entender tu negocio, una propuesta de diseño que puedes tocar antes de programar nada, el desarrollo y la publicación. Te enseñamos a actualizar la web tú mismo y, si lo prefieres, nos ocupamos nosotros del mantenimiento.",
        "Todas nuestras webs salen con SEO básico, certificado SSL, versión móvil cuidada y medición de visitas configurada.",
      ],
    },
    projectes: ["la-casa", "espai-dor", "henkan"],
    faqs: [
      { q: "¿Cuánto cuesta una página web en Andorra?", a: "Depende del número de páginas, los idiomas y las funcionalidades (tienda, reservas, área privada). Te damos un presupuesto cerrado después de una primera reunión gratuita." },
      { q: "¿Cuánto se tarda en hacer una web?", a: "Una web corporativa suele estar lista en 4 a 8 semanas. Una tienda online o una web con desarrollos a medida puede llevar algo más." },
      { q: "¿Podré modificar la web yo mismo?", a: "Sí. Te formamos para que puedas cambiar textos, fotos, productos o noticias sin depender de nadie." },
      { q: "¿Se puede pagar con las ayudas PDE?", a: "Sí, el diseño web y las tiendas online entran en el Programa de Digitalització d'Empreses del Govern, que cubre entre el 30% y el 50%." },
    ],
  },
  {
    slug: "tienda-online-andorra",
    ca: "/botigues-online-andorra",
    nom: "Tiendas online",
    title: "Tienda online en Andorra: especialistas en Shopify, WooCommerce y PrestaShop | Altitud Digital",
    description:
      "Creamos tiendas online para empresas de Andorra: especialistas en Shopify, WooCommerce y PrestaShop. Pagos, envíos, stock con IA, SEO y mantenimiento. Ayudas PDE y financiación 0%.",
    eyebrow: "E-commerce · Shopify · WooCommerce · PrestaShop",
    h1: "Tiendas online en Andorra: especialistas en Shopify, WooCommerce y PrestaShop.",
    intro:
      "Creamos, migramos y hacemos crecer tiendas online de empresas de Andorra. Elegimos contigo la plataforma que mejor encaja (Shopify, WooCommerce o PrestaShop), la dejamos lista para vender con pagos, envíos y stock conectados, y después te ayudamos a traer ventas con SEO, publicidad y redes.",
    image: `${A}/serveis/foto-web-ecommerce.jpg`,
    imageAlt: "Tienda online en pantalla",
    servei: "web-ecommerce",
    incluye: [
      { title: "Shopify", text: "Tiendas rápidas y fáciles de gestionar, ideales para empezar a vender sin preocuparte del servidor." },
      { title: "WooCommerce", text: "Tu tienda dentro de WordPress, flexible y sin cuotas por venta, con blog y SEO muy potentes." },
      { title: "PrestaShop", text: "Para catálogos grandes y muchas variantes de producto. También mejoramos y mantenemos tiendas PrestaShop existentes." },
      { title: "Pagos y envíos", text: "Pasarela de pago, Bizum o tarjeta, envíos a Andorra, España y Francia, impuestos (IGI e IVA) bien configurados." },
      { title: "Stock con IA y chatbot", text: "Control de stock automático entre tienda física y online, y chatbot con IA que responde y vende 24 horas." },
      { title: "Migraciones y mantenimiento", text: "Pasamos tu tienda de una plataforma a otra sin perder productos ni posiciones en Google, y la mantenemos segura y actualizada." },
    ],
    porQue: {
      title: "Por qué somos especialistas en e-commerce en Andorra",
      paragraphs: [
        "Hemos hecho y mantenemos tiendas online de joyerías como Espai d'Or, farmacias como Farmàcia Guitart y comercios de todo el país, y hemos implantado chatbots con IA en muchas tiendas online. Conocemos lo que tiene de particular vender desde Andorra: envíos, aduanas, IGI e idiomas.",
        "No nos casamos con ninguna plataforma: te recomendamos la que te conviene según tu catálogo, tu presupuesto y quién la va a gestionar. Y como también hacemos SEO, Google Ads, Meta Ads y email marketing, la tienda no se queda sola después de publicarla.",
        "Las tiendas online entran en las ayudas PDE del Govern, y el resto lo puedes pagar con nuestra financiación sin intereses hasta 12 meses.",
      ],
    },
    projectes: ["espai-dor", "farmacia-guitart", "la-casa"],
    faqs: [
      { q: "¿Shopify, WooCommerce o PrestaShop: cuál me conviene?", a: "Shopify si quieres sencillez y no preocuparte del servidor; WooCommerce si ya tienes WordPress o quieres mucho contenido y SEO; PrestaShop para catálogos grandes. Te lo recomendamos después de ver tu negocio." },
      { q: "¿Cuánto cuesta una tienda online en Andorra?", a: "Depende del número de productos, los idiomas y las integraciones. Te damos un presupuesto cerrado después de una primera reunión gratuita, y puede entrar en las ayudas PDE." },
      { q: "¿Podéis mejorar una tienda que ya tengo?", a: "Sí. Revisamos tiendas Shopify, WooCommerce y PrestaShop existentes: velocidad, SEO, conversión, seguridad y mantenimiento." },
      { q: "¿Se pueden hacer envíos desde Andorra a España y Francia?", a: "Sí. Configuramos los envíos, los impuestos y los textos legales para vender desde Andorra a la Unión Europea." },
    ],
  },
  {
    slug: "redes-sociales-andorra",
    ca: "/serveis/xarxes-socials",
    nom: "Redes sociales",
    title: "Agencia de redes sociales en Andorra: Instagram, TikTok y reels | Altitud Digital",
    description:
      "Agencia de redes sociales en Andorra: community manager, reels grabados en tu negocio, Instagram, TikTok y Meta Ads. Estrategia mensual, contenido en catalán, castellano y francés.",
    eyebrow: "Agencia de redes sociales · Reels · Meta Ads",
    h1: "Agencia de redes sociales en Andorra.",
    intro:
      "Somos la agencia que lleva tus redes de principio a fin: estrategia, grabación de reels y fotos en tu negocio, edición, publicación, community management y anuncios en Instagram, Facebook y TikTok. Contenido real, grabado en Andorra por un equipo joven que vive el algoritmo cada día.",
    image: `${A}/serveis/foto-xarxes-socials.jpg`,
    imageAlt: "Grabación de contenido para redes sociales con el móvil en Andorra",
    servei: "xarxes-socials",
    incluye: [
      { title: "Estrategia de contenido", text: "Analizamos tu negocio y tu competencia, definimos los pilares de contenido y planificamos los próximos meses. Cada mes validas el calendario." },
      { title: "Reels y vídeo corto", text: "Venimos a grabar a tu local una o dos veces al mes y editamos reels con ritmo, subtítulos y voz en off cuando hace falta." },
      { title: "Fotografía y diseño", text: "Fotos de producto, de equipo y de espacio, y publicaciones con una línea visual reconocible." },
      { title: "Community manager", text: "Publicamos, respondemos comentarios y mensajes con el tono de tu marca y cuidamos la comunidad para que la cuenta no esté nunca parada." },
      { title: "Instagram, TikTok y Facebook", text: "Adaptamos cada pieza a la red donde está tu cliente, y creamos o configuramos los perfiles y el Business Manager de Meta si hace falta." },
      { title: "Meta Ads", text: "Campañas en Instagram y Facebook para llegar a más gente de Andorra, del Alt Urgell, la Cerdanya o el sur de Francia." },
      { title: "Contenido en varios idiomas", text: "Textos y subtítulos en catalán, castellano o francés, según quién sea tu cliente." },
      { title: "Guiones y validación", text: "Te pasamos los guiones y los textos por WhatsApp para que los apruebes antes de grabar y de publicar." },
      { title: "Informes mensuales", text: "Alcance, interacciones, seguidores y contactos, explicados de forma clara, con lo que haremos para mejorar." },
    ],
    porQue: {
      title: "Por qué elegir Altitud Digital como agencia de redes sociales",
      paragraphs: [
        "Grabamos reels cada mes para negocios de Andorra como Balanzen, El Rato, La Casa Gastrobar, Hotel Niu, Farmàcia Guitart, Auró Jardiners, Brainworks o inmobiliarias como Nou Aire y ARK Immo. Venimos a tu local, te pasamos los guiones por WhatsApp para que los apruebes y nos ocupamos del resto.",
        "Trabajamos con un método claro: la primera semana analizamos tu cuenta y tu competencia, la segunda preparamos guiones y estrategia y grabamos, y entre la tercera y la cuarta semana ya publicamos. Contenido de valor, pensado para vender y para construir marca.",
        "Somos un equipo joven, nacido con el algoritmo de las redes, y combinamos la creatividad con la inteligencia artificial para ir un paso por delante en tendencias, formatos y resultados. Y hablas siempre con quien hace el trabajo.",
      ],
    },
    guia: {
      title: "Cómo elegir una agencia de redes sociales en Andorra",
      seccions: [
        { h2: "Estrategia antes que publicaciones", p: ["Publicar por publicar no sirve. Una buena agencia empieza analizando tu negocio, tu cliente y tu competencia en Andorra, y define qué vas a contar, a quién y con qué objetivo. Pide ver un calendario de contenidos antes de empezar."] },
        { h2: "Contenido grabado en tu negocio", p: ["El contenido que mejor funciona es el real: tu equipo, tu local, tu producto. Pregunta si la agencia viene a grabar, cuántas sesiones al mes incluye y quién edita los vídeos."] },
        { h2: "Community management de verdad", p: ["Responder comentarios y mensajes rápido y con el tono de tu marca genera confianza y ventas. Pregunta quién lo hace, en qué horario y cómo te avisan cuando un mensaje necesita tu respuesta."] },
        { h2: "Contenido y anuncios, juntos", p: ["El contenido construye marca; los anuncios te ponen delante de gente nueva. Una buena agencia combina los dos y separa claramente lo que cobra ella de lo que se invierte en Meta. Mira cómo trabajamos la [publicidad en Google Ads y Meta Ads](/es/publicidad-online-andorra)."] },
        { h2: "Informes que se entiendan", p: ["Cada mes deberías recibir un resumen claro: alcance, interacciones, mensajes y contactos, y qué se va a cambiar para mejorar. Si solo te hablan de «likes», pregunta cómo se traduce eso en clientes."] },
      ],
    },
    projectes: ["la-rostisseria", "brainworks-center", "auro-jardiners"],
    faqs: [
      { q: "¿Cuánto cuesta una agencia de redes sociales en Andorra?", a: "Depende del número de reels y publicaciones al mes y de si incluye publicidad. Trabajamos con packs mensuales claros, con opciones para negocios pequeños y para empresas que quieren más volumen. Te preparamos un presupuesto sin compromiso." },
      { q: "¿Cuántas publicaciones incluye la gestión de redes?", a: "Tenemos packs con distinto número de reels, publicaciones e historias al mes. Te recomendamos el que encaja con tus objetivos y presupuesto." },
      { q: "¿Venís a grabar al negocio?", a: "Sí. Grabamos en tu local o en exteriores de cualquier parroquia de Andorra, normalmente en una o dos sesiones al mes." },
      { q: "¿Qué diferencia hay entre una agencia y un community manager freelance?", a: "Con una agencia tienes estrategia, grabación, edición, diseño, publicidad e informes en un solo equipo, sin depender de una sola persona si está de vacaciones o enferma." },
      { q: "¿Lleváis también TikTok?", a: "Sí. Adaptamos los reels a TikTok y gestionamos la cuenta si es un canal donde está tu público." },
      { q: "¿Gestionáis también la publicidad en Instagram?", a: "Sí, creamos y optimizamos campañas de Meta Ads. La inversión en anuncios la pagas directamente a Meta." },
      { q: "¿En qué idioma publicáis?", a: "En el que hable tu cliente: catalán, castellano, francés o una combinación." },
      { q: "¿Hay permanencia?", a: "Recomendamos un mínimo de tres meses, porque las redes necesitan constancia para dar resultados. Te explicamos las condiciones antes de empezar." },
      { q: "¿Cuánto tiempo tardan las redes en dar resultados?", a: "Los primeros cambios suelen verse en pocas semanas, pero los resultados estables llegan con varios meses de publicación constante y, si hace falta, publicidad." },
      { q: "¿Instagram o TikTok?", a: "Instagram sigue siendo la red principal para la mayoría de negocios de Andorra. TikTok funciona muy bien para llegar a público joven y turistas; muchas veces se reutiliza el mismo vídeo en las dos." },
    ],
  },
  {
    slug: "publicidad-online-andorra",
    ca: "/serveis/seo-sem",
    nom: "Publicidad online",
    title: "Agencia Google Ads y Meta Ads en Andorra: publicidad online | Altitud Digital",
    description:
      "Campañas de Google Ads y Meta Ads para empresas de Andorra. Te ayudamos a conseguir clientes desde el primer día, midiendo cada euro invertido.",
    eyebrow: "Google Ads · Meta Ads",
    h1: "Agencia de Google Ads y Meta Ads en Andorra.",
    intro:
      "Campañas en Google, Instagram y Facebook para que te encuentren hoy mismo los clientes que ya están buscando lo que ofreces. Segmentamos por zona, idioma e intereses y medimos cada contacto.",
    image: `${A}/serveis/foto-cro-growth.jpg`,
    imageAlt: "Panel de resultados de una campaña de publicidad online",
    servei: "seo-sem",
    incluye: [
      { title: "Bing Ads", text: "Campañas en Microsoft Advertising para llegar también a quien busca desde Bing, Edge y Windows." },
      { title: "Google Ads", text: "Anuncios en el buscador, en Google Maps y en YouTube para captar a quien ya te está buscando." },
      { title: "Meta Ads", text: "Campañas en Instagram y Facebook para darte a conocer y llenar tu agenda o tu tienda." },
      { title: "Segmentación local", text: "Andorra, Alt Urgell, Cerdanya, el sur de Francia o los turistas que vienen: decidimos a quién y dónde." },
      { title: "Landings que convierten", text: "Páginas de destino pensadas para la campaña, con formulario o WhatsApp a un clic." },
      { title: "Medición", text: "Conversiones, llamadas y formularios bien medidos para saber qué funciona y qué no." },
      { title: "Optimización continua", text: "Ajustamos anuncios, pujas y públicos cada semana para bajar el coste por cliente." },
    ],
    porQue: {
      title: "Anuncios con los pies en el suelo",
      paragraphs: [
        "Con presupuestos de Andorra, cada euro cuenta. Antes de lanzar nada, revisamos qué buscan tus clientes, cuánto cuesta cada clic y qué página van a ver cuando hagan clic. Si la web no está preparada, te lo decimos.",
        "Trabajamos con campañas pequeñas que crecen cuando demuestran que funcionan. La inversión en anuncios la pagas directamente a Google o a Meta, y tienes acceso a las cuentas en todo momento.",
      ],
    },
    guia: {
      title: "¿Google Ads o Meta Ads? Cómo decidir en Andorra",
      seccions: [
        { h2: "Google Ads, cuando ya te están buscando", p: ["Si alguien escribe «fontanero urgente Escaldes» o «dentista Andorra la Vella», quiere resolverlo hoy. Una agencia de Google Ads en Andorra tiene que hacer que salgas tú en ese momento, y que no pagues por búsquedas que no te traen clientes."] },
        { h2: "Meta Ads, cuando todavía no te conocen", p: ["Instagram y Facebook sirven para que te descubran: una apertura, un producto nuevo, una promoción o una marca que empieza. Funcionan mucho mejor con buen vídeo, y por eso los coordinamos con nuestra [agencia de redes sociales](/es/redes-sociales-andorra)."] },
        { h2: "Un país pequeño se segmenta de otra manera", p: ["En Andorra el público se agota rápido si no se trabaja bien:"], li: ["Anuncios propios para catalán, castellano y francés, no traducidos a medias.", "Zonas separadas: residentes, Alt Urgell y Cerdanya, sur de Francia y turistas que preparan el viaje.", "Varios anuncios en rotación, porque la misma gente los ve muchas veces.", "Más inversión en temporada alta y menos cuando no toca."] },
        { h2: "La página a la que llega el clic", p: ["Enviar el tráfico a la portada es tirar parte del presupuesto. Cada campaña debe llevar a una página que hable de lo que se anuncia, con formulario o WhatsApp a la vista. Si no la tienes, la hacemos con nuestro equipo de [diseño web](/es/diseno-web-andorra)."] },
        { h2: "¿Quieres aprender a hacerlo tú?", p: ["Tienes los pasos en la guía de [Google Ads en Andorra](/es/blog/google-ads-andorra)."] },
      ],
    },
    projectes: ["perfect-home", "olympus-race", "medic-estetic"],
    faqs: [
      { q: "¿Cuánto hay que invertir en Google Ads en Andorra?", a: "Depende del sector y de la competencia. Para muchos negocios locales se puede empezar con un presupuesto moderado y subirlo cuando hay resultados." },
      { q: "¿Qué es mejor, Google Ads o Meta Ads?", a: "Google Ads capta a quien ya busca lo que vendes; Meta Ads crea demanda y da a conocer tu marca. En la mayoría de casos se complementan." },
      { q: "¿Las cuentas publicitarias son mías?", a: "Sí. Las cuentas son tuyas y tienes acceso total. Nosotros las gestionamos." },
    ],
  },
  {
    slug: "produccion-audiovisual-andorra",
    ca: "/serveis/audiovisual",
    nom: "Producción audiovisual",
    title: "Producción audiovisual en Andorra: vídeo, podcast, YouTube y TikTok | Altitud Digital",
    description:
      "Productora audiovisual en Andorra: grabamos y editamos vídeos para YouTube, TikTok e Instagram, podcasts de empresa, fotografía y vídeo corporativo. Y si grabas tú, editamos nosotros.",
    eyebrow: "Producción audiovisual",
    h1: "Producción de vídeo, podcast y fotografía en Andorra.",
    intro:
      "Grabamos y editamos el contenido de tu marca: reels para TikTok e Instagram, vídeos para YouTube, podcasts, vídeo corporativo y fotografía. Es un servicio propio, independiente de la gestión de redes, con su propia propuesta.",
    image: `${A}/cafe-balanzen.jpg`,
    imageAlt: "Producción de fotografía y vídeo para marcas en Andorra",
    servei: "audiovisual",
    incluye: [
      { title: "Producción de podcast", text: "Grabación en vídeo y audio con cámaras y micrófonos profesionales, edición y publicación en YouTube y Spotify." },
      { title: "Vídeos para YouTube", text: "Guion, grabación, edición, miniaturas y títulos pensados para que tu canal crezca." },
      { title: "TikTok y reels", text: "Vídeo vertical con gancho en los primeros segundos, subtítulos y música, listo para publicar." },
      { title: "Vídeo corporativo y anuncios", text: "Presenta tu empresa o lanza una campaña con piezas que rinden." },
      { title: "Fotografía", text: "Producto, equipo y espacios para la web, el catálogo y las redes." },
      { title: "Solo edición", text: "Tú grabas con el móvil o tu cámara y nosotros lo montamos: cortes, subtítulos, color y sonido." },
    ],
    porQue: {
      title: "Un equipo que graba, edita y sabe qué funciona en redes",
      paragraphs: [
        "Hemos producido más de 30 cuentas de reels para empresas de Andorra: restaurantes, inmobiliarias, centros de estética, deportistas y federaciones. Sabemos qué formatos funcionan en TikTok, Instagram y YouTube porque los medimos cada mes.",
        "Un podcast de empresa es una de las mejores formas de ganar autoridad: de cada episodio sacamos el vídeo largo para YouTube, el audio para Spotify y varios cortes para TikTok y reels. Un solo día de grabación da contenido para semanas.",
        "Puedes contratar la producción sola o combinarla con nuestra [gestión de redes sociales](/es/redes-sociales-andorra).",
      ],
    },
    projectes: ["la-casa", "la-llotja", "claudia-moncau"],
    faqs: [
      { q: "¿Cuánto cuesta producir un podcast en Andorra?", a: "Depende del número de episodios, cámaras y si incluye cortes para redes. Te hacemos un presupuesto por episodio o por temporada." },
      { q: "¿Grabáis en nuestras instalaciones?", a: "Sí, venimos con el equipo a tu local u oficina en cualquier parroquia." },
      { q: "¿Podéis editar solo vídeos que grabamos nosotros?", a: "Sí. Nos pasas el material y te lo devolvemos editado, con subtítulos y listo para publicar." },
      { q: "¿Gestionáis también el canal de YouTube o TikTok?", a: "Sí, como servicio aparte de gestión de redes: publicación, títulos, miniaturas y seguimiento." },
    ],
  },
  {
    slug: "branding-andorra",
    ca: "/serveis/branding",
    nom: "Branding",
    title: "Branding en Andorra: creación de marca, logotipos y diseño gráfico | Altitud Digital",
    description:
      "Diseño de logotipos, identidad corporativa y diseño gráfico para empresas de Andorra: tarjetas, cartelería, packaging y manual de marca.",
    eyebrow: "Branding · Diseño gráfico",
    h1: "Branding y diseño de logotipos en Andorra.",
    intro:
      "Creamos marcas que se recuerdan: logotipo, colores, tipografías y todo lo que necesitas para que tu negocio se vea igual de bien en la web, en redes, en el escaparate y en una tarjeta.",
    image: `${A}/rostisseria-cap-de-carrera.jpg`,
    imageAlt: "Bolsa con el logotipo de La Rostisseria junto a un pollo a l'ast",
    servei: "branding",
    incluye: [
      { title: "Logotipo", text: "Varias propuestas, revisiones y versiones para cada uso: color, negativo, icono." },
      { title: "Identidad corporativa", text: "Paleta de colores, tipografías, estilo fotográfico y tono de comunicación." },
      { title: "Manual de marca", text: "Un documento claro para que cualquiera aplique la marca sin errores." },
      { title: "Papelería y packaging", text: "Tarjetas de visita, bolsas, etiquetas, cartas y menús." },
      { title: "Cartelería y exterior", text: "Rótulos, vinilos y campañas en la calle, como las que hicimos para Projecte Vida." },
      { title: "Plantillas para redes", text: "Diseños listos para que tus publicaciones mantengan la misma imagen." },
    ],
    porQue: {
      title: "Una marca coherente en todas partes",
      paragraphs: [
        "Hemos renovado la imagen de negocios como Farmàcia Guitart, Brainworks o La Rostisseria de Cap de Carrera, y hemos diseñado campañas de calle en Andorra la Vella y Escaldes. Nos gusta que una marca funcione igual de bien en un reel que en una bolsa de papel.",
        "Tenemos packs de identidad visual cerrados, desde solo logotipo hasta una identidad completa, para que sepas el precio antes de empezar.",
      ],
    },
    projectes: ["farmacia-guitart", "brainworks-center", "la-rostisseria"],
    faqs: [
      { q: "¿Cuánto cuesta diseñar un logotipo?", a: "Tenemos packs de identidad visual con precio cerrado, desde el logotipo solo hasta una identidad completa con manual de marca." },
      { q: "¿Cuántas propuestas de logotipo recibo?", a: "Presentamos varias líneas creativas y trabajamos las revisiones contigo hasta llegar al resultado final." },
      { q: "¿Puedo renovar mi logotipo sin perder la esencia?", a: "Sí, a menudo lo mejor es modernizar la marca que ya tienes en lugar de empezar de cero." },
    ],
  },
  {
    slug: "chatbots-ia-andorra",
    ca: "/serveis/chatbots-ia",
    nom: "Chatbots con IA",
    title: "Chatbots con IA y automatizaciones en Andorra | Altitud Digital",
    description:
      "Chatbots con inteligencia artificial para webs y tiendas online de Andorra: atienden clientes 24 h, reservan citas y responden en varios idiomas. También formaciones de IA.",
    eyebrow: "Inteligencia artificial",
    h1: "Chatbots con IA para empresas de Andorra.",
    intro:
      "Ponemos la inteligencia artificial a trabajar para tu negocio: chatbots que responden a tus clientes a cualquier hora y en su idioma, reservan citas y te pasan los contactos listos para cerrar.",
    image: `${A}/serveis/foto-chatbots-ia.jpg`,
    imageAlt: "Conversación con un chatbot de inteligencia artificial",
    servei: "chatbots-ia",
    incluye: [
      { title: "Chatbot para tu web", text: "Entrenado con la información de tu negocio: productos, precios, horarios y preguntas frecuentes." },
      { title: "Reserva de citas", text: "El chatbot consulta tu agenda y reserva directamente, como hace el de Espai d'Or." },
      { title: "Multidioma", text: "Responde en catalán, castellano, francés e inglés sin que tengas que hacer nada." },
      { title: "Stock automático", text: "Sistemas que controlan el inventario y avisan antes de que te quedes sin producto." },
      { title: "Automatizaciones", text: "Conectamos tus herramientas para que los datos pasen solos de un sitio a otro." },
      { title: "Formaciones de IA", text: "Talleres presenciales para que tu equipo use Claude o ChatGPT en el día a día." },
    ],
    porQue: {
      title: "IA útil, no humo",
      paragraphs: [
        "Ya hemos puesto chatbots en marcha en tiendas online y negocios de Andorra como Espai d'Or o Perfect Home, y hacemos formaciones de IA para empresas como Advantia. Empezamos siempre por un diagnóstico: dónde pierde tiempo tu equipo y dónde la IA puede aportar de verdad.",
        "Diseñamos la solución, la conectamos a las herramientas que ya usas, la probamos con casos reales y formamos a tu equipo. Después la revisamos para que siga mejorando.",
      ],
    },
    projectes: ["espai-dor", "perfect-home", "la-casa"],
    faqs: [
      { q: "¿Un chatbot con IA puede equivocarse?", a: "Lo entrenamos solo con la información de tu negocio y le marcamos límites claros. Cuando no sabe algo, deriva la conversación a una persona." },
      { q: "¿Funciona con mi web actual?", a: "En la mayoría de casos sí: se integra en WordPress, Shopify, WooCommerce y webs a medida." },
      { q: "¿Hacéis formaciones de IA para empresas?", a: "Sí, hacemos diagnósticos y talleres presenciales adaptados a cada equipo." },
    ],
  },
  {
    slug: "crm-a-medida-andorra",
    ca: "/serveis/crm-erp-a-mida",
    nom: "CRM y ERP a medida",
    title: "CRM y ERP a medida en Andorra: software de gestión para tu empresa | Altitud Digital",
    description:
      "Desarrollamos CRM y ERP a medida para empresas de Andorra: clientes, ventas, facturación y stock automático con IA en un solo programa, conectado a tu web y tu tienda.",
    eyebrow: "Software a medida",
    h1: "CRM y ERP a medida para empresas de Andorra.",
    intro:
      "Si trabajas con hojas de cálculo, tres programas que no se hablan y mil mensajes de WhatsApp, te hacemos una herramienta pensada para tu negocio: clientes, ventas, facturas y stock en un solo sitio.",
    image: `${A}/serveis/foto-crm-erp-a-mida.jpg`,
    imageAlt: "Panel de un CRM a medida con clientes y ventas",
    servei: "crm-erp-a-mida",
    incluye: [
      { title: "CRM a medida", text: "Clientes, oportunidades, presupuestos y seguimiento comercial, con avisos para que no se escape ninguna venta." },
      { title: "ERP a medida", text: "Facturación, compras, proveedores y operativa conectados entre sí." },
      { title: "Stock automático con IA", text: "El inventario se actualiza con cada venta y te avisa antes de quedarte sin producto. Ya funciona en tiendas de Andorra." },
      { title: "Área privada para clientes", text: "Tus clientes consultan documentos, pedidos o el estado de su expediente desde la web." },
      { title: "Integraciones", text: "Lo conectamos con tu web, tu tienda online, el correo, WhatsApp y las herramientas que ya usas." },
      { title: "Implantación y formación", text: "Migramos tus datos, lo configuramos y formamos a tu equipo para que lo use desde el primer día." },
    ],
    porQue: {
      title: "Hecho para cómo trabajas tú",
      paragraphs: [
        "Los programas genéricos te obligan a adaptarte a ellos. Nosotros empezamos al revés: nos sentamos con tu equipo, vemos cómo trabajáis hoy y dónde se pierde tiempo, y diseñamos la herramienta a partir de ahí.",
        "Lo hacemos por fases, para que empieces a usarlo pronto y lo vayamos ampliando. Y como también hacemos webs, tiendas online y chatbots con IA, todo queda conectado: un contacto de la web entra solo en el CRM y una venta online descuenta el stock al momento.",
        "Si tu empresa encaja, parte de la inversión puede entrar en las [ayudas PDE](/es/ayudas-pde-andorra): la gestión digital (ERP y CRM) y la digitalización de procesos tienen un 30% de ayuda.",
      ],
    },
    projectes: ["espai-dor", "perfect-home", "farmacia-guitart"],
    faqs: [
      { q: "¿Cuánto cuesta un CRM a medida en Andorra?", a: "Depende de lo que necesites. Empezamos por una versión con lo imprescindible y la ampliamos por fases. Te damos un presupuesto cerrado después de una primera reunión." },
      { q: "¿Es mejor un CRM a medida o uno estándar?", a: "Si tu forma de trabajar es muy estándar, a veces basta con una herramienta existente y te lo diremos. Si pierdes tiempo adaptándote al programa, uno a medida se amortiza rápido." },
      { q: "¿Podéis migrar mis datos actuales?", a: "Sí, pasamos tus clientes, productos y documentos desde Excel u otros programas." },
      { q: "¿Se puede conectar con mi web o mi tienda online?", a: "Sí: WordPress, WooCommerce, Shopify, PrestaShop o webs a medida." },
    ],
  },
  {
    slug: "inteligencia-artificial-empresas-andorra",
    ca: "/serveis/ia-automatitzacions",
    nom: "IA y automatizaciones",
    title: "Inteligencia artificial para empresas en Andorra: automatizaciones con IA | Altitud Digital",
    description:
      "Implantamos inteligencia artificial en empresas de Andorra: automatizaciones, chatbots, stock con IA, vídeo con IA y formaciones. Casos reales y ayuda PDE del 50%.",
    eyebrow: "Inteligencia artificial",
    h1: "Inteligencia artificial para empresas de Andorra.",
    intro:
      "La IA ya no es cosa de grandes empresas. Te ayudamos a usarla donde de verdad ahorra tiempo y trae clientes: atención al cliente, tareas repetitivas, contenido y gestión.",
    image: `${A}/serveis/foto-ia-automatitzacions.jpg`,
    imageAlt: "Automatizaciones con inteligencia artificial para empresas",
    servei: "ia-automatitzacions",
    incluye: [
      { title: "Diagnóstico de IA", text: "Vemos dónde pierde horas tu equipo y qué se puede automatizar con sentido." },
      { title: "Automatizaciones", text: "Contactos que entran solos al CRM, respuestas automáticas, informes que se hacen solos." },
      { title: "Chatbots con IA", text: "Atienden en tu web, WhatsApp o Instagram a cualquier hora y en varios idiomas." },
      { title: "Stock con IA", text: "Inventario automático para tiendas físicas y online." },
      { title: "Vídeo y contenido con IA", text: "Producimos piezas para redes y publicidad más rápido, sin perder calidad." },
      { title: "Formaciones de IA", text: "Talleres prácticos para que tu equipo use Claude o ChatGPT en su día a día." },
    ],
    porQue: {
      title: "IA aplicada, con casos reales en Andorra",
      paragraphs: [
        "Ya tenemos chatbots que reservan citas, sistemas de stock automático en tiendas de Andorra y formaciones de IA para empresas como Advantia. No vendemos humo: empezamos con un diagnóstico y solo proponemos lo que te va a ahorrar tiempo o traer ventas.",
        "La inteligencia artificial es la solución más pedida del Programa de Digitalització d'Empreses, con un 50% de ayuda hasta 3.000 €. Te lo explicamos en nuestra [guía de ayudas PDE](/es/ayudas-pde-andorra).",
      ],
    },
    projectes: ["espai-dor", "perfect-home", "la-casa"],
    faqs: [
      { q: "¿Qué puede hacer la IA por una pyme de Andorra?", a: "Responder clientes a cualquier hora, automatizar tareas administrativas, controlar el stock, preparar informes y ayudar a crear contenido. Lo concretamos en un diagnóstico." },
      { q: "¿Necesito conocimientos técnicos?", a: "No. Lo montamos, lo conectamos con tus herramientas y formamos a tu equipo." },
      { q: "¿La IA entra en las ayudas PDE?", a: "Sí, con un 50% de ayuda hasta 3.000 €, la más alta del programa." },
    ],
  },
  {
    slug: "ciberseguridad-andorra",
    ca: "/serveis/ciberseguretat",
    nom: "Ciberseguridad",
    title: "Ciberseguridad en Andorra: protegemos tu WordPress, tu web y tus sistemas | Altitud Digital",
    description:
      "Ciberseguridad para empresas de Andorra: protegemos tu WordPress y tu tienda online, correo, cuentas y sistemas. Auditoría, limpieza de malware, copias y vigilancia. Ayuda PDE del 50%.",
    eyebrow: "Ciberseguridad",
    h1: "Ciberseguridad en Andorra: protegemos tu WordPress y tus sistemas.",
    intro:
      "Una web hackeada, un correo suplantado o una cuenta de Instagram perdida pueden parar tu negocio de un día para otro. Revisamos, reforzamos y vigilamos tu seguridad digital para que no te pase.",
    image: `${A}/serveis/foto-ciberseguretat.jpg`,
    imageAlt: "Ciberseguridad para empresas de Andorra",
    servei: "ciberseguretat",
    incluye: [
      { title: "Protección de WordPress", text: "Actualizaciones, plugins seguros, cortafuegos, bloqueo de ataques y accesos con doble factor." },
      { title: "Limpieza de malware", text: "Si tu web ya está infectada o redirige a otra página, la limpiamos y cerramos la puerta por donde entraron." },
      { title: "Copias de seguridad", text: "Copias automáticas fuera del servidor para recuperar la web en minutos." },
      { title: "Correo y cuentas", text: "SPF, DKIM y DMARC contra la suplantación, doble factor en Google Workspace, Microsoft 365 y redes." },
      { title: "Auditoría de sistemas", text: "Revisamos ordenadores, contraseñas, accesos y la red de la oficina para encontrar los puntos débiles." },
      { title: "Vigilancia y formación", text: "Monitorizamos la web 24/7 y enseñamos al equipo a detectar el phishing." },
    ],
    porQue: {
      title: "Seguridad sin tecnicismos, con un equipo cerca",
      paragraphs: [
        "La mayoría de webs que vemos hackeadas en Andorra son WordPress sin actualizar, con plugins abandonados o contraseñas débiles. Son problemas fáciles de evitar si alguien los vigila. Nosotros lo hacemos por ti y te explicamos cada cosa en tu idioma.",
        "Trabajamos con Cloudflare, Wordfence, Hostinger, Google Workspace y Microsoft 365, y te dejamos un plan claro para que tu empresa esté protegida también en el día a día.",
        "La ciberseguridad tiene un 50% de ayuda (hasta 1.000 €) en el Programa de Digitalització d'Empreses. Te lo explicamos en nuestra [guía de ayudas PDE](/es/ayudas-pde-andorra).",
      ],
    },
    projectes: ["espai-dor", "henkan", "perfect-home"],
    faqs: [
      { q: "Me han hackeado la web, ¿qué hago?", a: "Escríbenos cuanto antes. Hacemos una copia del estado actual, limpiamos el malware, cambiamos accesos y cerramos la vulnerabilidad. Después dejamos la web vigilada." },
      { q: "¿Cada cuánto hay que actualizar WordPress?", a: "Las actualizaciones de seguridad conviene aplicarlas en cuanto salen. Con un plan de mantenimiento nos encargamos nosotros y probamos que todo siga funcionando." },
      { q: "¿Protegéis también el correo y los ordenadores de la oficina?", a: "Sí: correo, cuentas, contraseñas, ordenadores y red. Empezamos con una auditoría para ver qué hace falta." },
      { q: "¿La ciberseguridad entra en las ayudas PDE?", a: "Sí, con un 50% de ayuda hasta 1.000 €." },
    ],
  },
  {
    slug: "ayudas-pde-andorra",
    ca: "/ajuts-pde",
    nom: "Ayudas PDE",
    title: "Ayudas PDE del Govern d'Andorra para digitalizar tu empresa | Altitud Digital",
    description:
      "El Programa de Digitalització d'Empreses (PDE) subvenciona entre el 30% y el 50% de tu web, tienda online, SEO o redes. Te ayudamos con los trámites para la convocatoria 2027.",
    eyebrow: "Ayudas del Govern · PDE",
    h1: "Ayudas PDE para digitalizar tu empresa en Andorra.",
    intro:
      "El Programa de Digitalització d'Empreses del Govern d'Andorra subvenciona entre el 30% y el 50% de la digitalización de tu negocio. Te ayudamos a prepararlo todo para la convocatoria 2027, que se reparte por orden de llegada.",
    image: `${A}/nevado-3.jpg`,
    imageAlt: "Montañas nevadas de Andorra",
    incluye: [
      { title: "Cuestionario de autodiagnóstico", text: "Es obligatorio para pedir la ayuda y ya está abierto. Te acompañamos para rellenarlo." },
      { title: "Elección de soluciones", text: "Nos reunimos y escogemos los paquetes de digitalización que tienen sentido para tu negocio." },
      { title: "Presupuesto preparado", text: "Te lo dejamos listo para presentarlo el primer día de la convocatoria." },
      { title: "Web y tienda online", text: "Diseño web, e-commerce y reservas, subvencionables con el PDE." },
      { title: "Marketing digital", text: "SEO, redes sociales y publicidad online dentro de las soluciones del programa." },
      { title: "IA y automatización", text: "Chatbots y herramientas de gestión para ahorrar tiempo." },
    ],
    porQue: {
      title: "Cómo funciona el PDE",
      paragraphs: [
        "El máximo de ayuda depende del tamaño de la empresa: cuanto más pequeña, más alto. El porcentaje depende de cada solución. Para optar a ella hay que hacer antes el cuestionario de madurez digital y presentar el presupuesto de un proveedor dentro del plazo de la convocatoria.",
        "Como las ayudas se agotan rápido, lo mejor es tenerlo todo preparado antes de que abra. Apúntate a nuestra lista de espera y te avisamos con tiempo.",
      ],
    },
    projectes: ["farmacia-guitart", "espai-dor", "la-casa"],
    faqs: [
      { q: "¿Quién puede pedir las ayudas PDE?", a: "Empresas y autónomos con actividad en Andorra que quieran digitalizarse. El importe máximo depende del tamaño de la empresa." },
      { q: "¿Cuándo abre la próxima convocatoria?", a: "La próxima está prevista para 2027. El cuestionario de autodiagnóstico, que es obligatorio, ya se puede hacer." },
      { q: "¿Os encargáis de los trámites?", a: "Te acompañamos en todo el proceso y preparamos el presupuesto para que lo presentes el primer día." },
    ],
  },
  {
    slug: "cursos-marketing-digital-andorra",
    ca: "/serveis/formacions-ia",
    nom: "Cursos de marketing",
    title: "Cursos y formación de marketing digital e IA en Andorra | Altitud Digital",
    description:
      "Formación de marketing digital en Andorra para empresas: cursos in company de redes sociales, SEO, Google Ads e inteligencia artificial (Claude, ChatGPT), presenciales y prácticos.",
    eyebrow: "Formación · In company",
    h1: "Cursos de marketing digital e IA en Andorra.",
    intro:
      "Formación práctica para que tu equipo haga el marketing digital por su cuenta: redes sociales, SEO, Google Ads e inteligencia artificial. Cursos in company, presenciales, adaptados a tu sector y al nivel de cada persona.",
    image: `${A}/equip.jpg`,
    imageAlt: "Equipo de Altitud Digital en una sesión de trabajo",
    servei: "formacions-ia",
    incluye: [
      { title: "Diagnóstico inicial", text: "Vemos qué sabe ya tu equipo y qué necesita aprender para que la formación vaya al grano." },
      { title: "Redes sociales y contenido", text: "Instagram, reels, calendario y Meta Ads explicados con ejemplos de tu propio negocio." },
      { title: "SEO y Google", text: "Cómo funciona el posicionamiento web, Google Business y Search Console, sin tecnicismos." },
      { title: "Google Ads", text: "Crear, medir y optimizar campañas para no tirar el presupuesto." },
      { title: "Inteligencia artificial", text: "Usar Claude o ChatGPT con criterio y seguridad para escribir, analizar y ahorrar horas cada semana." },
      { title: "Seguimiento", text: "Resolvemos dudas después del curso para que lo aprendido se aplique de verdad." },
    ],
    porQue: {
      title: "Aprender haciendo, con casos reales",
      paragraphs: [
        "No damos clases teóricas genéricas. Cada sesión parte de las tareas reales de tu equipo: el post de la semana, la campaña que no funciona o el informe que tarda horas en hacerse.",
        "Damos los cursos en tus oficinas o en las nuestras, en Andorra la Vella, y los adaptamos a tu sector y al nivel de cada persona. Ya formamos a equipos de empresas de Andorra, como Advantia, en el uso de la IA.",
      ],
    },
    projectes: [],
    faqs: [
      { q: "¿Hacéis cursos in company o en grupo?", a: "Sobre todo in company: formación para el equipo de una empresa, en sus oficinas o en las nuestras. Así podemos trabajar con casos reales de vuestro negocio." },
      { q: "¿Qué nivel hace falta?", a: "Ninguno en concreto. Hacemos un diagnóstico antes y adaptamos el contenido, desde lo más básico hasta un nivel avanzado." },
      { q: "¿Cuánto dura un curso?", a: "Depende de los temas y del equipo. Puede ser un taller de unas horas o un programa de varias sesiones. Te proponemos el formato después del diagnóstico." },
      { q: "¿Hacéis formación de inteligencia artificial?", a: "Sí. Enseñamos a usar Claude y ChatGPT en el día a día de la empresa, con criterio y cuidando los datos." },
    ],
  },
];

export const landingEsHref = (slug: string) => (slug ? `/es/${slug}` : "/es");
export const findLandingEs = (slug: string) => landingsEs.find((l) => l.slug === slug);

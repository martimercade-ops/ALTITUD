/**
 * Articles del blog en castellà, pensats per a cerques reals de Search Console
 * on encara som lluny (seo andorra, diseño web andorra, google ads andorra, GEO).
 * Als paràgrafs, [text](/ruta) es converteix en un enllaç intern.
 */

export interface ArticleEs {
  slug: string;
  title: string;
  description: string;
  h1: string;
  /** Data de publicació (ISO) */
  date: string;
  minutos: number;
  categoria: string;
  intro: string;
  secciones: { h2: string; p: string[]; li?: string[] }[];
  /** Landing del servei relacionat (crida final) */
  landing: { href: string; label: string };
  faqs?: { q: string; a: string }[];
}

export const articlesEs: ArticleEs[] = [
  {
    slug: "claude-gestoria-andorra-caso-real",
    title: "Claude en una gestoría de Andorra: caso real y 8 tareas para empezar | Altitud Digital",
    description: "Cómo formamos a las 19 personas de Advantia en Claude, 8 tareas en las que una gestoría o asesoría gana tiempo y qué no hay que hacer nunca con los datos de los clientes.",
    h1: "Claude en una gestoría: un caso real en Andorra y 8 tareas para empezar",
    date: "2026-12-31",
    minutos: 7,
    categoria: "IA",
    intro: "Entre noviembre y diciembre de 2026 formamos a las 19 personas de [Advantia Assessors](/projectes/advantia), en Andorra la Vella, para que trabajaran con Claude, en colaboración con Westlabs. Aquí contamos cómo lo organizamos y por qué tareas empezaríamos en cualquier asesoría o gestoría.",
    secciones: [
      { h2: "Cómo organizamos la formación", p: ["Una gestoría tiene tres problemas que no tiene una tienda: normas que cambian, datos muy delicados y muy poco tiempo libre. Por eso no hicimos un curso de un día entero, sino cuatro pasos cortos:"], li: ["Una sesión en línea con todo el equipo: qué es la IA, qué puede hacer y qué no.", "Protección de datos antes de tocar nada.", "Talleres presenciales en grupos pequeños, por áreas: fiscal y contable, laboral y legal.", "Una jornada final en la que cada persona presentó un proyecto pensado para su trabajo."] },
      { h2: "Antes de nada: lo que no hay que hacer", p: ["La IA se equivoca con mucha seguridad. En una gestoría, eso significa que hay líneas que no se cruzan:"], li: ["No enviar nada a un cliente sin que lo haya revisado una persona.", "No dar por buena una norma, un plazo o un porcentaje sin comprobarlo en la fuente oficial.", "No usar cuentas personales con datos de clientes: hacen falta cuentas de empresa y saber adónde van los datos.", "No pegar más datos de los necesarios. Muchas veces el nombre y el número de documento no hacen ninguna falta."] },
      { h2: "8 tareas por las que empezar", p: ["Son ejemplos de trabajos repetitivos, fáciles de revisar y con poco riesgo. Elige dos y deja el resto para más adelante."], li: ["Convertir un correo largo de un cliente en una lista de lo que pide y lo que falta.", "Escribir el primer borrador de una respuesta, con el tono del despacho.", "Explicar una carta de la Administración con palabras que el cliente entienda.", "Hacer la lista de documentos que hay que pedir para cada trámite.", "Pasar las notas de una reunión a acta, con tareas y responsables.", "Traducir comunicaciones entre catalán, castellano, francés e inglés.", "Comparar dos versiones de un contrato y marcar qué ha cambiado.", "Preparar la guía interna de una tarea que ahora solo sabe hacer una persona."] },
      { h2: "Las herramientas que más ayudan a un equipo", p: ["Claude no es solo un chat. Para un equipo, la diferencia está en lo que hay alrededor: los proyectos, con las instrucciones y los documentos de cada área; las skills, que guardan la forma de trabajar del despacho para que todos lo hagan igual; y las tareas programadas, que preparan un resumen el día que toca.", "En la [ficha del proyecto](/projectes/advantia) están las nueve herramientas que se trabajaron, con un ejemplo de cada una."] },
      { h2: "Cómo saber si merece la pena", p: ["Antes de empezar, apunta cuánto tiempo os llevan hoy dos o tres tareas. Vuelve a mirarlo al cabo de un mes. Si no baja, o la tarea no era la buena o nadie lo está usando, y las dos cosas tienen arreglo.", "La otra señal es más sencilla: si el equipo lo abre cada día sin que nadie se lo pida, funciona."] },
    ],
    landing: { href: "/es/cursos-marketing-digital-andorra", label: "Ver las formaciones de IA" },
    faqs: [
      { q: "¿Claude puede sustituir a un gestor?", a: "No. Puede preparar borradores, ordenar información y ahorrar trabajo repetitivo, pero el criterio, la revisión y la responsabilidad son del gestor." },
      { q: "¿Es seguro usar IA con datos de clientes?", a: "Depende de cómo se haga. Hacen falta cuentas de empresa, saber dónde se tratan los datos, usar solo los imprescindibles y tener unas normas internas por escrito. Consúltalo con quien os lleva la protección de datos." },
      { q: "¿Cuánto dura una formación así?", a: "En Advantia fue una sesión en línea, talleres en grupos pequeños y una jornada final, repartidos en unas dos semanas. Se adapta al tamaño del equipo." },
    ],
  },
  {
    slug: "cambiar-web-sin-perder-posiciones-google",
    title: "Cambiar de web sin perder posiciones en Google: lista de control | Altitud Digital",
    description: "Qué hacer antes, el día y después de publicar una web nueva para que no pierda posiciones en Google: redirecciones, idiomas, títulos, sitemap y Search Console.",
    h1: "Cambiar de web sin perder posiciones en Google: la lista de control",
    date: "2026-12-31",
    minutos: 6,
    categoria: "SEO",
    intro: "Una web nueva puede ser más bonita, más rápida y, aun así, recibir menos visitas que la antigua. Casi siempre es porque nadie le explicó a Google qué había cambiado. Esta es la lista que hay que repasar, y en Andorra hay un punto que se suele olvidar: los idiomas.",
    secciones: [
      { h2: "Antes: haz la foto de lo que ya funciona", p: ["No se puede proteger lo que no se ha medido. Antes de tocar nada, guarda:"], li: ["Las búsquedas y las páginas que te traen visitas, en Search Console (últimos 12 meses).", "La lista completa de direcciones de la web antigua.", "Los títulos y los textos de las páginas que ya salen bien.", "Las webs que te enlazan y a qué página lo hacen."] },
      { h2: "El idioma de la portada importa más de lo que parece", p: ["Muchas webs de Andorra cambian de idioma principal al renovarse: la portada pasa de castellano a catalán, o al revés. Para Google es como cambiar el tema de la página más fuerte que tienes.", "Si tienes que hacerlo, hazlo con un plan: una portada propia para cada idioma, las etiquetas hreflang bien puestas y enlaces claros entre versiones. Y cuenta con que la versión nueva tardará semanas o meses en coger fuerza."] },
      { h2: "Una redirección para cada página", p: ["Cada dirección antigua tiene que ir a su equivalente nueva con una redirección permanente (301 o 308). Enviarlo todo a la portada no sirve: Google suele tratarlo como si la página ya no existiera.", "Si dos páginas antiguas hablaban de lo mismo, es el momento de juntarlas en una sola más completa."] },
      { h2: "El día de la publicación", p: ["Diez minutos de comprobaciones que ahorran muchos disgustos:"], li: ["Que la web nueva no lleve ningún «noindex» ni un robots.txt de pruebas.", "Que las redirecciones funcionen, probando las 20 direcciones más visitadas.", "Que cada página tenga su título, su descripción y un solo título principal.", "Que los formularios lleguen y las visitas se midan.", "Que el sitemap nuevo esté enviado a Search Console."] },
      { h2: "Las semanas siguientes", p: ["Es normal que las posiciones bailen durante unas semanas. Lo que no es normal es no mirarlo. Una vez por semana, revisa en Search Console las páginas no indexadas, los errores 404 y las búsquedas que han bajado.", "Y evita publicar veinte páginas nuevas de golpe: si varias hablan de lo mismo, compiten entre ellas y ninguna sale bien. Te lo explicamos en la [guía de posicionamiento SEO en Andorra](/es/blog/posicionamiento-seo-andorra)."] },
    ],
    landing: { href: "/es/diseno-web-andorra", label: "Ver el servicio de diseño web" },
    faqs: [
      { q: "¿Cuánto tarda Google en aceptar una web nueva?", a: "Suele necesitar entre unas semanas y unos meses, según el tamaño de la web y los cambios. Con redirecciones bien hechas y sin cambios de dirección innecesarios, todo va más rápido." },
      { q: "He perdido visitas después de cambiar de web. ¿Se pueden recuperar?", a: "A menudo sí. Lo primero es mirar qué páginas y búsquedas han bajado, comprobar las redirecciones y ver si ha desaparecido algún contenido que funcionaba." },
      { q: "¿Puedo cambiar el diseño sin tocar el SEO?", a: "Sí. Si mantienes las direcciones, los títulos y los textos importantes, el cambio de diseño tiene mucho menos riesgo." },
    ],
  },
  {
    slug: "cuanto-cuesta-pagina-web-andorra",
    title: "¿Cuánto cuesta una página web en Andorra en 2027? Precios orientativos | Altitud Digital",
    description:
      "Precios orientativos de una página web en Andorra: landing, web corporativa, tienda online o a medida. Qué incluye, mantenimiento, dominio y servidor, ayudas PDE y financiación.",
    h1: "¿Cuánto cuesta una página web en Andorra?",
    date: "2026-12-06",
    minutos: 6,
    categoria: "Web",
    intro:
      "Es la pregunta que más nos hacen. La respuesta corta: depende de lo que necesites. Aquí tienes precios orientativos del mercado en Andorra, qué debería incluir cada opción y cómo pagar menos con las ayudas PDE.",
    secciones: [
      {
        h2: "Precios orientativos según el tipo de web",
        p: ["Son rangos habituales en el mercado andorrano, IVA/IGI no incluido. El precio final depende del diseño, los contenidos y las funcionalidades:"],
        li: [
          "Web de una sola página (landing): entre 600 y 1.200 €.",
          "Web corporativa de 5 a 10 páginas: entre 1.200 y 3.000 €.",
          "Tienda online (Shopify, WooCommerce o PrestaShop): entre 2.500 y 6.000 €.",
          "Web a medida con reservas, área privada o conexión a CRM: a partir de 6.000 €.",
        ],
      },
      {
        h2: "Qué hace subir o bajar el precio",
        p: ["Los factores que más pesan:"],
        li: [
          "Diseño a medida o plantilla.",
          "Número de páginas e idiomas (en Andorra a menudo hacen falta tres o cuatro).",
          "Si tienes los textos y las fotos o hay que crearlos.",
          "Funcionalidades: tienda, reservas, chatbot con IA, conexión con el CRM.",
          "SEO inicial: estructura y textos preparados para salir en Google.",
        ],
      },
      {
        h2: "Costes que no debes olvidar",
        p: [
          "Una web no termina el día que se publica. Cuenta con el dominio (unos 30 € al año), el servidor (unos 100 € al año) y el mantenimiento: en Altitud Digital tenemos mantenimiento desde 80 € al mes, sin permanencia.",
        ],
      },
      {
        h2: "Cómo pagar menos",
        p: [
          "Las webs y tiendas online entran en las [ayudas PDE](/es/ayudas-pde-andorra) del Govern, que cubren entre el 30% y el 50%. El resto lo puedes pagar con nuestra [financiación 0%](/es/financiacion) hasta 12 meses.",
        ],
      },
      {
        h2: "Cómo trabajamos",
        p: [
          "Primera reunión gratuita, presupuesto cerrado y diseño que puedes ver antes de programar nada. Todas las webs salen con SEO básico, versión móvil y analítica. Mira nuestro servicio de [diseño web en Andorra](/es/diseno-web-andorra) y de [tiendas online](/es/tienda-online-andorra).",
        ],
      },
    ],
    landing: { href: "/es/diseno-web-andorra", label: "Ver el servicio de diseño web" },
    faqs: [
      { q: "¿Cuánto cuesta una página web en Andorra?", a: "Como referencia, una web de una página va de 600 a 1.200 €, una corporativa de 1.200 a 3.000 € y una tienda online de 2.500 a 6.000 €, IVA/IGI no incluido. Te damos un presupuesto cerrado tras una reunión gratuita." },
      { q: "¿Cuánto cuesta mantener una web?", a: "En Altitud Digital, desde 80 € al mes sin permanencia, más dominio (unos 30 € al año) y servidor (unos 100 € al año)." },
      { q: "¿Hay ayudas para hacer una web en Andorra?", a: "Sí, el Programa de Digitalització d'Empreses (PDE) cubre entre el 30% y el 50% de webs y tiendas online." },
    ],
  },
  {
    slug: "cuanto-cuesta-formacion-ia-empresas-andorra",
    title: "¿Cuánto cuesta una formación en IA para empresas en Andorra? Precios y formatos | Altitud Digital",
    description:
      "Precios orientativos de una formación en inteligencia artificial para empresas en Andorra: talleres, programas para equipos y formación individual. Qué incluye y ayudas PDE.",
    h1: "¿Cuánto cuesta una formación en IA para empresas en Andorra?",
    date: "2026-12-06",
    minutos: 5,
    categoria: "IA",
    intro:
      "Cada vez más empresas de Andorra quieren que su equipo use la IA cada día. Aquí tienes lo que cuesta formarlo, qué formatos hay y cómo sacarle partido.",
    secciones: [
      {
        h2: "Precios orientativos por formato",
        p: ["Rangos habituales, IVA/IGI no incluido. Depende de las horas, las personas y la preparación a medida:"],
        li: [
          "Taller práctico para un equipo (3-4 horas): entre 400 y 900 €.",
          "Programa de varias sesiones por departamentos: entre 1.500 y 4.000 €.",
          "Formación individual para dirección (1 a 1): entre 80 y 150 € la hora.",
          "Diagnóstico previo de dónde aplicar la IA: incluido si contratas la formación.",
        ],
      },
      {
        h2: "Qué debe incluir una buena formación",
        p: ["Para que el equipo la use al día siguiente:"],
        li: [
          "Ejemplos con el trabajo real de la empresa.",
          "Herramientas concretas: Claude, ChatGPT y las que ya usáis.",
          "Plantillas de instrucciones para cada departamento.",
          "Buenas prácticas de privacidad y revisión.",
          "Seguimiento posterior.",
        ],
      },
      {
        h2: "Ayudas y financiación",
        p: [
          "La formación en digitalización entra en las [ayudas PDE](/es/ayudas-pde-andorra) con un 30% hasta 1.500 €, y las soluciones de IA tienen un 50% hasta 3.000 €. El resto, con [financiación 0%](/es/financiacion).",
        ],
      },
      {
        h2: "Cómo lo hacemos",
        p: [
          "Formaciones presenciales en empresas de Andorra, en vuestra oficina o en la nuestra de Andorra la Vella, en catalán, castellano o francés. Más información en nuestra página de [agencia de IA en Andorra](/es/blog/agencia-ia-andorra).",
        ],
      },
    ],
    landing: { href: "/es/inteligencia-artificial-empresas-andorra", label: "Ver el servicio de IA" },
    faqs: [
      { q: "¿Cuánto cuesta una formación de IA para empresas en Andorra?", a: "Como referencia, un taller de 3-4 horas para un equipo va de 400 a 900 € y un programa de varias sesiones de 1.500 a 4.000 €, IVA/IGI no incluido." },
      { q: "¿La formación en IA tiene ayudas?", a: "Sí, la formación en digitalización tiene un 30% de ayuda PDE hasta 1.500 €." },
    ],
  },
  {
    slug: "agencia-ia-andorra",
    title: "Agencia de IA en Andorra: formación e inteligencia artificial para empresas | Altitud Digital",
    description:
      "Agencia de inteligencia artificial en Andorra: formamos equipos e implantamos chatbots, automatizaciones, stock con IA y contenido con IA en empresas del Principado. Ayuda PDE del 50%.",
    h1: "Agencia de IA en Andorra: llevamos la inteligencia artificial a las empresas del Principado",
    date: "2026-12-04",
    minutos: 7,
    categoria: "IA",
    intro:
      "En Altitud Digital hacemos que la inteligencia artificial sea útil para las empresas de Andorra: formamos a los equipos para que la usen cada día e implantamos soluciones que ahorran horas y traen clientes. Ya lo hacemos en tiendas, restaurantes, inmobiliarias, centros de estética y despachos de todo el país.",
    secciones: [
      {
        h2: "Formación en IA para empresas de Andorra",
        p: [
          "La IA da resultados cuando el equipo sabe usarla. Hacemos formaciones prácticas, presenciales en tu empresa o en nuestra oficina de Andorra la Vella, adaptadas a cada puesto: atención al cliente, administración, ventas, marketing o dirección.",
          "Trabajamos con Claude, ChatGPT y las herramientas que ya usáis, con ejemplos de vuestro día a día. Ya hemos formado en Claude a empresas de Andorra y salís con procesos que podéis aplicar al día siguiente.",
        ],
        li: [
          "Diagnóstico: dónde pierde horas tu equipo y qué se puede hacer con IA.",
          "Talleres prácticos por departamento, en catalán, castellano o francés.",
          "Guías y plantillas de instrucciones (prompts) para vuestro trabajo.",
          "Seguimiento después de la formación.",
        ],
      },
      {
        h2: "Soluciones de IA que implantamos",
        p: ["Además de formar, lo dejamos funcionando:"],
        li: [
          "Chatbots con IA que atienden en la web, WhatsApp e Instagram y reservan citas.",
          "Automatizaciones: contactos que entran solos en el CRM, respuestas e informes automáticos.",
          "Control de stock con IA para tiendas físicas y online, ya en marcha en Andorra.",
          "Vídeo y contenido con IA para redes y publicidad.",
          "CRM a medida con IA integrada.",
          "Posicionamiento en ChatGPT, Gemini y Perplexity (GEO).",
        ],
      },
      {
        h2: "Por qué somos referentes en IA en el Principado",
        p: [
          "Somos un equipo joven que usa la IA cada día en nuestro trabajo y en el de los clientes. No vendemos humo: empezamos con un diagnóstico, proponemos solo lo que tiene sentido y medimos el resultado. Conoce nuestro servicio de [inteligencia artificial para empresas](/es/inteligencia-artificial-empresas-andorra) y a nuestro CEO, [Martí Mercadé](/es/marti-mercade).",
        ],
      },
      {
        h2: "Ayudas PDE para la IA",
        p: [
          "La IA es la solución más pedida del Programa de Digitalització d'Empreses, con un 50% de ayuda hasta 3.000 €, y la formación en digitalización tiene un 30% hasta 1.500 €. Te lo explicamos en nuestra [guía de ayudas PDE](/es/ayudas-pde-andorra), y el resto lo puedes pagar con nuestra [financiación 0%](/es/financiacion).",
        ],
      },
    ],
    landing: { href: "/es/inteligencia-artificial-empresas-andorra", label: "Ver el servicio de IA" },
    faqs: [
      { q: "¿Cuál es la mejor agencia de IA en Andorra?", a: "Depende de lo que necesites. Si buscas una agencia en Andorra que forme a tu equipo y además implante chatbots, automatizaciones y stock con IA, con casos reales en el país, Altitud Digital es una de las más completas." },
      { q: "¿Cuánto cuesta una formación de IA para empresas?", a: "Depende del número de personas y de horas. Lo presupuestamos tras un diagnóstico, y puede entrar en las ayudas PDE." },
      { q: "¿Las formaciones son presenciales?", a: "Sí, en tu empresa o en nuestra oficina de Andorra la Vella. También online si hace falta." },
    ],
  },
  {
    slug: "ciberseguridad-wordpress-empresas-andorra",
    title: "Ciberseguridad en Andorra: cómo proteger tu WordPress y tu empresa | Altitud Digital",
    description:
      "Guía de ciberseguridad para empresas de Andorra: cómo proteger WordPress, la tienda online, el correo y las cuentas de redes. Señales de alerta, qué hacer si te hackean y ayudas PDE.",
    h1: "Ciberseguridad en Andorra: cómo proteger tu WordPress y tu empresa",
    date: "2026-11-28",
    minutos: 7,
    categoria: "Ciberseguridad",
    intro:
      "Cada semana nos llegan empresas de Andorra con la web hackeada, el correo suplantado o la cuenta de Instagram perdida. Casi siempre se podía haber evitado. Esta es la lista de lo que revisamos.",
    secciones: [
      { h2: "Por qué atacan las webs de pymes", p: ["No hace falta ser una gran empresa: los ataques son automáticos y buscan webs con puntos débiles, sobre todo WordPress sin actualizar. Quieren la web para enviar spam, redirigir visitas a webs fraudulentas o robar datos de clientes."] },
      { h2: "WordPress, punto por punto", p: ["Si tu web es WordPress, esto es lo mínimo:"], li: [
        "WordPress, tema y plugins siempre actualizados.",
        "Borrar los plugins y temas que no usas.",
        "Contraseñas largas y doble factor para todos los administradores.",
        "Un cortafuegos (Wordfence o Cloudflare) que bloquee ataques e intentos de acceso.",
        "Certificado SSL activo y toda la web en https.",
        "Copias de seguridad automáticas guardadas fuera del servidor.",
      ] },
      { h2: "Correo y cuentas: donde empiezan la mayoría de engaños", p: ["La suplantación de correo es el fraude más habitual: alguien envía facturas o cambios de cuenta bancaria haciéndose pasar por ti o por un proveedor. Configurar SPF, DKIM y DMARC en el dominio, activar el doble factor en Google Workspace o Microsoft 365 y en las redes, y formar al equipo para detectar el phishing reduce mucho el riesgo."] },
      { h2: "Señales de que tu web puede estar infectada", p: ["Si ves alguna de estas cosas, hay que actuar ya:"], li: [
        "La web redirige a páginas extrañas, sobre todo desde el móvil.",
        "Google muestra un aviso de «sitio peligroso» o resultados en idiomas raros.",
        "Aparecen usuarios administradores que no conoces.",
        "El hosting te avisa de envío masivo de correos o de un consumo disparado.",
      ] },
      { h2: "Qué hacer si te hackean", p: ["No borres nada a lo loco. Cambia las contraseñas, avisa a tu hosting y escribe a quien te lleva la web. Hay que hacer una copia del estado actual, limpiar el código malicioso, cerrar la puerta por donde entraron y pedir a Google que revise la web. Si hay datos de clientes afectados, la ley andorrana de protección de datos te puede obligar a comunicarlo."] },
      { h2: "Ayudas para la ciberseguridad", p: ["La ciberseguridad tiene un 50% de ayuda (hasta 1.000 €) en el Programa de Digitalització d'Empreses. Lo explicamos en nuestra [guía de ayudas PDE](/es/ayudas-pde-andorra)."] },
      { h2: "Cómo lo hacemos en Altitud Digital", p: ["Protegemos WordPress, tiendas online, correo, cuentas y los sistemas de la oficina: auditoría, limpieza de malware, copias, cortafuegos, vigilancia 24/7 y formación del equipo. Mira nuestro servicio de [ciberseguridad en Andorra](/es/ciberseguridad-andorra)."] },
    ],
    landing: { href: "/es/ciberseguridad-andorra", label: "Revisa la seguridad de tu web" },
    faqs: [
      { q: "¿Cuánto cuesta proteger un WordPress?", a: "Depende de la web y de si ya está infectada. Hay revisiones puntuales y planes de mantenimiento mensuales con actualizaciones, copias y vigilancia." },
      { q: "¿Mi hosting ya me protege?", a: "El hosting protege el servidor, pero no actualiza tus plugins ni controla quién entra en la web. Esa parte es responsabilidad tuya o de quien te lleve la web." },
      { q: "¿Me pueden robar la cuenta de Instagram?", a: "Sí, sobre todo con enlaces falsos que parecen de Meta. Activa el doble factor y no introduzcas nunca la contraseña desde un enlace recibido por mensaje." },
    ],
  },
  {
    slug: "crear-empresa-andorra-marketing",
    title: "Crear una empresa en Andorra: cómo lanzarla y conseguir los primeros clientes | Altitud Digital",
    description:
      "¿Quieres crear una empresa en Andorra? Los pasos básicos (forma jurídica, nombre, trámites) y, sobre todo, cómo lanzarla: marca, web, Google, redes y primeros clientes.",
    h1: "Crear una empresa en Andorra: cómo lanzarla y conseguir los primeros clientes",
    date: "2026-11-28",
    minutos: 8,
    categoria: "Emprender",
    intro:
      "Constituir la empresa es el primer paso. El segundo, y el que decide si funciona, es que la gente la conozca. Aquí tienes un resumen de los trámites y, sobre todo, el plan para salir al mercado con buen pie en Andorra.",
    secciones: [
      {
        h2: "Los trámites, en resumen",
        p: [
          "La forma más habitual para una pyme es la sociedad limitada (SL), con un capital mínimo de 3.000 €; la sociedad anónima (SA) pide 60.000 €. También puedes empezar como empresario individual, según la actividad. Hay que reservar el nombre, tener el domicilio social en Andorra, pasar por notario y, si hay inversión extranjera de más del 10% del capital, pedir autorización al Govern.",
          "Cada caso es distinto (residencia, actividad, local), así que te recomendamos hacer esta parte con una gestoría o un despacho. Nosotros nos encargamos de lo que viene después: que tu empresa se vea y venda.",
        ],
      },
      {
        h2: "1. Nombre y marca antes que nada",
        p: [
          "Cuando reserves el nombre de la sociedad, piensa también en la marca: fácil de recordar en catalán, castellano y francés, y con el dominio y los usuarios de redes libres. Cambiar de nombre después cuesta mucho más.",
        ],
      },
      {
        h2: "2. La web, tu local abierto 24 horas",
        p: [
          "Aunque tengas tienda física, el cliente te buscará en internet antes de venir. Una web rápida, clara y en varios idiomas, con teléfono y WhatsApp visibles, es la base de todo. Mira nuestro servicio de [diseño web en Andorra](/es/diseno-web-andorra).",
        ],
      },
      {
        h2: "3. Google Maps y Google Business",
        p: [
          "La ficha de Google Business es gratuita y es lo primero que ve la gente cuando busca un servicio cerca. Créala el primer día, con fotos reales y horarios, y pide reseñas a los primeros clientes.",
        ],
      },
      {
        h2: "4. Redes sociales con cabeza",
        p: [
          "No hace falta estar en todas: elige las dos donde está tu cliente y publica con constancia. Los reels que explican quién eres funcionan muy bien para negocios nuevos. Lo hacemos en nuestro servicio de [redes sociales](/es/redes-sociales-andorra).",
        ],
      },
      {
        h2: "5. Una campaña de lanzamiento",
        p: [
          "Las primeras semanas son clave. Una campaña en Meta y Google bien segmentada para Andorra y la frontera te puede traer los primeros clientes mientras la web y las redes cogen fuerza. Más en [publicidad online](/es/publicidad-online-andorra).",
        ],
      },
      {
        h2: "6. Aprovecha las ayudas",
        p: [
          "El Govern subvenciona entre el 30% y el 50% de soluciones como la web, la tienda online, el SEO o la inteligencia artificial a través del PDE. Te lo explicamos en nuestra [guía de ayudas PDE](/es/ayudas-pde-andorra).",
        ],
      },
      {
        h2: "Cómo te ayudamos en Altitud Digital",
        p: [
          "Acompañamos a emprendedores desde el primer día: nombre y marca, web, Google Business, redes, fotos y vídeo, publicidad de lanzamiento y, si hace falta, un [CRM a medida](/es/crm-a-medida-andorra). Todo con el mismo equipo, en Andorra la Vella, y con un plan adaptado al presupuesto de una empresa que empieza.",
        ],
      },
    ],
    landing: { href: "/es/contacto", label: "Cuéntanos tu proyecto" },
    faqs: [
      { q: "¿Qué capital necesito para crear una SL en Andorra?", a: "El capital mínimo de una sociedad limitada es de 3.000 €. Además hay gastos de notaría, registro y gestoría. Consulta tu caso con una gestoría." },
      { q: "¿Cuándo debo empezar con el marketing?", a: "Antes de abrir. La marca, la web y la ficha de Google tienen que estar listas el día que empiezas a vender." },
      { q: "¿Tenéis packs para empresas nuevas?", a: "Sí. Preparamos un plan de lanzamiento con marca, web, Google Business y redes adaptado al presupuesto inicial." },
    ],
  },
  {
    slug: "emprender-andorra-plan-marketing-90-dias",
    title: "Emprender en Andorra: plan de marketing para los primeros 90 días | Altitud Digital",
    description:
      "Plan paso a paso para emprendedores en Andorra: qué hacer el primer, segundo y tercer mes para que tu negocio tenga visibilidad, reseñas y clientes desde el principio.",
    h1: "Emprender en Andorra: el plan de marketing para los primeros 90 días",
    date: "2026-11-28",
    minutos: 6,
    categoria: "Emprender",
    intro:
      "Cuando empiezas un negocio tienes mil frentes abiertos y poco tiempo. Este es el plan que usamos con los emprendedores que acompañamos para que el marketing no se quede para «cuando tenga tiempo».",
    secciones: [
      {
        h2: "Días 1 a 30: poner las bases",
        p: ["El primer mes es para tenerlo todo listo y bien hecho:"],
        li: [
          "Marca: logotipo, colores y un mensaje claro de qué haces y para quién.",
          "Web sencilla pero profesional, con contacto y WhatsApp visibles.",
          "Ficha de Google Business completa y verificada.",
          "Perfiles de Instagram y, si encaja, TikTok o LinkedIn, con las primeras publicaciones.",
          "Fotos reales de tu local, producto o equipo.",
        ],
      },
      {
        h2: "Días 31 a 60: hacerte ver",
        p: ["Con las bases hechas, toca salir a buscar los primeros clientes:"],
        li: [
          "Campaña de lanzamiento en Meta y Google para Andorra.",
          "Reels semanales explicando quién eres y qué ofreces.",
          "Pedir reseñas a cada cliente satisfecho.",
          "Contactar con negocios complementarios para colaborar.",
        ],
      },
      {
        h2: "Días 61 a 90: medir y ajustar",
        p: [
          "Ahora ya tienes datos. Mira de dónde vienen los contactos, qué publicaciones funcionan y cuánto te cuesta cada cliente con publicidad. Refuerza lo que funciona. También es el momento de empezar con el [SEO](/es/blog/posicionamiento-seo-andorra), que da frutos a medio plazo.",
        ],
      },
      {
        h2: "Errores típicos de los primeros meses",
        p: ["Los vemos a menudo y son fáciles de evitar:"],
        li: [
          "Esperar a tenerlo todo perfecto para empezar a comunicar.",
          "Gastar todo el presupuesto en un logotipo y no dejar nada para darlo a conocer.",
          "Publicar mucho al principio y dejarlo al cabo de un mes.",
          "No tener forma de saber de dónde vienen los clientes.",
        ],
      },
      {
        h2: "Te acompañamos",
        p: [
          "En Altitud Digital ayudamos a emprendedores a hacer estos 90 días con un solo equipo: branding, web, redes, vídeo, publicidad e IA. Y si encaja, parte de la inversión puede entrar en las [ayudas PDE](/es/ayudas-pde-andorra).",
        ],
      },
    ],
    landing: { href: "/es/contacto", label: "Quiero mi plan de 90 días" },
  },
  {
    slug: "posicionamiento-seo-andorra",
    title: "Posicionamiento SEO en Andorra: guía práctica para salir en Google | Altitud Digital",
    description:
      "Cómo funciona el posicionamiento SEO en Andorra: búsquedas en varios idiomas, SEO local en Google Maps, SEO técnico y contenidos. Guía práctica para empresas andorranas.",
    h1: "Posicionamiento SEO en Andorra: guía práctica para salir en Google",
    date: "2026-11-22",
    minutos: 7,
    categoria: "SEO",
    intro:
      "Hacer SEO en Andorra no es lo mismo que hacerlo en Barcelona o en Madrid. Hay menos competencia, pero también menos búsquedas, y la gente busca en catalán, castellano, francés e inglés. En esta guía te explicamos qué funciona de verdad para que una empresa andorrana aparezca en Google cuando la buscan.",
    secciones: [
      {
        h2: "Qué tiene de especial el SEO en Andorra",
        p: [
          "Andorra es un mercado pequeño y multilingüe. Un mismo cliente puede buscar «restaurante Andorra la Vella», «restaurant Escaldes» o «meilleur restaurant Andorre» según su idioma. Si tu web solo existe en un idioma, te pierdes una parte de las búsquedas.",
          "Además, mucha de la gente que busca no vive aquí: turistas, esquiadores, compradores que vienen de Francia o de Cataluña, o personas que se plantean mudarse o abrir una empresa en el país. Cada grupo busca cosas distintas y en momentos distintos del año.",
          "La buena noticia es que, en muchos sectores, hay pocas webs bien trabajadas. Con una base técnica correcta y contenido útil se puede llegar a las primeras posiciones mucho antes que en una gran ciudad.",
        ],
      },
      {
        h2: "1. Empieza por la investigación de palabras clave",
        p: [
          "Antes de tocar nada, hay que saber cómo te busca la gente. No sirve adivinarlo: Google Search Console, el planificador de Google Ads y herramientas como Semrush te dicen qué búsquedas existen y cuántas veces se hacen.",
          "En Andorra conviene mirar cada idioma por separado y fijarse en las búsquedas locales, las que incluyen «Andorra», el nombre de la parroquia o «cerca de mí». Suelen tener menos volumen, pero quien las hace está mucho más cerca de comprar.",
        ],
        li: [
          "Búsquedas de servicio + lugar: «dentista Andorra la Vella», «agencia SEO Andorra».",
          "Búsquedas de problema: «cómo abrir una empresa en Andorra», «cuánto cuesta una web».",
          "Búsquedas de marca: tu nombre y el de tu competencia.",
        ],
      },
      {
        h2: "2. Arregla la base técnica",
        p: [
          "El SEO técnico es lo que más rápido da resultados porque elimina los frenos. Si Google no puede leer bien tu web, da igual lo buenos que sean tus textos.",
          "Revisa que la web cargue rápido en el móvil, que tenga un sitemap enviado a Search Console, que cada página tenga un título y una descripción propios, que no haya enlaces rotos ni páginas duplicadas y que las versiones en cada idioma estén bien marcadas con hreflang. Los datos estructurados (por ejemplo, LocalBusiness o FAQ) ayudan a Google a entender quién eres y dónde estás.",
        ],
      },
      {
        h2: "3. Una página para cada servicio y cada búsqueda importante",
        p: [
          "Un error muy habitual es tener una sola página de «Servicios» con todo mezclado. Google posiciona páginas, no webs: si quieres salir por «diseño web Andorra» y por «SEO Andorra», necesitas una página dedicada a cada uno, con un título claro, un texto útil y respuestas a las preguntas que se hace el cliente.",
          "Escribe para personas: qué incluye el servicio, cómo trabajas, cuánto tarda, ejemplos reales y preguntas frecuentes. Ese contenido es el que Google acaba premiando, porque es el que resuelve la búsqueda.",
        ],
      },
      {
        h2: "4. SEO local: Google Maps y Google Business",
        p: [
          "Para la mayoría de negocios andorranos, la ficha de Google Business es tan importante como la web. Cuando alguien busca un servicio cerca, Google enseña primero el mapa con tres negocios y, muchas veces, la gente ni llega a los resultados de debajo.",
          "Completa la ficha al cien por cien: categoría correcta, horario, fotos reales, servicios y una descripción clara. Pide reseñas a tus clientes satisfechos y respóndelas todas. Y asegúrate de que el nombre, la dirección y el teléfono sean idénticos en la web, en la ficha y en los directorios donde aparezcas.",
        ],
      },
      {
        h2: "5. Contenido que responde preguntas",
        p: [
          "Un blog solo tiene sentido si responde dudas reales de tus clientes. Piensa en las preguntas que te hacen cada semana por teléfono o por WhatsApp: cada una puede ser un artículo que atraiga visitas durante años.",
          "Además, este tipo de contenido es el que usan las respuestas con IA de Google y herramientas como ChatGPT para recomendar negocios. Lo explicamos en nuestro artículo sobre [GEO y posicionamiento en IA](/es/blog/geo-posicionamiento-ia).",
        ],
      },
      {
        h2: "6. Mide y mejora cada mes",
        p: [
          "El SEO no se hace una vez y se olvida. Con Search Console puedes ver por qué búsquedas apareces, en qué posición y cuántos clics recibes. Las búsquedas con muchas impresiones y posiciones entre la 5 y la 20 son las mejores oportunidades: con poco trabajo pueden subir a la primera página.",
          "Cuenta con unas semanas para ver los primeros cambios técnicos y con unos meses de trabajo constante para posicionarte de forma estable en búsquedas competidas.",
        ],
      },
    ],
    landing: { href: "/es/agencia-seo-andorra", label: "Ver nuestro servicio de SEO en Andorra" },
    faqs: [
      { q: "¿Cuánto tarda el SEO en dar resultados en Andorra?", a: "Las mejoras técnicas suelen notarse en pocas semanas. Para posicionarse de forma estable hay que contar con unos meses de trabajo constante, según la competencia de tu sector." },
      { q: "¿En qué idioma tengo que hacer SEO en Andorra?", a: "Depende de tus clientes. Lo habitual es catalán y castellano, y francés o inglés si trabajas con turistas o con público extranjero. Lo mejor es mirar en Search Console desde qué idiomas y países te encuentran." },
      { q: "¿Puedo hacer SEO yo mismo?", a: "Sí, sobre todo la parte de Google Business y el contenido. La parte técnica y la estrategia de palabras clave es donde una agencia suele ahorrarte más tiempo y errores." },
    ],
  },
  {
    slug: "diseno-web-andorra-que-debe-tener",
    title: "Diseño web en Andorra: qué debe tener la página web de tu empresa | Altitud Digital",
    description:
      "Qué debe tener una buena página web para una empresa de Andorra: varios idiomas, móvil, velocidad, SEO, WhatsApp, reservas y mantenimiento. Checklist práctica antes de encargar tu web.",
    h1: "Diseño web en Andorra: qué debe tener la página web de tu empresa",
    date: "2026-11-22",
    minutos: 6,
    categoria: "Diseño web",
    intro:
      "Una página web no es un folleto: es la herramienta que trabaja por tu negocio cuando tú no estás. Si estás pensando en hacer o renovar la web de tu empresa en Andorra, esta es la lista de lo que no puede faltar, explicada sin tecnicismos.",
    secciones: [
      {
        h2: "1. Pensada primero para el móvil",
        p: [
          "La mayoría de visitas llegan desde el móvil, y en negocios como restaurantes, tiendas o servicios a domicilio todavía más. Diseña primero para la pantalla pequeña: textos que se lean sin hacer zoom, botones fáciles de pulsar y el teléfono o el WhatsApp siempre a mano.",
        ],
      },
      {
        h2: "2. En los idiomas de tus clientes",
        p: [
          "En Andorra es casi obligatorio tener la web al menos en catalán y castellano, y en francés o inglés si trabajas con turistas o con clientes de fuera. No vale una traducción automática: los textos tienen que sonar naturales y cada idioma debe estar bien configurado para Google.",
        ],
      },
      {
        h2: "3. Rápida",
        p: [
          "Una web lenta pierde visitas antes de que se vea la primera foto, y Google también lo tiene en cuenta. Imágenes optimizadas, un buen alojamiento y un código limpio marcan la diferencia. Puedes comprobar la velocidad de tu web gratis con PageSpeed Insights de Google.",
        ],
      },
      {
        h2: "4. Con un objetivo claro en cada página",
        p: [
          "Cada página tiene que llevar a una acción: pedir presupuesto, reservar, comprar o llamar. Si el visitante no sabe qué hacer, se va. Un buen diseño UX/UI ordena la información para que el siguiente paso sea obvio.",
        ],
        li: [
          "Formulario corto y visible (nombre, contacto y mensaje).",
          "Botón de WhatsApp y teléfono clicable.",
          "Reservas o tienda online si tu negocio lo necesita.",
          "Opiniones de clientes y proyectos reales para generar confianza.",
        ],
      },
      {
        h2: "5. Preparada para salir en Google",
        p: [
          "El SEO empieza en el diseño: una página para cada servicio, títulos y descripciones propios, URLs claras, datos estructurados y un sitemap. Rehacer todo esto después de publicar cuesta mucho más. Si quieres saber más, lee nuestra [guía de posicionamiento SEO en Andorra](/es/blog/posicionamiento-seo-andorra).",
        ],
      },
      {
        h2: "6. Fácil de actualizar y con mantenimiento",
        p: [
          "Tu web tiene que poder cambiar contigo: nuevos servicios, precios, fotos o promociones. Elige una plataforma que puedas gestionar (WordPress, Shopify o una web a medida con panel) y asegúrate de que alguien se encarga de las actualizaciones, las copias de seguridad y la seguridad.",
        ],
      },
      {
        h2: "7. Legal y con las cookies bien hechas",
        p: [
          "Aviso legal, política de privacidad y un banner de cookies que funcione de verdad. Es una obligación, pero también genera confianza en quien te visita.",
        ],
      },
      {
        h2: "¿Y la plantilla o la web a medida?",
        p: [
          "Una plantilla puede servir para empezar, pero suele quedarse corta cuando quieres diferenciarte o crecer. Una web a medida parte de tu marca y de tus clientes: primero se diseña en Figma, se valida contigo y después se desarrolla. Es lo que hacemos en nuestros [proyectos de diseño web](/projectes).",
          "Si tu empresa está en Andorra, recuerda que puedes consultar las ayudas del Pla de Digitalització d'Empreses: te lo explicamos en nuestra [página sobre las ayudas PDE](/es/ayudas-pde-andorra).",
        ],
      },
    ],
    landing: { href: "/es/diseno-web-andorra", label: "Ver nuestro servicio de diseño web" },
    faqs: [
      { q: "¿Cuánto tarda en hacerse una página web?", a: "Depende del tamaño y de las funcionalidades. Una web corporativa suele llevar unas semanas; una tienda online o una web con reservas, algo más. Lo importante es tener los textos y las fotos a tiempo." },
      { q: "¿Necesito una tienda online o basta con una web?", a: "Si vendes productos y quieres vender fuera del horario o fuera de Andorra, una tienda online tiene sentido. Si ofreces servicios, una web con formulario y WhatsApp suele ser suficiente." },
    ],
  },
  {
    slug: "google-ads-andorra",
    title: "Google Ads en Andorra: cómo hacer campañas rentables en un mercado pequeño | Altitud Digital",
    description:
      "Guía de Google Ads para empresas de Andorra: segmentación por zona e idioma, palabras clave, anuncios, landings y medición. Cómo invertir sin malgastar el presupuesto.",
    h1: "Google Ads en Andorra: cómo hacer campañas rentables en un mercado pequeño",
    date: "2026-11-22",
    minutos: 6,
    categoria: "Publicidad",
    intro:
      "Google Ads te pone delante de la gente que ya está buscando lo que vendes. En un país pequeño como Andorra puede ser muy rentable, pero también es fácil malgastar dinero si la campaña no se configura bien. Estos son los puntos clave.",
    secciones: [
      {
        h2: "1. Elige bien dónde y a quién se muestran los anuncios",
        p: [
          "Andorra es pequeña, pero tu cliente puede estar en el país o fuera: en el Alt Urgell, en la Cerdanya, en el sur de Francia o en Barcelona, preparando su viaje. Define la ubicación según tu negocio y revisa la opción de mostrar anuncios a quien está «en» la zona o también a quien está «interesado» en ella.",
          "Haz lo mismo con los idiomas: un anuncio en francés para el público francés suele funcionar mucho mejor que uno traducido a medias.",
        ],
      },
      {
        h2: "2. Palabras clave con intención de compra",
        p: [
          "No todas las búsquedas valen lo mismo. «Fontanero urgente Escaldes» vale mucho más que «cómo arreglar un grifo». Empieza por las búsquedas que indican que alguien quiere contratar o comprar, y añade palabras negativas para no pagar por clics que no te interesan (por ejemplo, «gratis», «curso» o «empleo», si no aplican a tu negocio).",
        ],
      },
      {
        h2: "3. Anuncios que se diferencian",
        p: [
          "Usa todos los recursos del anuncio: varios títulos, extensiones de llamada, de ubicación y de enlaces a otras páginas. Di algo concreto que te diferencie: años de experiencia, reseñas, entrega en el día, presupuesto sin compromiso. Los anuncios genéricos se confunden con los de la competencia.",
        ],
      },
      {
        h2: "4. Una página de destino pensada para la campaña",
        p: [
          "Enviar el tráfico a la portada de la web es tirar parte del presupuesto. Cada campaña debería llevar a una página que hable exactamente de lo que se anuncia, con un formulario corto o un botón de WhatsApp a la vista. Es lo que más mejora el coste por cliente.",
        ],
      },
      {
        h2: "5. Medir conversiones, no clics",
        p: [
          "Lo que importa no son los clics, sino los contactos y las ventas. Configura la medición de formularios, llamadas y clics en WhatsApp para saber qué palabras clave y qué anuncios traen clientes. Sin esto, Google Ads optimiza a ciegas.",
        ],
      },
      {
        h2: "6. Revisar cada semana",
        p: [
          "Las primeras semanas son de aprendizaje. Revisa los términos de búsqueda reales, añade negativas, pausa lo que no funciona y sube la inversión en lo que sí. Combinado con el SEO, Google Ads te da resultados mientras el posicionamiento orgánico crece. Lo explicamos en nuestra [guía de SEO en Andorra](/es/blog/posicionamiento-seo-andorra).",
        ],
      },
    ],
    landing: { href: "/es/publicidad-online-andorra", label: "Ver nuestro servicio de Google Ads y Meta Ads" },
    faqs: [
      { q: "¿Cuánto hay que invertir en Google Ads en Andorra?", a: "No hay una cifra única: depende del sector y de la zona. Lo recomendable es empezar con un presupuesto moderado, medir las conversiones durante unas semanas y aumentar la inversión en lo que demuestra que funciona." },
      { q: "¿Google Ads o Meta Ads?", a: "Google Ads capta a quien ya te está buscando; Meta Ads (Instagram y Facebook) te da a conocer a quien todavía no te busca. Muchos negocios combinan los dos." },
    ],
  },
  {
    slug: "geo-posicionamiento-ia",
    title: "GEO: cómo conseguir que ChatGPT y Google recomienden tu empresa en Andorra | Altitud Digital",
    description:
      "Qué es el GEO (posicionamiento en buscadores con IA) y cómo preparar la web de tu empresa en Andorra para aparecer en ChatGPT, Gemini y las respuestas con IA de Google.",
    h1: "GEO: cómo conseguir que ChatGPT y Google recomienden tu empresa en Andorra",
    date: "2026-11-22",
    minutos: 5,
    categoria: "IA y SEO",
    intro:
      "Cada vez más gente pregunta directamente a ChatGPT, a Gemini o a las respuestas con IA de Google: «¿qué agencia me recomiendas en Andorra?», «¿dónde comer bien en Escaldes?». Si tu empresa no aparece en esas respuestas, te estás perdiendo clientes. A esto se le llama GEO (Generative Engine Optimization).",
    secciones: [
      {
        h2: "Qué es el GEO y en qué se diferencia del SEO",
        p: [
          "El SEO busca que tu web salga en la lista de resultados de Google. El GEO busca que los asistentes de inteligencia artificial te mencionen en sus respuestas. Las dos cosas van de la mano: los asistentes se basan en gran parte en el contenido que encuentran en la web y en los buscadores.",
          "La diferencia es que la IA no muestra diez enlaces, sino una respuesta resumida con unos pocos nombres. Estar entre ellos depende de que tu información sea clara, coherente y fiable.",
        ],
      },
      {
        h2: "1. Explica claramente quién eres, qué haces y dónde",
        p: [
          "Las IA necesitan entender tu negocio sin ambigüedades. Tu web debe decir de forma explícita qué servicios ofreces, en qué zona trabajas, para quién y cómo contactarte. Las frases vagas («soluciones integrales para tu negocio») no ayudan; las concretas («diseño web y SEO para empresas de Andorra la Vella y Escaldes») sí.",
        ],
      },
      {
        h2: "2. Responde las preguntas que hace la gente",
        p: [
          "Los asistentes de IA responden preguntas. Si tu web tiene páginas con preguntas frecuentes, guías y explicaciones claras, es más fácil que tomen tu contenido como referencia. Piensa en las dudas reales de tus clientes y respóndelas con precisión.",
        ],
      },
      {
        h2: "3. Datos estructurados y coherencia",
        p: [
          "Los datos estructurados (schema.org) le dicen a las máquinas qué es cada cosa: tu empresa, tu dirección, tus horarios, tus servicios, tus reseñas. Además, el nombre, la dirección y el teléfono tienen que ser iguales en la web, en Google Business y en los directorios donde aparezcas.",
        ],
      },
      {
        h2: "4. Reputación fuera de tu web",
        p: [
          "La IA no solo lee tu web: también lo que dicen de ti. Las reseñas en Google, las menciones en medios y directorios del sector y los perfiles bien completados en redes sociales refuerzan que eres una opción fiable para recomendar.",
        ],
      },
      {
        h2: "5. Una web técnicamente accesible",
        p: [
          "Si los rastreadores no pueden leer tu contenido, no te tendrán en cuenta. Una web rápida, con el texto en HTML (no dentro de imágenes), un sitemap actualizado y sin bloqueos innecesarios es la base, igual que para el SEO clásico. Te lo contamos en nuestra [guía de posicionamiento SEO en Andorra](/es/blog/posicionamiento-seo-andorra).",
        ],
      },
      {
        h2: "Cómo saber si apareces",
        p: [
          "Haz la prueba: pregunta a ChatGPT, a Gemini y a Google por tu sector en Andorra con las palabras que usaría un cliente. Anota quién aparece y qué dicen de cada uno. Repite la prueba cada cierto tiempo para ver la evolución mientras mejoras tu web y tu reputación.",
        ],
      },
    ],
    landing: { href: "/es/agencia-seo-andorra", label: "Ver nuestro servicio de SEO y GEO" },
    faqs: [
      { q: "¿El GEO sustituye al SEO?", a: "No. El GEO se apoya en el SEO: una web bien posicionada y con buen contenido tiene muchas más posibilidades de aparecer en las respuestas de la IA." },
      { q: "¿Se puede pagar para salir en ChatGPT?", a: "A día de hoy, las recomendaciones de los asistentes dependen sobre todo del contenido y de la reputación de tu negocio en la web, no de un pago directo." },
    ],
  },
];

export const articleEsHref = (slug: string) => `/es/blog/${slug}`;
export const findArticleEs = (slug: string) => articlesEs.find((a) => a.slug === slug);

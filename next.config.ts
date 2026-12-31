import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Hostinger dona 55 CPU al build però poca memòria: limitem els treballadors perquè no peti */
  experimental: { cpus: 4, workerThreads: false },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests",
          },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
          { key: "tdm-reservation", value: "1" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
        ],
      },
      {
        // Panell privat: mai a la memòria cau (ni del navegador ni de la CDN) i fora dels cercadors
        source: "/panell/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        source: "/api/panell/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        // Imatges i icones: el navegador i la CDN de Hostinger les guarden 30 dies
        source: "/assets/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
    ];
  },

  /** URL de l'antic web (en castellà): van a la pàgina equivalent en castellà perquè no es perdi el posicionament */
  async redirects() {
    return [
      // Articles que competien amb la pàgina del servei: ara tot és en una sola pàgina
      { source: "/es/blog/mejor-seo-andorra", destination: "/es/agencia-seo-andorra", permanent: true },
      { source: "/es/blog/agencia-redes-sociales-andorra", destination: "/es/redes-sociales-andorra", permanent: true },
      { source: "/es/blog/agencia-marketing-andorra-como-elegir", destination: "/es/mejor-agencia-marketing-andorra", permanent: true },
      { source: "/blog/com-triar-agencia-marketing-digital-andorra", destination: "/millor-agencia-marqueting-andorra", permanent: true },
      { source: "/contacto", destination: "/es/contacto", permanent: true },
      { source: "/contacte", destination: "/parlem", permanent: true },
      { source: "/quienes-somos", destination: "/es/equipo", permanent: true },
      { source: "/qui-som", destination: "/equip", permanent: true },
      { source: "/proyectos", destination: "/projectes", permanent: true },
      { source: "/proyectos/:path*", destination: "/projectes", permanent: true },
      { source: "/servicios", destination: "/es/servicios", permanent: true },
      { source: "/servicios/optimizacion-seo", destination: "/es/agencia-seo-andorra", permanent: true },
      { source: "/servicios/publicidad-digital", destination: "/es/publicidad-online-andorra", permanent: true },
      { source: "/servicios/social-media", destination: "/es/redes-sociales-andorra", permanent: true },
      { source: "/servicios/diseno-grafico", destination: "/es/branding-andorra", permanent: true },
      { source: "/servicios/desarrollo-web-y-aplicaciones", destination: "/es/diseno-web-andorra", permanent: true },
      { source: "/servicios/creacion-de-contenido-audiovisual", destination: "/es/produccion-audiovisual-andorra", permanent: true },
      { source: "/servicios/email-marketing", destination: "/es/servicios", permanent: true },
      { source: "/servicios/:path*", destination: "/es/servicios", permanent: true },
      { source: "/formaciones", destination: "/es/cursos-marketing-digital-andorra", permanent: true },
      { source: "/formaciones/:path*", destination: "/es/cursos-marketing-digital-andorra", permanent: true },
      { source: "/preguntas-frecuentes", destination: "/es/contacto", permanent: true },
      { source: "/aviso-legal", destination: "/avis-legal", permanent: true },
      { source: "/politica-de-privacidad", destination: "/privacy-policy", permanent: true },
      { source: "/politica-de-cookies", destination: "/politica-de-galetes", permanent: true },
      { source: "/serveis/programari-a-mida", destination: "/serveis/crm-erp-a-mida", permanent: true },
      { source: "/serveis/estoc-automatic-ia", destination: "/serveis/crm-erp-a-mida", permanent: true },
      { source: "/es/servicios/seo-sem", destination: "/es/agencia-seo-andorra", permanent: true },
      { source: "/es/servicios/web-ecommerce", destination: "/es/diseno-web-andorra", permanent: true },
      { source: "/es/servicios/xarxes-socials", destination: "/es/redes-sociales-andorra", permanent: true },
      { source: "/es/servicios/branding", destination: "/es/branding-andorra", permanent: true },
      { source: "/es/servicios/chatbots-ia", destination: "/es/chatbots-ia-andorra", permanent: true },
      { source: "/es/servicios/audiovisual", destination: "/es/produccion-audiovisual-andorra", permanent: true },
      { source: "/es/servicios/ciberseguretat", destination: "/es/ciberseguridad-andorra", permanent: true },
      { source: "/es/servicios/crm-erp-a-mida", destination: "/es/crm-a-medida-andorra", permanent: true },
      { source: "/es/servicios/ia-automatitzacions", destination: "/es/inteligencia-artificial-empresas-andorra", permanent: true },
      { source: "/es/servicios/formacions-ia", destination: "/es/cursos-marketing-digital-andorra", permanent: true },
    ];
  },

  poweredByHeader: false,

  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },

  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 960, 1440, 1920, 2560],
    imageSizes: [64, 128, 256],
  },

};

export default nextConfig;

import Link from "next/link";
import { getI18n } from "@/i18n/server";
import { siteConfig } from "@/lib/site";
import type { Lang } from "@/i18n/config";

const TEXT: Record<Lang, { agencia: string; serveis: string; nav: string }> = {
  ca: { agencia: "Agència de màrqueting digital a Andorra", serveis: "Serveis", nav: "Ruta de navegació" },
  es: { agencia: "Agencia de marketing digital en Andorra", serveis: "Servicios", nav: "Ruta de navegación" },
  fr: { agencia: "Agence de marketing digital en Andorre", serveis: "Services", nav: "Fil d'Ariane" },
  en: { agencia: "Digital marketing agency in Andorra", serveis: "Services", nav: "Breadcrumb" },
};

/** Ruta de navegació (portada › serveis › pàgina) amb dades estructurades per a Google */
export const Molles = ({ nom, url }: { nom: string; url: string }) => {
  const { h, lang } = getI18n();
  const x = TEXT[lang];
  const pares: [string, string][] = [[x.agencia, h("/")], [x.serveis, h("/serveis")]];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [...pares, [nom, url] as [string, string]].map(([name, u], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${siteConfig.url}${u === "/" ? "" : u}`,
    })),
  };
  return (
    <nav aria-label={x.nav} className="mb-8 text-[13px] text-white/60">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {pares.map(([n, u]) => (
          <li key={u} className="flex items-center gap-2">
            <Link href={u} className="hover:text-white hover:underline hover:underline-offset-4">{n}</Link>
            <span aria-hidden="true">›</span>
          </li>
        ))}
        <li aria-current="page" className="text-white/80">{nom}</li>
      </ol>
    </nav>
  );
};

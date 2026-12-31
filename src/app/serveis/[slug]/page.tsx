import { notFound } from "next/navigation";
import { ServiceView } from "@/views/service";
import { findService, serviceHref, services } from "@/data/mocks/services";
import { generateMetadata as pageMetadata } from "@/utils/seo/generate-page-metadata";
import { alternates } from "@/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

/** Títols pensats per a les cerques reals de Google (Search Console) */
const TITOLS: Record<string, string> = {
  "fotografia-producte-ia": "Fotografia de producte amb IA a Andorra: fotos per a e-commerce i catàlegs | Altitud Digital",
  "seo-sem": "Agència SEO i SEM a Andorra: posicionament web i Google Ads | Altitud Digital",
  "web-ecommerce": "Disseny web a Andorra: pàgines web i botigues online a mida | Altitud Digital",
  "manteniment-web": "Manteniment i seguretat web a Andorra: plans des de 80 € al mes | Altitud Digital",
  "maqueta-3d-interactiva": "Maqueta 3D interactiva per a obra nova a Andorra | Altitud Digital",
  audiovisual: "Producció audiovisual a Andorra: vídeo, pòdcast, YouTube i TikTok | Altitud Digital",
  ciberseguretat: "Ciberseguretat a Andorra: protegim el teu WordPress, la web i els teus sistemes | Altitud Digital",
  "crm-erp-a-mida": "CRM i ERP a mida a Andorra: programari de gestió per a empreses | Altitud Digital",
  "ia-automatitzacions": "Automatitzacions amb IA a Andorra: menys feina repetitiva per a la teva empresa | Altitud Digital",
  "xarxes-socials": "Agència de xarxes socials a Andorra: Instagram, TikTok i reels | Altitud Digital",
  "branding": "Branding, logotips i disseny gràfic a Andorra | Altitud Digital",
  "consultoria": "Consultoria de màrqueting digital a Andorra | Altitud Digital",
  "chatbots-ia": "Chatbots amb IA per a empreses d'Andorra | Altitud Digital",
  "formacions-ia": "Formacions d'IA i màrqueting a Andorra | Altitud Digital",
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};
  return pageMetadata({
    title: TITOLS[service.slug] ?? `${service.name} a Andorra | Altitud Digital`,
    description: service.intro,
    url: serviceHref(service.slug),
    languages: alternates(serviceHref(service.slug)) as Record<string, string>,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();
  return <ServiceView service={service} />;
}

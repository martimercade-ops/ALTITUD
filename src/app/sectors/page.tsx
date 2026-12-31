import { SectorsView, TEXTOS_SECTORS } from "@/views/sector";
import { alternates } from "@/i18n/config";
import { generateMetadata as pageMetadata } from "@/utils/seo/generate-page-metadata";

export const metadata = pageMetadata({ title: TEXTOS_SECTORS.ca.title, description: TEXTOS_SECTORS.ca.description, url: "/sectors", languages: alternates("/sectors") as Record<string, string> });

export default function Page() {
  return <SectorsView />;
}

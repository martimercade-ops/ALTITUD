import { alternates } from "@/i18n/config";
import { PdePagina } from "@/views/pde/pagina";
import { TEXTOS_PDE } from "@/views/pde/textos";
import { generateMetadata as pageMetadata } from "@/utils/seo/generate-page-metadata";

export const metadata = pageMetadata({
  title: TEXTOS_PDE.ca.metaT,
  description: TEXTOS_PDE.ca.metaD,
  url: "/ajuts-pde",
  languages: alternates("/ajuts-pde") as Record<string, string>,
});

export default function AjutsPdePage() {
  return <PdePagina />;
}

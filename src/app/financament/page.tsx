import { FinancaPage, financaMeta } from "@/views/financa";
import { generateMetadata as pageMetadata } from "@/utils/seo/generate-page-metadata";

export const metadata = pageMetadata({ ...financaMeta("ca"), languages: { ca: "/financament", es: "/es/financiacion" } as Record<string, string> });

export default function Page() {
  return <FinancaPage lang="ca" />;
}

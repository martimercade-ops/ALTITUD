import { MartiPage, martiMeta } from "@/views/marti";
import { generateMetadata as pageMetadata } from "@/utils/seo/generate-page-metadata";

export const metadata = pageMetadata({ ...martiMeta("ca"), languages: { ca: "/marti-mercade", es: "/es/marti-mercade" } as Record<string, string> });

export default function Page() {
  return <MartiPage lang="ca" />;
}

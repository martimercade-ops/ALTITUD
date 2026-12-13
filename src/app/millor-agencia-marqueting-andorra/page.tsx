import { findArticleCa } from "@/data/blog-ca";
import { ArticleCaView } from "@/views/blog-ca";
import { generateMetadata as pageMetadata } from "@/utils/seo/generate-page-metadata";

const a = findArticleCa("millor-agencia-marqueting-andorra")!;

export const metadata = pageMetadata({
  title: a.title,
  description: a.description,
  url: a.ruta!,
  languages: { ca: a.ruta!, es: "/es/mejor-agencia-marketing-andorra", "x-default": a.ruta! } as Record<string, string>,
});

export default function Page() {
  return <ArticleCaView a={a} />;
}

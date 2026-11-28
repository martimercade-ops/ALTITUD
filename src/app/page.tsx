import { HomeView } from "@/views/home";
import { generateMetadata as pageMetadata } from "@/utils/seo/generate-page-metadata";
import { alternates } from "@/i18n/config";

export const metadata = pageMetadata({
  title: "Agència de màrqueting a Andorra: digital, online i xarxes | Altitud Digital",
  description:
    "Som la teva agència de màrqueting digital a Andorra: webs, SEO, xarxes socials, publicitat, IA i CRM a mida. Més de 100 empreses de totes les parròquies hi confien. 4,9★ a Google.",
  url: "/",
  languages: alternates("/") as Record<string, string>,
});

export default function Home() {
  return <HomeView />;
}

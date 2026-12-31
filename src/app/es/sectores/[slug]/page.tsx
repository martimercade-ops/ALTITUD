import { PaginaSectorEs, metaSectorEs } from "@/i18n/pages";
import { SECTOR_ES } from "@/i18n/config";

export const dynamicParams = false;
export const generateStaticParams = () => Object.values(SECTOR_ES).map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return metaSectorEs((await params).slug);
}

export default async function Page({ params }: Props) {
  return <PaginaSectorEs slug={(await params).slug} />;
}

import { notFound } from "next/navigation";
import { SectorView } from "@/views/sector";
import { findSector, sectorHref, sectors } from "@/data/sectors";
import { alternates } from "@/i18n/config";
import { generateMetadata as pageMetadata } from "@/utils/seo/generate-page-metadata";

export const dynamicParams = false;
export const generateStaticParams = () => sectors.map((s) => ({ slug: s.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const s = findSector((await params).slug);
  if (!s) return {};
  const url = sectorHref(s.slug);
  return pageMetadata({ title: s.text.ca.title, description: s.text.ca.description, url, languages: alternates(url) as Record<string, string> });
}

export default async function Page({ params }: Props) {
  const s = findSector((await params).slug);
  if (!s) notFound();
  return <SectorView s={s} />;
}

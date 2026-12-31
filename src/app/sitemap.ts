import { articleEsHref, articlesEs } from "@/data/blog-es";
import { articleCaHref, articlesCa } from "@/data/blog-ca";
import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";
import { projectHref, projects } from "@/data/mocks/projects";
import { serviceHref, services } from "@/data/mocks/services";
import { landingEsHref, landingsEs } from "@/data/landings-es";
import { alternates } from "@/i18n/config";
import { sectorHref, sectors } from "@/data/sectors";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/avis-legal`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteConfig.url}/politica-de-galetes`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteConfig.url}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteConfig.url}/projectes`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/serveis`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/metodologia`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/ajuts-pde`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/equip`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/parlem`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    ...["/sectors", "/es/sectores", ...sectors.flatMap((s) => [sectorHref(s.slug), sectorHref(s.slug, "es")])].map((u) => ({
      url: `${siteConfig.url}${u}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...services.map((s) => ({
      url: `${siteConfig.url}${serviceHref(s.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // Versions traduïdes (castellà, francès i anglès) de les pàgines clau
    ...["/", "/serveis", "/equip", "/parlem", "/ajuts-pde", ...services.map((x) => serviceHref(x.slug))]
      .flatMap((ca) => Object.entries(alternates(ca)).filter(([l]) => l !== "ca").map(([, u]) => u!))
      .filter((u) => !u.startsWith("/es/") || !landingsEs.some((l) => landingEsHref(l.slug) === u))
      .map((u) => ({
        url: `${siteConfig.url}${u}`,
        changeFrequency: "monthly" as const,
        priority: u.split("/").length <= 2 ? 0.9 : 0.8,
      })),
    ...landingsEs.map((l) => ({
      url: `${siteConfig.url}${landingEsHref(l.slug)}`,
      changeFrequency: "monthly" as const,
      priority: l.slug ? 0.9 : 1,
    })),
    { url: `${siteConfig.url}/financament`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${siteConfig.url}/es/financiacion`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${siteConfig.url}/marti-mercade`, changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${siteConfig.url}/es/marti-mercade`, changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${siteConfig.url}/blog`, changeFrequency: "weekly" as const, priority: 0.7 },
    ...articlesCa.map((a) => ({
      url: `${siteConfig.url}${articleCaHref(a)}`,
      lastModified: new Date(a.date),
      changeFrequency: "monthly" as const,
      priority: a.ruta ? 0.9 : 0.7,
    })),
    { url: `${siteConfig.url}/es/blog`, changeFrequency: "weekly" as const, priority: 0.7 },
    ...articlesEs.map((a) => ({
      url: `${siteConfig.url}${articleEsHref(a.slug)}`,
      lastModified: new Date(a.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...projects.map((p) => ({
      url: `${siteConfig.url}${projectHref(p.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}

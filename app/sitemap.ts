import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/insights";
import { SITE, locales, pathOf } from "@/lib/i18n";
import { cases } from "@/lib/cases";

export const dynamic = "force-static";

function localized(path: string, priority: number, changeFrequency: "weekly" | "monthly") {
  const languages = Object.fromEntries(
    locales.map((l) => [l, `${SITE}${pathOf(l, path)}`]),
  );
  return locales.map((l) => ({
    url: `${SITE}${pathOf(l, path)}`,
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const native = getPosts().filter((p) => !p.external);
  return [
    ...localized("", 1, "monthly"),
    ...localized("speaker-kit/", 0.7, "monthly"),
    ...cases.en.flatMap((c) => localized(`work/${c.slug}/`, 0.7, "monthly")),
    { url: `${SITE}/insights/`, changeFrequency: "weekly", priority: 0.8 },
    ...native.map((p) => ({
      url: `${SITE}/insights/${p.slug}/`,
      lastModified: p.date,
      priority: 0.6,
    })),
  ];
}

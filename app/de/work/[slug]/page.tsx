import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CasePage } from "@/app/components/CasePage";
import { cases, caseUi } from "@/lib/cases";
import { subpageMetadata } from "@/lib/i18n";

const LOCALE = "de" as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return cases[LOCALE].map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = cases[LOCALE].find((x) => x.slug === slug);
  if (!c) return {};
  return subpageMetadata(
    LOCALE,
    `work/${slug}/`,
    `${c.name} | ${caseUi[LOCALE].eyebrow} | Jaroslav Brož`,
    caseUi[LOCALE].metaDescription(c),
    `/share/case-${LOCALE}-${slug}.png`,
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!cases[LOCALE].some((x) => x.slug === slug)) notFound();
  return <CasePage locale={LOCALE} slug={slug} />;
}

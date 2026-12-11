import Link from "next/link";
import { notFound } from "next/navigation";
import { Arc } from "@/components/arc";
import { SiteHeader } from "@/components/site-header";
import { TimelineScrubber } from "@/components/timeline-scrubber";
import { Button } from "@/components/ui/button";
import { EnglishCaseStudy } from "@/components/en/case-study";
import {
  enMetadata,
  OG_NEVADA_COUNTY_2026_IMAGE,
  ptAlternates,
} from "@/lib/metadata";
import { en, getDictionary, isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  if (raw === "en")
    return enMetadata("/en/work/nevada-county-2026/", {
      ...en.meta.caseStudy,
      image: OG_NEVADA_COUNTY_2026_IMAGE,
    });
  const dict = getDictionary(raw);
  const title = `${dict.caseStudy.title} · Caike Campana`;
  const description = `${dict.caseStudy.dek} ${dict.caseStudy.nda}`;
  return {
    title,
    description,
    alternates: ptAlternates("/work/nevada-county-2026/"),
    openGraph: {
      type: "website",
      title,
      description,
      locale: "pt_BR",
      url: "/pt/work/nevada-county-2026/",
      images: [OG_NEVADA_COUNTY_2026_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_NEVADA_COUNTY_2026_IMAGE],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  if (locale === "en") return <EnglishCaseStudy />;
  const dict = getDictionary(locale);

  return (
    <>
      <SiteHeader
        locale={locale}
        nav={dict.nav}
        pathWithoutLocale="/work/nevada-county-2026"
        className="relative bg-background/80 backdrop-blur"
      />

      <main id="main" className="px-5 pb-24 pt-8 md:px-10">
        <div className="mx-auto max-w-5xl">
          <Button asChild variant="ghost" className="mb-8 -ml-3 no-print">
            <Link href={`/${locale}`}>{dict.caseStudy.back}</Link>
          </Button>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {dict.caseStudy.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
            {dict.caseStudy.title}
          </h1>
          <p className="mt-4 max-w-3xl font-display text-xl font-medium text-foreground/90 text-balance md:text-2xl">
            {dict.caseStudy.dek}
          </p>
          <p className="mt-4 text-accent">{dict.caseStudy.role}</p>
          <p className="mt-4 max-w-3xl text-sm text-foreground/85 md:text-base">
            {dict.caseStudy.scope}
          </p>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            {dict.caseStudy.nda}
          </p>

          <section className="mt-14" aria-labelledby="arc-title">
            <h2
              id="arc-title"
              className="font-mono text-xs uppercase tracking-[0.25em] text-primary"
            >
              {dict.caseStudy.arcTitle}
            </h2>
            <Arc className="mt-8" items={dict.caseStudy.arc} />
          </section>

          <div className="mt-12">
            <TimelineScrubber locale={locale} dict={dict.caseStudy} compact={false} />
          </div>

          <aside className="mt-14 border-t border-border pt-10">
            <h2 className="font-display text-xl font-semibold">
              {dict.caseStudy.outcomeTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {dict.caseStudy.outcome}
            </p>
          </aside>
        </div>
      </main>
    </>
  );
}

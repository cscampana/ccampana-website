"use client";

import { use } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

const LINKEDIN = "https://www.linkedin.com/in/caikescampana/";
const EMAIL = "caike.campana2@gmail.com";

export default function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = use(params);
  if (!isLocale(raw)) {
    return null;
  }
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <div className="no-print">
        <SiteHeader
          locale={locale}
          dict={dict}
          pathWithoutLocale="/resume"
          className="relative bg-background/80 backdrop-blur"
        />
      </div>

      <main id="main" className="px-5 pb-24 pt-8 md:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="no-print mb-8 flex flex-wrap items-center gap-3">
            <Button asChild variant="ghost" className="-ml-3">
              <Link href={`/${locale}`}>{dict.caseStudy.back}</Link>
            </Button>
            <Button type="button" onClick={() => window.print()}>
              {dict.resume.print}
            </Button>
            <p className="text-sm text-muted-foreground">{dict.resume.note}</p>
          </div>

          <article className="space-y-8 print:text-black">
            <header>
              <h1 className="font-display text-4xl font-bold">Caike Campana</h1>
              <p className="mt-2 text-lg">{dict.resume.headline}</p>
              <p className="mt-3 text-sm text-muted-foreground print:text-neutral-700">
                Las Vegas, NV ·{" "}
                <a href={LINKEDIN} className="underline">
                  LinkedIn
                </a>{" "}
                · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · EN / PT
              </p>
            </header>

            <section>
              <h2 className="font-display text-xl font-semibold">
                {dict.about.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground print:text-neutral-800">
                {dict.about.body}
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold">
                {dict.experience.title}
              </h2>
              <ul className="mt-4 space-y-5">
                {dict.experience.items.map((item) => (
                  <li key={`${item.org}-${item.period}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold">
                        {item.role} · {item.org}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground print:text-neutral-600">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground print:text-neutral-800">
                      {item.detail}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5 no-print">
                      {item.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold">
                {dict.education.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {dict.education.items.map((item) => (
                  <li key={item.school}>
                    <h3 className="font-semibold">{item.school}</h3>
                    <p className="text-sm text-muted-foreground print:text-neutral-800">
                      {item.period} · {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold">
                {dict.featured.eyebrow}
              </h2>
              <p className="mt-2 text-sm font-medium">{dict.featured.title}</p>
              <p className="mt-1 text-sm text-muted-foreground print:text-neutral-800">
                {dict.featured.blurb}
              </p>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}

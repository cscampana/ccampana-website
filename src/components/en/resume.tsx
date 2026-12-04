import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PrintButton } from "@/components/print-button";
import { en } from "@/lib/i18n-copy-en";
import { EMAIL_ADDRESS, LINKEDIN } from "@/lib/sources";

export function EnglishResume() {
  const c = en;
  const r = c.resume;

  return (
    <>
      <div className="no-print">
        <SiteHeader
          locale="en"
          nav={c.nav}
          pathWithoutLocale="/resume"
          className="relative bg-background/80 backdrop-blur"
        />
      </div>

      <main id="main" className="px-5 pb-24 pt-8 md:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="no-print mb-8 flex flex-wrap items-center gap-3">
            <Button asChild variant="ghost" className="-ml-3">
              <Link href="/en">{r.back}</Link>
            </Button>
            <PrintButton label={r.print} />
            <p className="text-sm text-muted-foreground">{r.note}</p>
          </div>

          <article className="space-y-8 print:text-black">
            <header>
              <h1 className="font-display text-4xl font-bold">{r.name}</h1>
              <p className="mt-2 text-lg">{r.role}</p>
              <p className="mt-3 text-sm text-muted-foreground print:text-neutral-700">
                {r.location} ·{" "}
                <a href={LINKEDIN} className="underline">
                  LinkedIn
                </a>{" "}
                ·{" "}
                <a href={`mailto:${EMAIL_ADDRESS}`} className="underline">
                  {EMAIL_ADDRESS}
                </a>{" "}
                · {r.languages}
              </p>
            </header>

            <section aria-labelledby="summary-title">
              <h2 id="summary-title" className="font-display text-xl font-semibold">
                {r.summaryTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground print:text-neutral-800">
                {r.summary}
              </p>
            </section>

            <section aria-labelledby="experience-title">
              <h2 id="experience-title" className="font-display text-xl font-semibold">
                {r.experienceTitle}
              </h2>
              <ul className="mt-4 space-y-5">
                {r.experience.map((item) => (
                  <li key={`${item.org}-${item.period}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold">
                        {item.role} · {item.org}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground print:text-neutral-600">
                        {item.period}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted-foreground print:text-neutral-800">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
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

            <section aria-labelledby="education-title">
              <h2 id="education-title" className="font-display text-xl font-semibold">
                {r.educationTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {r.education.map((item) => (
                  <li key={item.school}>
                    <h3 className="font-semibold">{item.school}</h3>
                    <p className="text-sm text-muted-foreground print:text-neutral-800">
                      {item.period} · {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="selected-work-title">
              <h2
                id="selected-work-title"
                className="font-display text-xl font-semibold"
              >
                {r.selectedWorkTitle}
              </h2>
              <p className="mt-2 text-sm font-medium">
                <Link href={r.selectedWorkHref} className="underline underline-offset-4">
                  {r.selectedWorkHeading}
                </Link>
              </p>
              <p className="mt-1 text-sm text-muted-foreground print:text-neutral-800">
                {r.selectedWorkBody}
              </p>
              <p className="mt-2 text-sm">
                <Link
                  href={r.sampleHref}
                  className="text-accent underline underline-offset-4 print:text-black"
                >
                  {r.sampleLink}
                </Link>
              </p>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}

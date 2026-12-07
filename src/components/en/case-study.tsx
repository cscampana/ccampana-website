import Link from "next/link";
import { Arc } from "@/components/arc";
import { SiteHeader } from "@/components/site-header";
import { TimelineScrubber } from "@/components/timeline-scrubber";
import { TimelineText } from "@/components/timeline-text";
import { ParallelCountyTimeline } from "@/components/parallel-county-timeline";
import { Button } from "@/components/ui/button";
import { en } from "@/lib/i18n-copy-en";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent underline-offset-4 hover:underline"
    >
      {children} ↗
    </a>
  );
}

export function EnglishCaseStudy() {
  const c = en;
  const cs = c.caseStudy;
  const sample = cs.sample;
  const r = c.results;

  return (
    <>
      <SiteHeader
        locale="en"
        nav={c.nav}
        pathWithoutLocale="/work/nevada-county-2026"
        className="relative bg-background/80 backdrop-blur"
      />

      <main id="main" className="px-5 pb-24 pt-8 md:px-10">
        <div className="mx-auto max-w-5xl">
          <Button asChild variant="ghost" className="mb-8 -ml-3 no-print">
            <Link href="/en">{cs.back}</Link>
          </Button>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {cs.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
            {cs.title}
          </h1>
          <p className="mt-4 text-accent">{cs.role}</p>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{cs.note}</p>
          <p className="mt-6 max-w-3xl font-display text-xl font-medium text-foreground/90 text-balance md:text-2xl">
            {cs.lead}
          </p>

          <section className="mt-12" aria-labelledby="glance-title">
            <h2
              id="glance-title"
              className="font-display text-2xl font-semibold tracking-tight"
            >
              {cs.glanceTitle}
            </h2>
            <dl className="mt-5 grid gap-x-10 gap-y-4 rounded-2xl border border-border bg-card/60 p-5 md:grid-cols-2 md:p-6">
              {cs.glance.map((fact) => (
                <div key={fact.term}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                    {fact.term}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-foreground/90 md:text-base">
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <a
                href="#requirements-sample"
                className="text-accent underline-offset-4 hover:underline"
              >
                {cs.sampleLink}
              </a>
              <a
                href="#election-timeline"
                className="text-accent underline-offset-4 hover:underline"
              >
                {cs.timelineLink}
              </a>
            </p>
          </section>

          <section className="mt-14" aria-labelledby="arc-title">
            <h2
              id="arc-title"
              className="font-display text-2xl font-semibold tracking-tight"
            >
              {cs.beatsTitle}
            </h2>
            <Arc className="mt-8" headingLevel="h3" items={cs.beats} />
          </section>

          <section
            id="requirements-sample"
            aria-labelledby="sample-title"
            className="mt-14 scroll-mt-20 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card/60 to-card/40 p-6 md:p-10"
          >
            <h2
              id="sample-title"
              className="font-display text-3xl font-semibold tracking-tight text-balance"
            >
              {sample.title}
            </h2>
            <p className="mt-3 max-w-3xl text-foreground/85">{sample.intro}</p>

            <h3 className="mt-8 font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-primary">
              {sample.scenarioLabel}
            </h3>
            <p className="mt-2 max-w-3xl text-foreground/90">{sample.scenario}</p>

            <h3 className="mt-6 font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-primary">
              {sample.requirementLabel}
            </h3>
            <p className="mt-2 max-w-3xl text-foreground/90">{sample.requirement}</p>

            <h3 className="mt-6 font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-primary">
              {sample.criteriaLabel}
            </h3>
            <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-background/40">
              {sample.criteria.map((row) => (
                <li
                  key={row.scenario}
                  className="grid gap-1 p-4 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-6"
                >
                  <p className="font-display font-semibold text-foreground">
                    {row.scenario}
                  </p>
                  <p className="text-sm leading-relaxed text-foreground/85 md:text-base">
                    {row.expected}
                  </p>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-primary">
              {sample.whyLabel}
            </h3>
            <p className="mt-2 max-w-3xl text-foreground/90">{sample.why}</p>
          </section>

          <div className="mt-16 border-t border-border pt-12">
            <ParallelCountyTimeline
              id="county-parallel"
              title={c.parallelCounties.title}
              intro={c.parallelCounties.intro}
              nevada={c.parallelCounties.nevada}
              humboldt={c.parallelCounties.humboldt}
              sourcesLabel={c.parallelCounties.sourcesLabel}
              sources={c.parallelCounties.sources}
            />
          </div>

          <section
            className="mt-14 scroll-mt-20"
            aria-labelledby="election-timeline"
          >
            <h2
              id="election-timeline"
              className="font-display text-2xl font-semibold tracking-tight"
            >
              {c.timeline.heading}
            </h2>
            <div className="mt-6">
              <TimelineScrubber locale="en" dict={c.timeline} compact={false} />
            </div>
            <div className="mt-6">
              <TimelineText
                summary={c.timeline.textToggle}
                phases={c.timeline.phases}
                publicLabel={c.timeline.publicLabel}
                aidLabel={c.timeline.aidLabel}
              />
            </div>
          </section>

          <aside className="mt-14 border-t border-border pt-10">
            <h2 className="font-display text-xl font-semibold">{r.title}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {r.body}
            </p>
            <p className="mt-3 text-sm">
              <ExternalLink href={r.href}>{r.linkLabel}</ExternalLink>
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {r.humboldtBody}
            </p>
            <p className="mt-3 text-sm">
              <ExternalLink href={r.humboldtHref}>{r.humboldtLinkLabel}</ExternalLink>
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {r.priorLead}
              <ExternalLink href={r.priorFirstHref}>{r.priorFirst}</ExternalLink>
              {r.priorJoin}
              <ExternalLink href={r.priorSecondHref}>{r.priorSecond}</ExternalLink>
              {r.priorEnd}
            </p>
          </aside>

          <section className="mt-10" aria-labelledby="sources-title">
            <h2
              id="sources-title"
              className="font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-muted-foreground"
            >
              {cs.sourcesLabel}
            </h2>
            <ul className="mt-2 flex flex-col gap-1.5 text-sm">
              {cs.sources.map((src) => (
                <li key={src.href}>
                  <ExternalLink href={src.href}>{src.label}</ExternalLink>
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-12">
            <Button asChild size="lg">
              <Link href="/en/resume">{cs.resumeLink}</Link>
            </Button>
          </p>
        </div>
      </main>
    </>
  );
}

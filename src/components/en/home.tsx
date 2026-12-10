import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Arc } from "@/components/arc";
import { BeatCard } from "@/components/beat-card";
import { StoryProgress } from "@/components/story-progress";
import { Reveal } from "@/components/reveal";
import { TimelineScrubber } from "@/components/timeline-scrubber";
import { TimelineText } from "@/components/timeline-text";
import { ParallelCountyTimeline } from "@/components/parallel-county-timeline";
import { Button } from "@/components/ui/button";
import { en } from "@/lib/i18n-copy-en";
import { EMAIL, LINKEDIN } from "@/lib/sources";

const prefix = "/en";

function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <div className="mt-5 max-w-xl space-y-4 text-base leading-relaxed text-foreground/80">
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

function ExternalLink({
  href,
  children,
  className = "text-xs text-accent underline-offset-4 hover:underline",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children} ↗
    </a>
  );
}

export function EnglishHome() {
  const c = en;

  return (
    <>
      <SiteHeader locale="en" nav={c.nav} pathWithoutLocale="/" />
      <StoryProgress labels={c.chapters} />

      <main id="main">
        <section className="hero-warm relative overflow-hidden">
          <div className="hero-grain pointer-events-none absolute inset-0 opacity-[0.05]" />
          <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-5 pb-24 pt-36 sm:pt-32 md:px-10 md:pt-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14 lg:pb-20">
            <div>
              <p className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                {c.hero.eyebrow}
              </p>
              <h1 className="animate-fade-up font-display text-5xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
                {c.hero.headline}
              </h1>
              <p className="hero-tagline animate-fade-up-delay mt-5 max-w-2xl font-display text-2xl font-semibold leading-snug text-balance text-foreground md:text-3xl lg:text-[2rem] lg:leading-snug">
                {c.hero.lead}
              </p>
              <p className="animate-fade-up-delay mt-4 font-mono text-xs uppercase tracking-[0.16em] text-foreground/70 md:text-sm">
                {c.hero.location}
              </p>
              <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-base leading-relaxed text-foreground/75 md:text-lg">
                {c.hero.support}
              </p>
              <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href={`${prefix}/work/nevada-county-2026`}>
                    {c.hero.primaryCta}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href={`${prefix}/resume`}>{c.hero.secondaryCta}</Link>
                </Button>
              </div>
              <dl className="animate-fade-up-delay-2 mt-9 grid max-w-xl gap-4 border-t border-foreground/15 pt-5 sm:grid-cols-3">
                {c.hero.proof.map((item) => (
                  <div key={item.value}>
                    <dt className="font-display text-2xl font-bold text-foreground">
                      {item.value}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-foreground/70">
                      {item.label}
                      {"linkText" in item && item.linkText ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent underline underline-offset-2"
                        >
                          {item.linkText}
                        </a>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="animate-fade-up-delay relative mx-auto w-full max-w-[19rem] pb-10 sm:max-w-sm lg:max-w-none">
              <div
                className="absolute -inset-3 -rotate-2 rounded-[2.25rem] bg-gradient-to-br from-primary/50 via-primary/20 to-accent/25 blur-[2px]"
                aria-hidden
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-foreground/15 shadow-[0_30px_80px_-30px_hsl(var(--hero-overlay)/0.9)]">
                <Image
                  src="/photos/hero-warm.jpg"
                  alt={c.hero.portraitAlt}
                  fill
                  priority
                  className="object-cover object-[50%_18%]"
                  sizes="(max-width: 1024px) 80vw, 36vw"
                />
              </div>
              <p className="absolute left-4 right-4 top-full z-10 mt-3 rounded-full border border-border bg-card/95 px-4 py-2.5 text-center text-xs font-medium text-foreground shadow-lg backdrop-blur sm:left-6 sm:right-auto sm:text-left">
                {c.hero.portraitChip}
              </p>
            </div>
          </div>
          <a
            href="#chapter-nevada"
            className="absolute bottom-6 left-5 z-10 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-accent transition-colors hover:text-primary md:left-10 lg:inline-flex"
          >
            <span className="scroll-cue" aria-hidden />
            {c.hero.viewTimeline}
          </a>
        </section>

        <section
          id="selected-work"
          aria-labelledby="selected-work-title"
          className="relative scroll-mt-20 border-t border-border px-5 py-20 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2
                id="selected-work-title"
                className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl"
              >
                {c.selectedWork.title}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {c.selectedWork.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 70}>
                  <article className="h-full rounded-2xl border border-border bg-card/70 p-6 transition-colors hover:border-primary/60">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                      {item.tag}
                    </p>
                    <h3 className="mt-3 font-display text-xl font-semibold text-foreground">
                      <Link
                        href={item.href}
                        className="underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {item.summary}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal delay={140} className="mt-6">
              <Link
                href={c.selectedWork.sampleHref}
                className="text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                {c.selectedWork.sampleLink}
              </Link>
            </Reveal>
          </div>
        </section>

        <section
          id="fit"
          aria-labelledby="fit-title"
          className="relative scroll-mt-20 border-t border-border px-5 py-20 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2
                id="fit-title"
                className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl"
              >
                {c.fit.title}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.fit.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 70}>
                  <article className="h-full rounded-2xl border border-border bg-card/70 p-6 transition-colors hover:border-primary/60">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal delay={200} className="mt-8">
              <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-muted-foreground">
                {c.fit.skillsLabel}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {c.fit.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-foreground/90"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section
          id="journey"
          aria-labelledby="journey-title"
          className="relative scroll-mt-20 border-t border-border px-5 py-20 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2
                id="journey-title"
                className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance md:text-5xl"
              >
                {c.journey.title}
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {c.journey.items.map((item, i) => (
                <li key={item.title}>
                  <Reveal delay={(i % 4) * 80}>
                    <div className="relative border-t border-border pt-5">
                      <span
                        className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-primary"
                        aria-hidden
                      />
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                        {item.when}
                      </p>
                      <h3 className="mt-3 font-display text-xl font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="chapter-brazil"
          aria-labelledby="brazil-title"
          className="relative scroll-mt-20 border-t border-border px-5 py-24 md:px-10"
        >
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16">
            <Reveal className="md:sticky md:top-28 md:self-start">
              <h2
                id="brazil-title"
                className="font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl"
              >
                {c.brazil.title}
              </h2>
              <Paragraphs items={c.brazil.paragraphs} />
            </Reveal>
            <div className="space-y-10">
              {c.brazil.cards.map((card, i) => (
                <Reveal key={card.title} delay={i * 80}>
                  <BeatCard title={card.title} body={card.body} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="chapter-ucsd"
          aria-labelledby="ucsd-title"
          className="relative scroll-mt-20 border-t border-border px-5 py-24 md:px-10"
        >
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-start md:gap-16">
            <Reveal>
              <h2
                id="ucsd-title"
                className="font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl"
              >
                {c.ucsd.title}
              </h2>
              <Paragraphs items={c.ucsd.paragraphs} />
              <div className="mt-10 space-y-8">
                {c.ucsd.cards.map((card, i) => (
                  <Reveal key={card.title} delay={i * 70}>
                    <BeatCard title={card.title} body={card.body} />
                  </Reveal>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120} className="relative">
              <div className="grid grid-cols-5 gap-3">
                <div className="relative col-span-3 aspect-[3/4.4] overflow-hidden rounded-2xl">
                  <Image
                    src="/photos/ucsd-geisel.jpg"
                    alt="Caike Campana in his UC San Diego Class of 2022 stole at Geisel Library"
                    fill
                    className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03] motion-reduce:hover:scale-100"
                    sizes="(max-width: 768px) 60vw, 26vw"
                  />
                </div>
                <div className="relative col-span-2 mt-14 aspect-[2/3.1] overflow-hidden rounded-2xl">
                  <Image
                    src="/photos/ucsd-laugh.jpg"
                    alt="Caike Campana laughing in his graduation stole"
                    fill
                    className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03] motion-reduce:hover:scale-100"
                    sizes="(max-width: 768px) 40vw, 18vw"
                  />
                </div>
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {c.ucsd.caption}
              </p>
            </Reveal>
          </div>
        </section>

        <section
          id="chapter-provista"
          aria-labelledby="provista-title"
          className="relative scroll-mt-20 overflow-hidden border-t border-border px-5 py-24 md:px-10"
        >
          <div className="chapter-glow pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          <div className="chapter-glow pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <Reveal>
              <h2
                id="provista-title"
                className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl"
              >
                {c.provista.title}
              </h2>
              <Paragraphs items={c.provista.paragraphs} />
            </Reveal>
            <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {c.provista.cards.map((card, i) => (
                <Reveal key={card.title} delay={i * 90}>
                  <article className="group h-full border-t border-border pt-5 transition-colors hover:border-primary">
                    <h3 className="font-display text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {card.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={60} className="mt-16">
              <div
                id="vibe-certification"
                className="scroll-mt-20 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card/60 to-card/40 p-6 md:p-10"
              >
                <h3 className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                  {c.provista.certification.title}
                </h3>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/85">
                  {c.provista.certification.intro}
                </p>
                <Arc
                  className="mt-10"
                  headingLevel="h4"
                  items={c.provista.certification.cards}
                />
                <h4 className="mt-2 border-t border-border pt-5 font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-muted-foreground">
                  {c.provista.certification.sourcesLabel}
                </h4>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {c.provista.certification.sources.map((src) => (
                    <li key={src.href}>
                      <ExternalLink href={src.href}>{src.label}</ExternalLink>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120} className="mt-10">
              <div className="grid items-center gap-8 rounded-3xl border border-border bg-card/60 p-6 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-12 md:p-8">
                <div>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                    <Image
                      src="/photos/provista-now.jpg"
                      alt="Caike Campana in a navy patterned shirt in front of a colorful street mural"
                      fill
                      className="object-cover object-[50%_25%]"
                      sizes="(max-width: 768px) 70vw, 15rem"
                    />
                  </div>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {c.provista.counties.photoCaption}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {c.provista.counties.title}
                  </h3>
                  <ul className="mt-6 divide-y divide-border">
                    {c.provista.counties.items.map((county) => (
                      <li key={county.name} className="py-4">
                        <h4 className="font-display text-lg font-semibold text-foreground">
                          {county.name}
                        </h4>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {county.note}
                        </p>
                        {county.href ? (
                          <ExternalLink
                            href={county.href}
                            className="mt-1 inline-block text-xs text-accent underline-offset-4 hover:underline"
                          >
                            {county.linkLabel}
                          </ExternalLink>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <div className="mt-16 border-t border-border pt-14">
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
          </div>
        </section>

        <section
          id="chapter-nevada"
          aria-labelledby="nevada-title"
          className="relative scroll-mt-20 border-t border-border bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(222_24%_9%)_40%,hsl(var(--background))_100%)] px-5 py-24 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2
                id="nevada-title"
                className="max-w-4xl font-display text-4xl font-bold tracking-tight text-balance md:text-6xl"
              >
                {c.nevada.title}
              </h2>
              <Paragraphs items={c.nevada.paragraphs} />
              <p className="mt-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
                {c.nevada.role}
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-12">
              <TimelineScrubber locale="en" dict={c.timeline} compact />
              <div className="mt-6">
                <TimelineText
                  summary={c.timeline.textToggle}
                  phases={c.timeline.phases}
                  publicLabel={c.timeline.publicLabel}
                  aidLabel={c.timeline.aidLabel}
                />
              </div>
            </Reveal>

            <Reveal delay={160} className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={`${prefix}/work/nevada-county-2026`}>
                  {c.nevada.cta}
                </Link>
              </Button>
            </Reveal>

            <aside className="mt-14 max-w-3xl border-t border-border pt-8">
              <h3 className="font-display text-xl font-semibold">
                {c.results.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {c.results.body}
              </p>
              <p className="mt-3">
                <ExternalLink href={c.results.href} className="text-sm text-accent underline-offset-4 hover:underline">
                  {c.results.linkLabel}
                </ExternalLink>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                {c.results.humboldtBody}
              </p>
              <p className="mt-3">
                <ExternalLink
                  href={c.results.humboldtHref}
                  className="text-sm text-accent underline-offset-4 hover:underline"
                >
                  {c.results.humboldtLinkLabel}
                </ExternalLink>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                {c.results.priorLead}
                <ExternalLink
                  href={c.results.priorFirstHref}
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {c.results.priorFirst}
                </ExternalLink>
                {c.results.priorJoin}
                <ExternalLink
                  href={c.results.priorSecondHref}
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {c.results.priorSecond}
                </ExternalLink>
                {c.results.priorEnd}
              </p>
            </aside>
          </div>
        </section>

        <section
          id="about"
          aria-labelledby="about-title"
          className="scroll-mt-20 border-t border-border px-5 py-24 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2
                id="about-title"
                className="font-display text-4xl font-semibold tracking-tight md:text-5xl"
              >
                {c.about.title}
              </h2>
              <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-foreground/85 md:text-lg">
                {c.about.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </Reveal>
            <Reveal className="mt-14">
              <h3 className="font-display text-2xl font-semibold">
                {c.about.principlesTitle}
              </h3>
              <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {c.about.principles.map((p) => (
                  <li key={p.lead} className="border-t border-border pt-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      <strong className="font-display text-lg font-semibold text-foreground">
                        {p.lead}
                      </strong>{" "}
                      {p.body}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="scroll-mt-20 border-t border-border px-5 py-24 md:px-10"
        >
          <Reveal className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)] md:gap-16">
            <div>
              <h2
                id="contact-title"
                className="font-display text-4xl font-semibold md:text-5xl"
              >
                {c.contact.title}
              </h2>
              <p className="mt-4 max-w-lg text-muted-foreground">{c.contact.body}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={EMAIL}>{c.contact.email}</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    {c.contact.linkedin}
                  </a>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link href={`${prefix}/resume`}>{c.contact.resume}</Link>
                </Button>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[15rem] md:max-w-none">
              <div className="relative aspect-[5/6] overflow-hidden rounded-3xl border border-border">
                <Image
                  src="/photos/contact-warm.jpg"
                  alt="Caike Campana smiling in a blue patterned shirt with sunglasses on his head"
                  fill
                  className="object-cover object-[50%_20%]"
                  sizes="(max-width: 768px) 60vw, 17rem"
                />
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {c.contact.photoCaption}
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border px-5 py-8 text-sm text-muted-foreground md:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} {c.footer.rights}
          </span>
          <span className="font-mono text-xs">{c.footer.domain}</span>
        </div>
      </footer>
    </>
  );
}

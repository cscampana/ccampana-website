import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { Arc } from "@/components/arc";
import { StoryProgress } from "@/components/story-progress";
import { Reveal, HoverReveal } from "@/components/reveal";
import { TimelineScrubber } from "@/components/timeline-scrubber";
import { Button } from "@/components/ui/button";
import { EnglishHome } from "@/components/en/home";
import { enMetadata, OG_PORTFOLIO_IMAGE, ptAlternates } from "@/lib/metadata";
import { en, getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { EMAIL, LINKEDIN } from "@/lib/sources";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  if (raw === "en") return enMetadata("/en/", en.meta.home);
  const dict = getDictionary(raw);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    openGraph: {
      title: dict.meta.ogTitle,
      description: dict.meta.description,
      locale: "pt_BR",
      images: [OG_PORTFOLIO_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.ogTitle,
      description: dict.meta.description,
      images: [OG_PORTFOLIO_IMAGE],
    },
    alternates: ptAlternates("/"),
  };
}

function Takeaway({ label, text }: { label: string; text: string }) {
  return (
    <p className="mt-8 max-w-md border-l-2 border-primary pl-4 text-sm leading-relaxed text-foreground/85 md:text-base">
      <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
        {label}
      </span>
      {text}
    </p>
  );
}

function Stage({ label }: { label: string }) {
  return (
    <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
      {label}
    </p>
  );
}

function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <div className="mt-5 max-w-xl space-y-4 text-base leading-relaxed text-foreground/80">
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  if (locale === "en") return <EnglishHome />;
  const dict = getDictionary(locale);
  const prefix = `/${locale}`;
  const story = dict.story;

  return (
    <>
      <SiteHeader locale={locale} nav={dict.nav} pathWithoutLocale="/" />
      <StoryProgress labels={story.chapters} />

      <main id="main">
        {/* Hero — warm welcome: greeting + framed portrait */}
        <section className="hero-warm relative overflow-hidden">
          <div className="hero-grain pointer-events-none absolute inset-0 opacity-[0.05]" />
          <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-5 pb-24 pt-28 md:px-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14 lg:pb-20">
            <div>
              <p className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                {dict.hero.eyebrow}
              </p>
              <h1 className="animate-fade-up font-display text-5xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
                {dict.hero.greeting}
              </h1>
              <p className="animate-fade-up-delay mt-5 max-w-xl text-xl font-medium leading-snug text-foreground md:text-2xl">
                {dict.hero.headline}
              </p>
              <p className="animate-fade-up-delay-2 mt-4 max-w-xl text-base leading-relaxed text-foreground/75 md:text-lg">
                {dict.hero.support}
              </p>
              <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    {dict.hero.linkedin}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={EMAIL}>{dict.hero.email}</a>
                </Button>
              </div>
              <dl className="animate-fade-up-delay-2 mt-9 grid max-w-xl gap-4 border-t border-foreground/15 pt-5 sm:grid-cols-3">
                {dict.hero.proof.map((item) => (
                  <div key={item.value}>
                    <dt className="font-display text-2xl font-bold text-foreground">
                      {item.value}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-foreground/70">
                      {item.label}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="animate-fade-up-delay-2 mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {dict.hero.storyHint}
              </p>
            </div>

            <div className="animate-fade-up-delay relative mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-none">
              <div
                className="absolute -inset-3 -rotate-3 rounded-[2.25rem] bg-gradient-to-br from-primary/60 via-primary/25 to-accent/30 blur-[2px]"
                aria-hidden
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-foreground/15 shadow-[0_30px_80px_-30px_hsl(var(--hero-overlay)/0.9)]">
                <Image
                  src="/photos/hero-warm.jpg"
                  alt={dict.hero.portraitAlt}
                  fill
                  priority
                  className="object-cover object-[50%_22%]"
                  sizes="(max-width: 1024px) 80vw, 36vw"
                />
              </div>
              <p className="absolute -bottom-4 left-4 right-4 rounded-full border border-border bg-card/95 px-4 py-2.5 text-center text-xs font-medium text-foreground shadow-lg backdrop-blur sm:left-6 sm:right-auto sm:text-left">
                {dict.hero.portraitChip}
              </p>
            </div>
          </div>
          <a
            href="#chapter-nevada"
            className="absolute bottom-6 left-5 z-10 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-accent transition-colors hover:text-primary md:left-10 lg:inline-flex"
          >
            <span className="scroll-cue" aria-hidden />
            {dict.hero.viewCase}
          </a>
        </section>

        {/* What I bring — maps to the role language, shown right after hero */}
        <section
          id="fit"
          className="relative scroll-mt-20 border-t border-border px-5 py-20 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.25em] text-accent">
                {dict.fit.eyebrow}
              </p>
              <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                {dict.fit.title}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {dict.fit.items.map((item, i) => (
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
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {dict.fit.skillsLabel}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {dict.fit.skills.map((skill) => (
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

        {/* The journey — short version of the hero's journey */}
        <section
          id="journey"
          className="relative scroll-mt-20 border-t border-border px-5 py-20 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.25em] text-accent">
                {dict.journey.eyebrow}
              </p>
              <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance md:text-5xl">
                {dict.journey.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/80 md:text-lg">
                {dict.journey.intro}
              </p>
            </Reveal>
            <div role="list" className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {dict.journey.items.map((item, i) => (
                <Reveal key={item.title} delay={(i % 4) * 80}>
                  <div role="listitem" className="relative border-t border-border pt-5">
                    <span
                      className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-primary"
                      aria-hidden
                    />
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                      {String(i + 1).padStart(2, "0")} · {item.when}
                    </p>
                    <h3 className="mt-3 font-display text-xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 01 Brazil */}
        <section
          id="chapter-brazil"
          className="relative scroll-mt-20 border-t border-border px-5 py-24 md:px-10"
        >
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16">
            <Reveal className="md:sticky md:top-28 md:self-start">
              <p className="font-mono text-xs tracking-[0.25em] text-accent">
                {story.brazil.index}
              </p>
              <Stage label={story.brazil.stage} />
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
                {story.brazil.title}
              </h2>
              <p className="mt-5 max-w-md text-lg font-medium leading-snug text-foreground">
                {story.brazil.lead}
              </p>
              <Paragraphs items={story.brazil.paragraphs} />
              <Takeaway label={story.takeawayLabel} text={story.brazil.takeaway} />
            </Reveal>
            <div className="space-y-10">
              {story.brazil.beats.map((beat, i) => (
                <Reveal key={beat.summary} delay={i * 80}>
                  <HoverReveal summary={beat.summary} detail={beat.detail} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 02 UCSD */}
        <section
          id="chapter-ucsd"
          className="relative scroll-mt-20 border-t border-border px-5 py-24 md:px-10"
        >
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-start md:gap-16">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.25em] text-accent">
                {story.ucsd.index}
              </p>
              <Stage label={story.ucsd.stage} />
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
                {story.ucsd.title}
              </h2>
              <p className="mt-5 max-w-md text-lg font-medium leading-snug text-foreground">
                {story.ucsd.lead}
              </p>
              <Paragraphs items={story.ucsd.paragraphs} />
              <Takeaway label={story.takeawayLabel} text={story.ucsd.takeaway} />
              <div className="mt-10 space-y-8">
                {story.ucsd.beats.map((beat, i) => (
                  <Reveal key={beat.summary} delay={i * 70}>
                    <HoverReveal summary={beat.summary} detail={beat.detail} />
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
                Geisel Library · Class of 2022
              </p>
            </Reveal>
          </div>
        </section>

        {/* 03 Provista */}
        <section
          id="chapter-provista"
          className="relative scroll-mt-20 overflow-hidden border-t border-border px-5 py-24 md:px-10"
        >
          <div className="chapter-glow pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          <div className="chapter-glow pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.25em] text-accent">
                {story.provista.index}
              </p>
              <Stage label={story.provista.stage} />
              <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
                {story.provista.title}
              </h2>
              <p className="mt-5 max-w-2xl text-lg font-medium leading-snug text-foreground">
                {story.provista.lead}
              </p>
              <Paragraphs items={story.provista.paragraphs} />
            </Reveal>
            <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {story.provista.beats.map((beat, i) => (
                <Reveal key={beat.summary} delay={i * 90}>
                  <article className="group h-full border-t border-border pt-5 transition-colors hover:border-primary">
                    <p className="font-mono text-[11px] text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-display text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
                      {beat.summary}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {beat.detail}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={60} className="mt-16">
              <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card/60 to-card/40 p-6 md:p-10">
                <p className="font-mono text-xs tracking-[0.25em] text-primary">
                  {story.provista.certification.eyebrow}
                </p>
                <h3 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                  {story.provista.certification.title}
                </h3>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/85">
                  {story.provista.certification.lead}
                </p>
                <Arc
                  className="mt-10"
                  items={story.provista.certification.arc}
                />
                <p className="max-w-3xl border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
                  {story.provista.certification.note}
                </p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {story.provista.certification.sourcesLabel}
                </p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {story.provista.certification.sources.map((src) => (
                    <li key={src.href}>
                      <a
                        href={src.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-accent underline-offset-4 hover:underline"
                      >
                        {src.label} ↗
                      </a>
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
                    {story.provista.clients.photoCaption}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {story.provista.clients.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-muted-foreground md:text-base">
                    {story.provista.clients.intro}
                  </p>
                  <ul className="mt-6 divide-y divide-border">
                    {story.provista.clients.items.map((client) => (
                      <li key={client.name} className="py-4">
                        <p className="font-display text-lg font-semibold text-foreground">
                          {client.name}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {client.note}
                        </p>
                        {client.sourceHref ? (
                          <a
                            href={client.sourceHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-block text-xs text-accent underline-offset-4 hover:underline"
                          >
                            {client.sourceLabel} ↗
                          </a>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
            <Reveal delay={80} className="mt-10">
              <Takeaway
                label={story.takeawayLabel}
                text={story.provista.takeaway}
              />
            </Reveal>
          </div>
        </section>

        {/* 04 Climax — Nevada County */}
        <section
          id="chapter-nevada"
          className="relative scroll-mt-20 border-t border-border bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(222_24%_9%)_40%,hsl(var(--background))_100%)] px-5 py-24 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.25em] text-primary">
                {story.nevada.index} · {story.nevada.stage}
              </p>
              <h2 className="mt-3 max-w-4xl font-display text-4xl font-bold tracking-tight text-balance md:text-6xl">
                {story.nevada.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base text-foreground/85 md:text-lg">
                {story.nevada.lead}
              </p>
              <Paragraphs items={story.nevada.paragraphs} />
              <p className="mt-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
                {dict.caseStudy.role}
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {story.nevada.interact}
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-12">
              <TimelineScrubber
                locale={locale}
                dict={dict.caseStudy}
                compact
              />
            </Reveal>

            <Reveal delay={160} className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={`${prefix}/work/nevada-county-2026`}>
                  {story.nevada.cta}
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  {dict.hero.linkedin}
                </a>
              </Button>
            </Reveal>

            <Reveal delay={60} className="mt-10">
              <Takeaway label={story.takeawayLabel} text={story.nevada.takeaway} />
            </Reveal>

            <aside className="mt-14 max-w-3xl border-t border-border pt-8">
              <h3 className="font-display text-xl font-semibold">
                {dict.caseStudy.outcomeTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {dict.caseStudy.outcome}
              </p>
            </aside>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-border px-5 py-24 md:px-10"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.25em] text-accent">
                {dict.about.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                {dict.about.title}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  {dict.about.contextLabel}
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground/85 md:text-lg">
                  {dict.about.context}
                </p>
              </Reveal>
              <Reveal delay={90}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  {dict.about.historyLabel}
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground/85 md:text-lg">
                  {dict.about.history}
                </p>
              </Reveal>
            </div>
            <Reveal className="mt-14">
              <h3 className="font-display text-2xl font-semibold">
                {dict.about.principlesTitle}
              </h3>
              <ol className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {dict.about.principles.map((p, i) => (
                  <li key={p.title} className="flex gap-4 border-t border-border pt-4">
                    <span className="font-mono text-xs text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-display text-lg font-semibold text-foreground">
                        {p.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {p.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-border px-5 py-24 md:px-10"
        >
          <Reveal className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)] md:gap-16">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-accent">{dict.contact.index}</p>
              <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
                {dict.contact.title}
              </h2>
              <p className="mt-4 max-w-lg text-muted-foreground">
                {dict.contact.body}
              </p>
              <p className="mt-5 max-w-lg font-display text-lg font-semibold text-primary text-balance md:text-xl">
                {dict.contact.signoff}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    {dict.hero.linkedin}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={EMAIL}>{dict.hero.email}</a>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link href={`${prefix}/resume`}>{dict.nav.resume}</Link>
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
                {dict.contact.photoCaption}
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border px-5 py-8 text-sm text-muted-foreground md:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} {dict.footer.rights}
          </span>
          <span className="font-mono text-xs">{dict.footer.domain}</span>
        </div>
      </footer>
    </>
  );
}

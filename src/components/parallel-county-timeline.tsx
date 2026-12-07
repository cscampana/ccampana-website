import { Reveal } from "@/components/reveal";

export type ParallelMilestone = {
  date: string;
  title: string;
  body: string;
  stat?: string;
  linkLabel?: string;
  href?: string;
};

export type ParallelCountyTrack = {
  name: string;
  summary: string;
  milestones: readonly ParallelMilestone[];
};

type Props = {
  id?: string;
  title: string;
  intro: string;
  nevada: ParallelCountyTrack;
  humboldt: ParallelCountyTrack;
  note?: string;
  sourcesLabel?: string;
  sources?: readonly { label: string; href: string }[];
};

function Track({
  track,
  accent,
}: {
  track: ParallelCountyTrack;
  accent: "primary" | "accent";
}) {
  const bar =
    accent === "primary"
      ? "from-primary/80 via-primary/40 to-transparent"
      : "from-accent/80 via-accent/40 to-transparent";
  const dot =
    accent === "primary" ? "border-primary bg-primary/20" : "border-accent bg-accent/20";

  return (
    <article className="relative min-w-0">
      <div
        className={`pointer-events-none absolute left-[0.55rem] top-12 bottom-2 w-px bg-gradient-to-b ${bar} md:left-[0.7rem]`}
        aria-hidden
      />
      <header className="pl-8 md:pl-10">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {track.name}
        </h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          {track.summary}
        </p>
      </header>
      <ol className="mt-8 space-y-7">
        {track.milestones.map((item, i) => (
          <li key={`${track.name}-${item.date}-${item.title}`} className="relative pl-8 md:pl-10">
            <span
              className={`absolute left-0 top-1.5 h-3 w-3 rounded-full border ${dot} shadow-[0_0_0_4px_hsl(var(--background))]`}
              aria-hidden
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              {item.date}
            </p>
            <h4 className="mt-1.5 font-display text-lg font-semibold text-foreground">
              {item.title}
            </h4>
            {item.stat ? (
              <p className="mt-1 font-display text-xl font-bold text-foreground/95 md:text-2xl">
                {item.stat}
              </p>
            ) : null}
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground md:text-base">
              {item.body}
            </p>
            {item.href && item.linkLabel ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs text-accent underline-offset-4 hover:underline"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                {item.linkLabel} ↗
              </a>
            ) : null}
          </li>
        ))}
      </ol>
    </article>
  );
}

export function ParallelCountyTimeline({
  id = "county-parallel",
  title,
  intro,
  nevada,
  humboldt,
  note,
  sourcesLabel,
  sources,
}: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20"
    >
      <Reveal>
        <h2
          id={`${id}-title`}
          className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl"
        >
          {title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/85 md:text-lg">
          {intro}
        </p>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-14">
        <Reveal delay={60}>
          <Track track={nevada} accent="primary" />
        </Reveal>
        <Reveal delay={140}>
          <Track track={humboldt} accent="accent" />
        </Reveal>
      </div>

      {note ? (
        <Reveal delay={180}>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {note}
          </p>
        </Reveal>
      ) : null}

      {sources && sources.length > 0 ? (
        <Reveal delay={200}>
          <h3 className="mt-8 font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-muted-foreground">
            {sourcesLabel ?? "Sources"}
          </h3>
          <ul className="mt-2 flex flex-col gap-1.5">
            {sources.map((src) => (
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
        </Reveal>
      ) : null}
    </section>
  );
}

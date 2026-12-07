import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export type ArcItem = { label?: string; title: string; body: string };

export function Arc({
  items,
  className,
  headingLevel = "h4",
}: {
  items: ArcItem[];
  className?: string;
  headingLevel?: "h3" | "h4";
}) {
  const Heading = headingLevel;
  return (
    <ol className={cn("relative space-y-0", className)}>
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <li key={item.title} className="relative pl-9 md:pl-12">
            {!last ? (
              <span
                className="absolute left-[11px] top-7 h-[calc(100%-0.5rem)] w-px bg-border md:left-[15px]"
                aria-hidden
              />
            ) : null}
            <span
              className={cn(
                "absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[10px] md:h-8 md:w-8 md:text-xs",
                last
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-accent/60 bg-background text-accent"
              )}
              aria-hidden
            >
              {i + 1}
            </span>
            <Reveal delay={i * 60}>
              <div className="pb-9">
                {item.label ? (
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    {item.label}
                  </p>
                ) : null}
                <Heading className="mt-1.5 font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                  {item.title}
                </Heading>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {item.body}
                </p>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}

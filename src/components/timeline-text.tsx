import {
  formatDisplayDate,
  formatOffset,
  timelineNodes,
  type Phase,
} from "@/lib/timeline";

export function TimelineText({
  summary,
  phases,
  publicLabel,
  aidLabel,
}: {
  summary: string;
  phases: Record<Phase, string>;
  publicLabel: string;
  aidLabel: string;
}) {
  return (
    <details className="group rounded-xl border border-border bg-card/40 p-4 md:p-5">
      <summary className="cursor-pointer text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {summary}
      </summary>
      <ol className="mt-5 space-y-6">
        {timelineNodes.map((node) => (
          <li key={node.id} className="border-t border-border pt-4">
            <h3 className="font-display text-lg font-semibold text-foreground">
              <span className="font-mono text-sm text-accent">
                {formatOffset(node.offset)}
              </span>{" "}
              · {formatDisplayDate(node.date, "en")}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                {phases[node.phase]}
              </span>
            </h3>
            <dl className="mt-2 space-y-2 text-sm leading-relaxed md:text-base">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {publicLabel}
                </dt>
                <dd className="text-foreground/90">{node.public.en}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {aidLabel}
                </dt>
                <dd className="text-foreground/90">{node.aid.en}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </details>
  );
}

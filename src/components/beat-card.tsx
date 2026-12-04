import { cn } from "@/lib/utils";

export function BeatCard({
  title,
  body,
  className,
}: {
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <article
      className={cn("border-l border-border pl-5 transition-colors hover:border-accent", className)}
    >
      <h3 className="font-display text-lg font-semibold text-foreground md:text-xl">
        {title}
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
        {body}
      </p>
    </article>
  );
}

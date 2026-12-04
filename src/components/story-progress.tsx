"use client";

import { useEffect, useState } from "react";
import { storyChapters, type ChapterId } from "@/lib/story";
import { cn } from "@/lib/utils";

export function StoryProgress({
  labels,
}: {
  labels: Record<ChapterId, string>;
}) {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<ChapterId>("brazil");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);

      let current: ChapterId = "brazil";
      for (const chapter of storyChapters) {
        const el = document.querySelector(chapter.hash);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= window.innerHeight * 0.35) current = chapter.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key !== "j" && e.key !== "k" && e.key !== "J" && e.key !== "K")
        return;
      e.preventDefault();
      const idx = storyChapters.findIndex((c) => c.id === active);
      const next =
        e.key.toLowerCase() === "j"
          ? Math.min(idx + 1, storyChapters.length - 1)
          : Math.max(idx - 1, 0);
      const el = document.querySelector(storyChapters[next].hash);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-0.5 bg-border/40"
        aria-hidden
      >
        <div
          className="h-full bg-gradient-to-r from-accent via-primary to-primary transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <nav
        className="pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 rounded-2xl bg-background/55 px-3 py-4 shadow-[0_0_0_1px_hsl(var(--border)/0.5)] backdrop-blur-md min-[1500px]:pointer-events-auto min-[1500px]:flex lg:right-5"
        aria-label="Story chapters"
      >
        {storyChapters.map((chapter, i) => {
          const isActive = active === chapter.id;
          return (
            <a
              key={chapter.id}
              href={chapter.hash}
              className={cn(
                "group flex items-center justify-end gap-3 text-right transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
              aria-current={isActive ? "true" : undefined}
            >
              <span
                className={cn(
                  "max-w-[7.5rem] font-mono text-[10px] uppercase tracking-[0.16em] opacity-0 transition-opacity lg:opacity-100",
                  isActive ? "opacity-100" : "lg:opacity-60 group-hover:opacity-100"
                )}
              >
                {String(i + 1).padStart(2, "0")} · {labels[chapter.id]}
              </span>
              <span
                className={cn(
                  "block h-2.5 w-2.5 rounded-full border transition-transform",
                  isActive
                    ? "scale-125 border-primary bg-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.25)]"
                    : "border-border bg-background group-hover:border-accent"
                )}
              />
            </a>
          );
        })}
        <p className="mt-2 hidden max-w-[7.5rem] text-right font-mono text-[9px] uppercase tracking-wider text-muted-foreground/70 lg:block">
          Keys J next · K prev
        </p>
      </nav>
    </>
  );
}

"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import {
  featuredIndex,
  formatDisplayDate,
  formatOffset,
  timelineNodes,
  type Phase,
} from "@/lib/timeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const phases: Phase[] = ["ballot", "vote", "day", "canvass"];

export type TimelineLabels = {
  phases: Record<Phase, string>;
  publicLabel: string;
  aidLabel: string;
  scrubberHint: string;
  play: string;
  pause: string;
  heading?: string;
  sliderLabel?: string;
  phasesLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
};

export function TimelineScrubber({
  locale,
  dict,
  compact = false,
}: {
  locale: Locale;
  dict: TimelineLabels;
  compact?: boolean;
}) {
  const [index, setIndex] = useState(
    featuredIndex >= 0 ? featuredIndex : timelineNodes.length - 5
  );
  const [playing, setPlaying] = useState(false);
  const labelId = useId();
  const node = timelineNodes[index];
  const panelRef = useRef<HTMLDivElement>(null);

  const jumpPhase = useCallback((phase: Phase) => {
    const i = timelineNodes.findIndex((n) => n.phase === phase);
    if (i >= 0) setIndex(i);
  }, []);

  const nudge = useCallback((delta: number) => {
    setIndex((i) => Math.min(timelineNodes.length - 1, Math.max(0, i + delta)));
  }, []);

  useEffect(() => {
    if (!playing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      setIndex((i) => {
        if (i >= timelineNodes.length - 1) {
          setPlaying(false);
          return i;
        }
        return i + 1;
      });
    }, 1600);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return;
    const onKey = (e: KeyboardEvent) => {
      if (!root.contains(document.activeElement) && document.activeElement !== root)
        return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        nudge(1);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        nudge(-1);
      }
      if (e.key === "Home") {
        e.preventDefault();
        setIndex(0);
      }
      if (e.key === "End") {
        e.preventDefault();
        setIndex(timelineNodes.length - 1);
      }
      if (e.key === " " || e.key === "Enter") {
        if ((e.target as HTMLElement).tagName === "BUTTON") return;
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    root.addEventListener("keydown", onKey);
    return () => root.removeEventListener("keydown", onKey);
  }, [nudge]);

  const lastIndex = Math.max(1, timelineNodes.length - 1);
  const progress = index / lastIndex;
  const electionDayIndex = featuredIndex >= 0 ? featuredIndex : timelineNodes.findIndex((n) => n.offset === 0);
  const scaleMarks = [
    { label: "E-120", at: 0 },
    { label: "E-0", at: Math.max(0, electionDayIndex) / lastIndex },
    { label: "E+30", at: 1 },
  ];
  const DateHeading = dict.heading ? "h3" : "h2";
  const FieldHeading = dict.heading ? "h4" : "h3";
  const announcement = `${formatOffset(node.offset)} · ${formatDisplayDate(node.date, locale)} · ${dict.phases[node.phase]}`;

  return (
    <div
      ref={panelRef}
      tabIndex={0}
      className="space-y-8 outline-none focus-visible:ring-2 focus-visible:ring-ring"
      {...(dict.heading
        ? { role: "group", "aria-label": dict.heading, "aria-describedby": labelId }
        : { "aria-labelledby": labelId })}
    >
      {dict.heading ? (
        <p className="sr-only" role="status" aria-live="polite">
          {announcement}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={dict.phasesLabel ?? "Phases"}>
          {phases.map((phase) => (
            <button
              key={phase}
              type="button"
              role="tab"
              aria-selected={node.phase === phase}
              onClick={() => jumpPhase(phase)}
              className={cn(
                "rounded-md border px-3 py-1.5 text-sm transition-colors",
                node.phase === phase
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-border text-muted-foreground hover:bg-secondary"
              )}
            >
              {dict.phases[phase]}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setPlaying((p) => !p)}
            aria-pressed={playing}
          >
            {playing ? dict.pause : dict.play}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => nudge(-1)}
            aria-label={dict.prevLabel}
          >
            ←
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => nudge(1)}
            aria-label={dict.nextLabel}
          >
            →
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-border bg-card/60 p-5 md:p-7">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
          aria-hidden
        />
        <p id={labelId} className="mb-4 text-sm text-muted-foreground">
          {dict.scrubberHint}
        </p>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-sm text-accent">
              {formatOffset(node.offset)}
            </p>
            <DateHeading className="font-display text-2xl text-foreground md:text-3xl">
              {formatDisplayDate(node.date, locale)}
            </DateHeading>
          </div>
          {node.featured ? (
            <Badge variant="primary">Election Day</Badge>
          ) : (
            <Badge variant="outline">{dict.phases[node.phase]}</Badge>
          )}
        </div>

        <label className="sr-only" htmlFor="election-scrubber">
          {dict.sliderLabel ?? "Election timeline position"}
        </label>
        <input
          id="election-scrubber"
          type="range"
          min={0}
          max={timelineNodes.length - 1}
          step={1}
          value={index}
          onChange={(e) => {
            setPlaying(false);
            setIndex(Number(e.target.value));
          }}
          className="election-scrubber w-full"
          aria-valuetext={`${formatOffset(node.offset)} · ${formatDisplayDate(node.date, locale)}`}
        />

        <div className="relative mt-3 h-1 overflow-hidden rounded-full bg-border/70">
          <div
            className="h-full bg-gradient-to-r from-accent to-primary transition-[width] duration-300 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <div className="relative mt-2 h-4 font-mono text-[11px] text-muted-foreground" aria-hidden>
          {scaleMarks.map((mark) => (
            <span
              key={mark.label}
              className={cn(
                "absolute top-0",
                mark.at <= 0 && "left-0",
                mark.at >= 1 && "right-0",
                mark.at > 0 && mark.at < 1 && "-translate-x-1/2"
              )}
              style={
                mark.at > 0 && mark.at < 1
                  ? { left: `${mark.at * 100}%` }
                  : undefined
              }
            >
              {mark.label}
            </span>
          ))}
        </div>

        <div
          key={node.id}
          className={cn(
            "mt-8 grid gap-6 md:grid-cols-2",
            "animate-panel-swap motion-reduce:animate-none"
          )}
        >
          <section>
            <FieldHeading className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {dict.publicLabel}
            </FieldHeading>
            <p className="text-base leading-relaxed text-foreground/95">
              {node.public[locale]}
            </p>
          </section>
          <section>
            <FieldHeading className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {dict.aidLabel}
            </FieldHeading>
            <p className="text-base leading-relaxed text-foreground/95">
              {node.aid[locale]}
            </p>
          </section>
        </div>
      </div>

      {!compact && (
        <ol className="flex gap-2 overflow-x-auto pb-2" aria-label="Timeline nodes">
          {timelineNodes.map((n, i) => (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setIndex(i);
                }}
                className={cn(
                  "h-2.5 w-2.5 rounded-full transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  i === index
                    ? "scale-150 bg-primary"
                    : n.featured
                      ? "bg-accent hover:scale-125"
                      : "bg-border hover:bg-muted-foreground hover:scale-125"
                )}
                title={`${formatOffset(n.offset)} · ${formatDisplayDate(n.date, locale)}`}
                aria-label={`${formatOffset(n.offset)} · ${formatDisplayDate(n.date, locale)}`}
                aria-current={i === index ? "true" : undefined}
              />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

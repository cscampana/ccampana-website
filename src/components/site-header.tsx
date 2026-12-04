import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LocaleSwitch({
  locale,
  pathWithoutLocale,
}: {
  locale: Locale;
  pathWithoutLocale: string;
}) {
  const suffix =
    !pathWithoutLocale || pathWithoutLocale === "/" ? "" : pathWithoutLocale;

  return (
    <div
      className="inline-flex overflow-hidden rounded-md border border-border"
      role="group"
      aria-label="Language"
    >
      <Link
        href={`/en${suffix}`}
        className={cn(
          "px-2.5 py-1 text-xs font-medium",
          locale === "en"
            ? "bg-secondary text-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
        hrefLang="en"
      >
        EN
      </Link>
      <Link
        href={`/pt${suffix}`}
        className={cn(
          "px-2.5 py-1 text-xs font-medium",
          locale === "pt"
            ? "bg-secondary text-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
        hrefLang="pt"
      >
        PT
      </Link>
    </div>
  );
}

export type NavLabels = {
  story: string;
  caseStudy: string;
  resume: string;
  contact?: string;
  skip?: string;
  brand?: string;
};

export function SiteHeader({
  locale,
  nav,
  pathWithoutLocale = "/",
  className,
}: {
  locale: Locale;
  nav: NavLabels;
  pathWithoutLocale?: string;
  className?: string;
}) {
  const prefix = `/${locale}`;
  const onHome = pathWithoutLocale === "/" || pathWithoutLocale === "";
  const full = Boolean(nav.contact);
  const storyHref = full
    ? onHome
      ? "#journey"
      : `${prefix}/#journey`
    : onHome
      ? "#chapter-brazil"
      : `${prefix}/#chapter-brazil`;
  const contactHref = onHome ? "#contact" : `${prefix}/#contact`;
  const linkClass = "text-foreground/85 hover:text-primary";

  return (
    <header
      className={cn(
        "absolute inset-x-0 top-0 z-20 flex items-center justify-between bg-gradient-to-b from-[hsl(var(--hero-overlay)/0.55)] via-[hsl(var(--hero-overlay)/0.2)] to-transparent px-5 py-5 md:px-10",
        full && "flex-wrap gap-x-4 gap-y-3",
        className
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        {nav.skip ?? "Skip to content"}
      </a>
      <Link
        href={prefix}
        className="font-display text-sm tracking-wide text-foreground/90 hover:text-foreground"
      >
        {nav.brand ?? "Caike Campana"}
      </Link>
      <nav
        aria-label={full ? "Main" : undefined}
        className={cn(
          "flex items-center gap-3 rounded-full bg-background/45 px-3 py-1.5 text-sm shadow-[0_0_0_1px_hsl(var(--border)/0.55)] backdrop-blur-md md:gap-5 md:px-4",
          full && "max-w-full flex-wrap justify-center gap-x-3 gap-y-1 rounded-2xl"
        )}
      >
        <a
          href={storyHref}
          className={cn(linkClass, !full && "hidden md:inline")}
        >
          {nav.story}
        </a>
        <Link
          href={`${prefix}/work/nevada-county-2026`}
          className={cn(linkClass, !full && "hidden sm:inline")}
        >
          {nav.caseStudy}
        </Link>
        <Link href={`${prefix}/resume`} className={linkClass}>
          {nav.resume}
        </Link>
        {full ? (
          <a href={contactHref} className={linkClass}>
            {nav.contact}
          </a>
        ) : null}
        <LocaleSwitch locale={locale} pathWithoutLocale={pathWithoutLocale} />
      </nav>
    </header>
  );
}

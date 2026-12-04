import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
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

export function SiteHeader({
  locale,
  dict,
  pathWithoutLocale = "/",
  className,
}: {
  locale: Locale;
  dict: Dictionary;
  pathWithoutLocale?: string;
  className?: string;
}) {
  const prefix = `/${locale}`;
  const onHome = pathWithoutLocale === "/" || pathWithoutLocale === "";
  const storyHref = onHome ? "#chapter-brazil" : `${prefix}/#chapter-brazil`;

  return (
    <header
      className={cn(
        "absolute inset-x-0 top-0 z-20 flex items-center justify-between bg-gradient-to-b from-[hsl(var(--hero-overlay)/0.55)] via-[hsl(var(--hero-overlay)/0.2)] to-transparent px-5 py-5 md:px-10",
        className
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Link
        href={prefix}
        className="font-display text-sm tracking-wide text-foreground/90 hover:text-foreground"
      >
        Caike Campana
      </Link>
      <nav className="flex items-center gap-3 rounded-full bg-background/45 px-3 py-1.5 text-sm shadow-[0_0_0_1px_hsl(var(--border)/0.55)] backdrop-blur-md md:gap-5 md:px-4">
        <a
          href={storyHref}
          className="hidden text-foreground/85 hover:text-primary md:inline"
        >
          {dict.nav.story}
        </a>
        <Link
          href={`${prefix}/work/nevada-county-2026`}
          className="hidden text-foreground/85 hover:text-primary sm:inline"
        >
          {dict.nav.caseStudy}
        </Link>
        <Link
          href={`${prefix}/resume`}
          className="text-foreground/85 hover:text-primary"
        >
          {dict.nav.resume}
        </Link>
        <LocaleSwitch locale={locale} pathWithoutLocale={pathWithoutLocale} />
      </nav>
    </header>
  );
}

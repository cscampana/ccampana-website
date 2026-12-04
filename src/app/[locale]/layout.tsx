import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pt" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  if (locale === "en") {
    return (
      <div lang="en" className="min-h-screen">
        {children}
      </div>
    );
  }
  const dict = getDictionary(locale);

  return (
    <div lang={locale} className="min-h-screen">
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.lang='pt-BR'",
        }}
      />
      <span className="sr-only">{dict.meta.title}</span>
      {children}
    </div>
  );
}

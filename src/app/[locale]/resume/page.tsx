import { notFound } from "next/navigation";
import { EnglishResume } from "@/components/en/resume";
import { LegacyResume } from "@/components/legacy-resume";
import { enMetadata, ptAlternates } from "@/lib/metadata";
import { en, isLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  if (raw === "en") return enMetadata("/en/resume/", en.meta.resume);
  return { alternates: ptAlternates("/resume/") };
}

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  if (raw === "en") return <EnglishResume />;
  return <LegacyResume locale="pt" />;
}

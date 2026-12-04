import type { Metadata } from "next";

const OG_IMAGE = "/photos/avatar-og.jpg";

export function alternatesFor(path: string) {
  return {
    en: `/en${path}`,
    pt: `/pt${path}`,
  };
}

export function ptAlternates(path: string) {
  return { languages: alternatesFor(path) };
}

export function enMetadata(
  canonical: string,
  { title, description }: { title: string; description: string }
): Metadata {
  const path = canonical.replace(/^\/en/, "");
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: alternatesFor(path),
    },
    openGraph: {
      type: "website",
      title,
      description,
      locale: "en_US",
      url: canonical,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

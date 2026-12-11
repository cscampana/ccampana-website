import type { Metadata } from "next";

export const OG_PORTFOLIO_IMAGE = {
  url: "/photos/og-portfolio.png",
  width: 1200,
  height: 627,
};

export const OG_NEVADA_COUNTY_2026_IMAGE = {
  url: "/photos/og-nevada-county-2026.png",
  width: 1200,
  height: 627,
};

type SocialImage = {
  url: string;
  width: number;
  height: number;
};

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
  {
    title,
    description,
    image = OG_PORTFOLIO_IMAGE,
  }: { title: string; description: string; image?: SocialImage }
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
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

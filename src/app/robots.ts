import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/**
 * Served at https://ccampana.dev/robots.txt after the static export.
 * Custom domain puts the site at the host root, so this file is the one
 * crawlers read. Allow the public CV; keep Next build artifacts out of crawl.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/_next/"],
      },
    ],
    sitemap: "https://ccampana.dev/sitemap.xml",
    host: "https://ccampana.dev",
  };
}

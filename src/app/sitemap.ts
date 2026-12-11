import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://ccampana.dev";

const paths = [
  "/",
  "/en/",
  "/pt/",
  "/en/resume/",
  "/pt/resume/",
  "/en/work/nevada-county-2026/",
  "/pt/work/nevada-county-2026/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: path === "/" ? "monthly" : "weekly",
    priority: path === "/" || path === "/en/" || path === "/pt/" ? 1 : 0.7,
  }));
}

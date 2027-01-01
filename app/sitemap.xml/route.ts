import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { ALL_CALCULATORS } from "@/lib/calculators";
import { CATEGORIES } from "@/lib/categories";
import { GUIDES } from "@/lib/guides";

export const dynamic = "force-static";

interface SitemapEntry {
  url: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const staticRoutes: SitemapEntry[] = [
    "/",
    "/calculators/",
    "/sitemap/",
    "/guides/",
    "/about/",
    "/contact/",
    "/privacy-policy/",
    "/terms-and-conditions/",
    "/disclaimer/",
    "/editorial-policy/",
    "/how-we-calculate/",
    "/corrections-policy/",
  ].map((path) => ({
    url: absoluteUrl(path),
    lastModified: siteConfig.lastUpdated,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority:
      path === "/"
        ? 1.0
        : path === "/calculators/" || path === "/sitemap/"
        ? 0.9
        : 0.5,
  }));

  const categoryRoutes: SitemapEntry[] = CATEGORIES.map((cat) => ({
    url: absoluteUrl(`/${cat.slug}/`),
    lastModified: siteConfig.lastUpdated,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const calculatorRoutes: SitemapEntry[] = ALL_CALCULATORS.map((calc) => ({
    url: absoluteUrl(`/${calc.category}/${calc.slug}/`),
    lastModified: calc.lastUpdated,
    changeFrequency: "monthly",
    priority: calc.popular ? 0.95 : 0.8,
  }));

  const guideRoutes: SitemapEntry[] = GUIDES.map((guide) => ({
    url: absoluteUrl(`/guides/${guide.slug}/`),
    lastModified: guide.lastUpdated,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const entries = [
    ...staticRoutes,
    ...categoryRoutes,
    ...calculatorRoutes,
    ...guideRoutes,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${escapeXml(e.url)}</loc>
    <lastmod>${e.lastModified}</lastmod>
    <changefreq>${e.changeFrequency}</changefreq>
    <priority>${e.priority.toFixed(2)}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

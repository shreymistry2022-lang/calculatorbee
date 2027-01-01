import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { ALL_CALCULATORS, getCalculatorsByCategory, getCalculatorUrl } from "@/lib/calculators";
import { GUIDES } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CalculatorIcon } from "@/components/CalculatorIcon";

export const metadata = buildMetadata({
  title: "HTML Sitemap – Complete Calculator & Guide Directory",
  description:
    "Complete directory of all online calculators, categories, educational guides, and policy pages organized cleanly for fast browsing.",
  path: "/sitemap/",
});

const INFO_PAGES = [
  { href: "/about/", label: "About Us" },
  { href: "/contact/", label: "Contact Us" },
  { href: "/how-we-calculate/", label: "How We Calculate" },
  { href: "/editorial-policy/", label: "Editorial Policy" },
  { href: "/corrections-policy/", label: "Corrections Policy" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms-and-conditions/", label: "Terms & Conditions" },
  { href: "/disclaimer/", label: "Disclaimer" },
];

export default function HtmlSitemapPage() {
  const populatedCategories = CATEGORIES.filter(
    (c) => getCalculatorsByCategory(c.slug).length > 0
  );
  const upcomingCategories = CATEGORIES.filter(
    (c) => getCalculatorsByCategory(c.slug).length === 0
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Sitemap", path: "/sitemap/" }]} />

      <div className="bg-retro-grid mb-10 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-8">
        <span className="inline-block rounded-md border border-[#E5D8BA] bg-white px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#252525]">
          Directory Index
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#252525] sm:text-4xl">
          Calculator Directory & HTML Sitemap
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-[#3A3A3A] sm:text-base">
          Every published calculator ({ALL_CALCULATORS.length}), category hub ({CATEGORIES.length}), educational guide ({GUIDES.length}), and informational page — automatically synced with our central registry.
        </p>
      </div>

      {/* Active Calculator Categories */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {populatedCategories.map((cat) => {
          const calcs = getCalculatorsByCategory(cat.slug);
          return (
            <section key={cat.slug} className="retro-card p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#E5D8BA] pb-3">
                <Link href={`/${cat.slug}/`} className="group flex items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border border-[#EFE5CE] ${
                      cat.accent === "pink"
                        ? "bg-[#F5B82E] text-[#252525]"
                        : "bg-[#FEF3C7] text-[#252525]"
                    }`}
                  >
                    <CalculatorIcon name={cat.icon} className="h-4 w-4" />
                  </span>
                  <h2 className="text-lg font-extrabold text-[#252525] group-hover:underline">
                    {cat.name}
                  </h2>
                </Link>
                <span className="font-mono text-xs font-extrabold text-[#B45309]">
                  {calcs.length}
                </span>
              </div>

              <ul className="space-y-2">
                {calcs.map((calc) => (
                  <li key={calc.id}>
                    <Link
                      href={getCalculatorUrl(calc)}
                      className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm font-bold text-[#3A3A3A] transition-colors hover:bg-[#FEF9E7] hover:text-[#252525]"
                    >
                      <span>{calc.name}</span>
                      <span aria-hidden="true" className="text-xs text-[#999999]">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {/* Category Hubs Expanding Soon */}
      <section className="mt-10 retro-panel p-6">
        <h2 className="text-xl font-extrabold text-[#252525]">
          Additional Category Hubs
        </h2>
        <p className="mt-1 text-sm text-[#666666]">
          Dedicated category landing pages with relevant guides and related tools while Phase 2 calculators are being built:
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {upcomingCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}/`}
              className="retro-btn retro-btn-white px-4 py-2 text-xs"
            >
              <CalculatorIcon name={cat.icon} className="h-4 w-4" />
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Guides Directory */}
      <section className="mt-10 retro-panel p-6 sm:p-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-[#252525]">
            Educational Guides ({GUIDES.length})
          </h2>
          <Link href="/guides/" className="text-sm font-bold text-[#B45309] hover:underline">
            View Guide Center →
          </Link>
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}/`}
                className="block rounded-lg border border-[#EFE5CE] bg-[#FFF9EC] px-3.5 py-2.5 text-sm font-bold text-[#252525] transition-colors hover:border-[#E5D8BA] hover:bg-[#FEF9E7]"
              >
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Info & Legal Pages */}
      <section className="mt-10 retro-panel p-6">
        <h2 className="mb-4 text-xl font-extrabold text-[#252525]">
          About, Policies & Legal
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {INFO_PAGES.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="rounded-lg border border-[#EFE5CE] bg-[#FFF9EC] px-4 py-2 text-xs font-bold text-[#252525] hover:bg-[#FEF3C7]"
            >
              {p.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

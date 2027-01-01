import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, ChevronDown } from "lucide-react";
import { CATEGORIES, getCategoryBySlug } from "@/lib/categories";
import { getCalculatorsByCategory, getCalculatorUrl, getPopularCalculators } from "@/lib/calculators";
import { getGuidesByCategory } from "@/lib/guides";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CalculatorIcon } from "@/components/CalculatorIcon";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site-config";

const CATEGORY_FAQS: Record<string, { q: string; a: string }[]> = {
  financial: [
    { q: "Are these financial calculations exact loan quotes?", a: "No. They calculate standard fixed-rate estimates using reducing-balance or compounding formulas. Actual lender offers may include fees, taxes, insurance, or variable rates." },
    { q: "Can I switch currencies?", a: "Yes. Financial calculators support USD, EUR, GBP, INR, CAD, AUD, and JPY with instant formatting." },
  ],
  math: [
    { q: "Can I see the steps behind each math answer?", a: "Yes. Click 'Show Calculation Steps' below any result to view the exact formula substitution using your entered numbers." },
    { q: "Do math calculators support decimals and negative values?", a: "Yes, decimals and negative numbers are supported wherever they are mathematically valid." },
  ],
  health: [
    { q: "Are health calculator results a medical diagnosis?", a: "No. BMI, BMR, calorie, and reference weight tools offer general adult estimates for informational purposes only." },
    { q: "Do health tools support metric and imperial units?", a: "Yes. Our BMI calculator switches between metric (kg/cm) and imperial (lb/in), and our Weight and Length converters help switch any value instantly." },
  ],
  "date-time": [
    { q: "Do date calculators account for leap years?", a: "Yes. All date difference, day count, and exact age calculations use Gregorian calendar rules in UTC to handle leap years and avoid daylight-saving off-by-one errors." },
    { q: "Can I count inclusive days between two dates?", a: "Yes. Our Days Between Dates Calculator includes an option to include or exclude the end date." },
  ],
  conversion: [
    { q: "Are unit conversion factors exact?", a: "Yes. Length, weight, temperature, and speed converters use exact international SI and NIST standard definitions." },
    { q: "Can I reverse the conversion direction quickly?", a: "Yes. Click the swap button between units to flip the source and target instantly." },
  ],
  everyday: [
    { q: "Which fuel efficiency units are supported?", a: "Our Fuel Cost Calculator supports L/100km, km/L, and MPG across multiple currencies." },
    { q: "Can I mix letter grades and numbers in the GPA Calculator?", a: "Yes. Enter either letter grades (A+ to F) or 4.0-scale numeric values paired with credit hours." },
  ],
};

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return {};
  return buildMetadata({
    title: cat.seoTitle,
    description: cat.metaDescription,
    path: `/${cat.slug}/`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const calcs = getCalculatorsByCategory(cat.slug);
  const guides = getGuidesByCategory(cat.slug);
  const fallbackPopular = calcs.length === 0 ? getPopularCalculators().slice(0, 6) : [];
  const faqs = CATEGORY_FAQS[cat.slug] || [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={webPageJsonLd({
          name: cat.seoTitle,
          description: cat.metaDescription,
          path: `/${cat.slug}/`,
          dateModified: siteConfig.lastUpdated,
        })}
      />
      <Breadcrumbs items={[{ name: cat.name, path: `/${cat.slug}/` }]} />

      <div className="bg-retro-grid mb-10 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-10">
        <div className="flex flex-wrap items-start gap-4">
          <span
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#EFE5CE] shadow-sm ${
              cat.accent === "pink" ? "bg-[#F5B82E] text-[#252525]" : "bg-white text-[#252525]"
            }`}
          >
            <CalculatorIcon name={cat.icon} className="h-7 w-7" />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#252525] sm:text-4xl">
              {cat.name}
            </h1>
            <p className="mt-2 max-w-3xl text-sm font-medium leading-relaxed text-[#3A3A3A] sm:text-base">
              {cat.longDescription}
            </p>
          </div>
        </div>
      </div>

      {calcs.length > 0 ? (
        <section>
          <h2 className="mb-5 text-2xl font-extrabold text-[#252525]">
            Available {cat.shortName} Tools ({calcs.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {calcs.map((calc) => (
              <Link
                key={calc.id}
                href={getCalculatorUrl(calc)}
                className="retro-card retro-card-hover group flex flex-col justify-between p-5"
              >
                <div>
                  <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#EFE5CE] bg-[#FEF3C7] text-[#252525]">
                    <CalculatorIcon name={calc.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-extrabold text-[#252525]">{calc.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">
                    {calc.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309]">
                  Open calculator
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <section className="retro-panel space-y-6 p-6 sm:p-8">
          <div>
            <span className="inline-block rounded-md border border-[#E5D8BA] bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#252525]">
              Phase 2 Hub
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#252525]">
              Dedicated {cat.name} Coming Soon
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#3A3A3A]">
              We never publish unfinished or placeholder calculator pages. While dedicated {cat.shortName.toLowerCase()} calculators are being verified, explore our related guides and working everyday tools below.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fallbackPopular.map((calc) => (
              <Link
                key={calc.id}
                href={getCalculatorUrl(calc)}
                className="retro-card retro-card-hover flex items-start gap-3 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#EFE5CE] bg-[#FEF3C7] text-[#252525]">
                  <CalculatorIcon name={calc.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-[#252525]">{calc.name}</h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-[#666666]">
                    {calc.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <AdSlot placement="in-content" />

      {guides.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 flex items-center gap-2 text-2xl font-extrabold text-[#252525]">
            <BookOpen className="h-5 w-5 text-[#B45309]" />
            {cat.shortName} Guides & Formulas
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}/`}
                className="retro-card retro-card-hover p-5"
              >
                <span className="text-[11px] font-bold uppercase text-[#777777]">
                  {g.readTime}
                </span>
                <h3 className="mt-1 text-base font-extrabold text-[#252525]">{g.title}</h3>
                <p className="mt-1.5 text-xs text-[#666666]">{g.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="mt-12 retro-panel p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-extrabold text-[#252525]">
            {cat.shortName} Calculator FAQs
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-bold text-[#252525]">
                  <span>{faq.q}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[#666666] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-[#EFE5CE] px-5 py-3.5 text-sm leading-relaxed text-[#666666]">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

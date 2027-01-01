import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, ChevronDown, Sparkles, Zap } from "lucide-react";
import {
  ALL_CALCULATORS,
  getCalculatorsByCategory,
  getCalculatorUrl,
  getPopularCalculators,
  getRecentCalculators,
} from "@/lib/calculators";
import { CATEGORIES } from "@/lib/categories";
import { GUIDES } from "@/lib/guides";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { GlobalSearch } from "@/components/GlobalSearch";
import { CalculatorIcon } from "@/components/CalculatorIcon";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { BeeIcon } from "@/components/BeeLogo";

const HOME_FAQS = [
  {
    q: "Are all calculators on CalculatorBee completely free to use?",
    a: "Yes. Every calculator, step-by-step explanation, and educational guide is free with no account sign-up or paywall required.",
  },
  {
    q: "How does CalculatorBee protect my financial and personal inputs?",
    a: "All calculations execute directly inside your web browser. Values you type—such as loan amounts, salaries, dates of birth, height, or weight—are never stored in an application database.",
  },
  {
    q: "How can I verify that a calculator's answer is accurate?",
    a: "Click 'Show Calculation Steps' below any result to inspect the exact arithmetic using your inputs, or read the Formula Used and Worked Example sections included on every calculator page.",
  },
  {
    q: "Do financial and health calculators replace professional advice?",
    a: "No. They provide mathematical estimates for educational and planning purposes only. Consult a licensed financial advisor or qualified healthcare professional for major personal decisions.",
  },
  {
    q: "Which currencies and unit systems are supported?",
    a: "Financial tools support USD, EUR, GBP, INR, CAD, AUD, and JPY. Health and conversion calculators support both metric and imperial units.",
  },
  {
    q: "Can I use CalculatorBee smoothly on a mobile phone?",
    a: "Yes. Every calculator interface, input control, dropdown menu, formula table, and educational guide is designed for responsive mobile, tablet, and desktop viewing.",
  },
];

export const metadata = buildMetadata({
  title: `${siteConfig.name} – ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const popular = getPopularCalculators().slice(0, 12);
  const recent = getRecentCalculators();
  const featuredGuides = GUIDES.slice(0, 6);

  const searchableItems = ALL_CALCULATORS.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    category: c.category,
    description: c.description,
    icon: c.icon,
    keywords: c.keywords,
    popular: c.popular,
  }));

  const shortcuts = [
    { label: "Percentage", href: "/math/percentage-calculator/" },
    { label: "EMI", href: "/financial/emi-calculator/" },
    { label: "BMI", href: "/health/bmi-calculator/" },
    { label: "Age", href: "/date-time/age-calculator/" },
    { label: "Loan", href: "/financial/loan-calculator/" },
    { label: "Scientific", href: "/math/scientific-calculator/" },
  ];

  return (
    <div>
      <JsonLd
        data={webPageJsonLd({
          name: `${siteConfig.name} – ${siteConfig.tagline}`,
          description: siteConfig.description,
          path: "/",
          dateModified: siteConfig.lastUpdated,
        })}
      />
      {/* HERO SECTION — CalculatorBee Brand Identity */}
      <section className="bg-retro-grid border-b border-[#EFE5CE]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="text-center lg:col-span-8 lg:text-left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#EFE5CE] bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#252525] shadow-xs">
                <Zap className="h-3.5 w-3.5 text-[#F5B82E]" aria-hidden="true" />
                <span>Smart Calculations. Made Simple.</span>
              </div>

              <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-[#252525] sm:text-5xl lg:text-6xl">
                Free Online Calculators for{" "}
                <span className="block text-[#F5B82E]">Everyday Life</span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-[#666666] sm:text-lg lg:mx-0">
                Calculate anything, instantly. Explore {ALL_CALCULATORS.length} easy-to-use calculators for finance, math, health, dates, and conversions — each with live step-by-step explanations.
              </p>

              {/* Prominent Search */}
              <div className="mx-auto mt-8 max-w-2xl lg:mx-0">
                <GlobalSearch items={searchableItems} />
              </div>

              {/* Popular shortcuts */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <span className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                  Quick launch:
                </span>
                {shortcuts.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="rounded-full border border-[#EFE5CE] bg-white px-3.5 py-1 text-xs font-semibold text-[#252525] shadow-xs transition-transform hover:-translate-y-0.5 hover:border-[#F5B82E] hover:bg-[#FEF9E7]"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Link href="/calculators/" className="retro-btn retro-btn-yellow px-6 py-3 text-sm">
                  Explore All Calculators
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/guides/" className="retro-btn retro-btn-white px-6 py-3 text-sm">
                  <BookOpen className="h-4 w-4" />
                  Read Calculation Guides
                </Link>
              </div>
            </div>

            {/* Friendly Bee Mascot */}
            <div className="hidden items-center justify-center lg:col-span-4 lg:flex">
              <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-[#FEF3C7]/70 p-6">
                <BeeIcon className="animate-bee-float h-52 w-52 drop-shadow-md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        <AdSlot placement="header" />

        {/* POPULAR CALCULATORS */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-md border border-[#E5D8BA] bg-[#F5B82E] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#252525]">
                Most Used
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#252525]">
                Popular Calculators
              </h2>
              <p className="mt-1 text-sm text-[#666666]">
                Fast, accurate tools built for everyday decisions — with transparent formulas.
              </p>
            </div>
            <Link
              href="/calculators/"
              className="retro-btn retro-btn-yellow px-4 py-2 text-xs"
            >
              View All ({ALL_CALCULATORS.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {popular.map((calc) => (
              <Link
                key={calc.id}
                href={getCalculatorUrl(calc)}
                className="retro-card retro-card-hover group flex flex-col justify-between p-5"
              >
                <div>
                  <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#EFE5CE] bg-[#FEF3C7] text-[#252525] shadow-xs transition-transform group-hover:-rotate-3">
                    <CalculatorIcon name={calc.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-extrabold text-[#252525]">
                    {calc.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#666666]">
                    {calc.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309]">
                  Open tool
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CATEGORIES */}
        <section>
          <div className="mb-6">
            <span className="inline-block rounded-md border border-[#E5D8BA] bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#252525]">
              Directory
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#252525]">
              Calculator Categories
            </h2>
            <p className="mt-1 text-sm text-[#666666]">
              Organized into 10 focused hubs built to scale cleanly to hundreds of tools.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {CATEGORIES.map((cat) => {
              const count = getCalculatorsByCategory(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/${cat.slug}/`}
                  className="retro-card retro-card-hover flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#EFE5CE] ${
                          cat.accent === "pink"
                            ? "bg-[#F5B82E] text-[#252525]"
                            : "bg-[#FEF3C7] text-[#252525]"
                        }`}
                      >
                        <CalculatorIcon name={cat.icon} className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-[#E5D8BA] bg-[#FFF9EC] px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#252525]">
                        {count > 0 ? `${count} tools` : "Guides"}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-[#252525]">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#666666]">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="retro-card bg-[#252525] p-6 text-[#FFF9EC] sm:p-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#F5B82E]" />
              <div>
                <h3 className="font-extrabold text-white">Transparent Formulas</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#E5DFCE]">
                  Every calculator reveals the exact formula, variable definitions, and live calculation steps using your inputs.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#B45309]" />
              <div>
                <h3 className="font-extrabold text-white">Private & Browser-Based</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#E5DFCE]">
                  Calculations run instantly in your browser—no accounts, no unnecessary data collection, and no paywalls.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#F5B82E]" />
              <div>
                <h3 className="font-extrabold text-white">Verified & Educational</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#E5DFCE]">
                  Every formula is tested independently and paired with worked examples, assumptions, and authoritative references.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RECENTLY ADDED */}
        {recent.length > 0 && (
          <section>
            <div className="mb-5 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
              <h2 className="text-2xl font-extrabold tracking-tight text-[#252525]">
                Recently Added Tools
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recent.map((calc) => (
                <Link
                  key={calc.id}
                  href={getCalculatorUrl(calc)}
                  className="retro-card retro-card-hover flex items-start gap-3.5 p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EFE5CE] bg-[#F5B82E] text-[#252525]">
                    <CalculatorIcon name={calc.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-extrabold text-[#252525]">
                      {calc.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#666666]">{calc.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* EDUCATIONAL GUIDES */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-md border border-[#E5D8BA] bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#252525]">
                Learn the Math
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#252525]">
                Calculation Guides & Formulas
              </h2>
            </div>
            <Link href="/guides/" className="retro-btn retro-btn-white px-4 py-2 text-xs">
              All {GUIDES.length} Guides
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}/`}
                className="retro-card retro-card-hover flex flex-col justify-between p-5"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between text-[11px] font-extrabold uppercase">
                    <span className="text-[#B45309]">{guide.category}</span>
                    <span className="text-[#777777]">{guide.readTime}</span>
                  </div>
                  <h3 className="text-base font-extrabold leading-snug text-[#252525]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#666666]">
                    {guide.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#252525] underline decoration-[#F5B82E] decoration-2">
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* HOW CALCULATORBEE WORKS */}
        <section className="retro-panel p-6 sm:p-8">
          <div className="mb-6 text-center">
            <span className="inline-block rounded-md border border-[#EFE5CE] bg-[#FEF9E7] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
              Simple Workflow
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#252525] sm:text-3xl">
              How {siteConfig.name} Works
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Choose a Calculator",
                text: "Search instantly or browse by category across math, finance, health, date & time, conversions, and everyday tools.",
              },
              {
                step: "2",
                title: "Enter Your Values",
                text: "Adjust inputs, currencies, units, or decimal precision. Instant math runs directly in your browser with no sign-up.",
              },
              {
                step: "3",
                title: "Verify Every Step",
                text: "Expand 'Show Calculation Steps' to inspect the live arithmetic, formula variables, worked examples, and key assumptions.",
              },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5B82E] text-sm font-extrabold text-[#252525]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-[#252525]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* HOMEPAGE FAQS */}
        <section className="retro-panel p-6 sm:p-8">
          <div className="mb-5">
            <span className="inline-block rounded-md border border-[#EFE5CE] bg-[#FEF9E7] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
              Help & FAQ
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#252525] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {HOME_FAQS.map((faq) => (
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

        <AdSlot placement="footer" />
      </div>
    </div>
  );
}

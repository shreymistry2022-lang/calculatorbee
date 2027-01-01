import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { GUIDES, getGuideBySlug, getGuidesBySlugs } from "@/lib/guides";
import { getRelatedCalculators, getCalculatorUrl } from "@/lib/calculators";
import { getCategoryName } from "@/lib/categories";
import { articleJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CalculatorIcon } from "@/components/CalculatorIcon";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return buildMetadata({
    title: guide.seoTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}/`,
    type: "article",
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedCalcs = getRelatedCalculators(guide.relatedCalculators);
  const relatedGuides = getGuidesBySlugs(guide.relatedGuides);
  const path = `/guides/${guide.slug}/`;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={articleJsonLd({
          title: guide.title,
          description: guide.description,
          path,
          publishedAt: guide.publishedAt,
          lastUpdated: guide.lastUpdated,
          author: guide.author,
        })}
      />

      <Breadcrumbs
        items={[
          { name: "Guides", path: "/guides/" },
          { name: guide.title, path },
        ]}
      />

      <header className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase">
          <span className="rounded-md border border-[#E5D8BA] bg-[#F5B82E] px-2.5 py-0.5 text-[#252525]">
            {getCategoryName(guide.category).replace(" Calculators", "")}
          </span>
          <span className="text-[#777777]">{guide.readTime}</span>
          <span className="text-[#999999]">•</span>
          <span className="text-[#777777]">Updated {guide.lastUpdated}</span>
        </div>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#252525] sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#3A3A3A] sm:text-lg">
          {guide.intro}
        </p>
        <p className="mt-3 text-xs font-semibold text-[#777777]">
          By {guide.author}
          {guide.reviewer ? ` • Reviewed by ${guide.reviewer}` : ""}
        </p>
      </header>

      <div className="space-y-8">
        {guide.sections.map((sec) => (
          <section key={sec.heading} className="retro-panel p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#252525]">
              {sec.heading}
            </h2>
            <div className="mt-3 space-y-3 text-base leading-relaxed text-[#3A3A3A]">
              {sec.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {sec.formula && (
              <div className="mt-4 overflow-x-auto rounded-xl border border-[#EFE5CE] bg-[#FEF3C7] p-4 shadow-sm">
                <code className="font-mono text-sm font-extrabold text-[#252525] sm:text-base">
                  {sec.formula}
                </code>
              </div>
            )}
            {sec.bullets && (
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#3A3A3A]">
                {sec.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* Worked Example */}
        <section className="retro-panel p-6 sm:p-8">
          <span className="inline-block rounded-md border border-[#E5D8BA] bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#252525]">
            Worked Example
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#252525]">
            {guide.workedExample.title}
          </h2>
          <ol className="mt-4 space-y-2.5">
            {guide.workedExample.steps.map((s, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-[#3A3A3A]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#EFE5CE] bg-[#FEF3C7] text-xs font-extrabold text-[#252525]">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4 rounded-xl border border-[#EFE5CE] bg-[#252525] px-4 py-3 text-sm font-bold text-[#F5B82E]">
            {guide.workedExample.conclusion}
          </div>
        </section>

        <AdSlot placement="in-content" />

        {/* Related Calculators */}
        {relatedCalcs.length > 0 && (
          <section>
            <h2 className="mb-4 text-2xl font-extrabold text-[#252525]">
              Try These Calculators
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedCalcs.map((calc) => (
                <Link
                  key={calc.id}
                  href={getCalculatorUrl(calc)}
                  className="retro-card retro-card-hover flex items-start gap-3 p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#EFE5CE] bg-[#FEF3C7] text-[#252525]">
                    <CalculatorIcon name={calc.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-extrabold text-[#252525]">
                      {calc.name}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-xs text-[#666666]">
                      {calc.description}
                    </p>
                  </div>
                  <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-[#B45309]" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {guide.faqs.length > 0 && (
          <section className="retro-panel p-6 sm:p-8">
            <h2 className="mb-4 text-2xl font-extrabold text-[#252525]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {guide.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] open:bg-white"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-sm font-extrabold text-[#252525]">
                    <span>{faq.question}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="border-t border-[#EFE5CE] px-5 py-3.5 text-sm text-[#3A3A3A]">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="retro-panel p-6">
            <h2 className="mb-3 text-lg font-extrabold text-[#252525]">
              Related Guides
            </h2>
            <ul className="space-y-2">
              {relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}/`}
                    className="block rounded-lg border border-[#EFE5CE] bg-[#FFF9EC] px-4 py-2.5 text-sm font-bold text-[#252525] hover:bg-[#FEF3C7]"
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* References */}
        <section className="rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] p-5 text-xs text-[#3A3A3A]">
          <h2 className="mb-2 font-extrabold uppercase tracking-wider text-[#252525]">
            References
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            {guide.references.map((r) => (
              <li key={r.title}>
                <strong>{r.title}</strong> — {r.publisher}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}

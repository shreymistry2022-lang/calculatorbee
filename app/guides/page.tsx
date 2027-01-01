import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { GUIDES } from "@/lib/guides";
import { getCategoryName } from "@/lib/categories";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Calculation Guides, Formulas & Tutorials",
  description:
    "Clear, original educational guides explaining how percentages, loans, EMI, compound interest, BMI, BMR, unit conversions, and construction volumes are calculated.",
  path: "/guides/",
});

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Guides", path: "/guides/" }]} />

      <div className="bg-retro-grid mb-10 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5D8BA] bg-white px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#252525]">
          <BookOpen className="h-3.5 w-3.5 text-[#B45309]" />
          Educational Center
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#252525] sm:text-4xl">
          Calculation Guides & Tutorials
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-[#3A3A3A] sm:text-base">
          Learn the formulas, assumptions, and step-by-step math behind {GUIDES.length} essential everyday calculations.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}/`}
            className="retro-card retro-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <div className="mb-2.5 flex items-center justify-between text-[11px] font-extrabold uppercase">
                <span className="rounded border border-[#E5D8BA] bg-[#FEF3C7] px-2 py-0.5 text-[#252525]">
                  {getCategoryName(guide.category).replace(" Calculators", "")}
                </span>
                <span className="text-[#777777]">{guide.readTime}</span>
              </div>
              <h2 className="text-lg font-extrabold leading-snug text-[#252525]">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                {guide.description}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309]">
              Read full guide
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

import { ALL_CALCULATORS } from "@/lib/calculators";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CalculatorsFilterView } from "@/components/CalculatorsFilterView";

export const metadata = buildMetadata({
  title: "All Free Online Calculators – Browse & Filter Tools",
  description:
    "Browse every free online calculator by category or keyword. Financial, math, health, date & time, conversion, and everyday tools with formulas and steps.",
  path: "/calculators/",
});

export default function AllCalculatorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "All Calculators", path: "/calculators/" }]} />

      <div className="bg-retro-grid mb-8 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#252525] sm:text-4xl">
          All Calculators
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-[#3A3A3A] sm:text-base">
          Search or filter all {ALL_CALCULATORS.length} working calculators. Every tool includes transparent formulas, worked examples, and interactive step breakdowns.
        </p>
      </div>

      <CalculatorsFilterView calculators={ALL_CALCULATORS} />
    </div>
  );
}

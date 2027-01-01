import Link from "next/link";
import { AlertTriangle, BookOpen, Calculator, ChevronDown, ExternalLink } from "lucide-react";
import type { CalculatorDefinition } from "@/lib/types";
import { getRelatedCalculators, getCalculatorUrl } from "@/lib/calculators";
import { getGuidesBySlugs } from "@/lib/guides";
import { CalculatorIcon } from "./CalculatorIcon";
import { AdSlot } from "./AdSlot";

const CATEGORY_TIPS: Record<string, { factors: string[]; mistakes: string[] }> = {
  financial: {
    factors: [
      "Interest rate type (fixed vs. variable) and nominal vs. effective APY.",
      "Compounding frequency (daily, monthly, quarterly, or annual).",
      "Loan tenure, extra principal payments, and lender processing fees.",
    ],
    mistakes: [
      "Confusing annual interest rate with monthly rate (always divide by 12 for monthly payments).",
      "Ignoring origination fees, insurance, or taxes when comparing total borrowing cost.",
    ],
  },
  math: {
    factors: [
      "Choice of baseline value (starting value vs. symmetric average).",
      "Order of operations (parentheses, exponents, multiplication/division, addition/subtraction).",
      "Rounding intermediate values too early before the final step.",
    ],
    mistakes: [
      "Adding sequential percentages directly (e.g., +20% then −20% does not return to the original value).",
      "Dividing by the ending value instead of the original starting value for percent change.",
    ],
  },
  health: {
    factors: [
      "Individual muscle mass, body composition, age, and frame size.",
      "Consistency and accuracy of self-reported height, weight, and activity level.",
      "Underlying metabolic or medical conditions best evaluated by a clinician.",
    ],
    mistakes: [
      "Treating screening estimates (like BMI or BMR) as a standalone medical diagnosis.",
      "Overestimating weekly exercise frequency when selecting a TDEE activity multiplier.",
    ],
  },
  "date-time": {
    factors: [
      "Month lengths (28, 29, 30, or 31 days) and leap years occurring in the range.",
      "Inclusive vs. exclusive boundary counting (counting both start and end dates adds 1 day).",
      "Public holidays and regional workweeks when estimating business days.",
    ],
    mistakes: [
      "Assuming 10:30 equals 10.30 decimal hours (30 minutes is 0.50 hours).",
      "Forgetting to decide whether the end date counts in a day-span calculation.",
    ],
  },
  conversion: {
    factors: [
      "Metric vs. imperial base definitions (SI standards vs. regional historical units).",
      "Rounding precision needed for everyday use vs. engineering tolerances.",
    ],
    mistakes: [
      "Applying a multiplicative factor only to offset scales like Celsius/Fahrenheit (remember +32).",
      "Mixing up nautical miles with statute land miles.",
    ],
  },
  everyday: {
    factors: [
      "Tax treatment, rounding customs, and regional pricing differences.",
      "Course credit weights or real-world driving conditions (speed, terrain, cargo).",
    ],
    mistakes: [
      "Mixing L/100km (lower is better) with km/L or MPG (higher is better).",
      "Forgetting to weight grades by credit hours when estimating GPA.",
    ],
  },
};

export function EducationalSection({ calc }: { calc: CalculatorDefinition }) {
  const ed = calc.education;
  const related = getRelatedCalculators(calc.relatedCalculators);
  const relatedGuides = getGuidesBySlugs(calc.relatedGuides);
  const tips = CATEGORY_TIPS[calc.category] || CATEGORY_TIPS.math;

  return (
    <div className="mt-10 space-y-8">
      {/* Section A: How Is It Calculated? */}
      <section className="retro-panel p-6 sm:p-8">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-md border border-[#E5D8BA] bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#252525]">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          Educational Guide
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#252525]">
          How Is the {calc.name} Calculated?
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#3A3A3A]">
          {ed.introduction}
        </p>
      </section>

      {/* Section B: Formula Used */}
      <section className="retro-panel p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#252525]">
          Formula Used in the {calc.name}
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#EFE5CE] bg-[#FEF3C7] p-5 shadow-sm">
          <code className="block font-mono text-sm font-extrabold text-[#252525] sm:text-base">
            {ed.formula}
          </code>
          {ed.formulaNote && (
            <p className="mt-2 text-xs font-semibold text-[#3A3A3A]">{ed.formulaNote}</p>
          )}
        </div>

        {ed.variables.length > 0 && (
          <div className="mt-5 overflow-x-auto rounded-xl border border-[#EFE5CE]">
            <table className="w-full min-w-[460px] text-left text-sm">
              <thead className="border-b border-[#E5D8BA] bg-[#252525] text-white">
                <tr>
                  <th className="px-4 py-2.5 font-bold">Variable</th>
                  <th className="px-4 py-2.5 font-bold">Meaning</th>
                  <th className="px-4 py-2.5 font-bold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE5CE] bg-white">
                {ed.variables.map((v) => (
                  <tr key={v.symbol}>
                    <td className="px-4 py-2.5 font-mono font-extrabold text-[#B45309]">
                      {v.symbol}
                    </td>
                    <td className="px-4 py-2.5 font-bold text-[#252525]">{v.name}</td>
                    <td className="px-4 py-2.5 text-[#3A3A3A]">
                      {v.description}
                      {v.unit ? <span className="ml-1 text-xs font-bold text-[#777777]">({v.unit})</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Section C & D: Step-by-Step + Real-World Example */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="retro-panel p-6">
          <h2 className="text-xl font-extrabold tracking-tight text-[#252525]">
            Step-by-Step Calculation Example
          </h2>
          <p className="mt-2 rounded-lg border border-[#EFE5CE] bg-[#FFF9EC] px-3.5 py-2 text-sm font-bold text-[#252525]">
            {ed.workedExample.question}
          </p>
          <ol className="mt-4 space-y-2.5">
            {ed.workedExample.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3A3A3A]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#EFE5CE] bg-[#FEF3C7] text-xs font-extrabold text-[#252525]">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4 rounded-xl border border-[#EFE5CE] bg-[#252525] px-4 py-3 text-sm font-bold text-[#F5B82E]">
            Answer: {ed.workedExample.answer}
          </div>
        </section>

        <section className="retro-panel flex flex-col justify-between p-6">
          <div>
            <span className="inline-block rounded-md border border-[#E5D8BA] bg-[#F5B82E] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#252525]">
              Practical Case
            </span>
            <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#252525]">
              Real-World Example
            </h2>
            <h3 className="mt-3 text-base font-bold text-[#252525]">
              {ed.realWorldExample.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3A3A3A]">
              {ed.realWorldExample.scenario}
            </p>
            <div className="mt-4 rounded-xl border border-[#EFE5CE] bg-[#FEF9E7] p-4 text-sm font-semibold text-[#252525]">
              {ed.realWorldExample.outcome}
            </div>
          </div>
        </section>
      </div>

      {/* Section E & F: Understanding Results + How to Use */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="retro-panel p-6">
          <h2 className="text-xl font-extrabold tracking-tight text-[#252525]">
            Understanding Your Results
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3A3A3A]">
            {ed.resultInterpretation}
          </p>
          {ed.assumptions.length > 0 && (
            <div className="mt-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#252525]">
                Assumptions
              </h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#3A3A3A]">
                {ed.assumptions.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          )}
          {ed.limitations.length > 0 && (
            <div className="mt-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
                Limitations
              </h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#3A3A3A]">
                {ed.limitations.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="retro-panel p-6">
          <h2 className="text-xl font-extrabold tracking-tight text-[#252525]">
            How to Use the {calc.name}
          </h2>
          <ol className="mt-4 space-y-3">
            {ed.howToUse.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[#3A3A3A]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#EFE5CE] bg-[#F5B82E] text-xs font-extrabold text-[#252525]">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Section G: Factors & Common Mistakes */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="retro-panel p-6">
          <h2 className="text-xl font-extrabold tracking-tight text-[#252525]">
            Factors That Affect the Result
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#3A3A3A]">
            {tips.factors.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        <section className="retro-panel p-6">
          <h2 className="text-xl font-extrabold tracking-tight text-[#252525]">
            Common Mistakes to Avoid
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#3A3A3A]">
            {tips.mistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>
      </div>

      <AdSlot placement="in-content" />

      {/* Section H: FAQs */}
      <section className="retro-panel p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#252525]">
          Frequently Asked Questions
        </h2>
        <div className="mt-5 space-y-3">
          {ed.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-extrabold text-[#252525] sm:text-base">
                <span>{faq.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-[#EFE5CE] px-5 py-4 text-sm leading-relaxed text-[#3A3A3A]">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Section H: Related Calculators */}
      {related.length > 0 && (
        <section>
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-[#252525]">
            Related Calculators
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((rc) => (
              <Link
                key={rc.id}
                href={getCalculatorUrl(rc)}
                className="retro-card retro-card-hover flex items-start gap-3 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#EFE5CE] bg-[#FEF3C7] text-[#252525]">
                  <CalculatorIcon name={rc.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold text-[#252525]">{rc.name}</h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-[#666666]">
                    {rc.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related Guides */}
      {relatedGuides.length > 0 && (
        <section className="retro-panel p-6">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-[#252525]">
            <Calculator className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
            Related Educational Guides
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {relatedGuides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}/`}
                  className="block rounded-lg border border-[#EFE5CE] bg-[#FFF9EC] px-4 py-2.5 text-sm font-bold text-[#252525] transition-colors hover:bg-[#FEF3C7]"
                >
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Section I: References & Disclaimer */}
      <section className="space-y-4 rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] p-6">
        {ed.disclaimer && (
          <div className="flex items-start gap-3 rounded-xl border border-[#EFE5CE] bg-[#FEF9E7] p-4 text-xs leading-relaxed text-[#252525]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              <strong>Disclaimer:</strong> {ed.disclaimer}
            </p>
          </div>
        )}

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#252525]">
            References & Calculation Methodology
          </h2>
          <ul className="mt-2 space-y-1.5 text-xs text-[#3A3A3A]">
            {ed.references.map((ref) => (
              <li key={ref.title} className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5B82E]" aria-hidden="true" />
                {ref.url ? (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold underline decoration-[#111111]/40 hover:text-[#B45309]"
                  >
                    {ref.title} ({ref.publisher})
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span>
                    <strong>{ref.title}</strong> — {ref.publisher}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] font-medium text-[#777777]">
            Last updated: {calc.lastUpdated}
            {calc.lastReviewed ? ` • Reviewed: ${calc.lastReviewed}` : ""} •{" "}
            <Link href="/how-we-calculate/" className="underline hover:text-[#252525]">
              How we calculate & verify formulas
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}

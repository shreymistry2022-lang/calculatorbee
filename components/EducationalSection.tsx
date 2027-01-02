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

const REFERENCE_TABLES: Record<
  string,
  { title: string; subtitle: string; headers: string[]; rows: string[][] }
> = {
  "temperature-converter": {
    title: "Quick Celsius to Fahrenheit & Kelvin Conversion Table",
    subtitle: "Common weather, body, cooking, and science temperature benchmarks.",
    headers: ["Celsius (°C)", "Fahrenheit (°F)", "Kelvin (K)", "Common Benchmark"],
    rows: [
      ["-40 °C", "-40.0 °F", "233.15 K", "Where °C and °F are equal"],
      ["-18 °C", "-0.4 °F", "255.15 K", "Standard freezer temperature"],
      ["0 °C", "32.0 °F", "273.15 K", "Water freezing point"],
      ["10 °C", "50.0 °F", "283.15 K", "Cool spring day"],
      ["20 °C", "68.0 °F", "293.15 K", "Comfortable room temperature"],
      ["25 °C", "77.0 °F", "298.15 K", "Warm indoor / lab standard"],
      ["30 °C", "86.0 °F", "303.15 K", "Hot summer day"],
      ["37 °C", "98.6 °F", "310.15 K", "Average human body temperature"],
      ["100 °C", "212.0 °F", "373.15 K", "Water boiling point (sea level)"],
      ["180 °C", "356.0 °F", "453.15 K", "Moderate baking oven"],
      ["200 °C", "392.0 °F", "473.15 K", "Hot roasting oven"],
      ["220 °C", "428.0 °F", "493.15 K", "High-heat baking oven"],
    ],
  },
  "weight-converter": {
    title: "Quick Kilograms (kg) to Pounds (lb) Conversion Table",
    subtitle: "Exact conversions using 1 lb = 0.45359237 kg (rounded to 2 decimals).",
    headers: ["Kilograms (kg)", "Pounds (lb)", "Ounces (oz)", "Stones (st)"],
    rows: [
      ["1 kg", "2.20 lb", "35.27 oz", "0.16 st"],
      ["5 kg", "11.02 lb", "176.37 oz", "0.79 st"],
      ["10 kg", "22.05 lb", "352.74 oz", "1.57 st"],
      ["15 kg", "33.07 lb", "529.11 oz", "2.36 st"],
      ["20 kg", "44.09 lb", "705.48 oz", "3.15 st"],
      ["23 kg", "50.71 lb", "811.30 oz", "3.62 st"],
      ["25 kg", "55.12 lb", "881.85 oz", "3.94 st"],
      ["50 kg", "110.23 lb", "1,763.70 oz", "7.87 st"],
      ["60 kg", "132.28 lb", "2,116.44 oz", "9.45 st"],
      ["70 kg", "154.32 lb", "2,469.18 oz", "11.02 st"],
      ["80 kg", "176.37 lb", "2,821.92 oz", "12.60 st"],
      ["100 kg", "220.46 lb", "3,527.40 oz", "15.75 st"],
    ],
  },
  "length-converter": {
    title: "Quick Feet (ft) to Meters (m) Conversion Table",
    subtitle: "Exact international standard: 1 ft = 0.3048 m, 1 in = 2.54 cm.",
    headers: ["Feet (ft)", "Meters (m)", "Centimeters (cm)", "Inches (in)"],
    rows: [
      ["1 ft", "0.30 m", "30.48 cm", "12 in"],
      ["3 ft", "0.91 m", "91.44 cm", "36 in"],
      ["5 ft", "1.52 m", "152.40 cm", "60 in"],
      ["5.5 ft", "1.68 m", "167.64 cm", "66 in"],
      ["6 ft", "1.83 m", "182.88 cm", "72 in"],
      ["8 ft", "2.44 m", "243.84 cm", "96 in"],
      ["10 ft", "3.05 m", "304.80 cm", "120 in"],
      ["12 ft", "3.66 m", "365.76 cm", "144 in"],
      ["20 ft", "6.10 m", "609.60 cm", "240 in"],
      ["50 ft", "15.24 m", "1,524.00 cm", "600 in"],
      ["100 ft", "30.48 m", "3,048.00 cm", "1,200 in"],
    ],
  },
  "speed-converter": {
    title: "Quick km/h to mph & m/s Conversion Table",
    subtitle: "Common highway, urban, cycling, and aviation speed equivalents.",
    headers: ["km/h", "mph", "m/s", "Knots (kn)"],
    rows: [
      ["10 km/h", "6.21 mph", "2.78 m/s", "5.40 kn"],
      ["20 km/h", "12.43 mph", "5.56 m/s", "10.80 kn"],
      ["30 km/h", "18.64 mph", "8.33 m/s", "16.20 kn"],
      ["50 km/h", "31.07 mph", "13.89 m/s", "27.00 kn"],
      ["60 km/h", "37.28 mph", "16.67 m/s", "32.40 kn"],
      ["80 km/h", "49.71 mph", "22.22 m/s", "43.20 kn"],
      ["100 km/h", "62.14 mph", "27.78 m/s", "54.00 kn"],
      ["120 km/h", "74.56 mph", "33.33 m/s", "64.80 kn"],
      ["160 km/h", "99.42 mph", "44.44 m/s", "86.39 kn"],
      ["200 km/h", "124.27 mph", "55.56 m/s", "107.99 kn"],
    ],
  },
};

export function EducationalSection({ calc }: { calc: CalculatorDefinition }) {
  const ed = calc.education;
  const related = getRelatedCalculators(calc.relatedCalculators);
  const relatedGuides = getGuidesBySlugs(calc.relatedGuides);
  const tips = CATEGORY_TIPS[calc.category] || CATEGORY_TIPS.math;
  const refTable = REFERENCE_TABLES[calc.id];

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

      {/* Optional Quick-Reference Conversion Table (Featured Snippet Friendly) */}
      {refTable && (
        <section className="retro-panel p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#252525]">
            {refTable.title}
          </h2>
          <p className="mt-1.5 text-sm text-[#666666]">{refTable.subtitle}</p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#EFE5CE]">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="border-b border-[#EFE5CE] bg-[#252525] text-white">
                <tr>
                  {refTable.headers.map((h) => (
                    <th key={h} className="px-4 py-2.5 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE5CE] bg-white">
                {refTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-[#FFF9EC]/60" : ""}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-2.5 ${
                          cIdx === 0
                            ? "font-bold text-[#252525]"
                            : cIdx === row.length - 1 && row.length === 4
                            ? "text-[#666666]"
                            : "font-mono text-[#252525]"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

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

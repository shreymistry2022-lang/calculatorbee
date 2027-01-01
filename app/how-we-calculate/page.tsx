import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `How We Calculate – Formula Methodology & Verification`,
  description: `Learn how ${siteConfig.name} builds, verifies, rounds, and documents mathematical, financial, health, and conversion calculators.`,
  path: "/how-we-calculate/",
});

export default function HowWeCalculatePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "How We Calculate", path: "/how-we-calculate/" }]} />
      <div className="bg-retro-grid mb-8 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">
          How We Calculate
        </h1>
        <p className="mt-2 text-sm font-medium text-[#3A3A3A] sm:text-base">
          Transparent formulas, standard constants, honest assumptions, and automated verification.
        </p>
      </div>

      <div className="retro-panel space-y-6 p-6 sm:p-8 text-sm leading-relaxed text-[#3A3A3A] sm:text-base">
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">1. Standard Mathematical Equations</h2>
          <p className="mt-2">
            Every calculator implements recognized, peer-reviewed, or international-standard equations—such as reducing-balance loan amortization, the Mifflin-St Jeor equation for BMR, WHO adult BMI thresholds, and exact 1959 International Yard and Pound Agreement conversion factors.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">2. Rounding & Floating-Point Precision</h2>
          <p className="mt-2">
            Intermediate calculations run at full IEEE 754 double precision inside your browser. Rounding is applied only to final displayed outputs, and most tools let you customize decimal precision directly.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">3. Independent Formula Verification</h2>
          <p className="mt-2">
            Our central calculation engine is decoupled from UI components so every formula can be tested directly against independently calculated reference cases before release.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">4. Clear Assumptions & Limitations</h2>
          <p className="mt-2">
            Real-world loans include lender fees, taxes, and variable rates; health metrics vary across individuals; and construction estimates depend on site waste. Each calculator lists its key assumptions and limitations visibly alongside the tool.
          </p>
        </section>
      </div>
    </div>
  );
}

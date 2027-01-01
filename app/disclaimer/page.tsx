import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `Disclaimer – ${siteConfig.name}`,
  description: `Important disclaimers regarding financial, health, construction, and general calculation estimates on ${siteConfig.name}.`,
  path: "/disclaimer/",
});

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Disclaimer", path: "/disclaimer/" }]} />
      <div className="bg-retro-grid mb-8 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">
          Disclaimer
        </h1>
      </div>

      <div className="retro-panel space-y-6 p-6 sm:p-8 text-sm leading-relaxed text-[#3A3A3A] sm:text-base">
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">General Informational Purpose</h2>
          <p className="mt-2">
            All calculators, formulas, and guides on {siteConfig.name} are provided strictly for educational and informational purposes. Results are mathematical estimates based solely on the numbers you supply.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">Financial Calculators</h2>
          <p className="mt-2">
            Loan, EMI, interest, savings, and salary calculators do not constitute financial, investment, tax, or legal advice. Actual terms offered by banks and lenders may include fees, taxes, insurance, compounding conventions, and variable rates not modeled here.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">Health & Fitness Calculators</h2>
          <p className="mt-2">
            BMI, BMR, calorie, and ideal weight tools provide general population-level estimates only and are not medical diagnoses or treatment recommendations. Always consult a qualified healthcare professional regarding personal health decisions.
          </p>
        </section>
      </div>
    </div>
  );
}

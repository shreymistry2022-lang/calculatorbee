import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `Editorial Policy – ${siteConfig.name}`,
  description: `How ${siteConfig.name} maintains accuracy, originality, clarity, and honest sourcing across calculators and educational guides.`,
  path: "/editorial-policy/",
});

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Editorial Policy", path: "/editorial-policy/" }]} />
      <div className="bg-retro-grid mb-8 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">
          Editorial Policy
        </h1>
      </div>

      <div className="retro-panel space-y-6 p-6 sm:p-8 text-sm leading-relaxed text-[#3A3A3A] sm:text-base">
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">Quality Over Quantity</h2>
          <p className="mt-2">
            We do not publish thin placeholder pages or copied competitor text. Every calculator and guide is written to teach the underlying math clearly, with worked examples and practical context.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">Formula-Content Alignment</h2>
          <p className="mt-2">
            The formula displayed in our educational sections must exactly match the calculation code running in the browser. We never fabricate citations, certifications, or expert reviewers.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">Update Hygiene</h2>
          <p className="mt-2">
            When a formula, standard factor, or educational explanation changes materially, we update the visible <em>Last updated</em> date on that page.
          </p>
        </section>
      </div>
    </div>
  );
}

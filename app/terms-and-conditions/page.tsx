import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `Terms and Conditions – ${siteConfig.name}`,
  description: `Terms of use, acceptable use policy, and limitation of liability for ${siteConfig.name}.`,
  path: "/terms-and-conditions/",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Terms & Conditions", path: "/terms-and-conditions/" }]} />
      <div className="bg-retro-grid mb-8 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#3A3A3A]">
          Last updated: {siteConfig.lastUpdated}
        </p>
      </div>

      <div className="retro-panel space-y-6 p-6 sm:p-8 text-sm leading-relaxed text-[#3A3A3A] sm:text-base">
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">1. Permitted Use</h2>
          <p className="mt-2">
            You may use {siteConfig.name} and its calculators freely for personal, educational, and general commercial estimation purposes. You agree not to disrupt, scrape abusively, or attempt to compromise the website&apos;s availability or security.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">2. Accuracy & Verification</h2>
          <p className="mt-2">
            While we strive to keep every formula mathematically accurate and clearly documented, tools are provided &ldquo;as is&rdquo; without warranties of any kind. Always double-check critical calculations independently.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">3. Limitation of Liability</h2>
          <p className="mt-2">
            To the fullest extent permitted by law, {siteConfig.name} and its operators shall not be liable for any direct, indirect, incidental, or consequential damages arising from reliance on calculator outputs or educational articles.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">4. Intellectual Property</h2>
          <p className="mt-2">
            Original educational text, interface design, and source code remain the property of the website operator. Standard mathematical formulas are in the public domain.
          </p>
        </section>
      </div>
    </div>
  );
}

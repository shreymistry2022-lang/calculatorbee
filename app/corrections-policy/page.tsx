import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `Corrections Policy – ${siteConfig.name}`,
  description: `How users can report formula bugs or content errors on ${siteConfig.name} and how corrections are reviewed.`,
  path: "/corrections-policy/",
});

export default function CorrectionsPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Corrections Policy", path: "/corrections-policy/" }]} />
      <div className="bg-retro-grid mb-8 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">
          Corrections Policy
        </h1>
      </div>

      <div className="retro-panel space-y-6 p-6 sm:p-8 text-sm leading-relaxed text-[#3A3A3A] sm:text-base">
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">Reporting an Error</h2>
          <p className="mt-2">
            If you spot a mathematical discrepancy, typo, misleading assumption, or broken link, please report it via our{" "}
            <Link href="/contact/" className="font-bold underline decoration-[#F5B82E]">
              contact page
            </Link>{" "}
            or email{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="font-bold underline decoration-[#F5B82E]">
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">How We Review & Fix Issues</h2>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5">
            <li>Reproduce the issue using the exact inputs and unit settings reported.</li>
            <li>Verify against authoritative references and independent calculations.</li>
            <li>Update both the calculation engine and matching educational formula/example.</li>
            <li>Add a regression test case to our verification script and update the page&apos;s modification date.</li>
          </ol>
        </section>
      </div>
    </div>
  );
}

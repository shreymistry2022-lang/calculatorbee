import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `Privacy Policy – ${siteConfig.name}`,
  description: `Privacy policy covering browser-side calculations, cookies, analytics, advertising readiness, and EEA/UK/Swiss consent on ${siteConfig.name}.`,
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Privacy Policy", path: "/privacy-policy/" }]} />
      <div className="bg-retro-grid mb-8 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#3A3A3A]">
          Last updated: {siteConfig.lastUpdated}
        </p>
      </div>

      <div className="retro-panel space-y-6 p-6 sm:p-8 text-sm leading-relaxed text-[#3A3A3A] sm:text-base">
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">1. Calculator Inputs Stay in Your Browser</h2>
          <p className="mt-2">
            All calculators on {siteConfig.name} execute client-side inside your browser. Values you enter (such as loan amounts, salaries, dates of birth, height, or weight) are not saved to our servers or sold to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">2. Cookies & Local Storage</h2>
          <p className="mt-2">
            We may use browser local storage to save essential interface preferences, such as your consent selection. If analytics or advertising services are enabled in the future, they may place cookies in accordance with your privacy choices.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">3. Analytics & Advertising Services</h2>
          <p className="mt-2">
            To understand aggregate traffic and keep our tools free, we may integrate Google Analytics 4 and/or Google AdSense. Third-party vendors, including Google, may use cookies to serve ads based on prior visits. You can manage personalized ad settings through Google&apos;s Ad Settings page or your browser preferences.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">4. EEA, UK & Swiss Visitor Consent</h2>
          <p className="mt-2">
            When advertising or analytics tracking is active, we implement consent controls aligned with applicable regional requirements (including GDPR and Google&apos;s EU User Consent Policy for visitors in the European Economic Area, United Kingdom, and Switzerland).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">5. Contact</h2>
          <p className="mt-2">
            For privacy questions or requests, email{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="font-bold underline decoration-[#F5B82E]">
              {siteConfig.contactEmail}
            </a>
            . Replace placeholder contact details before publishing commercially.
          </p>
        </section>
      </div>
    </div>
  );
}

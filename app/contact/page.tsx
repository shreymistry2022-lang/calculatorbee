import { Mail } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildMetadata({
  title: `Contact Us – ${siteConfig.name}`,
  description: `Send feedback, report a formula error, or request a new calculator on ${siteConfig.name}.`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Contact Us", path: "/contact/" }]} />
      <div className="bg-retro-grid mb-8 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-2 text-sm font-medium text-[#3A3A3A] sm:text-base">
          Spotted a calculation bug, have a feature idea, or want to suggest a new tool? We welcome your feedback.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ContactForm contactEmail={siteConfig.contactEmail} />
        </div>
        <aside className="space-y-4 lg:col-span-2">
          <div className="retro-panel p-5">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#252525]">
              <Mail className="h-4 w-4 text-[#B45309]" />
              Direct Email
            </h2>
            <p className="mt-2 text-sm text-[#3A3A3A]">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-bold underline decoration-[#F5B82E] decoration-2"
              >
                {siteConfig.contactEmail}
              </a>
            </p>
            <p className="mt-2 text-xs text-[#666666]">
              Placeholder email configured via <code>NEXT_PUBLIC_CONTACT_EMAIL</code>.
            </p>
          </div>
          <div className="retro-panel bg-[#FFF9EC] p-5 text-xs leading-relaxed text-[#3A3A3A]">
            <h3 className="font-extrabold uppercase tracking-wider text-[#252525]">
              Reporting a Formula Issue
            </h3>
            <p className="mt-1.5">
              Please include the calculator URL, your exact input values, the output shown, and the expected result so our team can reproduce and verify promptly.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

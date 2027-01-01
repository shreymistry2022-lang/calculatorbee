import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: `About Us – ${siteConfig.name}`,
  description: `Learn about ${siteConfig.name}, our mission to build free, transparent, browser-based calculators, and how we verify every formula.`,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "About Us", path: "/about/" }]} />
      <div className="bg-retro-grid mb-8 rounded-2xl border border-[#EFE5CE] p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">
          About {siteConfig.name}
        </h1>
        <p className="mt-2 text-sm font-medium text-[#3A3A3A] sm:text-base">
          Making everyday mathematics clear, transparent, and free for everyone.
        </p>
      </div>

      <div className="retro-panel space-y-6 p-6 sm:p-8 text-sm leading-relaxed text-[#3A3A3A] sm:text-base">
        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">Our Mission</h2>
          <p className="mt-2">
            {siteConfig.name} is a free online calculator platform designed to help students, professionals, families, and builders solve everyday mathematical, financial, health, date, and conversion calculations accurately—without sign-ups, paywalls, or black-box answers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">Show the Math, Not Just the Answer</h2>
          <p className="mt-2">
            Every calculator pairs an interactive browser-based tool with a full educational explanation: the exact formula, variable definitions, worked example, practical scenario, assumptions, limitations, and live step-by-step calculations using your own inputs.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-[#252525]">Privacy by Architecture</h2>
          <p className="mt-2">
            All calculations run locally in your web browser. We do not require user accounts and do not transmit your financial, health, or personal inputs to an application database.
          </p>
        </section>

        <section className="rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] p-5 text-sm leading-relaxed text-[#252525]">
          <h2 className="text-lg font-extrabold text-[#252525]">Who Runs {siteConfig.name}</h2>
          <p className="mt-2">
            {siteConfig.name} is founded and maintained by <strong>Shrey Mistry</strong>, based in <strong>India</strong>. It was built to give students, families, and everyday users fast, accurate online calculators that actually explain the math behind the answer—with no sign-ups or hidden paywalls.
          </p>
          <p className="mt-2">
            Questions, formula feedback, or calculator requests? Reach out anytime at{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="font-bold underline decoration-[#F5B82E]">
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </section>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/how-we-calculate/" className="retro-btn retro-btn-yellow px-4 py-2 text-sm">
            How We Calculate
          </Link>
          <Link href="/contact/" className="retro-btn retro-btn-white px-4 py-2 text-sm">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

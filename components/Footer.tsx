import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { getPopularCalculators, getCalculatorUrl } from "@/lib/calculators";
import { siteConfig } from "@/lib/site-config";
import { BeeLogo } from "./BeeLogo";

const COMPANY_LINKS = [
  { href: "/about/", label: "About Us" },
  { href: "/contact/", label: "Contact Us" },
  { href: "/guides/", label: "Guides" },
  { href: "/how-we-calculate/", label: "How We Calculate" },
  { href: "/editorial-policy/", label: "Editorial Policy" },
  { href: "/corrections-policy/", label: "Corrections Policy" },
];

const LEGAL_LINKS = [
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms-and-conditions/", label: "Terms & Conditions" },
  { href: "/disclaimer/", label: "Disclaimer" },
  { href: "/sitemap/", label: "HTML Sitemap" },
];

export function Footer() {
  const popular = getPopularCalculators().slice(0, 8);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-[#EFE5CE] bg-[#252525] text-[#FFF9EC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BeeLogo size="md" dark />
            </Link>
            <p className="text-sm leading-relaxed text-[#E5DFCE]">
              Free, accurate, browser-based calculators with transparent formulas and step-by-step educational guides for everyday life.
            </p>
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-[#F5B82E]/45 bg-[#333333] px-3 py-1.5 text-xs font-bold text-[#F5B82E]">
              <span className="whitespace-nowrap">100% Free</span>
              <span aria-hidden="true">•</span>
              <span className="whitespace-nowrap">No Sign-Up</span>
              <span aria-hidden="true">•</span>
              <span className="whitespace-nowrap">Client-Side Privacy</span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h2 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-[#F5B82E]">
              Categories
            </h2>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}/`}
                    className="text-[#E5DFCE] transition-colors hover:text-[#F5B82E] hover:underline"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h2 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-[#F5B82E]">
              Popular Calculators
            </h2>
            <ul className="space-y-2 text-sm">
              {popular.map((calc) => (
                <li key={calc.id}>
                  <Link
                    href={getCalculatorUrl(calc)}
                    className="text-[#E5DFCE] transition-colors hover:text-[#F5B82E] hover:underline"
                  >
                    {calc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Trust */}
          <div className="space-y-6">
            <div>
              <h2 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-[#F5B82E]">
                Resources & Trust
              </h2>
              <ul className="space-y-2 text-sm">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#E5DFCE] transition-colors hover:text-[#F5B82E] hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-[#F5B82E]">
                Legal
              </h2>
              <ul className="space-y-2 text-sm">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#E5DFCE] transition-colors hover:text-[#F5B82E] hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#E5DFCE] sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name}. All rights reserved. Calculations are provided for educational and informational purposes.
          </p>
          <p>
            Contact:{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-bold text-[#F5B82E] hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

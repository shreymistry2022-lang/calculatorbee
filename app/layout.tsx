import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { ALL_CALCULATORS, getCalculatorsByCategory } from "@/lib/calculators";
import { CATEGORIES } from "@/lib/categories";
import { GUIDES } from "@/lib/guides";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} – ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  ...(siteConfig.analytics.gscVerification
    ? { verification: { google: siteConfig.analytics.gscVerification } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchableItems = ALL_CALCULATORS.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    category: c.category,
    description: c.description,
    icon: c.icon,
    keywords: c.keywords,
    popular: c.popular,
  }));

  const categoryGroups = CATEGORIES.map((cat) => ({
    slug: cat.slug,
    name: cat.name,
    shortName: cat.shortName,
    description: cat.description,
    icon: cat.icon,
    accent: cat.accent,
    calculators: getCalculatorsByCategory(cat.slug).map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      category: c.category,
      icon: c.icon,
    })),
  }));

  const guideItems = GUIDES.map((g) => ({
    slug: g.slug,
    title: g.title,
    category: g.category,
    readTime: g.readTime,
  }));

  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#FFF9EC] text-[#252525] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:border-2 focus:border-[#E5D8BA] focus:bg-[#FEF3C7] focus:px-4 focus:py-2 focus:text-sm focus:font-extrabold focus:text-[#252525]"
        >
          Skip to main content
        </a>

        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />

        <Header
          siteName={siteConfig.name}
          searchableItems={searchableItems}
          categoryGroups={categoryGroups}
          guideItems={guideItems}
        />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <CookieConsentBanner />
        <AnalyticsScripts />
      </body>
    </html>
  );
}

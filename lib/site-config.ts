export const siteConfig = {
  /** Replace via NEXT_PUBLIC_SITE_NAME in Vercel or .env.local */
  name: process.env.NEXT_PUBLIC_SITE_NAME || "CalculatorBee",
  tagline:
    process.env.NEXT_PUBLIC_SITE_TAGLINE ||
    "Smart Calculations. Made Simple.",
  description:
    "Calculate anything, instantly with free, accurate online calculators for finance, math, health, dates, conversions, and everyday life — with live step-by-step explanations.",
  /** Replace via NEXT_PUBLIC_SITE_URL with your production domain (no trailing slash) */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://calculatorbee.online"
  ).replace(/\/+$/, ""),
  /** Replace via NEXT_PUBLIC_CONTACT_EMAIL with your real email address */
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@calculatorbee.online",
  lastUpdated: "2026-12-31",
  locale: "en_US",
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-W39NTJSR",
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
  ads: {
    enabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
    clientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "",
  },
  authorDefaults: {
    name: "Editorial Team",
    role: "Formula & Content Review",
  },
} as const;

export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const withSlash = clean.endsWith("/") ? clean : `${clean}/`;
  return `${siteConfig.url}${withSlash}`;
}

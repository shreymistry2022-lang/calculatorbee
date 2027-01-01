import { siteConfig } from "@/lib/site-config";

type AdPlacement = "header" | "sidebar" | "in-content" | "footer" | "mobile-inline";

const PLACEMENT_STYLES: Record<AdPlacement, { minHeight: string; label: string }> = {
  header: { minHeight: "90px", label: "Header Banner Slot (728×90 / Responsive)" },
  sidebar: { minHeight: "250px", label: "Sidebar Ad Slot (300×250 / Responsive)" },
  "in-content": { minHeight: "120px", label: "In-Content Responsive Ad Slot" },
  footer: { minHeight: "90px", label: "Footer Banner Slot (Responsive)" },
  "mobile-inline": { minHeight: "100px", label: "Mobile Inline Responsive Ad Slot" },
};

/**
 * AdSense-ready placement container.
 * Reserves vertical space to prevent Cumulative Layout Shift (CLS).
 * Stays inactive until NEXT_PUBLIC_ADS_ENABLED=true and NEXT_PUBLIC_ADSENSE_CLIENT_ID is set.
 */
export function AdSlot({
  placement,
  slotId = "",
  className = "",
}: {
  placement: AdPlacement;
  slotId?: string;
  className?: string;
}) {
  if (!siteConfig.ads.enabled || !siteConfig.ads.clientId) {
    return null;
  }

  const style = PLACEMENT_STYLES[placement];
  return (
    <aside
      aria-label="Advertisement"
      className={`no-print my-6 flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#E5D8BA] bg-[#FFF9EC] p-3 text-center ${className}`}
      style={{ minHeight: style.minHeight }}
    >
      <span className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#999999]">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block" }}
        data-ad-client={siteConfig.ads.clientId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

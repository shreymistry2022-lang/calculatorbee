"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const STORAGE_KEY = "calculatorbee_consent_v1";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only prompt when analytics or ads are actually configured
    const trackingActive =
      Boolean(siteConfig.analytics.gaMeasurementId) ||
      Boolean(siteConfig.analytics.gtmId) ||
      (siteConfig.ads.enabled && Boolean(siteConfig.ads.clientId));
    if (!trackingActive) return;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  function respond(choice: "accepted" | "rejected") {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Privacy and cookie preferences"
      className="no-print fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-xl border border-[#EFE5CE] bg-white p-4 shadow-sm"
    >
      <p className="text-sm leading-relaxed text-[#3A3A3A]">
        We use essential browser storage to remember your preferences. With your consent, we may also use analytics or advertising cookies (including for visitors in the EEA, UK, and Switzerland). Read our{" "}
        <Link href="/privacy-policy/" className="font-bold underline decoration-[#F5B82E] decoration-2">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => respond("accepted")}
          className="retro-btn retro-btn-yellow px-4 py-1.5 text-sm"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => respond("rejected")}
          className="retro-btn retro-btn-white px-4 py-1.5 text-sm"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}

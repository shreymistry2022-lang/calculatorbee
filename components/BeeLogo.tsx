export function BeeIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left wing */}
      <ellipse cx="14" cy="28" rx="9" ry="6" transform="rotate(-24 14 28)" fill="#FFFFFF" stroke="#252525" strokeWidth="2.8" />
      {/* Right wing */}
      <ellipse cx="50" cy="28" rx="9" ry="6" transform="rotate(24 50 28)" fill="#FFFFFF" stroke="#252525" strokeWidth="2.8" />
      {/* Antennae */}
      <path d="M26 15C24 9 19 8 18 10" stroke="#252525" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="17.5" cy="10.5" r="2" fill="#252525" />
      <path d="M38 15C40 9 45 8 46 10" stroke="#252525" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="46.5" cy="10.5" r="2" fill="#252525" />
      {/* Body */}
      <rect x="17" y="14" width="30" height="36" rx="15" fill="#F5B82E" stroke="#252525" strokeWidth="3" />
      {/* Bee stripes */}
      <path d="M18.5 34H45.5" stroke="#252525" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M20.5 42H43.5" stroke="#252525" strokeWidth="4" strokeLinecap="round" />
      {/* Happy eyes */}
      <path d="M24 25C25 22.8 27.8 22.8 28.8 25" stroke="#252525" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M35.2 25C36.2 22.8 39 22.8 40 25" stroke="#252525" strokeWidth="2.5" strokeLinecap="round" />
      {/* Smile */}
      <path d="M28.5 28.5C30.2 30.2 33.8 30.2 35.5 28.5" stroke="#252525" strokeWidth="2.2" strokeLinecap="round" />
      {/* Mini calculator held on tummy */}
      <rect x="22" y="34" width="20" height="21" rx="4" fill="#252525" stroke="#252525" strokeWidth="1.5" />
      <rect x="24.5" y="36.5" width="15" height="4.8" rx="1.2" fill="#FFF9EC" />
      {/* Calculator keys */}
      <rect x="24.5" y="43.5" width="3.8" height="3" rx="0.8" fill="#FFFFFF" />
      <rect x="30.1" y="43.5" width="3.8" height="3" rx="0.8" fill="#FFFFFF" />
      <rect x="35.7" y="43.5" width="3.8" height="3" rx="0.8" fill="#F5B82E" />
      <rect x="24.5" y="48.2" width="3.8" height="3" rx="0.8" fill="#FFFFFF" />
      <rect x="30.1" y="48.2" width="3.8" height="3" rx="0.8" fill="#FFFFFF" />
      <rect x="35.7" y="48.2" width="3.8" height="3" rx="0.8" fill="#F5B82E" />
      {/* Little sparkle ticks */}
      <path d="M51 15L54 12" stroke="#F5B82E" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M54 20H57.5" stroke="#F5B82E" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function BeeLogo({
  size = "md",
  dark = false,
}: {
  size?: "sm" | "md" | "lg";
  dark?: boolean;
}) {
  const iconCls =
    size === "lg" ? "h-12 w-12" : size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const textCls =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-lg" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2 shrink-0">
      <BeeIcon className={iconCls} />
      <span className={`font-heading font-extrabold tracking-tight leading-none ${textCls}`}>
        <span className={dark ? "text-white" : "text-[#252525]"}>Calculator</span>
        <span className="text-[#F5B82E]">Bee</span>
      </span>
    </span>
  );
}

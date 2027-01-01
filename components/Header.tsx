"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { GlobalSearch, SearchableCalc } from "./GlobalSearch";
import { CalculatorIcon } from "./CalculatorIcon";
import { BeeLogo } from "./BeeLogo";
import type { CategorySlug } from "@/lib/types";

export interface HeaderCategoryGroup {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  accent: "yellow" | "pink";
  calculators: {
    id: string;
    name: string;
    slug: string;
    category: CategorySlug;
    icon: string;
  }[];
}

export interface HeaderGuideItem {
  slug: string;
  title: string;
  category: CategorySlug;
  readTime: string;
}

type DropdownKey = "calculators" | "categories" | "guides" | "about" | null;

const ABOUT_LINKS = [
  { href: "/about/", label: "About Us", desc: "Our mission & browser-first privacy" },
  { href: "/how-we-calculate/", label: "How We Calculate", desc: "Formulas, rounding & verification" },
  { href: "/editorial-policy/", label: "Editorial Policy", desc: "Quality & accuracy standards" },
  { href: "/corrections-policy/", label: "Corrections Policy", desc: "How errors are reported & fixed" },
  { href: "/contact/", label: "Contact Us", desc: "Send feedback or request a tool" },
  { href: "/sitemap/", label: "HTML Sitemap", desc: "Full index of every page" },
];

export function Header({
  siteName,
  searchableItems,
  categoryGroups,
  guideItems,
}: {
  siteName: string;
  searchableItems: SearchableCalc[];
  categoryGroups: HeaderCategoryGroup[];
  guideItems: HeaderGuideItem[];
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileSection, setMobileSection] = useState<DropdownKey>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const populatedGroups = categoryGroups.filter((g) => g.calculators.length > 0);

  function cancelClose() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function handleOpen(key: DropdownKey) {
    cancelClose();
    setSearchOpen(false);
    setOpenDropdown(key);
  }

  function handleScheduleClose() {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  }

  function closeAll() {
    cancelClose();
    setOpenDropdown(null);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setSearchOpen(false);
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navBtnClass = (active: boolean, isOpen = false) =>
    `inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
      active || isOpen
        ? "border-b-2 border-[#F5B82E] bg-[#FEF3C7]/60 text-[#252525]"
        : "border-b-2 border-transparent text-[#252525] hover:bg-[#FFF9EC]"
    }`;

  return (
    <header
      className="sticky top-0 z-40 border-b border-[#EFE5CE] bg-[#FFFFFF]"
      onMouseLeave={handleScheduleClose}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeAll}
          className="group flex shrink-0 items-center transition-transform hover:-translate-y-0.5"
          aria-label={`${siteName} home`}
        >
          <BeeLogo size="md" />
        </Link>

        {/* Desktop Nav with Hover Dropdowns */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            onMouseEnter={() => handleOpen(null)}
            onClick={closeAll}
            className={navBtnClass(pathname === "/")}
          >
            Home
          </Link>

          {/* All Calculators Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleOpen("calculators")}
            onMouseLeave={handleScheduleClose}
          >
            <Link
              href="/calculators/"
              onFocus={() => handleOpen("calculators")}
              onClick={closeAll}
              aria-expanded={openDropdown === "calculators"}
              className={navBtnClass(
                pathname.startsWith("/calculators"),
                openDropdown === "calculators"
              )}
            >
              <span>All Calculators</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openDropdown === "calculators" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Categories Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleOpen("categories")}
            onMouseLeave={handleScheduleClose}
          >
            <Link
              href="/sitemap/"
              onFocus={() => handleOpen("categories")}
              onClick={closeAll}
              aria-expanded={openDropdown === "categories"}
              className={navBtnClass(
                pathname.startsWith("/sitemap"),
                openDropdown === "categories"
              )}
            >
              <span>Categories</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openDropdown === "categories" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Guides Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleOpen("guides")}
            onMouseLeave={handleScheduleClose}
          >
            <Link
              href="/guides/"
              onFocus={() => handleOpen("guides")}
              onClick={closeAll}
              aria-expanded={openDropdown === "guides"}
              className={navBtnClass(
                pathname.startsWith("/guides"),
                openDropdown === "guides"
              )}
            >
              <span>Guides</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openDropdown === "guides" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleOpen("about")}
            onMouseLeave={handleScheduleClose}
          >
            <Link
              href="/about/"
              onFocus={() => handleOpen("about")}
              onClick={closeAll}
              aria-expanded={openDropdown === "about"}
              className={navBtnClass(
                pathname.startsWith("/about"),
                openDropdown === "about"
              )}
            >
              <span>About</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openDropdown === "about" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </Link>
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              setSearchOpen((v) => !v);
              setMenuOpen(false);
            }}
            aria-label={searchOpen ? "Close search" : "Open search"}
            className="retro-btn retro-btn-yellow h-10 w-10 p-0"
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen((v) => !v);
              setSearchOpen(false);
              setOpenDropdown(null);
            }}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="retro-btn retro-btn-white h-10 w-10 p-0 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* DESKTOP MEGA / SECTION DROPDOWNS — Floating Overlay (Zero Layout Shift) */}
      {openDropdown && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpenDropdown(null)}
            className="fixed inset-x-0 bottom-0 top-16 z-30 hidden bg-[#252525]/15 backdrop-blur-[1px] md:block"
          />
          <div
            onMouseEnter={cancelClose}
            onMouseLeave={handleScheduleClose}
            className="animate-dropdown-in absolute left-0 right-0 top-full z-50 hidden border-b border-t border-[#E5D8BA] bg-[#FFFFFF] shadow-xl md:block"
          >
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {/* ALL CALCULATORS MEGA MENU */}
            {openDropdown === "calculators" && (
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-[#EFE5CE] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-[#E5D8BA] bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-extrabold uppercase text-[#252525]">
                      All Tools
                    </span>
                    <span className="text-sm font-bold text-[#3A3A3A]">
                      Browse all {searchableItems.length} working calculators by category
                    </span>
                  </div>
                  <Link
                    href="/calculators/"
                    onClick={closeAll}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309] hover:underline"
                  >
                    Open full directory
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">
                  {populatedGroups.map((group) => (
                    <div key={group.slug}>
                      <Link
                        href={`/${group.slug}/`}
                        onClick={closeAll}
                        className="mb-2.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#252525] hover:text-[#B45309]"
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#E5D8BA] ${
                            group.accent === "pink"
                              ? "bg-[#F5B82E] text-[#252525]"
                              : "bg-[#FEF3C7] text-[#252525]"
                          }`}
                        >
                          <CalculatorIcon name={group.icon} className="h-3.5 w-3.5" />
                        </span>
                        <span className="truncate">{group.shortName}</span>
                      </Link>
                      <ul className="space-y-1">
                        {group.calculators.map((calc) => (
                          <li key={calc.id}>
                            <Link
                              href={`/${calc.category}/${calc.slug}/`}
                              onClick={closeAll}
                              className="block rounded-md px-2 py-1 text-xs font-semibold text-[#3A3A3A] transition-colors hover:bg-[#FEF9E7] hover:text-[#252525]"
                            >
                              {calc.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CATEGORIES DROPDOWN */}
            {openDropdown === "categories" && (
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-[#EFE5CE] pb-3">
                  <span className="text-sm font-extrabold text-[#252525]">
                    All 10 Calculator Categories
                  </span>
                  <Link
                    href="/sitemap/"
                    onClick={closeAll}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309] hover:underline"
                  >
                    HTML Sitemap
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
                  {categoryGroups.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/${cat.slug}/`}
                      onClick={closeAll}
                      className="flex items-start gap-2.5 rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] p-3 transition-colors hover:bg-[#FEF9E7]"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#EFE5CE] ${
                          cat.accent === "pink"
                            ? "bg-[#F5B82E] text-[#252525]"
                            : "bg-[#FEF3C7] text-[#252525]"
                        }`}
                      >
                        <CalculatorIcon name={cat.icon} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-[#252525]">
                          {cat.shortName}
                        </div>
                        <div className="text-[11px] font-semibold text-[#777777]">
                          {cat.calculators.length > 0
                            ? `${cat.calculators.length} tools`
                            : "Guides hub"}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* GUIDES DROPDOWN */}
            {openDropdown === "guides" && (
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-[#EFE5CE] pb-3">
                  <span className="text-sm font-extrabold text-[#252525]">
                    Educational Guides & Formula Tutorials ({guideItems.length})
                  </span>
                  <Link
                    href="/guides/"
                    onClick={closeAll}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309] hover:underline"
                  >
                    View all guides
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                  {guideItems.slice(0, 12).map((g) => (
                    <Link
                      key={g.slug}
                      href={`/guides/${g.slug}/`}
                      onClick={closeAll}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#EFE5CE] bg-[#FFF9EC] px-3 py-2 text-xs font-bold text-[#252525] transition-colors hover:border-[#E5D8BA] hover:bg-[#FEF9E7]"
                    >
                      <span className="truncate">{g.title}</span>
                      <span className="shrink-0 text-[10px] uppercase text-[#B45309]">
                        {g.readTime}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* ABOUT DROPDOWN */}
            {openDropdown === "about" && (
              <div className="grid gap-3 md:grid-cols-3">
                {ABOUT_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className="rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] p-3.5 transition-all hover:-translate-y-0.5 hover:bg-[#FEF9E7] hover:shadow-sm"
                  >
                    <div className="text-sm font-extrabold text-[#252525]">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-xs text-[#666666]">
                      {item.desc}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
        </>
      )}

      {/* Expandable search bar — Floating Overlay */}
      {searchOpen && (
        <div className="animate-dropdown-in absolute left-0 right-0 top-full z-50 border-b border-t border-[#E5D8BA] bg-[#FEF3C7] px-4 py-3 shadow-lg sm:px-6">
          <div className="mx-auto max-w-2xl">
            <GlobalSearch
              items={searchableItems}
              autoFocus
              compact
              onSelect={() => setSearchOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Mobile navigation drawer with expandable sections */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[80vh] overflow-y-auto border-t border-[#E5D8BA] bg-[#FFF9EC] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            <li>
              <Link
                href="/"
                onClick={closeAll}
                className="block rounded-xl border border-[#EFE5CE] bg-white px-4 py-3 text-sm font-bold text-[#252525] shadow-xs"
              >
                Home
              </Link>
            </li>

            {/* Calculators accordion */}
            <li className="rounded-xl border border-[#EFE5CE] bg-white shadow-xs">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((s) => (s === "calculators" ? null : "calculators"))
                }
                className="flex w-full items-center justify-between px-4 py-3 text-sm font-bold text-[#252525]"
              >
                <span>All Calculators ({searchableItems.length})</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSection === "calculators" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "calculators" && (
                <div className="space-y-3 border-t border-[#EFE5CE] px-4 py-3">
                  {populatedGroups.map((g) => (
                    <div key={g.slug}>
                      <Link
                        href={`/${g.slug}/`}
                        onClick={closeAll}
                        className="text-xs font-extrabold uppercase text-[#B45309]"
                      >
                        {g.name}
                      </Link>
                      <ul className="mt-1 space-y-1 pl-2">
                        {g.calculators.map((c) => (
                          <li key={c.id}>
                            <Link
                              href={`/${c.category}/${c.slug}/`}
                              onClick={closeAll}
                              className="block py-1 text-xs font-semibold text-[#3A3A3A]"
                            >
                              {c.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </li>

            {/* Categories accordion */}
            <li className="rounded-xl border border-[#EFE5CE] bg-white shadow-xs">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((s) => (s === "categories" ? null : "categories"))
                }
                className="flex w-full items-center justify-between px-4 py-3 text-sm font-bold text-[#252525]"
              >
                <span>Categories ({categoryGroups.length})</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSection === "categories" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "categories" && (
                <ul className="grid grid-cols-2 gap-2 border-t border-[#EFE5CE] px-4 py-3">
                  {categoryGroups.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/${cat.slug}/`}
                        onClick={closeAll}
                        className="block rounded-lg border border-[#EFE5CE] bg-[#FFF9EC] px-2.5 py-2 text-xs font-bold text-[#252525]"
                      >
                        {cat.shortName}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {/* Guides accordion */}
            <li className="rounded-xl border border-[#EFE5CE] bg-white shadow-xs">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((s) => (s === "guides" ? null : "guides"))
                }
                className="flex w-full items-center justify-between px-4 py-3 text-sm font-bold text-[#252525]"
              >
                <span>Guides ({guideItems.length})</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSection === "guides" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "guides" && (
                <ul className="space-y-1 border-t border-[#EFE5CE] px-4 py-3">
                  {guideItems.slice(0, 10).map((g) => (
                    <li key={g.slug}>
                      <Link
                        href={`/guides/${g.slug}/`}
                        onClick={closeAll}
                        className="block py-1 text-xs font-semibold text-[#3A3A3A]"
                      >
                        {g.title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/guides/"
                      onClick={closeAll}
                      className="block pt-1 text-xs font-extrabold text-[#B45309]"
                    >
                      View all guides →
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <Link
                href="/about/"
                onClick={closeAll}
                className="block rounded-xl border border-[#EFE5CE] bg-white px-4 py-3 text-sm font-bold text-[#252525] shadow-xs"
              >
                About
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

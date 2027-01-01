"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { CalculatorIcon } from "./CalculatorIcon";
import { getCategoryName } from "@/lib/categories";
import type { CategorySlug } from "@/lib/types";

export interface SearchableCalc {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  description: string;
  icon: string;
  keywords: string[];
  popular?: boolean;
}

export function GlobalSearch({
  items,
  placeholder = "Search calculators (e.g., percentage, EMI, BMI, loan)...",
  autoFocus = false,
  compact = false,
  onSelect,
}: {
  items: SearchableCalc[];
  placeholder?: string;
  autoFocus?: boolean;
  compact?: boolean;
  onSelect?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.filter((i) => i.popular).slice(0, 6);
    return items
      .filter((item) => {
        const hay = [
          item.name,
          item.description,
          getCategoryName(item.category),
          item.category,
          ...item.keywords,
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 8);
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function navigateTo(item: SearchableCalc) {
    setOpen(false);
    setQuery("");
    onSelect?.();
    router.push(`/${item.category}/${item.slug}/`);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === "Enter" && open && results[activeIndex]) {
      e.preventDefault();
      navigateTo(results[activeIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="flex w-full items-stretch gap-2">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#252525]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            autoFocus={autoFocus}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            aria-label="Search calculators"
            aria-autocomplete="list"
            aria-expanded={open}
            role="combobox"
            aria-controls="calc-search-results"
            className={`w-full rounded-xl border border-[#EFE5CE] bg-white pl-11 pr-9 text-[#252525] placeholder:text-[#999999] shadow-sm focus:outline-none focus:ring-4 focus:ring-[#F5B82E]/35 ${
              compact ? "py-2.5 text-sm font-medium" : "py-3.5 text-base font-medium"
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#252525] hover:bg-[#E2E8F0]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {!compact && (
          <button
            type="button"
            onClick={() => {
              if (results[0]) navigateTo(results[0]);
              else setOpen(true);
            }}
            className="retro-btn retro-btn-pink shrink-0 px-5 text-sm sm:px-6 sm:text-base"
          >
            Search
          </button>
        )}
      </div>

      {open && (
        <div
          id="calc-search-results"
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-xl border border-[#EFE5CE] bg-white shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-[#EFE5CE] bg-[#FFF9EC] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#3A3A3A]">
            <span>{query.trim() ? `Results (${results.length})` : "Popular Calculators"}</span>
            <span className="hidden sm:inline text-[#777777]">↑↓ Navigate • Enter Open</span>
          </div>
          {results.length === 0 ? (
            <div className="p-5 text-center text-sm text-[#3A3A3A]">
              No calculators matched <strong>&ldquo;{query}&rdquo;</strong>. Try terms like{" "}
              <em>percentage, loan, BMI, age,</em> or <em>length</em>.
            </div>
          ) : (
            <ul className="max-h-80 overflow-y-auto divide-y divide-[#EFE5CE]">
              {results.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigateTo(item)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                        isActive ? "bg-[#FEF9E7]" : "bg-white hover:bg-[#FFF9EC]"
                      }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#EFE5CE] bg-[#FEF3C7] text-[#252525]">
                        <CalculatorIcon name={item.icon} className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="truncate font-bold text-[#252525]">
                            {item.name}
                          </span>
                          <span className="hidden shrink-0 rounded-md border border-[#EFE5CE] bg-[#FFF9EC] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#3A3A3A] sm:inline">
                            {getCategoryName(item.category).replace(" Calculators", "")}
                          </span>
                        </span>
                        <span className="block truncate text-xs text-[#666666]">
                          {item.description}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#252525]" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

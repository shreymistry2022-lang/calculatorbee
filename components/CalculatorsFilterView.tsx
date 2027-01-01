"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CalculatorIcon } from "./CalculatorIcon";
import { CATEGORIES, getCategoryName } from "@/lib/categories";
import type { CalculatorDefinition } from "@/lib/types";

export function CalculatorsFilterView({
  calculators,
}: {
  calculators: CalculatorDefinition[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const activeCategories = useMemo(() => {
    const used = new Set(calculators.map((c) => c.category));
    return CATEGORIES.filter((cat) => used.has(cat.slug));
  }, [calculators]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return calculators.filter((c) => {
      if (selectedCategory !== "all" && c.category !== selectedCategory) return false;
      if (!q) return true;
      return [c.name, c.description, ...c.keywords].join(" ").toLowerCase().includes(q);
    });
  }, [calculators, selectedCategory, query]);

  return (
    <div className="space-y-6">
      <div className="retro-panel flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter calculators by name or keyword..."
            aria-label="Filter calculators"
            className="retro-input flex-1 text-sm"
          />
          <span className="shrink-0 rounded-lg border border-[#EFE5CE] bg-[#252525] px-3 py-2 text-xs font-extrabold text-[#F5B82E]">
            {filtered.length} tool{filtered.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`retro-btn px-3.5 py-1.5 text-xs ${
              selectedCategory === "all" ? "retro-btn-yellow" : "retro-btn-white"
            }`}
          >
            All ({calculators.length})
          </button>
          {activeCategories.map((cat) => {
            const count = calculators.filter((c) => c.category === cat.slug).length;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`retro-btn px-3.5 py-1.5 text-xs ${
                  selectedCategory === cat.slug ? "retro-btn-pink" : "retro-btn-white"
                }`}
              >
                {cat.shortName} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="retro-panel p-10 text-center">
          <p className="text-base font-bold text-[#252525]">
            No calculators matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
            className="retro-btn retro-btn-yellow mt-4 px-4 py-2 text-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((calc) => (
            <Link
              key={calc.id}
              href={`/${calc.category}/${calc.slug}/`}
              className="retro-card retro-card-hover flex items-start gap-3.5 p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EFE5CE] bg-[#FEF3C7] text-[#252525]">
                <CalculatorIcon name={calc.icon} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309]">
                  {getCategoryName(calc.category).replace(" Calculators", "")}
                </span>
                <h2 className="text-base font-extrabold text-[#252525]">{calc.name}</h2>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#666666]">
                  {calc.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

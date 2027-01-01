import type { CalculatorDefinition, CategorySlug } from "../types";
import { MATH_CALCULATORS } from "./math";
import { DATE_TIME_CALCULATORS } from "./date-time";
import { FINANCIAL_CALCULATORS } from "./financial";
import { HEALTH_CALCULATORS } from "./health";
import { CONVERSION_CALCULATORS } from "./conversion";
import { EVERYDAY_CALCULATORS } from "./everyday";
import { PHASE2_CALCULATORS } from "./phase2";

export const ALL_CALCULATORS: CalculatorDefinition[] = [
  ...MATH_CALCULATORS,
  ...DATE_TIME_CALCULATORS,
  ...FINANCIAL_CALCULATORS,
  ...HEALTH_CALCULATORS,
  ...CONVERSION_CALCULATORS,
  ...EVERYDAY_CALCULATORS,
  ...PHASE2_CALCULATORS,
];

export function getCalculatorById(id: string): CalculatorDefinition | undefined {
  return ALL_CALCULATORS.find((c) => c.id === id);
}

export function getCalculatorByRoute(
  category: string,
  slug: string
): CalculatorDefinition | undefined {
  return ALL_CALCULATORS.find((c) => c.category === category && c.slug === slug);
}

export function getCalculatorsByCategory(category: CategorySlug): CalculatorDefinition[] {
  return ALL_CALCULATORS.filter((c) => c.category === category);
}

export function getPopularCalculators(): CalculatorDefinition[] {
  return ALL_CALCULATORS.filter((c) => c.popular);
}

export function getRecentCalculators(): CalculatorDefinition[] {
  return ALL_CALCULATORS.filter((c) => c.recent);
}

export function getRelatedCalculators(ids: string[]): CalculatorDefinition[] {
  return ids
    .map((id) => getCalculatorById(id))
    .filter((c): c is CalculatorDefinition => Boolean(c));
}

export function getCalculatorUrl(calc: CalculatorDefinition): string {
  return `/${calc.category}/${calc.slug}/`;
}

export function searchCalculators(query: string): CalculatorDefinition[] {
  const q = query.trim().toLowerCase();
  if (!q) return getPopularCalculators();
  return ALL_CALCULATORS.filter((calc) => {
    const haystack = [
      calc.name,
      calc.description,
      calc.category,
      ...calc.keywords,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

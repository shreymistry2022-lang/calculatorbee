import type { CategoryDefinition, CategorySlug } from "./types";

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: "financial",
    name: "Financial Calculators",
    shortName: "Financial",
    description:
      "Plan loans, EMIs, compound interest, savings growth, and take-home salary estimates.",
    longDescription:
      "Explore practical financial calculators designed to help you estimate monthly loan payments, compare simple and compound interest, plan savings goals, and understand salary conversions. Every tool explains its formula, compounding assumptions, and rounding clearly.",
    icon: "Landmark",
    seoTitle: "Financial Calculators – Loan, EMI, Interest & Savings Tools",
    metaDescription:
      "Free online financial calculators for loans, EMI, simple interest, compound interest, savings growth, and salary estimates with clear formulas and examples.",
    accent: "yellow",
  },
  {
    slug: "math",
    name: "Math Calculators",
    shortName: "Math",
    description:
      "Solve percentages, averages, ratios, fractions, discounts, and scientific equations fast.",
    longDescription:
      "Fast, reliable math calculators for students, professionals, and everyday problem solving. Compute percentages, percentage increases and decreases, arithmetic means, ratios, fraction operations, sale discounts, and scientific expressions with step-by-step breakdowns.",
    icon: "Calculator",
    seoTitle: "Math Calculators – Percentage, Average, Ratio & Fraction Tools",
    metaDescription:
      "Use free online math calculators for percentages, averages, ratios, fractions, discounts, and scientific math. Includes worked examples and step-by-step logic.",
    accent: "pink",
  },
  {
    slug: "health",
    name: "Health & Fitness Calculators",
    shortName: "Health & Fitness",
    description:
      "Estimate BMI, BMR, daily calorie needs, and healthy reference weight ranges.",
    longDescription:
      "Evidence-based estimation tools to help you understand body mass index, basal metabolic rate, estimated daily energy expenditure, and reference weight ranges. Results are informational estimates only and do not replace professional medical advice.",
    icon: "HeartPulse",
    seoTitle: "Health & Fitness Calculators – BMI, BMR, Calorie & Weight Tools",
    metaDescription:
      "Free health and fitness calculators including BMI, BMR, daily calorie needs, and ideal weight estimators with transparent formulas and health disclaimers.",
    accent: "pink",
  },
  {
    slug: "date-time",
    name: "Date & Time Calculators",
    shortName: "Date & Time",
    description:
      "Calculate exact age, days between dates, date differences, and time durations.",
    longDescription:
      "Accurately measure calendar intervals, exact age in years, months, and days, total days between two dates, and elapsed hours and minutes between timestamps without manual calendar counting.",
    icon: "CalendarClock",
    seoTitle: "Date & Time Calculators – Age, Date Difference & Duration Tools",
    metaDescription:
      "Calculate your exact age, days between dates, date differences, and time durations accurately with our free online date and time calculators.",
    accent: "yellow",
  },
  {
    slug: "conversion",
    name: "Unit Conversion Calculators",
    shortName: "Conversions",
    description:
      "Convert length, weight, temperature, and speed accurately between metric and imperial.",
    longDescription:
      "Clean, instant unit converters using exact standard conversion factors. Switch between metric and imperial units for length, weight, temperature, and speed, complete with visible conversion formulas and examples.",
    icon: "ArrowLeftRight",
    seoTitle: "Unit Conversion Calculators – Length, Weight, Temp & Speed",
    metaDescription:
      "Free metric and imperial unit converters for length, weight, temperature, and speed. Instant calculations with transparent conversion formulas.",
    accent: "yellow",
  },
  {
    slug: "everyday",
    name: "Everyday Calculators",
    shortName: "Everyday",
    description:
      "Split restaurant tips, estimate trip fuel costs, calculate GPA, and check course grades.",
    longDescription:
      "Practical everyday calculators for road trips, dining out, and school planning. Quickly estimate fuel costs, split bills and tips fairly, compute cumulative GPA, and figure out weighted course grades.",
    icon: "Sparkles",
    seoTitle: "Everyday Calculators – Fuel Cost, Tip, GPA & Grade Tools",
    metaDescription:
      "Free everyday calculators for road trip fuel cost, restaurant tips, GPA calculation, and final grade planning with clear formulas and examples.",
    accent: "pink",
  },
  {
    slug: "construction",
    name: "Construction Calculators",
    shortName: "Construction",
    description:
      "Guides and upcoming estimation tools for concrete volume, paint, tile, and flooring.",
    longDescription:
      "Our construction estimation hub is expanding with practical tools for concrete volume, paint coverage, tile layouts, and flooring areas. While dedicated Phase 2 calculators are in development, explore our comprehensive estimation guides and unit converters below.",
    icon: "Hammer",
    seoTitle: "Construction Calculators & Estimation Guides",
    metaDescription:
      "Explore construction estimation guides for concrete volume, paint coverage, and flooring area, plus length and conversion calculators.",
    accent: "yellow",
  },
  {
    slug: "engineering",
    name: "Engineering Calculators",
    shortName: "Engineering",
    description:
      "Upcoming electrical and mechanical calculation tools paired with scientific math utilities.",
    longDescription:
      "Our engineering hub is preparing dedicated tools for Ohm's Law, voltage drop, electrical power, and density. Right now, you can use our Scientific Calculator and unit converters to handle core engineering computations.",
    icon: "Cpu",
    seoTitle: "Engineering Calculators & Scientific Math Tools",
    metaDescription:
      "Practical engineering math utilities and upcoming Ohm's Law, voltage drop, and power calculators. Use our scientific calculator and converters today.",
    accent: "pink",
  },
  {
    slug: "education",
    name: "Education Calculators",
    shortName: "Education",
    description:
      "Academic helpers for GPA, weighted grades, exam percentages, and averages.",
    longDescription:
      "Track academic progress with transparent grade and percentage tools. Use our GPA, Grade, Percentage, and Average calculators to understand how assignments, credits, and exam weights affect your results.",
    icon: "GraduationCap",
    seoTitle: "Education Calculators – GPA, Grade & Exam Score Tools",
    metaDescription:
      "Free education calculators for GPA, weighted grades, exam scores, and averages. Understand how academic scoring formulas work.",
    accent: "yellow",
  },
  {
    slug: "business",
    name: "Business Calculators",
    shortName: "Business",
    description:
      "Practical tools for discounts, percentage change, interest, and salary planning.",
    longDescription:
      "Support everyday business decisions with accurate percentage change, discount, interest, and salary calculators. Clear breakdowns make it easy to verify margins, markdowns, and annualized compensation.",
    icon: "Briefcase",
    seoTitle: "Business Calculators – Discounts, Margins & Salary Tools",
    metaDescription:
      "Free business calculators for discounts, percentage increase and decrease, interest, and salary conversions with step-by-step explanations.",
    accent: "pink",
  },
];

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCategoryName(slug: CategorySlug): string {
  return getCategoryBySlug(slug)?.name || slug;
}

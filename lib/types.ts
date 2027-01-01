export type CategorySlug =
  | "financial"
  | "math"
  | "health"
  | "date-time"
  | "conversion"
  | "construction"
  | "engineering"
  | "everyday"
  | "education"
  | "business";

export interface CategoryDefinition {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  icon: string;
  seoTitle: string;
  metaDescription: string;
  accent: "yellow" | "pink";
}

export type FieldType = "number" | "date" | "select" | "text" | "textarea";

export interface SelectOption {
  label: string;
  value: string;
}

export interface CalculatorField {
  key: string;
  label: string;
  type: FieldType;
  defaultValue: string;
  placeholder?: string;
  unit?: string;
  helperText?: string;
  min?: number;
  max?: number;
  step?: string;
  required?: boolean;
  options?: SelectOption[];
}

export interface CalculatorPreset {
  label: string;
  values: Record<string, string>;
}

export interface ResultMetric {
  label: string;
  value: string;
  highlight?: boolean;
  subtext?: string;
}

export interface CalculationStep {
  title: string;
  expression: string;
  explanation?: string;
}

export interface CalculationResult {
  primaryLabel: string;
  primaryValue: string;
  primaryUnit?: string;
  secondaryMetrics: ResultMetric[];
  steps: CalculationStep[];
  summary: string;
  breakdownBar?: { label: string; value: number; color: "yellow" | "pink" | "charcoal" }[];
  error?: string;
}

export interface VariableDefinition {
  symbol: string;
  name: string;
  description: string;
  unit?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ReferenceItem {
  title: string;
  publisher: string;
  url?: string;
  note?: string;
}

export interface CalculatorEducationalContent {
  introduction: string;
  formula: string;
  formulaNote?: string;
  variables: VariableDefinition[];
  workedExample: {
    question: string;
    steps: string[];
    answer: string;
  };
  realWorldExample: {
    title: string;
    scenario: string;
    outcome: string;
  };
  resultInterpretation: string;
  assumptions: string[];
  limitations: string[];
  howToUse: string[];
  faqs: FAQItem[];
  references: ReferenceItem[];
  disclaimer?: string;
}

export type CalculatorWidgetKind = "standard" | "scientific" | "unit-converter";

export interface CalculatorDefinition {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  description: string;
  icon: string;
  keywords: string[];
  seoTitle: string;
  metaDescription: string;
  popular?: boolean;
  recent?: boolean;
  widgetKind?: CalculatorWidgetKind;
  unitType?: "length" | "weight" | "temperature" | "speed";
  supportsCurrency?: boolean;
  supportsPrecision?: boolean;
  fields: CalculatorField[];
  presets?: CalculatorPreset[];
  education: CalculatorEducationalContent;
  relatedCalculators: string[];
  relatedGuides: string[];
  lastUpdated: string;
  lastReviewed?: string;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  formula?: string;
}

export interface GuideDefinition {
  slug: string;
  title: string;
  category: CategorySlug;
  description: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  readTime: string;
  publishedAt: string;
  lastUpdated: string;
  author: string;
  reviewer?: string;
  intro: string;
  sections: GuideSection[];
  workedExample: {
    title: string;
    steps: string[];
    conclusion: string;
  };
  faqs: FAQItem[];
  relatedCalculators: string[];
  relatedGuides: string[];
  references: ReferenceItem[];
}

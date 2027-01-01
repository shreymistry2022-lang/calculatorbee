import { CalculatorDefinition } from "../types";

export const MATH_CALCULATORS: CalculatorDefinition[] = [
  {
    id: "percentage-calculator",
    name: "Percentage Calculator",
    slug: "percentage-calculator",
    category: "math",
    description: "Find percentages of numbers, what percent one value is of another, and percentage difference.",
    icon: "Percent",
    keywords: ["percentage calculator", "how to calculate percentage", "percent of a number", "percentage difference calculator"],
    seoTitle: "Percentage Calculator – Calculate Percent, Ratios & Differences",
    metaDescription: "Free online percentage calculator to find X% of Y, what percent X is of Y, and percentage difference. Includes formulas, worked examples, and live steps.",
    popular: true,
    supportsPrecision: true,
    fields: [
      {
        key: "mode",
        label: "Calculation mode",
        type: "select",
        defaultValue: "percent-of",
        options: [
          { label: "What is X% of Y?", value: "percent-of" },
          { label: "X is what percent of Y?", value: "what-percent" },
          { label: "Percentage difference between X and Y", value: "percent-difference" },
        ],
      },
      { key: "valueA", label: "Value X", type: "number", defaultValue: "20", step: "any", placeholder: "e.g., 20" },
      { key: "valueB", label: "Value Y", type: "number", defaultValue: "500", step: "any", placeholder: "e.g., 500" },
    ],
    presets: [
      { label: "20% of 500", values: { mode: "percent-of", valueA: "20", valueB: "500" } },
      { label: "15% tip on 80", values: { mode: "percent-of", valueA: "15", valueB: "80" } },
      { label: "45 of 60 as %", values: { mode: "what-percent", valueA: "45", valueB: "60" } },
    ],
    education: {
      introduction:
        "A percentage expresses a value as a fraction out of 100. Whether you are checking an exam score, calculating a restaurant tip, comparing price quotes, or analyzing data growth, percentage calculations turn raw numbers into easy-to-compare proportions. This calculator supports the three most common percentage questions in one place and shows every arithmetic step using your actual inputs.",
      formula: "Result = (P × N) / 100   |   Percentage = (Part / Whole) × 100   |   % Diff = |A − B| / ((|A| + |B|) / 2) × 100",
      formulaNote: "The exact formula depends on which calculation mode you select above.",
      variables: [
        { symbol: "P", name: "Percentage", description: "The percent value being applied (e.g., 20 for 20%).", unit: "%" },
        { symbol: "N", name: "Base Number", description: "The original number you are taking a percentage of." },
        { symbol: "Part", name: "Subset Value", description: "The portion being compared against the whole." },
        { symbol: "Whole", name: "Total Value", description: "The non-zero reference total." },
        { symbol: "A, B", name: "Compared Values", description: "Two values compared symmetrically for percentage difference." },
      ],
      workedExample: {
        question: "What is 20% of 500?",
        steps: [
          "Identify the percentage (P = 20) and the base number (N = 500).",
          "Apply the formula: Result = (20 × 500) / 100.",
          "Multiply the numerator: 20 × 500 = 10,000.",
          "Divide by 100: 10,000 / 100 = 100.",
        ],
        answer: "20% of 500 equals 100.",
      },
      realWorldExample: {
        title: "Checking a Store Sale or Exam Score",
        scenario: "A student scores 45 out of 60 on a quiz and wants to convert that score to a percentage grade.",
        outcome: "Using (45 / 60) × 100 gives 75%, which can be compared directly against syllabus grading thresholds.",
      },
      resultInterpretation:
        "A result above 100% indicates the part is larger than the reference whole. For percentage difference, the value is always non-negative because it measures symmetric distance between two values relative to their average.",
      assumptions: [
        "Percentages are calculated on a standard base-100 scale.",
        "Displayed decimal places follow your chosen rounding setting without altering internal floating-point math.",
      ],
      limitations: [
        "In 'X is what percent of Y?' mode, Y cannot be zero because division by zero is undefined.",
        "Percentage difference is not directional—use Percentage Increase or Decrease when comparing an old value to a new value.",
      ],
      howToUse: [
        "Select the percentage question you want to solve from the mode dropdown.",
        "Enter Value X and Value Y (decimals and negative values are supported where valid).",
        "Review the dark LCD display for the primary answer and supporting metrics.",
        "Click 'Show Calculation Steps' to inspect the exact arithmetic using your numbers.",
      ],
      faqs: [
        {
          question: "How do I calculate a percentage without a calculator?",
          answer: "Find 10% by shifting the decimal point one place left, then scale up or down. For example, 10% of 240 is 24, so 20% is 48 and 5% is 12.",
        },
        {
          question: "What is the difference between percentage change and percentage difference?",
          answer: "Percentage change compares a new value against a specific starting value (directional). Percentage difference compares two values symmetrically against their average.",
        },
        {
          question: "Can a percentage be greater than 100%?",
          answer: "Yes. If a team sells 150 units against a target of 100, they reached 150% of their goal.",
        },
        {
          question: "Why does 20% up then 20% down not return to the start?",
          answer: "The 20% decrease applies to the larger, increased base. Starting at 100, +20% gives 120, and −20% of 120 subtracts 24, leaving 96.",
        },
      ],
      references: [
        { title: "Percentages and Proportions", publisher: "Khan Academy", url: "https://www.khanacademy.org/math/cc-sixth-grade-math/x0267d782:cc-6th-rates-and-percentages" },
        { title: "Percentage Difference & Percent Change", publisher: "NIST Engineering Statistics Handbook" },
      ],
    },
    relatedCalculators: ["percentage-increase-calculator", "percentage-decrease-calculator", "discount-calculator", "ratio-calculator", "average-calculator"],
    relatedGuides: ["how-to-calculate-percentage", "how-to-calculate-percentage-increase"],
    lastUpdated: "2026-12-31",
    lastReviewed: "2026-12-31",
  },
  {
    id: "percentage-increase-calculator",
    name: "Percentage Increase Calculator",
    slug: "percentage-increase-calculator",
    category: "math",
    description: "Measure how much a value grew in percentage terms from an initial amount to a final amount.",
    icon: "TrendingUp",
    keywords: ["percentage increase calculator", "percent growth calculator", "how to calculate percentage increase"],
    seoTitle: "Percentage Increase Calculator – Measure Growth & Change",
    metaDescription: "Calculate percentage increase from any starting value to a final value with step-by-step math, multiplier, and worked real-world examples.",
    popular: false,
    supportsPrecision: true,
    fields: [
      { key: "initialValue", label: "Initial value", type: "number", defaultValue: "200", step: "any" },
      { key: "finalValue", label: "Final value", type: "number", defaultValue: "260", step: "any" },
    ],
    presets: [
      { label: "200 → 260", values: { initialValue: "200", finalValue: "260" } },
      { label: "50 → 75", values: { initialValue: "50", finalValue: "75" } },
    ],
    education: {
      introduction:
        "Percentage increase measures relative growth from an earlier starting value to a new ending value. Unlike a raw difference, expressing growth as a percentage makes it easy to compare changes of very different sizes—such as salary raises, website traffic growth, or inflation rates.",
      formula: "% Increase = ((Final − Initial) / |Initial|) × 100",
      variables: [
        { symbol: "Initial", name: "Starting Value", description: "The original baseline value before the change (must be non-zero)." },
        { symbol: "Final", name: "Ending Value", description: "The new value after the change." },
      ],
      workedExample: {
        question: "What is the percentage increase from 200 to 260?",
        steps: [
          "Subtract the initial value from the final value: 260 − 200 = 60.",
          "Divide the difference by the absolute initial value: 60 / 200 = 0.30.",
          "Multiply by 100 to convert to a percentage: 0.30 × 100 = 30%.",
        ],
        answer: "The value increased by 30%.",
      },
      realWorldExample: {
        title: "Comparing Annual Revenue Growth",
        scenario: "A small shop grew monthly revenue from $12,000 to $15,600.",
        outcome: "The increase is $3,600, which equals a 30% growth rate ((15,600 − 12,000) / 12,000 × 100).",
      },
      resultInterpretation:
        "A positive result means growth; a negative result means the final value actually dropped below the initial value. The multiplier (Final ÷ Initial) tells you what to multiply the start value by to reach the end value.",
      assumptions: ["Relative change is anchored to the absolute magnitude of the initial value."],
      limitations: ["Cannot be calculated when the initial value is zero."],
      howToUse: [
        "Enter the starting (initial) value.",
        "Enter the new (final) value.",
        "Read the percentage increase, net change, and multiplier on the display.",
      ],
      faqs: [
        { question: "What if the final value is smaller than the initial value?", answer: "The calculator outputs a negative percentage, indicating a decrease instead of an increase." },
        { question: "How is percentage increase used for salary raises?", answer: "Enter your current salary as the initial value and the offered salary as the final value to see your exact raise percentage." },
        { question: "Why can't the initial value be zero?", answer: "Dividing by zero is mathematically undefined, so relative growth from 0 cannot be expressed as a finite percentage." },
        { question: "What is a 100% increase?", answer: "A 100% increase doubles the original number (multiplier of 2×)." },
      ],
      references: [
        { title: "Relative Change and Difference", publisher: "NIST Engineering Statistics Handbook" },
      ],
    },
    relatedCalculators: ["percentage-calculator", "percentage-decrease-calculator", "discount-calculator", "compound-interest-calculator"],
    relatedGuides: ["how-to-calculate-percentage-increase", "how-to-calculate-percentage"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "percentage-decrease-calculator",
    name: "Percentage Decrease Calculator",
    slug: "percentage-decrease-calculator",
    category: "math",
    description: "Calculate the percentage drop from an original number down to a lower final number.",
    icon: "TrendingDown",
    keywords: ["percentage decrease calculator", "percent drop calculator", "how to calculate percentage decrease"],
    seoTitle: "Percentage Decrease Calculator – Find Percent Drop Easily",
    metaDescription: "Compute percentage decrease between any starting and ending value. Includes formula explanation, live step breakdown, and practical examples.",
    supportsPrecision: true,
    fields: [
      { key: "initialValue", label: "Initial value", type: "number", defaultValue: "150", step: "any" },
      { key: "finalValue", label: "Final value", type: "number", defaultValue: "120", step: "any" },
    ],
    presets: [
      { label: "150 → 120", values: { initialValue: "150", finalValue: "120" } },
      { label: "80 → 60", values: { initialValue: "80", finalValue: "60" } },
    ],
    education: {
      introduction:
        "Percentage decrease tells you how large a reduction is relative to the starting amount. It is widely used for evaluating price markdowns, cost savings, weight changes, and year-over-year reductions.",
      formula: "% Decrease = ((Initial − Final) / |Initial|) × 100",
      variables: [
        { symbol: "Initial", name: "Original Value", description: "The starting value before the reduction." },
        { symbol: "Final", name: "New Value", description: "The value after the reduction." },
      ],
      workedExample: {
        question: "What is the percentage decrease from 150 to 120?",
        steps: [
          "Find the amount decreased: 150 − 120 = 30.",
          "Divide by the initial value: 30 / 150 = 0.20.",
          "Multiply by 100: 0.20 × 100 = 20%.",
        ],
        answer: "The value decreased by 20%.",
      },
      realWorldExample: {
        title: "Evaluating a Price Drop",
        scenario: "A jacket originally priced at $150 is marked down to $120.",
        outcome: "That represents a 20% decrease ($30 saved), leaving 80% of the original price.",
      },
      resultInterpretation:
        "A positive percentage decrease confirms a drop from the initial value. The remaining share shows what percent of the original value is still left.",
      assumptions: ["Calculated relative to the initial value."],
      limitations: ["Initial value cannot be zero."],
      howToUse: [
        "Enter the original (higher) value in Initial value.",
        "Enter the reduced value in Final value.",
        "Review the percentage drop and remaining share.",
      ],
      faqs: [
        { question: "Can a percentage decrease exceed 100%?", answer: "Only if the final value becomes negative (for example, dropping from 50 to −10 is a 120% decrease)." },
        { question: "Is percentage decrease the same as a discount?", answer: "Yes, for prices, the percentage decrease from original price to sale price is the discount rate." },
        { question: "How do I find the remaining percentage?", answer: "Subtract the percentage decrease from 100%. A 20% decrease leaves 80% of the original amount." },
        { question: "What if the final value is higher than the initial value?", answer: "The calculator displays a negative decrease, meaning the value actually increased." },
      ],
      references: [
        { title: "Percent Change Fundamentals", publisher: "Khan Academy" },
      ],
    },
    relatedCalculators: ["percentage-calculator", "percentage-increase-calculator", "discount-calculator"],
    relatedGuides: ["how-to-calculate-percentage-decrease", "how-to-calculate-percentage"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "average-calculator",
    name: "Average Calculator",
    slug: "average-calculator",
    category: "math",
    description: "Find the arithmetic mean, median, sum, count, min, max, and range of any list of numbers.",
    icon: "Sigma",
    keywords: ["average calculator", "mean calculator", "calculate average of numbers", "median calculator"],
    seoTitle: "Average Calculator – Mean, Median, Sum & Range",
    metaDescription: "Calculate the average (arithmetic mean), median, sum, count, and range for any set of numbers. Fast, free, with step-by-step calculation breakdown.",
    popular: true,
    supportsPrecision: true,
    fields: [
      {
        key: "numbers",
        label: "Enter numbers (comma, space, or line separated)",
        type: "textarea",
        defaultValue: "12, 18, 24, 30, 36",
        placeholder: "e.g., 10, 20, 30, 40",
        helperText: "Supports integers, decimals, and negative numbers.",
      },
    ],
    presets: [
      { label: "Test scores", values: { numbers: "78, 84, 91, 88, 94" } },
      { label: "Monthly bills", values: { numbers: "120, 145, 132, 118, 160" } },
    ],
    education: {
      introduction:
        "The average (arithmetic mean) summarizes a dataset into a single central value by adding every number together and dividing by how many numbers there are. Because extreme outliers can skew the mean, this tool also reports the median, range, minimum, and maximum.",
      formula: "Mean (x̄) = (x₁ + x₂ + … + xₙ) / n",
      variables: [
        { symbol: "xᵢ", name: "Each Value", description: "Individual numeric observation in your list." },
        { symbol: "n", name: "Count", description: "Total number of values entered." },
        { symbol: "x̄", name: "Arithmetic Mean", description: "Sum divided by count." },
      ],
      workedExample: {
        question: "What is the average of 12, 18, 24, 30, and 36?",
        steps: [
          "Add all values: 12 + 18 + 24 + 30 + 36 = 120.",
          "Count how many numbers there are: n = 5.",
          "Divide the sum by the count: 120 / 5 = 24.",
        ],
        answer: "The arithmetic mean is 24.",
      },
      realWorldExample: {
        title: "Tracking Quiz Scores",
        scenario: "A student earns 78, 84, 91, 88, and 94 across five quizzes.",
        outcome: "The mean is 87.0, while the median (middle score) is 88.",
      },
      resultInterpretation:
        "When the mean and median are close, the data is fairly balanced. A large gap usually means one or more unusually high or low outliers are pulling the average.",
      assumptions: ["Every entered number carries equal weight."],
      limitations: ["Not a weighted average—use our GPA or Grade calculator when items have different weights."],
      howToUse: [
        "Paste or type numbers separated by commas, spaces, semicolons, or new lines.",
        "View the mean, median, sum, count, and range immediately.",
        "Expand calculation steps to verify the sum and division.",
      ],
      faqs: [
        { question: "What is the difference between mean and median?", answer: "The mean is the mathematical average (sum divided by count). The median is the exact middle value when sorted in order." },
        { question: "Does the calculator accept negative numbers?", answer: "Yes, negative values and decimals are fully supported." },
        { question: "How do outliers affect the average?", answer: "A single very large or small number can shift the arithmetic mean significantly while barely affecting the median." },
        { question: "Is there a limit to how many numbers I can paste?", answer: "You can comfortably paste hundreds or thousands of values; everything runs locally in your browser." },
      ],
      references: [
        { title: "Measures of Central Tendency", publisher: "OpenStax Introductory Statistics" },
      ],
    },
    relatedCalculators: ["percentage-calculator", "gpa-calculator", "grade-calculator", "ratio-calculator"],
    relatedGuides: ["how-to-calculate-average"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "ratio-calculator",
    name: "Ratio Calculator",
    slug: "ratio-calculator",
    category: "math",
    description: "Simplify ratios to lowest terms, compute percentage shares, and scale values proportionally.",
    icon: "Scale",
    keywords: ["ratio calculator", "simplify ratio", "ratio scaler", "how to calculate a ratio"],
    seoTitle: "Ratio Calculator – Simplify & Scale Ratios Instantly",
    metaDescription: "Free ratio calculator to simplify A:B ratios to lowest terms, calculate percentage shares, and scale proportions accurately with step-by-step math.",
    supportsPrecision: true,
    fields: [
      { key: "a", label: "Part A", type: "number", defaultValue: "16", step: "any" },
      { key: "b", label: "Part B", type: "number", defaultValue: "24", step: "any" },
      { key: "scaleTo", label: "Scale A to (optional)", type: "number", defaultValue: "40", step: "any", helperText: "Calculates the proportional value of B." },
    ],
    presets: [
      { label: "16 : 24", values: { a: "16", b: "24", scaleTo: "40" } },
      { label: "1920 : 1080", values: { a: "1920", b: "1080", scaleTo: "1280" } },
    ],
    education: {
      introduction:
        "A ratio compares the relative size of two quantities. Simplifying a ratio divides both sides by their greatest common divisor (GCD), making recipes, aspect ratios, blueprints, and financial splits much easier to read.",
      formula: "Simplified Ratio = (A ÷ GCD) : (B ÷ GCD)   |   Scaled B = (New A × B) / A",
      variables: [
        { symbol: "A, B", name: "Ratio Parts", description: "The two quantities being compared." },
        { symbol: "GCD", name: "Greatest Common Divisor", description: "Largest positive integer dividing both whole numbers evenly." },
      ],
      workedExample: {
        question: "Simplify the ratio 16 : 24.",
        steps: [
          "Find the greatest common divisor of 16 and 24: GCD(16, 24) = 8.",
          "Divide both parts by 8: 16 ÷ 8 = 2 and 24 ÷ 8 = 3.",
          "Write in lowest terms: 2 : 3.",
        ],
        answer: "16 : 24 simplifies to 2 : 3 (40% Part A, 60% Part B).",
      },
      realWorldExample: {
        title: "Resizing Video Aspect Ratios",
        scenario: "A video is 1920 × 1080 pixels and needs to be resized to a width of 1280 pixels without stretching.",
        outcome: "The simplified ratio is 16:9, so at width 1280 the matching height is 720 pixels.",
      },
      resultInterpretation:
        "Share percentages show how much of the combined total (A + B) each part represents. A decimal ratio (A ÷ B) expresses how many times larger A is than B.",
      assumptions: ["Whole-number ratios are reduced using Euclid's GCD algorithm."],
      limitations: ["Decimal inputs cannot be reduced via integer GCD and are preserved as entered."],
      howToUse: [
        "Enter Part A and Part B.",
        "Optionally enter a new target for A to compute the scaled value of B.",
        "Read the simplified ratio, share bar, and step breakdown.",
      ],
      faqs: [
        { question: "What does a 2:3 ratio mean?", answer: "For every 2 units of the first quantity, there are 3 units of the second—5 total parts (40% and 60%)." },
        { question: "Can ratios compare decimals?", answer: "Yes, though exact GCD simplification applies to whole numbers." },
        { question: "How do I find an aspect ratio?", answer: "Enter width as Part A and height as Part B (e.g., 1920 and 1080 gives 16:9)." },
        { question: "What is the difference between a ratio and a fraction?", answer: "A ratio compares part-to-part (2:3), whereas a fraction compares part-to-whole (2/5)." },
      ],
      references: [
        { title: "Ratios and Proportional Relationships", publisher: "Khan Academy" },
      ],
    },
    relatedCalculators: ["fraction-calculator", "percentage-calculator", "average-calculator"],
    relatedGuides: ["how-to-calculate-ratio"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "fraction-calculator",
    name: "Fraction Calculator",
    slug: "fraction-calculator",
    category: "math",
    description: "Add, subtract, multiply, and divide fractions with simplified results, decimals, and mixed numbers.",
    icon: "Divide",
    keywords: ["fraction calculator", "add fractions", "simplify fractions", "fraction to decimal"],
    seoTitle: "Fraction Calculator – Add, Subtract, Multiply & Divide",
    metaDescription: "Free fraction calculator that adds, subtracts, multiplies, and divides fractions, simplifies results automatically, and converts to decimals and mixed numbers.",
    supportsPrecision: true,
    fields: [
      { key: "num1", label: "First numerator", type: "number", defaultValue: "3", step: "1" },
      { key: "den1", label: "First denominator", type: "number", defaultValue: "4", step: "1" },
      {
        key: "operation",
        label: "Operation",
        type: "select",
        defaultValue: "add",
        options: [
          { label: "Add (+)", value: "add" },
          { label: "Subtract (−)", value: "subtract" },
          { label: "Multiply (×)", value: "multiply" },
          { label: "Divide (÷)", value: "divide" },
        ],
      },
      { key: "num2", label: "Second numerator", type: "number", defaultValue: "1", step: "1" },
      { key: "den2", label: "Second denominator", type: "number", defaultValue: "2", step: "1" },
    ],
    presets: [
      { label: "3/4 + 1/2", values: { num1: "3", den1: "4", operation: "add", num2: "1", den2: "2" } },
      { label: "5/6 − 1/3", values: { num1: "5", den1: "6", operation: "subtract", num2: "1", den2: "3" } },
      { label: "2/3 × 3/5", values: { num1: "2", den1: "3", operation: "multiply", num2: "3", den2: "5" } },
    ],
    education: {
      introduction:
        "Working with fractions requires finding common denominators for addition and subtraction, or multiplying across for multiplication and reciprocals for division. This calculator handles all four operations and reduces the result to lowest terms automatically.",
      formula: "a/b ± c/d = (ad ± bc) / bd   |   (a/b) × (c/d) = ac / bd   |   (a/b) ÷ (c/d) = ad / bc",
      variables: [
        { symbol: "a, c", name: "Numerators", description: "Top integer parts of each fraction." },
        { symbol: "b, d", name: "Denominators", description: "Bottom non-zero integer parts of each fraction." },
      ],
      workedExample: {
        question: "What is 3/4 + 1/2?",
        steps: [
          "Apply the addition formula: (3×2 + 1×4) / (4×2).",
          "Compute numerator and denominator: (6 + 4) / 8 = 10/8.",
          "Divide both by GCD(10, 8) = 2 to get 5/4.",
          "Express as mixed number: 1 1/4 (or decimal 1.25).",
        ],
        answer: "3/4 + 1/2 = 5/4 = 1 1/4 = 1.25.",
      },
      realWorldExample: {
        title: "Combining Recipe Measurements",
        scenario: "A recipe calls for 3/4 cup of flour and another 1/2 cup for dusting.",
        outcome: "You need 5/4 cups total, which is 1 and 1/4 cups.",
      },
      resultInterpretation:
        "An improper fraction has a numerator larger than its denominator. The mixed number and decimal forms make improper fractions easier to visualize in real-world measurements.",
      assumptions: ["Inputs must be integers with non-zero denominators."],
      limitations: ["Dividing by a fraction with numerator 0 is undefined."],
      howToUse: [
        "Enter the numerator and denominator for both fractions.",
        "Select Add, Subtract, Multiply, or Divide.",
        "Review the simplified fraction, mixed number, decimal, and GCD step.",
      ],
      faqs: [
        { question: "How do I simplify a fraction?", answer: "Find the greatest common divisor (GCD) of the numerator and denominator and divide both by it." },
        { question: "What is the rule for dividing fractions?", answer: "Keep the first fraction, change division to multiplication, and flip (take the reciprocal of) the second fraction." },
        { question: "Can I enter negative fractions?", answer: "Yes, place a minus sign in front of the numerator or denominator." },
        { question: "Why are mixed numbers shown?", answer: "Mixed numbers like 1 1/4 are easier to read on measuring cups and rulers than improper fractions like 5/4." },
      ],
      references: [
        { title: "Operations with Fractions", publisher: "Khan Academy" },
      ],
    },
    relatedCalculators: ["ratio-calculator", "percentage-calculator", "scientific-calculator"],
    relatedGuides: ["how-to-calculate-ratio"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "discount-calculator",
    name: "Discount Calculator",
    slug: "discount-calculator",
    category: "math",
    description: "Find final sale prices, total savings, and optional sales tax for any percentage-off deal.",
    icon: "Tag",
    keywords: ["discount calculator", "percentage off calculator", "sale price calculator", "how to calculate a discount"],
    seoTitle: "Discount Calculator – Sale Price, Savings & Tax",
    metaDescription: "Free discount calculator to find final sale price, money saved, and optional sales tax for any percentage off. Supports multiple currencies and live steps.",
    popular: true,
    supportsCurrency: true,
    supportsPrecision: true,
    fields: [
      { key: "originalPrice", label: "Original price", type: "number", defaultValue: "120", min: 0, step: "any" },
      { key: "discountPercent", label: "Discount percentage (%)", type: "number", defaultValue: "25", min: 0, max: 100, step: "any" },
      { key: "taxPercent", label: "Sales tax % (optional)", type: "number", defaultValue: "0", min: 0, step: "any" },
    ],
    presets: [
      { label: "25% off $120", values: { originalPrice: "120", discountPercent: "25", taxPercent: "0" } },
      { label: "40% off $85 + 8% tax", values: { originalPrice: "85", discountPercent: "40", taxPercent: "8" } },
    ],
    education: {
      introduction:
        "A discount calculator quickly reveals both how much you save and what you actually pay at checkout. By optionally including sales tax, it avoids surprises when comparing deals across stores or online retailers.",
      formula: "Savings = Price × (Discount / 100)   |   Final = (Price − Savings) × (1 + Tax / 100)",
      variables: [
        { symbol: "Price", name: "Original Price", description: "Listed price before markdown." },
        { symbol: "Discount", name: "Discount Rate", description: "Percentage off between 0% and 100%." },
        { symbol: "Tax", name: "Sales Tax Rate", description: "Optional tax applied after the discount." },
      ],
      workedExample: {
        question: "What is the final price of a $120 item at 25% off with 0% tax?",
        steps: [
          "Calculate savings: $120 × (25 / 100) = $30.00.",
          "Subtract savings from original price: $120.00 − $30.00 = $90.00.",
        ],
        answer: "You save $30.00 and pay $90.00.",
      },
      realWorldExample: {
        title: "Seasonal Retail Sale",
        scenario: "An $85 pair of shoes is 40% off, and your region charges 8% sales tax.",
        outcome: "The discount saves $34.00, dropping the price to $51.00. Adding 8% tax ($4.08) brings checkout to $55.08.",
      },
      resultInterpretation:
        "The visual bar separates the portion you pay from the discount you save, making big markdowns easy to evaluate at a glance.",
      assumptions: ["Sales tax is applied to the discounted subtotal, which is standard in most jurisdictions."],
      limitations: ["Stacked coupons (e.g., 20% off + extra 10% off) must be applied sequentially, not added to 30%."],
      howToUse: [
        "Choose your preferred currency.",
        "Enter the original price and discount percentage.",
        "Optionally add your local sales tax percentage.",
      ],
      faqs: [
        { question: "Are 20% off plus an extra 10% off equal to 30% off?", answer: "No. The second 10% applies to the reduced 80% price, so the combined discount is 28% off." },
        { question: "Is sales tax applied before or after a store discount?", answer: "In most regions, store discounts lower the taxable price, so tax is calculated on the discounted subtotal." },
        { question: "How can I quickly estimate 20% off mentally?", answer: "Move the decimal one place left (10%) and double it, then subtract from the original price." },
        { question: "What does a 50% discount equal?", answer: "Half off—multiply the original price by 0.5." },
      ],
      references: [
        { title: "Discounts, Markups, and Sales Tax", publisher: "Khan Academy" },
      ],
    },
    relatedCalculators: ["percentage-calculator", "percentage-decrease-calculator", "gst-sales-tax-calculator", "tip-calculator"],
    relatedGuides: ["how-to-calculate-discount"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "scientific-calculator",
    name: "Scientific Calculator",
    slug: "scientific-calculator",
    category: "math",
    description: "Interactive retro keypad calculator with trigonometry, logs, powers, roots, factorials, and memory.",
    icon: "Calculator",
    keywords: ["scientific calculator", "online scientific calculator", "trig calculator", "log calculator"],
    seoTitle: "Scientific Calculator – Free Online Trig, Log & Power Keypad",
    metaDescription: "Use our free online scientific calculator with DEG/RAD trigonometry, logarithms, square roots, powers, constants (π, e), and expression history.",
    popular: false,
    recent: true,
    widgetKind: "scientific",
    fields: [],
    education: {
      introduction:
        "This browser-based scientific calculator handles standard arithmetic alongside scientific functions including sine, cosine, tangent, logarithms, exponents, square roots, and constants like π and e. Switch freely between Degrees (DEG) and Radians (RAD) for trigonometry.",
      formula: "Supports PEMDAS order of operations, sin/cos/tan, ln/log₁₀, x², xʸ, √x, n!, π, e",
      variables: [
        { symbol: "DEG / RAD", name: "Angle Mode", description: "Controls whether trigonometric functions interpret angles in degrees or radians." },
        { symbol: "π", name: "Pi", description: "Ratio of a circle's circumference to its diameter (≈ 3.14159265)." },
        { symbol: "e", name: "Euler's Number", description: "Base of natural logarithms (≈ 2.71828183)." },
      ],
      workedExample: {
        question: "Calculate sin(30°) + √16.",
        steps: [
          "Ensure angle mode is set to DEG.",
          "sin(30°) = 0.5.",
          "√16 = 4.",
          "Add results: 0.5 + 4 = 4.5.",
        ],
        answer: "4.5",
      },
      realWorldExample: {
        title: "Solving Right-Triangle Heights",
        scenario: "Standing 20 m from a tree with an elevation angle of 35°, height = 20 × tan(35°).",
        outcome: "With DEG mode selected, 20 × tan(35) ≈ 14.00 meters.",
      },
      resultInterpretation:
        "Floating-point results are automatically trimmed to clean precision to avoid artifacts like 0.30000000000000004. Previous expressions appear in your session history for quick checking.",
      assumptions: ["Standard operator precedence (parentheses, exponents, multiplication/division, addition/subtraction)."],
      limitations: ["Large factorials above 170! overflow standard double-precision numbers."],
      howToUse: [
        "Click buttons on the keypad or type numbers and operators on your keyboard.",
        "Toggle DEG or RAD before evaluating sin, cos, or tan.",
        "Press = or Enter to compute the result and record it in history.",
      ],
      faqs: [
        { question: "Should I use DEG or RAD mode?", answer: "Use DEG when entering angles in degrees (like 30°, 45°, 90°). Use RAD for calculus, physics, and angles involving π." },
        { question: "What is the difference between log and ln?", answer: "log is base-10 logarithm (log₁₀), while ln is natural logarithm (base e ≈ 2.71828)." },
        { question: "Can I use my computer keyboard?", answer: "Yes, digits, +, -, *, /, parentheses, Enter, Escape, and Backspace all work." },
        { question: "Is my calculation history stored on a server?", answer: "No. Everything executes locally inside your browser session." },
      ],
      references: [
        { title: "Order of Operations & Scientific Notation", publisher: "OpenStax Prealgebra" },
      ],
    },
    relatedCalculators: ["percentage-calculator", "fraction-calculator", "average-calculator", "ratio-calculator", "ohms-law-calculator"],
    relatedGuides: ["how-to-calculate-percentage"],
    lastUpdated: "2026-12-31",
  },
];

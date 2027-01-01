import type { GuideDefinition } from "./types";

export const GUIDES: GuideDefinition[] = [
  {
    slug: "how-to-calculate-percentage",
    title: "How to Calculate a Percentage (With Simple Formulas & Tricks)",
    category: "math",
    description: "Learn the core percentage formulas, mental-math shortcuts, and step-by-step examples for everyday calculations.",
    seoTitle: "How to Calculate a Percentage – Formulas, Examples & Tips",
    metaDescription: "Master how to calculate percentages manually using three simple formulas, worked examples, and quick mental math tricks.",
    keywords: ["how to calculate percentage", "percentage formula", "mental math percentage"],
    readTime: "5 min read",
    publishedAt: "2026-12-01",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "The word 'percent' literally means 'per hundred.' Anytime you convert a fraction, ratio, or decimal into parts out of 100, you are calculating a percentage. Once you understand three core patterns, almost every everyday percentage problem becomes straightforward.",
    sections: [
      {
        heading: "1. Finding X% of a Number",
        paragraphs: [
          "To find a percentage of a value, convert the percentage to a decimal by dividing by 100, then multiply by the base number.",
        ],
        formula: "Result = (P / 100) × N",
      },
      {
        heading: "2. Finding What Percent One Number Is of Another",
        paragraphs: [
          "When you want to express a part relative to a total—such as a quiz score—divide the part by the whole and multiply by 100.",
        ],
        formula: "Percentage = (Part / Whole) × 100",
      },
      {
        heading: "Quick Mental-Math Shortcuts",
        paragraphs: ["You can estimate most tips and discounts in your head by breaking them into 10%, 5%, and 1% chunks:"],
        bullets: [
          "10%: Move the decimal point one place to the left (10% of 240 = 24).",
          "5%: Take half of 10% (5% of 240 = 12).",
          "1%: Move the decimal point two places left (1% of 240 = 2.40).",
          "15%: Add 10% + 5% (24 + 12 = 36).",
        ],
      },
    ],
    workedExample: {
      title: "Calculating a 15% Tip on an $80 Dinner Bill",
      steps: [
        "Find 10% of 80: 8.00.",
        "Find 5% of 80 (half of 10%): 4.00.",
        "Add them together: 8.00 + 4.00 = $12.00.",
      ],
      conclusion: "A 15% tip on $80 is $12.00, making the total $92.00.",
    },
    faqs: [
      { question: "How do I turn a decimal into a percentage?", answer: "Multiply by 100 and add the % sign. For example, 0.375 × 100 = 37.5%." },
      { question: "Can percentages be over 100%?", answer: "Yes, whenever the part being compared is larger than the base reference total." },
    ],
    relatedCalculators: ["percentage-calculator", "discount-calculator", "tip-calculator"],
    relatedGuides: ["how-to-calculate-percentage-increase", "how-to-calculate-percentage-decrease"],
    references: [{ title: "Percentages and Proportions", publisher: "Khan Academy" }],
  },
  {
    slug: "how-to-calculate-percentage-increase",
    title: "How to Calculate Percentage Increase",
    category: "math",
    description: "Step-by-step guide to measuring relative growth accurately for prices, revenue, and salaries.",
    seoTitle: "How to Calculate Percentage Increase – Formula & Examples",
    metaDescription: "Learn the exact formula for percentage increase with worked examples for salary raises, revenue growth, and price changes.",
    keywords: ["how to calculate percentage increase", "percent increase formula"],
    readTime: "4 min read",
    publishedAt: "2026-12-02",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Percentage increase measures how much a number grew relative to where it started. It removes scale differences so you can compare a $5 increase on a $20 item with a $500 increase on a $2,000 service.",
    sections: [
      {
        heading: "The Percentage Increase Formula",
        paragraphs: ["Always subtract the starting value from the ending value, divide by the absolute starting value, and multiply by 100."],
        formula: "% Increase = ((New − Old) / |Old|) × 100",
      },
      {
        heading: "Common Mistake to Avoid",
        paragraphs: [
          "Never divide by the new value when measuring growth from an earlier baseline. Dividing by the new value gives a smaller percentage and misrepresents the true growth rate.",
        ],
      },
    ],
    workedExample: {
      title: "Salary Raise from $50,000 to $56,000",
      steps: [
        "Subtract old from new: $56,000 − $50,000 = $6,000.",
        "Divide by old salary: 6,000 / 50,000 = 0.12.",
        "Multiply by 100: 12% raise.",
      ],
      conclusion: "A $6,000 raise on $50,000 equals a 12% increase.",
    },
    faqs: [
      { question: "What is the multiplier for a 12% increase?", answer: "Multiply the original number by 1.12." },
    ],
    relatedCalculators: ["percentage-increase-calculator", "percentage-calculator", "salary-calculator"],
    relatedGuides: ["how-to-calculate-percentage", "how-to-calculate-percentage-decrease"],
    references: [{ title: "Relative Change", publisher: "NIST Engineering Statistics Handbook" }],
  },
  {
    slug: "how-to-calculate-percentage-decrease",
    title: "How to Calculate Percentage Decrease",
    category: "math",
    description: "Understand how to measure price drops, cost reductions, and declines relative to an original value.",
    seoTitle: "How to Calculate Percentage Decrease – Step-by-Step Guide",
    metaDescription: "Calculate percentage decrease easily using the standard reduction formula, worked examples, and discount tips.",
    keywords: ["how to calculate percentage decrease", "percent drop formula"],
    readTime: "4 min read",
    publishedAt: "2026-12-03",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Percentage decrease quantifies how much a value fell compared to its original baseline. It is the core calculation behind retail sales, cost-cutting reports, and tracking reductions over time.",
    sections: [
      {
        heading: "The Decrease Formula",
        paragraphs: ["Subtract the smaller new value from the original value, divide by the original value, and multiply by 100."],
        formula: "% Decrease = ((Old − New) / |Old|) × 100",
      },
      {
        heading: "Why Up 20% and Down 20% Don't Cancel Out",
        paragraphs: [
          "If a $100 stock rises 20%, it reaches $120. A 20% drop from $120 subtracts $24, leaving $96—not $100. Percentage drops always act on the current base.",
        ],
      },
    ],
    workedExample: {
      title: "Product Markdown from $80 to $60",
      steps: [
        "Calculate the drop: 80 − 60 = 20.",
        "Divide by original price: 20 / 80 = 0.25.",
        "Multiply by 100: 25%.",
      ],
      conclusion: "The item is discounted by 25%.",
    },
    faqs: [
      { question: "Can I find the sale price by multiplying by (1 − rate)?", answer: "Yes! For 25% off, multiply by 0.75 directly." },
    ],
    relatedCalculators: ["percentage-decrease-calculator", "discount-calculator"],
    relatedGuides: ["how-to-calculate-discount", "how-to-calculate-percentage"],
    references: [{ title: "Percent Change", publisher: "Khan Academy" }],
  },
  {
    slug: "how-to-calculate-average",
    title: "How to Calculate an Average (Mean vs. Median)",
    category: "math",
    description: "Learn when to use the arithmetic mean versus the median, and how outliers skew averages.",
    seoTitle: "How to Calculate an Average – Mean, Median & Outliers",
    metaDescription: "Learn how to calculate arithmetic mean and median, when to use each average, and how outliers affect everyday statistics.",
    keywords: ["how to calculate average", "mean vs median"],
    readTime: "4 min read",
    publishedAt: "2026-12-04",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Most people say 'average' to mean the arithmetic mean—the sum of all values divided by how many values exist. However, when a few extreme numbers sit in a dataset, the median often tells a more honest story.",
    sections: [
      {
        heading: "Arithmetic Mean Formula",
        paragraphs: ["Add every value together, then divide by the total count of values."],
        formula: "Mean = (x₁ + x₂ + … + xₙ) / n",
      },
      {
        heading: "When to Use Median Instead",
        paragraphs: [
          "Sort the numbers from lowest to highest and pick the middle value. Real estate prices and household incomes usually report the median so a handful of billionaires do not distort the typical figure.",
        ],
      },
    ],
    workedExample: {
      title: "Outlier Effect on Five Salaries",
      steps: [
        "Dataset: $40k, $45k, $50k, $55k, $210k.",
        "Mean: $400k ÷ 5 = $80k (pulled high by the outlier).",
        "Median: middle value = $50k (reflects typical pay).",
      ],
      conclusion: "Always inspect both mean and median when extreme values may be present.",
    },
    faqs: [
      { question: "What is a weighted average?", answer: "A weighted average assigns greater importance to certain values—just like GPA multiplies grades by course credits." },
    ],
    relatedCalculators: ["average-calculator", "gpa-calculator", "grade-calculator"],
    relatedGuides: ["how-to-calculate-percentage"],
    references: [{ title: "Descriptive Statistics", publisher: "OpenStax Introductory Statistics" }],
  },
  {
    slug: "how-to-calculate-ratio",
    title: "How to Calculate and Simplify a Ratio",
    category: "math",
    description: "Learn how to write, simplify, and scale ratios using the greatest common divisor (GCD).",
    seoTitle: "How to Calculate a Ratio – Simplify & Scale Proportions",
    metaDescription: "Simple guide to calculating ratios, reducing them to lowest terms with GCD, and scaling recipes, screen resolutions, and mixes.",
    keywords: ["how to calculate a ratio", "simplify ratio"],
    readTime: "4 min read",
    publishedAt: "2026-12-05",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "A ratio shows the relative relationship between two or more quantities. From baking ingredients to 16:9 widescreen displays and concrete mixes, knowing how to simplify and scale ratios saves time and prevents errors.",
    sections: [
      {
        heading: "Simplifying with GCD",
        paragraphs: ["Divide both sides of the ratio by the largest whole number that divides each evenly (the greatest common divisor)."],
        formula: "A : B  →  (A ÷ GCD) : (B ÷ GCD)",
      },
    ],
    workedExample: {
      title: "Finding the Aspect Ratio of 1920 × 1080",
      steps: [
        "Find GCD(1920, 1080) = 120.",
        "Divide both by 120: 1920/120 = 16, 1080/120 = 9.",
      ],
      conclusion: "1920 × 1080 simplifies to the standard 16:9 widescreen ratio.",
    },
    faqs: [
      { question: "Does the order of a ratio matter?", answer: "Yes. A 2:1 mix is completely different from a 1:2 mix." },
    ],
    relatedCalculators: ["ratio-calculator", "fraction-calculator"],
    relatedGuides: ["how-to-calculate-percentage"],
    references: [{ title: "Ratios & Rates", publisher: "Khan Academy" }],
  },
  {
    slug: "simple-vs-compound-interest",
    title: "Simple Interest vs. Compound Interest Explained",
    category: "financial",
    description: "See the mathematical difference between linear simple interest and exponential compounding over time.",
    seoTitle: "Simple Interest vs. Compound Interest – Key Differences & Formulas",
    metaDescription: "Compare simple interest and compound interest side by side with clear formulas, a 10-year comparison example, and practical savings tips.",
    keywords: ["simple interest vs compound interest", "how compound interest works"],
    readTime: "6 min read",
    publishedAt: "2026-12-06",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "The difference between simple and compound interest might look modest after one year, but over 10, 20, or 30 years it dramatically reshapes savings balances and loan costs.",
    sections: [
      {
        heading: "Simple Interest (Linear Growth)",
        paragraphs: ["Interest is paid strictly on the initial principal each period."],
        formula: "I = P × r × t",
      },
      {
        heading: "Compound Interest (Exponential Growth)",
        paragraphs: ["Interest earned in each period is added back to the balance, generating its own interest in subsequent periods."],
        formula: "A = P × (1 + r / n)^(n × t)",
      },
    ],
    workedExample: {
      title: "$10,000 at 6% for 10 Years",
      steps: [
        "Simple interest: $10,000 × 0.06 × 10 = $6,000 → $16,000 total.",
        "Annual compound interest: $10,000 × (1.06)¹⁰ = $17,908.48.",
        "Difference created purely by compounding: $1,908.48 extra.",
      ],
      conclusion: "The longer the time horizon, the wider the compounding advantage grows.",
    },
    faqs: [
      { question: "Which type do credit cards use?", answer: "Credit cards typically compound interest daily on unpaid balances." },
    ],
    relatedCalculators: ["simple-interest-calculator", "compound-interest-calculator", "savings-calculator"],
    relatedGuides: ["how-to-calculate-emi"],
    references: [{ title: "Compound Interest Overview", publisher: "Investor.gov (U.S. SEC)" }],
  },
  {
    slug: "how-to-calculate-emi",
    title: "How to Calculate EMI (Equated Monthly Installment)",
    category: "financial",
    description: "Learn how banks calculate fixed monthly loan payments and why early installments are mostly interest.",
    seoTitle: "How to Calculate EMI – Formula, Example & Amortization",
    metaDescription: "Understand the reducing-balance EMI formula used for home, car, and personal loans with a clear step-by-step worked calculation.",
    keywords: ["how to calculate EMI", "EMI formula", "monthly loan payment formula"],
    readTime: "5 min read",
    publishedAt: "2026-12-07",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "When you take out a home, car, or personal loan, lenders usually quote a fixed monthly payment called an EMI (Equated Monthly Installment). Understanding the formula helps you compare tenure options and spot how interest rate changes affect total cost.",
    sections: [
      {
        heading: "The Standard EMI Formula",
        paragraphs: ["Always convert the annual interest rate to a monthly decimal rate and the tenure to total months before applying the formula."],
        formula: "EMI = P × r × (1 + r)ⁿ / ((1 + r)ⁿ − 1)",
      },
      {
        heading: "Why Interest Drops Over Time",
        paragraphs: [
          "Each month, interest is charged only on the remaining unpaid principal. As your balance shrinks, less of your fixed EMI goes to interest and more goes toward paying off the loan principal.",
        ],
      },
    ],
    workedExample: {
      title: "$20,000 Loan at 6% for 3 Years",
      steps: [
        "Monthly rate r = 0.06 / 12 = 0.005.",
        "Payments n = 3 × 12 = 36.",
        "Apply formula: EMI ≈ $608.44/month.",
      ],
      conclusion: "Total repaid is $21,903.80 ($1,903.80 interest).",
    },
    faqs: [
      { question: "Does prepaying principal save interest?", answer: "Yes, reducing principal early lowers interest charged in every remaining month." },
    ],
    relatedCalculators: ["emi-calculator", "loan-calculator"],
    relatedGuides: ["simple-vs-compound-interest"],
    references: [{ title: "Loan Amortization Basics", publisher: "CFPB" }],
  },
  {
    slug: "how-to-calculate-discount",
    title: "How to Calculate a Discount and Sale Price",
    category: "financial",
    description: "Learn how to compute single discounts, stacked coupons, and final prices with sales tax.",
    seoTitle: "How to Calculate a Discount – Sale Price & Stacked Coupons",
    metaDescription: "Calculate discounts, savings, stacked percentage-off coupons, and post-discount sales tax quickly with easy examples.",
    keywords: ["how to calculate a discount", "stacked discount formula"],
    readTime: "4 min read",
    publishedAt: "2026-12-08",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Retail promotions often mix percentage-off deals with extra coupon codes or sales tax. Knowing the exact math lets you compare deals accurately before checking out.",
    sections: [
      {
        heading: "Single Discount Formula",
        paragraphs: ["Multiply the original price by (1 − discount/100) to jump straight to the sale price."],
        formula: "Sale Price = Original × (1 − d / 100)",
      },
      {
        heading: "How Stacked Discounts Work",
        paragraphs: [
          "An extra 10% off a 20% sale does NOT equal 30% off. Multiply the remaining multipliers: 0.80 × 0.90 = 0.72, which equals 28% total off.",
        ],
      },
    ],
    workedExample: {
      title: "$100 Item with 20% Off + Extra 10% Coupon",
      steps: [
        "After 20% off: $100 × 0.80 = $80.",
        "After extra 10% off: $80 × 0.90 = $72.",
      ],
      conclusion: "You save $28 total (28% combined discount, not 30%).",
    },
    faqs: [
      { question: "Does the order of stacked discounts matter?", answer: "No! Multiplication is commutative (0.8 × 0.9 = 0.9 × 0.8 = 0.72)." },
    ],
    relatedCalculators: ["discount-calculator", "percentage-decrease-calculator"],
    relatedGuides: ["how-to-calculate-percentage-decrease"],
    references: [{ title: "Retail Discount Math", publisher: "Khan Academy" }],
  },
  {
    slug: "what-is-bmi",
    title: "What Is BMI and How Is It Calculated?",
    category: "health",
    description: "An objective overview of Body Mass Index, the metric and imperial formulas, WHO categories, and limitations.",
    seoTitle: "What Is BMI and How Is It Calculated? (Metric & Imperial)",
    metaDescription: "Learn what Body Mass Index (BMI) measures, how to calculate it in kg/cm or lb/in, standard WHO categories, and key limitations.",
    keywords: ["what is BMI", "how is BMI calculated", "BMI categories"],
    readTime: "5 min read",
    publishedAt: "2026-12-09",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Body Mass Index (BMI) is a height-to-weight ratio commonly used as a quick adult health screening measure. Because it relies on only two measurements, it is fast and free—though it should never be used as a standalone medical diagnosis.",
    sections: [
      {
        heading: "Metric and Imperial Formulas",
        paragraphs: ["Both formulas produce identical results in kg/m². The imperial version multiplies by 703 to convert pounds and inches into metric units."],
        formula: "BMI = kg / m²   |   BMI = (lb / in²) × 703",
      },
      {
        heading: "Important Limitations",
        paragraphs: [
          "BMI does not measure body fat percentage or where fat is stored. Very muscular individuals may register high BMI scores despite low body fat, while older adults with reduced muscle mass may appear normal.",
        ],
      },
    ],
    workedExample: {
      title: "Adult Weighing 72 kg at 180 cm",
      steps: [
        "Height in meters: 180 / 100 = 1.80 m.",
        "Square height: 1.80² = 3.24 m².",
        "Divide: 72 / 3.24 = 22.2 kg/m².",
      ],
      conclusion: "BMI of 22.2 falls within the normal adult reference category (18.5–24.9).",
    },
    faqs: [
      { question: "Is BMI meant for diagnosis?", answer: "No. Clinicians pair BMI with waist circumference, blood pressure, lab markers, and medical history." },
    ],
    relatedCalculators: ["bmi-calculator", "ideal-weight-calculator"],
    relatedGuides: ["how-to-calculate-bmr", "how-many-calories-do-you-need"],
    references: [
      { title: "BMI Classifications", publisher: "World Health Organization (WHO)" },
      { title: "About Adult BMI", publisher: "CDC" },
    ],
  },
  {
    slug: "how-to-calculate-bmr",
    title: "How to Calculate BMR (Basal Metabolic Rate)",
    category: "health",
    description: "Learn the Mifflin-St Jeor BMR equation and how resting metabolism connects to daily calorie needs.",
    seoTitle: "How to Calculate BMR – Mifflin-St Jeor Equation Explained",
    metaDescription: "Step-by-step guide to calculating your Basal Metabolic Rate (BMR) using the Mifflin-St Jeor equation with a worked example.",
    keywords: ["how to calculate BMR", "Mifflin-St Jeor formula"],
    readTime: "4 min read",
    publishedAt: "2026-12-10",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Even if you stayed in bed all day, your body burns energy keeping your heart beating, lungs breathing, and brain active. That baseline energy requirement is your Basal Metabolic Rate (BMR).",
    sections: [
      {
        heading: "Mifflin-St Jeor Equation",
        paragraphs: ["Nutrition researchers widely use Mifflin-St Jeor because it closely reflects modern adult populations."],
        formula: "BMR = 10W + 6.25H − 5A + s   (s = +5 male, −161 female)",
      },
    ],
    workedExample: {
      title: "30-Year-Old, 65 kg, 165 cm (Female constant)",
      steps: [
        "10 × 65 = 650.",
        "6.25 × 165 = 1,031.25.",
        "−5 × 30 = −150.",
        "650 + 1,031.25 − 150 − 161 = 1,370 kcal/day.",
      ],
      conclusion: "Estimated resting energy need is about 1,370 kcal/day.",
    },
    faqs: [
      { question: "Can building muscle raise BMR?", answer: "Yes, lean muscle tissue burns slightly more energy at rest than fat tissue." },
    ],
    relatedCalculators: ["bmr-calculator", "calorie-calculator"],
    relatedGuides: ["how-many-calories-do-you-need", "what-is-bmi"],
    references: [{ title: "Predictive Equation for Resting Energy Expenditure", publisher: "Mifflin et al., 1990" }],
  },
  {
    slug: "how-many-calories-do-you-need",
    title: "How Many Calories Do You Need? Understanding TDEE",
    category: "health",
    description: "Learn how BMR combines with activity factors to estimate Total Daily Energy Expenditure (TDEE).",
    seoTitle: "How Many Calories Do You Need? – TDEE Guide & Multipliers",
    metaDescription: "Understand Total Daily Energy Expenditure (TDEE), activity multipliers, and how to estimate daily maintenance calories safely.",
    keywords: ["how many calories do you need", "understanding TDEE"],
    readTime: "5 min read",
    publishedAt: "2026-12-11",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Total Daily Energy Expenditure (TDEE) estimates the total calories you burn over an average day—combining resting metabolism (BMR), daily movement, digestion, and structured exercise.",
    sections: [
      {
        heading: "TDEE Activity Multipliers",
        paragraphs: ["Multiply your BMR by the multiplier closest to your weekly routine:"],
        bullets: [
          "1.2 — Sedentary (little or no exercise)",
          "1.375 — Lightly active (1–3 days/week)",
          "1.55 — Moderately active (3–5 days/week)",
          "1.725 — Very active (6–7 days/week)",
          "1.9 — Extra active (physical labor / athlete)",
        ],
      },
    ],
    workedExample: {
      title: "Finding Maintenance Calories",
      steps: [
        "Start with BMR = 1,600 kcal/day.",
        "Lightly active multiplier = 1.375.",
        "TDEE = 1,600 × 1.375 = 2,200 kcal/day.",
      ],
      conclusion: "Around 2,200 kcal/day is a reasonable starting estimate for weight maintenance.",
    },
    faqs: [
      { question: "Should I treat TDEE as exact?", answer: "No—use it as a starting baseline and adjust based on real 2–4 week trends." },
    ],
    relatedCalculators: ["calorie-calculator", "bmr-calculator"],
    relatedGuides: ["how-to-calculate-bmr"],
    references: [{ title: "Energy Balance Guidance", publisher: "USDA Dietary Guidelines" }],
  },
  {
    slug: "how-to-calculate-age",
    title: "How to Calculate Your Exact Age (Including Leap Years)",
    category: "date-time",
    description: "Learn the calendar subtraction method for finding exact years, months, and days without off-by-one errors.",
    seoTitle: "How to Calculate Your Exact Age in Years, Months & Days",
    metaDescription: "Understand how exact age calculation works across unequal month lengths and leap years.",
    keywords: ["how to calculate your age", "exact age calculation"],
    readTime: "3 min read",
    publishedAt: "2026-12-12",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Calculating age in years is simple, but finding exact months and days requires borrowing from the previous calendar month when the current day is earlier than your birth day.",
    sections: [
      {
        heading: "Calendar Borrowing Rule",
        paragraphs: [
          "Subtract years, months, and days separately. If days are negative, borrow the exact length of the preceding calendar month (28, 29, 30, or 31 days) and subtract 1 month.",
        ],
      },
    ],
    workedExample: {
      title: "Born Nov 20, 2000 → As of May 10, 2026",
      steps: [
        "Years: 2026 − 2000 = 26; Months: 5 − 11 = −6; Days: 10 − 20 = −10.",
        "Borrow April (30 days): Days = 20, Months = −7.",
        "Borrow 1 year (12 months): Years = 25, Months = 5.",
      ],
      conclusion: "Exact age is 25 years, 5 months, and 20 days.",
    },
    faqs: [
      { question: "How do leap years affect total days lived?", answer: "Every leap year adds February 29 (+1 day)." },
    ],
    relatedCalculators: ["age-calculator", "date-difference-calculator"],
    relatedGuides: ["how-to-calculate-days-between-dates"],
    references: [{ title: "Gregorian Calendar Rules", publisher: "U.S. Naval Observatory" }],
  },
  {
    slug: "how-to-calculate-days-between-dates",
    title: "How to Calculate Days Between Two Dates",
    category: "date-time",
    description: "Avoid daylight-saving and inclusive/exclusive counting mistakes when measuring calendar intervals.",
    seoTitle: "How to Calculate Days Between Two Dates – Inclusive vs. Exclusive",
    metaDescription: "Learn the difference between inclusive and exclusive day counting and how leap years affect multi-year spans.",
    keywords: ["how to calculate days between two dates", "inclusive day count"],
    readTime: "3 min read",
    publishedAt: "2026-12-13",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "The biggest mistake in day counting is forgetting whether the end date should be included—a difference that shifts the answer by exactly one day.",
    sections: [
      {
        heading: "Exclusive vs. Inclusive Counting",
        paragraphs: [
          "Exclusive counts elapsed gaps (like hotel nights: Monday to Wednesday = 2 nights). Inclusive counts both start and end dates (like a 3-day conference: Monday, Tuesday, Wednesday = 3 days).",
        ],
      },
    ],
    workedExample: {
      title: "Jan 10 to Jan 15",
      steps: ["Exclusive: 15 − 10 = 5 elapsed days.", "Inclusive: 5 + 1 = 6 active days."],
      conclusion: "Decide upfront whether both boundary dates count.",
    },
    faqs: [
      { question: "Why use UTC for date math?", answer: "Local time zones shift by 23 or 25 hours during daylight saving transitions, which can cause rounding errors." },
    ],
    relatedCalculators: ["days-between-dates-calculator", "date-difference-calculator"],
    relatedGuides: ["how-to-calculate-age"],
    references: [{ title: "ISO 8601 Standard", publisher: "ISO" }],
  },
  {
    slug: "how-to-convert-kg-to-pounds",
    title: "How to Convert Kilograms to Pounds",
    category: "conversion",
    description: "Exact conversion factor plus an easy mental-math trick for converting kg to lb instantly.",
    seoTitle: "How to Convert Kilograms to Pounds (kg to lb) – Formula & Tips",
    metaDescription: "Convert kilograms to pounds with the exact 2.20462 factor and a simple mental estimation trick.",
    keywords: ["how to convert kilograms to pounds", "kg to lb formula"],
    readTime: "3 min read",
    publishedAt: "2026-12-14",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Whether tracking gym lifts or checking airline luggage limits, converting kilograms to pounds is one of the most frequent unit conversions worldwide.",
    sections: [
      {
        heading: "Exact Formula",
        paragraphs: ["Since 1 pound equals exactly 0.45359237 kg, multiplying kilograms by 2.20462262 yields pounds."],
        formula: "lb = kg × 2.20462",
      },
    ],
    workedExample: {
      title: "Convert 23 kg (Standard Luggage Limit)",
      steps: ["Mental shortcut: 23 × 2 = 46, add 10% (4.6) → ~50.6 lb.", "Exact: 23 × 2.20462 = 50.71 lb."],
      conclusion: "23 kg equals 50.71 lb.",
    },
    faqs: [
      { question: "How do I convert lb back to kg?", answer: "Multiply pounds by 0.45359237 (or divide by 2.20462)." },
    ],
    relatedCalculators: ["weight-converter", "bmi-calculator"],
    relatedGuides: ["how-to-convert-feet-to-meters"],
    references: [{ title: "SI Mass Units", publisher: "NIST" }],
  },
  {
    slug: "how-to-convert-celsius-to-fahrenheit",
    title: "How to Convert Celsius to Fahrenheit",
    category: "conversion",
    description: "Exact conversion equations and easy weather benchmarks for °C and °F.",
    seoTitle: "How to Convert Celsius to Fahrenheit (°C to °F)",
    metaDescription: "Learn the exact Celsius to Fahrenheit formula, quick mental benchmarks, and reverse °F to °C conversion.",
    keywords: ["how to convert celsius to fahrenheit", "C to F formula"],
    readTime: "3 min read",
    publishedAt: "2026-12-15",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Celsius and Fahrenheit differ in both degree size (9/5 ratio) and zero point (+32 offset). Memorizing a few everyday benchmarks makes reading weather forecasts effortless.",
    sections: [
      {
        heading: "Conversion Formulas",
        paragraphs: ["Use these exact equations whenever precision matters (such as cooking or lab work):"],
        formula: "°F = (°C × 1.8) + 32   |   °C = (°F − 32) / 1.8",
      },
    ],
    workedExample: {
      title: "Convert 20 °C (Room Temperature)",
      steps: ["20 × 1.8 = 36.", "36 + 32 = 68 °F."],
      conclusion: "20 °C equals 68 °F.",
    },
    faqs: [
      { question: "What is the quickest weather estimate?", answer: "Double °C and add 30 (e.g., 20°C → 40 + 30 = 70°F, very close to 68°F)." },
    ],
    relatedCalculators: ["temperature-converter"],
    relatedGuides: ["how-to-convert-feet-to-meters"],
    references: [{ title: "SI Temperature Definitions", publisher: "NIST" }],
  },
  {
    slug: "how-to-convert-feet-to-meters",
    title: "How to Convert Feet to Meters",
    category: "conversion",
    description: "Learn the exact international conversion factor (0.3048) for architecture, travel, and height.",
    seoTitle: "How to Convert Feet to Meters (ft to m) – Exact Formula",
    metaDescription: "Convert feet to meters accurately using the exact 0.3048 m/ft definition, with practical examples.",
    keywords: ["how to convert feet to meters", "ft to m formula"],
    readTime: "3 min read",
    publishedAt: "2026-12-16",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "In 1959, international standards agencies defined 1 foot as exactly 0.3048 meters. That single number covers room measurements, hiking elevation, and aviation altitude.",
    sections: [
      {
        heading: "Exact Formula",
        paragraphs: ["Multiply feet by 0.3048 to obtain meters, or divide meters by 0.3048 to get feet."],
        formula: "Meters = Feet × 0.3048",
      },
    ],
    workedExample: {
      title: "Convert 12 Feet to Meters",
      steps: ["12 × 0.3048 = 3.6576 meters."],
      conclusion: "12 feet equals approximately 3.66 meters.",
    },
    faqs: [
      { question: "How many feet are in 1 meter?", answer: "1 meter equals approximately 3.28084 feet." },
    ],
    relatedCalculators: ["length-converter", "speed-converter"],
    relatedGuides: ["how-to-convert-kg-to-pounds"],
    references: [{ title: "International Yard and Pound Agreement (1959)", publisher: "NIST" }],
  },
  {
    slug: "how-to-calculate-concrete-volume",
    title: "How to Calculate Concrete Volume for Slabs & Footings",
    category: "construction",
    description: "Measure length, width, and thickness accurately in cubic meters or cubic yards, plus waste allowance.",
    seoTitle: "How to Calculate Concrete Volume – Slab Formula & Waste Buffer",
    metaDescription: "Learn how to estimate concrete volume in cubic meters or cubic yards for slabs, patios, and walkways with practical waste allowances.",
    keywords: ["how to calculate concrete volume", "concrete slab formula"],
    readTime: "4 min read",
    publishedAt: "2026-12-17",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Ordering slightly too little concrete can stall an entire pour, while over-ordering wastes money. Converting all dimensions to the same unit first guarantees an accurate volume estimate.",
    sections: [
      {
        heading: "Slab Volume Formula",
        paragraphs: ["Convert length, width, and depth to meters (for m³) or feet (then divide by 27 for cubic yards)."],
        formula: "Volume = Length × Width × Depth   (Add 5–10% waste buffer)",
      },
    ],
    workedExample: {
      title: "4 m × 3 m Patio Slab at 10 cm Thick",
      steps: [
        "Convert depth: 10 cm = 0.10 m.",
        "Volume: 4 × 3 × 0.10 = 1.20 m³.",
        "Add 10% buffer for uneven subgrade: 1.20 × 1.10 = 1.32 m³.",
      ],
      conclusion: "Order approximately 1.35–1.40 m³ of concrete.",
    },
    faqs: [
      { question: "Why add 5–10% extra?", answer: "Uneven ground, form deflection, and pump residue routinely require slightly more material than ideal geometry." },
    ],
    relatedCalculators: ["length-converter", "ratio-calculator"],
    relatedGuides: ["how-to-calculate-paint-requirements", "how-to-calculate-flooring-area"],
    references: [{ title: "Concrete Estimating Fundamentals", publisher: "Standard Construction Practice" }],
  },
  {
    slug: "how-to-calculate-paint-requirements",
    title: "How to Calculate Paint Requirements for Any Room",
    category: "construction",
    description: "Estimate wall area, subtract doors and windows, factor in coats, and convert to liters or gallons.",
    seoTitle: "How to Calculate Paint Requirements – Coverage & Coats Guide",
    metaDescription: "Estimate how much paint you need for walls and ceilings by subtracting openings and dividing by manufacturer coverage rates.",
    keywords: ["how to calculate paint requirements", "paint coverage formula"],
    readTime: "4 min read",
    publishedAt: "2026-12-18",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Most interior wall paints cover roughly 9–11 m² per liter (350–400 ft² per gallon) per coat on smooth primed drywall. Measuring carefully avoids extra trips to the hardware store.",
    sections: [
      {
        heading: "Paint Area Formula",
        paragraphs: ["Compute perimeter × ceiling height, subtract doors and windows, multiply by number of coats, and divide by coverage."],
        formula: "Paint = [(Wall Area − Openings) × Coats] / Coverage Rate",
      },
    ],
    workedExample: {
      title: "4 m × 4 m Room, 2.5 m Ceiling, 2 Coats",
      steps: [
        "Wall area: 16 m perimeter × 2.5 m = 40 m².",
        "Subtract door (~2 m²) and window (~1.5 m²) = 36.5 m².",
        "Two coats: 73 m² ÷ 10 m²/L = 7.3 L.",
      ],
      conclusion: "Buy two 4-liter cans (8 L) or one 10-liter bucket for touch-ups.",
    },
    faqs: [
      { question: "Do textured walls need more paint?", answer: "Yes, porous or heavily textured surfaces can reduce coverage by 15–30%." },
    ],
    relatedCalculators: ["length-converter"],
    relatedGuides: ["how-to-calculate-flooring-area", "how-to-calculate-concrete-volume"],
    references: [{ title: "Paint Coverage Estimation", publisher: "Standard Architectural Coating Guidance" }],
  },
  {
    slug: "how-to-calculate-flooring-area",
    title: "How to Calculate Flooring Area & Waste Allowance",
    category: "construction",
    description: "Measure rectangular or L-shaped rooms, add cutting waste, and estimate box counts.",
    seoTitle: "How to Calculate Flooring Area – Square Meters, Sq Ft & Waste",
    metaDescription: "Learn how to measure flooring area accurately, split irregular rooms into rectangles, and include waste buffers for cuts.",
    keywords: ["how to calculate flooring area", "tile waste factor"],
    readTime: "4 min read",
    publishedAt: "2026-12-19",
    lastUpdated: "2026-12-31",
    author: "Editorial Team",
    intro:
      "Buying exact square footage of tile, laminate, or hardwood almost always falls short because edge cuts create unusable offcuts. Adding a waste buffer ensures every batch shares the same dye lot.",
    sections: [
      {
        heading: "Area + Waste Formula",
        paragraphs: ["Split L-shaped rooms into simple rectangles, sum their areas, and multiply by 1.10 (straight lay) or 1.15 (diagonal pattern)."],
        formula: "Total Needed = (Σ Room Areas) × (1 + Waste%)",
      },
    ],
    workedExample: {
      title: "5 m × 4 m Bedroom with 10% Waste",
      steps: ["Base area: 5 × 4 = 20 m².", "Add 10% waste: 20 × 1.10 = 22 m²."],
      conclusion: "Round up to the nearest full box covering at least 22 m².",
    },
    faqs: [
      { question: "Why keep one extra unopened box?", answer: "Having matching batch planks or tiles makes future repairs invisible." },
    ],
    relatedCalculators: ["length-converter"],
    relatedGuides: ["how-to-calculate-concrete-volume", "how-to-calculate-paint-requirements"],
    references: [{ title: "Flooring Estimation Practice", publisher: "Standard Construction Practice" }],
  },
];

export function getGuideBySlug(slug: string): GuideDefinition | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuidesBySlugs(slugs: string[]): GuideDefinition[] {
  return slugs
    .map((s) => getGuideBySlug(s))
    .filter((g): g is GuideDefinition => Boolean(g));
}

export function getGuidesByCategory(category: string): GuideDefinition[] {
  return GUIDES.filter((g) => g.category === category);
}

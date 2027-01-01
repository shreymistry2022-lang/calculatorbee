import { CalculatorDefinition } from "../types";

export const EVERYDAY_CALCULATORS: CalculatorDefinition[] = [
  {
    id: "fuel-cost-calculator",
    name: "Fuel Cost Calculator",
    slug: "fuel-cost-calculator",
    category: "everyday",
    description: "Estimate road trip fuel consumption, total cost, cost per km/mile, and round-trip budget.",
    icon: "Fuel",
    keywords: ["fuel cost calculator", "trip fuel calculator", "gas cost calculator", "fuel consumption calculator"],
    seoTitle: "Fuel Cost Calculator – Road Trip Gas & Fuel Estimator",
    metaDescription: "Estimate fuel needed and total cost for any road trip using L/100km, km/L, or MPG efficiency modes. Shows round-trip cost and per-km/mile breakdown.",
    popular: true,
    supportsCurrency: true,
    supportsPrecision: true,
    fields: [
      {
        key: "efficiencyMode",
        label: "Efficiency unit",
        type: "select",
        defaultValue: "l-per-100km",
        options: [
          { label: "Liters per 100 km (L/100km)", value: "l-per-100km" },
          { label: "Kilometers per liter (km/L)", value: "km-per-l" },
          { label: "Miles per gallon (MPG)", value: "mpg" },
        ],
      },
      { key: "distance", label: "One-way distance (km or miles)", type: "number", defaultValue: "350", min: 0, step: "any" },
      { key: "efficiency", label: "Fuel efficiency", type: "number", defaultValue: "7.5", min: 0.1, step: "any" },
      { key: "fuelPrice", label: "Fuel price (per liter or gallon)", type: "number", defaultValue: "1.65", min: 0, step: "any" },
    ],
    presets: [
      { label: "350 km @ 7.5 L/100", values: { efficiencyMode: "l-per-100km", distance: "350", efficiency: "7.5", fuelPrice: "1.65" } },
      { label: "250 mi @ 30 MPG", values: { efficiencyMode: "mpg", distance: "250", efficiency: "30", fuelPrice: "3.50" } },
    ],
    education: {
      introduction:
        "Planning a road trip or estimating monthly commute spending starts with knowing how much fuel your vehicle needs for a given distance. This calculator supports European/metric (L/100km), km/L, and US imperial (MPG) efficiency formats.",
      formula: "L/100km: Fuel = (Distance / 100) × Efficiency   |   km/L or MPG: Fuel = Distance / Efficiency   |   Cost = Fuel × Price",
      variables: [
        { symbol: "Distance", name: "Trip Distance", description: "One-way distance in km (metric) or miles (MPG)." },
        { symbol: "Efficiency", name: "Fuel Economy", description: "Vehicle fuel consumption rating." },
        { symbol: "Price", name: "Unit Fuel Price", description: "Price per liter or per gallon in your currency." },
      ],
      workedExample: {
        question: "Estimate fuel cost for a 350 km trip at 7.5 L/100km and $1.65/L.",
        steps: [
          "Fuel needed: (350 / 100) × 7.5 = 26.25 liters.",
          "Total fuel cost: 26.25 × $1.65 = $43.31.",
          "Round-trip estimate: $43.31 × 2 = $86.63.",
        ],
        answer: "One-way fuel cost is $43.31 (26.25 L).",
      },
      realWorldExample: {
        title: "Splitting Road-Trip Gas Costs",
        scenario: "Three friends share a 350 km round-trip drive costing $86.63 in total fuel.",
        outcome: "Dividing evenly sets each passenger's share at roughly $28.88.",
      },
      resultInterpretation:
        "Cost per km/mile makes it easy to compare driving against train, bus, or flight alternatives.",
      assumptions: ["Constant average fuel efficiency throughout the trip."],
      limitations: ["Real-world efficiency varies with highway speed, hills, traffic, AC usage, tire pressure, and cargo weight."],
      howToUse: [
        "Pick your currency and fuel efficiency unit.",
        "Enter one-way distance, fuel economy, and fuel price.",
        "Check one-way fuel required, total cost, and round-trip estimate.",
      ],
      faqs: [
        { question: "Is lower L/100km better or worse?", answer: "Lower L/100km is better—it means fewer liters are burned every 100 km. For MPG and km/L, higher is better." },
        { question: "Should I double the result for a round trip?", answer: "Yes, the calculator automatically displays a round-trip estimate alongside your one-way cost." },
        { question: "Does this include tolls or parking?", answer: "No, it estimates fuel cost only. Add tolls and parking separately for a full travel budget." },
        { question: "How do I estimate my car's real highway MPG?", answer: "Check your trip computer on steady highway driving, or divide distance driven between full fill-ups by fuel added." },
      ],
      references: [
        { title: "Fuel Economy Guide & Efficiency Formulas", publisher: "U.S. Department of Energy (fueleconomy.gov)" },
      ],
    },
    relatedCalculators: ["tip-calculator", "speed-converter", "length-converter", "percentage-calculator"],
    relatedGuides: ["how-to-calculate-percentage"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "tip-calculator",
    name: "Tip Calculator",
    slug: "tip-calculator",
    category: "everyday",
    description: "Calculate restaurant tips, grand totals, and split bills evenly across any group size.",
    icon: "HandCoins",
    keywords: ["tip calculator", "bill splitter", "restaurant tip calculator"],
    seoTitle: "Tip Calculator – Split Bills & Calculate Gratuity Fast",
    metaDescription: "Free tip calculator to figure out gratuity, grand total, and per-person split across multiple currencies. Simple, mobile-friendly, with live steps.",
    supportsCurrency: true,
    supportsPrecision: true,
    fields: [
      { key: "billAmount", label: "Bill amount", type: "number", defaultValue: "84.50", min: 0, step: "any" },
      { key: "tipPercent", label: "Tip percentage (%)", type: "number", defaultValue: "15", min: 0, step: "any" },
      { key: "people", label: "Split between (people)", type: "number", defaultValue: "2", min: 1, step: "1" },
    ],
    presets: [
      { label: "15% tip, split 2", values: { billAmount: "84.50", tipPercent: "15", people: "2" } },
      { label: "18% tip, split 4", values: { billAmount: "160", tipPercent: "18", people: "4" } },
      { label: "20% solo", values: { billAmount: "42", tipPercent: "20", people: "1" } },
    ],
    education: {
      introduction:
        "Whether you are dining solo or splitting a table with friends, a tip calculator removes mental arithmetic mistakes at the end of a meal and shows exactly how much each person owes.",
      formula: "Tip = Bill × (Tip% / 100)   |   Per Person = (Bill + Tip) / People",
      variables: [
        { symbol: "Bill", name: "Bill Subtotal", description: "Restaurant bill amount before tip." },
        { symbol: "Tip%", name: "Tip Percentage", description: "Desired gratuity rate." },
        { symbol: "People", name: "Group Size", description: "Number of people splitting the total equally." },
      ],
      workedExample: {
        question: "Split an $84.50 bill with a 15% tip between 2 people.",
        steps: [
          "Tip amount: $84.50 × 0.15 = $12.68.",
          "Grand total: $84.50 + $12.68 = $97.18.",
          "Per person: $97.18 ÷ 2 = $48.59.",
        ],
        answer: "Each person pays $48.59 ($6.34 tip each).",
      },
      realWorldExample: {
        title: "Group Dinner Split",
        scenario: "Four friends share a $160 meal and leave an 18% tip.",
        outcome: "Tip is $28.80, grand total is $188.80, and each person contributes $47.20.",
      },
      resultInterpretation:
        "The base bill and tip bar visualizes your gratuity relative to the meal total. Standard tipping norms vary widely by country.",
      assumptions: ["Equal split across all group members."],
      limitations: ["Does not automatically handle itemized orders or automatic service charges."],
      howToUse: [
        "Pick your currency.",
        "Enter bill amount, desired tip percentage, and number of people.",
        "Check per-person total and tip per person.",
      ],
      faqs: [
        { question: "Should I tip on the pre-tax or post-tax bill?", answer: "Etiquette guides generally recommend tipping on the pre-tax subtotal, though many point-of-sale terminals calculate on the post-tax total." },
        { question: "What is a standard tip percentage?", answer: "Tipping customs differ globally: 15–20% is common in North America, while service charges are often included in Europe and parts of Asia." },
        { question: "How do I calculate 15% mentally?", answer: "Take 10% of the bill, add half of that amount (5%), and combine them." },
        { question: "Can I enter a 0% tip?", answer: "Yes, setting tip to 0% simply splits the base bill evenly." },
      ],
      references: [
        { title: "Basic Percentage Applications", publisher: "Khan Academy" },
      ],
    },
    relatedCalculators: ["percentage-calculator", "discount-calculator", "fuel-cost-calculator"],
    relatedGuides: ["how-to-calculate-percentage"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "gpa-calculator",
    name: "GPA Calculator",
    slug: "gpa-calculator",
    category: "everyday",
    description: "Calculate weighted Grade Point Average (GPA) from letter grades or numeric 4.0 points.",
    icon: "GraduationCap",
    keywords: ["GPA calculator", "college GPA calculator", "weighted GPA", "cumulative GPA"],
    seoTitle: "GPA Calculator – Weighted 4.0 Grade Point Average",
    metaDescription: "Calculate your semester or cumulative GPA using letter grades (A–F) or 4.0 scale numeric points weighted by credit hours.",
    popular: true,
    fields: [
      {
        key: "courses",
        label: "Courses (one per line: grade, credits)",
        type: "textarea",
        defaultValue: "A, 3\nA-, 4\nB+, 3\nB, 3\nA, 2",
        helperText: "Use letter grades (A+, A, A-, B+, B, B-, C+, C, C-, D+, D, D-, F) or numbers (0.0–4.0).",
      },
    ],
    presets: [
      { label: "Strong Semester", values: { courses: "A, 3\nA, 4\nA-, 3\nB+, 3" } },
      { label: "Numeric Points", values: { courses: "4.0, 3\n3.7, 3\n3.3, 4\n3.0, 2" } },
    ],
    education: {
      introduction:
        "Grade Point Average (GPA) is a credit-weighted mean of your course grades. Courses with more credit hours carry more weight in your overall GPA than shorter seminars or labs.",
      formula: "GPA = Σ (Grade Pointsᵢ × Creditsᵢ) / Σ Creditsᵢ",
      variables: [
        { symbol: "Grade Points", name: "Course Grade Value", description: "Standard 4.0 scale value (A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0)." },
        { symbol: "Credits", name: "Credit Hours", description: "Unit weight assigned to each course." },
      ],
      workedExample: {
        question: "Calculate GPA for A(3 cr), A−(4 cr), B+(3 cr), B(3 cr), A(2 cr).",
        steps: [
          "Quality points: (4.0×3) + (3.7×4) + (3.3×3) + (3.0×3) + (4.0×2) = 12 + 14.8 + 9.9 + 9 + 8 = 53.70.",
          "Total credits: 3 + 4 + 3 + 3 + 2 = 15 credits.",
          "Divide: 53.70 / 15 = 3.58.",
        ],
        answer: "Your weighted GPA is 3.58 / 4.00.",
      },
      realWorldExample: {
        title: "Prioritizing High-Credit Courses",
        scenario: "A student compares raising a 4-credit course vs. a 2-credit course by one letter grade.",
        outcome: "Because quality points multiply by credits, the 4-credit improvement boosts GPA twice as much.",
      },
      resultInterpretation:
        "GPA is calculated using standard unweighted 4.0 letter-to-point mappings. Check your school's official handbook for any AP/honors weighting.",
      assumptions: ["Uses standard A=4.0, A−=3.7, B+=3.3, B=3.0, B−=2.7, C+=2.3, C=2.0, D=1.0, F=0.0 scale."],
      limitations: ["Universities differ slightly on A+ (4.0 vs 4.3) and plus/minus grading scales."],
      howToUse: [
        "Enter one course per line in the format: grade, credits.",
        "Mix letter grades and decimal numbers freely.",
        "Check total credits, quality points, and per-course math in the steps panel.",
      ],
      faqs: [
        { question: "Why are A and A+ both 4.0?", answer: "On the standard unweighted U.S. 4.0 scale, A+ is capped at 4.0. If your school awards 4.3, enter 4.3 directly." },
        { question: "Can I enter decimals like 3.5 for credits?", answer: "Yes, fractional credit values are supported." },
        { question: "What is the difference between semester and cumulative GPA?", answer: "Semester GPA covers one term; cumulative GPA includes every credit-bearing course completed so far." },
        { question: "How do I raise a low GPA?", answer: "Earning strong grades in higher-credit courses pulls the weighted average up fastest." },
      ],
      references: [
        { title: "Standard 4.0 GPA Scale Reference", publisher: "Common Academic Registrar Standards" },
      ],
    },
    relatedCalculators: ["grade-calculator", "average-calculator", "percentage-calculator"],
    relatedGuides: ["how-to-calculate-average"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "grade-calculator",
    name: "Grade Calculator",
    slug: "grade-calculator",
    category: "everyday",
    description: "Find the exact score you need on your final exam to achieve your target course grade.",
    icon: "ClipboardCheck",
    keywords: ["grade calculator", "final grade calculator", "what do I need on my final"],
    seoTitle: "Final Grade Calculator – Score Needed on Your Exam",
    metaDescription: "Calculate what percentage score you need on your final exam to reach your desired overall course grade. Instant formula breakdown and status check.",
    fields: [
      { key: "currentGrade", label: "Current grade (%)", type: "number", defaultValue: "86", min: 0, step: "any" },
      { key: "desiredGrade", label: "Target overall grade (%)", type: "number", defaultValue: "90", min: 0, step: "any" },
      { key: "finalWeight", label: "Final exam weight (%)", type: "number", defaultValue: "30", min: 1, max: 100, step: "any" },
    ],
    presets: [
      { label: "Need an A (90%)", values: { currentGrade: "86", desiredGrade: "90", finalWeight: "30" } },
      { label: "Pass (60%)", values: { currentGrade: "55", desiredGrade: "60", finalWeight: "25" } },
    ],
    education: {
      introduction:
        "Before finals week, knowing the exact score needed to hit your target grade helps you allocate study time realistically across classes. This calculator uses weighted-average algebra to solve for the required final exam percentage.",
      formula: "Required = (Target − Current × (1 − w)) / w",
      variables: [
        { symbol: "Target", name: "Desired Grade", description: "Overall course percentage you want to finish with." },
        { symbol: "Current", name: "Current Grade", description: "Your grade across completed work so far." },
        { symbol: "w", name: "Exam Weight", description: "Final exam weight expressed as a decimal (e.g., 30% = 0.30)." },
      ],
      workedExample: {
        question: "You have 86% right now and want 90%. Your final exam is worth 30%.",
        steps: [
          "Convert weight to decimal: w = 0.30, so prior work = 0.70.",
          "Weighted current contribution: 86 × 0.70 = 60.2.",
          "Solve: (90 − 60.2) / 0.30 = 29.8 / 0.30 = 99.33%.",
        ],
        answer: "You need 99.3% on the final exam.",
      },
      realWorldExample: {
        title: "Prioritizing Exam Study Time",
        scenario: "Checking if an A is realistic in Chemistry vs. protecting a borderline B in Calculus.",
        outcome: "If one final requires 99% for an A while another needs 78% to keep a B, you can plan study hours smarter.",
      },
      resultInterpretation:
        "Scores above 100% indicate the target cannot be reached without extra credit or a curve. Scores below 0% mean you have already locked in your target grade.",
      assumptions: ["All remaining coursework is represented by the final exam weight."],
      limitations: ["Does not account for syllabus curves, dropped lowest scores, or extra credit policies."],
      howToUse: [
        "Enter your current grade percentage.",
        "Enter your target final course grade.",
        "Enter how much your final exam is worth (% of total grade).",
      ],
      faqs: [
        { question: "What if the required score is over 100%?", answer: "Without extra credit or curving, the target grade is mathematically out of reach." },
        { question: "What does a negative score mean?", answer: "Even with a 0% on the final exam, your weighted prior coursework already guarantees your target grade." },
        { question: "How do I find my current grade weight?", answer: "Subtract the final exam weight from 100%. A 30% final means prior work represents 70%." },
        { question: "Can this work for any weighted assignment?", answer: "Yes, use the same formula for any single upcoming project, midterm, or final exam." },
      ],
      references: [
        { title: "Weighted Mean Algebra", publisher: "OpenStax College Algebra" },
      ],
    },
    relatedCalculators: ["gpa-calculator", "average-calculator", "percentage-calculator"],
    relatedGuides: ["how-to-calculate-average", "how-to-calculate-percentage"],
    lastUpdated: "2026-12-31",
  },
];

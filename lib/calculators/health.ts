import { CalculatorDefinition } from "../types";

const HEALTH_DISCLAIMER =
  "This health calculator provides general estimates for informational purposes only and is not a medical diagnosis or treatment plan. Consult a qualified healthcare professional for personalized medical advice.";

export const HEALTH_CALCULATORS: CalculatorDefinition[] = [
  {
    id: "bmi-calculator",
    name: "BMI Calculator",
    slug: "bmi-calculator",
    category: "health",
    description: "Calculate Body Mass Index (BMI) for adults using metric or imperial height and weight.",
    icon: "Activity",
    keywords: ["BMI calculator", "BMI calculator for adults", "calculate BMI by height and weight", "body mass index"],
    seoTitle: "BMI Calculator – Body Mass Index & Healthy Weight Range",
    metaDescription: "Free adult BMI calculator supporting metric (kg/cm) and imperial (lb/in) units. Includes WHO category, healthy weight range, formula, and health notes.",
    popular: true,
    fields: [
      {
        key: "unitSystem",
        label: "Unit system",
        type: "select",
        defaultValue: "metric",
        options: [
          { label: "Metric (kg, cm)", value: "metric" },
          { label: "Imperial (lb, in)", value: "imperial" },
        ],
      },
      { key: "weight", label: "Weight (kg or lb)", type: "number", defaultValue: "70", min: 1, step: "any" },
      { key: "height", label: "Height (cm or in)", type: "number", defaultValue: "175", min: 1, step: "any" },
    ],
    presets: [
      { label: "70 kg, 175 cm", values: { unitSystem: "metric", weight: "70", height: "175" } },
      { label: "160 lb, 68 in", values: { unitSystem: "imperial", weight: "160", height: "68" } },
    ],
    education: {
      introduction:
        "Body Mass Index (BMI) is a simple screening index that compares an adult's weight to the square of their height. Public health organizations use BMI categories as a quick starting point to assess weight-related health risks across populations.",
      formula: "Metric: BMI = weight (kg) / height (m)²   |   Imperial: BMI = [weight (lb) / height (in)²] × 703",
      variables: [
        { symbol: "weight", name: "Body Weight", description: "Measured in kilograms (metric) or pounds (imperial)." },
        { symbol: "height", name: "Standing Height", description: "Converted to meters (metric) or inches (imperial)." },
        { symbol: "703", name: "Imperial Factor", description: "Conversion constant aligning lb/in² to kg/m²." },
      ],
      workedExample: {
        question: "What is the BMI of an adult weighing 70 kg with a height of 175 cm?",
        steps: [
          "Convert height to meters: 175 cm / 100 = 1.75 m.",
          "Square the height: 1.75 × 1.75 = 3.0625 m².",
          "Divide weight by height squared: 70 / 3.0625 = 22.86 kg/m².",
        ],
        answer: "BMI is 22.9 (Normal weight category).",
      },
      realWorldExample: {
        title: "Checking a Reference Weight Range",
        scenario: "An adult who is 175 cm tall wants to know what weight range aligns with a BMI of 18.5 to 24.9.",
        outcome: "Multiplying 1.75² by 18.5 and 24.9 gives a reference span of roughly 56.7 kg to 76.3 kg.",
      },
      resultInterpretation:
        "Standard World Health Organization adult thresholds: Underweight (<18.5), Normal weight (18.5–24.9), Overweight (25.0–29.9), Obesity (≥30.0).",
      assumptions: ["Designed for adults aged 20 years and older."],
      limitations: [
        "BMI does not distinguish between muscle mass, bone density, and body fat.",
        "Not suitable as a standalone indicator for athletes, pregnant individuals, older adults, or children.",
      ],
      howToUse: [
        "Select Metric (kg, cm) or Imperial (lb, in).",
        "Enter your weight and height.",
        "Read your BMI score, WHO adult category, and reference weight range.",
      ],
      faqs: [
        { question: "Is BMI accurate for muscular athletes?", answer: "No. High muscle mass can place an athlete in the 'Overweight' BMI band even with low body fat." },
        { question: "What is a healthy BMI range for most adults?", answer: "The World Health Organization defines 18.5 to 24.9 kg/m² as the normal adult reference range." },
        { question: "Can children use this BMI calculator?", answer: "No. Children and teens require age- and sex-specific BMI percentile charts." },
        { question: "Why does the imperial formula multiply by 703?", answer: "703 converts lb/in² into standard metric kg/m² units." },
      ],
      references: [
        { title: "Body Mass Index (BMI) Classifications", publisher: "World Health Organization (WHO)", url: "https://www.who.int/" },
        { title: "Adult BMI Calculator & Guidance", publisher: "Centers for Disease Control and Prevention (CDC)", url: "https://www.cdc.gov/bmi/" },
      ],
      disclaimer: HEALTH_DISCLAIMER,
    },
    relatedCalculators: ["bmr-calculator", "calorie-calculator", "ideal-weight-calculator", "body-fat-calculator", "weight-converter"],
    relatedGuides: ["what-is-bmi", "how-to-calculate-bmr"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "bmr-calculator",
    name: "BMR Calculator",
    slug: "bmr-calculator",
    category: "health",
    description: "Estimate Basal Metabolic Rate (BMR)—calories your body burns at complete rest each day.",
    icon: "Flame",
    keywords: ["BMR calculator", "basal metabolic rate", "how to calculate BMR", "resting calories"],
    seoTitle: "BMR Calculator – Basal Metabolic Rate (Mifflin-St Jeor)",
    metaDescription: "Estimate your daily Basal Metabolic Rate (BMR) using the widely used Mifflin-St Jeor equation, plus TDEE estimates across activity levels.",
    fields: [
      {
        key: "gender",
        label: "Biological sex constant",
        type: "select",
        defaultValue: "male",
        options: [
          { label: "Male (+5)", value: "male" },
          { label: "Female (−161)", value: "female" },
        ],
      },
      { key: "age", label: "Age (years)", type: "number", defaultValue: "30", min: 1, max: 120, step: "1" },
      { key: "weightKg", label: "Weight (kg)", type: "number", defaultValue: "75", min: 1, step: "any" },
      { key: "heightCm", label: "Height (cm)", type: "number", defaultValue: "178", min: 1, step: "any" },
    ],
    education: {
      introduction:
        "Basal Metabolic Rate (BMR) is the minimum energy your body needs at complete rest to sustain vital functions such as breathing, circulation, cell repair, and temperature regulation. This calculator uses the Mifflin-St Jeor equation, widely regarded in clinical nutrition for modern adult populations.",
      formula: "Male: BMR = 10W + 6.25H − 5A + 5   |   Female: BMR = 10W + 6.25H − 5A − 161",
      variables: [
        { symbol: "W", name: "Weight", description: "Body weight in kilograms.", unit: "kg" },
        { symbol: "H", name: "Height", description: "Standing height in centimeters.", unit: "cm" },
        { symbol: "A", name: "Age", description: "Age in full years.", unit: "years" },
      ],
      workedExample: {
        question: "Estimate BMR for a 30-year-old male weighing 75 kg at 178 cm.",
        steps: [
          "Weight term: 10 × 75 = 750.",
          "Height term: 6.25 × 178 = 1,112.5.",
          "Age term: −5 × 30 = −150.",
          "Sum and add male constant (+5): 750 + 1,112.5 − 150 + 5 = 1,717.5 kcal/day.",
        ],
        answer: "Estimated BMR is 1,718 kcal/day.",
      },
      realWorldExample: {
        title: "Setting a Baseline Before Adjusting Calories",
        scenario: "A lightly active adult wants to avoid eating below resting metabolic needs while planning a diet.",
        outcome: "Knowing their BMR (~1,718 kcal) helps establish a safe floor and estimate maintenance TDEE (~2,362 kcal).",
      },
      resultInterpretation:
        "BMR accounts for roughly 60–75% of daily calorie burn. Multiply BMR by an activity factor to estimate Total Daily Energy Expenditure (TDEE).",
      assumptions: ["Uses Mifflin-St Jeor coefficients for healthy adults."],
      limitations: ["Individual metabolism varies with lean body mass, thyroid function, genetics, and medical conditions."],
      howToUse: [
        "Select sex constant, age, weight (kg), and height (cm).",
        "Read your estimated resting BMR and TDEE previews.",
      ],
      faqs: [
        { question: "Should I eat only my BMR calories?", answer: "Usually no. Most people burn substantially more than BMR through daily movement and exercise (see TDEE)." },
        { question: "Why does BMR decrease with age?", answer: "Natural age-related loss of lean muscle mass gradually lowers resting energy expenditure." },
        { question: "What is the difference between BMR and TDEE?", answer: "BMR is calories burned at rest. TDEE adds calories burned from walking, work, exercise, and digestion." },
        { question: "How accurate is Mifflin-St Jeor?", answer: "Clinical studies show it predicts resting metabolic rate within roughly ±10% for most adults." },
      ],
      references: [
        { title: "A new predictive equation for resting energy expenditure (1990)", publisher: "Mifflin et al., American Journal of Clinical Nutrition" },
      ],
      disclaimer: HEALTH_DISCLAIMER,
    },
    relatedCalculators: ["calorie-calculator", "bmi-calculator", "ideal-weight-calculator"],
    relatedGuides: ["how-to-calculate-bmr", "how-many-calories-do-you-need"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "calorie-calculator",
    name: "Calorie Calculator",
    slug: "calorie-calculator",
    category: "health",
    description: "Estimate daily maintenance calories (TDEE) plus mild deficit and surplus targets.",
    icon: "Utensils",
    keywords: ["calorie calculator", "TDEE calculator", "daily calorie needs", "how many calories do you need"],
    seoTitle: "Calorie Calculator – Daily TDEE & Goal Targets",
    metaDescription: "Estimate how many calories you need per day to maintain, lose, or gain weight based on age, height, weight, and activity level.",
    recent: true,
    fields: [
      {
        key: "gender",
        label: "Biological sex constant",
        type: "select",
        defaultValue: "male",
        options: [
          { label: "Male (+5)", value: "male" },
          { label: "Female (−161)", value: "female" },
        ],
      },
      { key: "age", label: "Age (years)", type: "number", defaultValue: "30", min: 1, max: 120, step: "1" },
      { key: "weightKg", label: "Weight (kg)", type: "number", defaultValue: "75", min: 1, step: "any" },
      { key: "heightCm", label: "Height (cm)", type: "number", defaultValue: "178", min: 1, step: "any" },
      {
        key: "activityLevel",
        label: "Activity level",
        type: "select",
        defaultValue: "1.55",
        options: [
          { label: "Sedentary (desk job, little exercise) ×1.2", value: "1.2" },
          { label: "Lightly active (1–3 days/wk) ×1.375", value: "1.375" },
          { label: "Moderately active (3–5 days/wk) ×1.55", value: "1.55" },
          { label: "Very active (6–7 days/wk) ×1.725", value: "1.725" },
          { label: "Extra active (physical job / athlete) ×1.9", value: "1.9" },
        ],
      },
    ],
    education: {
      introduction:
        "Daily calorie needs depend on your resting metabolism (BMR) multiplied by how active you are throughout the week. This estimate—known as Total Daily Energy Expenditure (TDEE)—gives you a practical starting point for maintaining, gradually losing, or gaining weight.",
      formula: "TDEE = BMR × Activity Multiplier",
      variables: [
        { symbol: "BMR", name: "Basal Metabolic Rate", description: "Resting daily energy expenditure from Mifflin-St Jeor." },
        { symbol: "Activity Multiplier", name: "PAL Factor", description: "Standard range from 1.2 (sedentary) to 1.9 (extra active)." },
      ],
      workedExample: {
        question: "Find daily maintenance calories for a moderately active person with BMR 1,718 kcal.",
        steps: [
          "Select the moderately active multiplier: 1.55.",
          "Multiply BMR × multiplier: 1,717.5 × 1.55 = 2,662 kcal/day.",
          "Moderate deficit (−500 kcal/day): ~2,162 kcal/day.",
        ],
        answer: "Estimated maintenance is ~2,662 kcal/day.",
      },
      realWorldExample: {
        title: "Planning a Sustainable Deficit",
        scenario: "Someone with a 2,500 kcal maintenance level trims 250–500 kcal per day.",
        outcome: "A gradual deficit is generally easier to sustain alongside adequate protein and regular movement.",
      },
      resultInterpretation:
        "Treat this figure as a starting estimate. Track body weight trends over 2–4 weeks and adjust modestly if real-world changes run faster or slower than expected.",
      assumptions: ["Uses standard Mifflin-St Jeor BMR combined with widely used activity multipliers."],
      limitations: ["Self-reported activity levels are frequently overestimated; actual energy expenditure adapts over time."],
      howToUse: [
        "Enter biological sex constant, age, weight (kg), and height (cm).",
        "Pick the activity level that matches your typical week.",
        "Review maintenance calories along with deficit and surplus suggestions.",
      ],
      faqs: [
        { question: "How many calories are in 1 pound of body fat?", answer: "Roughly 3,500 kcal is the traditional textbook approximation, which is why −500 kcal/day estimates ~1 lb/week." },
        { question: "Which activity level should I pick if unsure?", answer: "Most office workers who work out 3 times a week align closest with 'Lightly active' (1.375)." },
        { question: "Why shouldn't calorie targets be too low?", answer: "Severe deficits make it hard to meet micronutrient and protein needs and can cause fatigue." },
        { question: "Do I need to adjust calories as my weight changes?", answer: "Yes. A smaller body burns fewer calories at rest, so recalculating every few kilograms keeps estimates realistic." },
      ],
      references: [
        { title: "Dietary Guidelines & Energy Balance", publisher: "U.S. Department of Agriculture (USDA)" },
      ],
      disclaimer: HEALTH_DISCLAIMER,
    },
    relatedCalculators: ["bmr-calculator", "bmi-calculator", "ideal-weight-calculator"],
    relatedGuides: ["how-many-calories-do-you-need", "how-to-calculate-bmr"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "ideal-weight-calculator",
    name: "Ideal Weight Calculator",
    slug: "ideal-weight-calculator",
    category: "health",
    description: "Compare Devine, Robinson, Miller, and healthy BMI reference weight ranges by height.",
    icon: "HeartPulse",
    keywords: ["ideal weight calculator", "Devine formula", "healthy weight for height"],
    seoTitle: "Ideal Weight Calculator – Reference Formulas & BMI Range",
    metaDescription: "Estimate healthy reference weights for your height using the Devine, Robinson, and Miller formulas alongside the WHO healthy BMI weight range.",
    fields: [
      {
        key: "gender",
        label: "Formula constant",
        type: "select",
        defaultValue: "male",
        options: [
          { label: "Male", value: "male" },
          { label: "Female", value: "female" },
        ],
      },
      { key: "heightCm", label: "Height (cm)", type: "number", defaultValue: "175", min: 120, max: 250, step: "any" },
    ],
    education: {
      introduction:
        "No single number defines an 'ideal' body weight for everyone. Clinical formulas such as Devine (1974), Robinson (1983), and Miller (1983) provide quick reference points based on height, while the WHO healthy BMI range (18.5–24.9) offers a broader span.",
      formula: "Devine Male: 50 + 2.3 × (in − 60)   |   Devine Female: 45.5 + 2.3 × (in − 60)",
      variables: [
        { symbol: "in", name: "Height in Inches", description: "Standing height converted from cm ÷ 2.54." },
        { symbol: "60", name: "5-Foot Baseline", description: "Standard baseline height of 60 inches (152.4 cm)." },
      ],
      workedExample: {
        question: "What is the Devine reference weight for a 175 cm tall male?",
        steps: [
          "Convert height to inches: 175 / 2.54 = 68.90 in.",
          "Inches above 60: 68.90 − 60 = 8.90 in.",
          "Devine formula: 50 + (2.3 × 8.90) = 70.5 kg.",
        ],
        answer: "70.5 kg (within the healthy BMI span of 56.7 – 76.3 kg).",
      },
      realWorldExample: {
        title: "Comparing Multiple Reference Estimates",
        scenario: "Checking why different online tools quote slightly different target weights for 175 cm.",
        outcome: "Because each historical equation uses slightly different slope constants, viewing all three plus the BMI range provides balanced context.",
      },
      resultInterpretation:
        "Focus on the wider healthy BMI range rather than fixating on a single decimal figure from any one historical formula.",
      assumptions: ["Intended for adults aged 18+."],
      limitations: ["Does not factor in body frame size, ethnicity, muscle mass, age, or clinical history."],
      howToUse: [
        "Select male or female formula constants.",
        "Enter your height in centimeters.",
        "Compare Devine, Robinson, Miller, and the WHO BMI range.",
      ],
      faqs: [
        { question: "Why do Devine, Robinson, and Miller give different answers?", answer: "Each equation was derived from different historical datasets and insurance tables." },
        { question: "What is the most flexible reference metric?", answer: "The healthy BMI weight range gives a practical span rather than a single rigid target." },
        { question: "How do I convert feet and inches to cm?", answer: "Use our Length Converter: multiply total inches by 2.54." },
        { question: "Is ideal weight medical advice?", answer: "No. Personal health goals should always be discussed with a healthcare provider." },
      ],
      references: [
        { title: "Gentamicin Therapy & Ideal Body Weight (Devine, 1974)", publisher: "Drug Intelligence & Clinical Pharmacy" },
      ],
      disclaimer: HEALTH_DISCLAIMER,
    },
    relatedCalculators: ["bmi-calculator", "bmr-calculator", "calorie-calculator", "body-fat-calculator", "length-converter"],
    relatedGuides: ["what-is-bmi"],
    lastUpdated: "2026-12-31",
  },
];

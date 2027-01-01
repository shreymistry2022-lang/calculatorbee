import assert from "node:assert/strict";
import { runCalculation } from "../lib/formulas.ts";

interface TestCase {
  name: string;
  id: string;
  values: Record<string, string>;
  expected: string;
  currency?: string;
  precision?: number;
}

const TESTS: TestCase[] = [
  // Math
  { name: "20% of 500", id: "percentage-calculator", values: { mode: "percent-of", valueA: "20", valueB: "500" }, expected: "100" },
  { name: "45 as % of 60", id: "percentage-calculator", values: { mode: "what-percent", valueA: "45", valueB: "60" }, expected: "75%" },
  { name: "Increase 200 to 260", id: "percentage-increase-calculator", values: { initialValue: "200", finalValue: "260" }, expected: "+30%" },
  { name: "Decrease 150 to 120", id: "percentage-decrease-calculator", values: { initialValue: "150", finalValue: "120" }, expected: "20%" },
  { name: "Average of 12..36", id: "average-calculator", values: { numbers: "12, 18, 24, 30, 36" }, expected: "24" },
  { name: "Ratio 16:24", id: "ratio-calculator", values: { a: "16", b: "24" }, expected: "2 : 3" },
  { name: "Fraction 3/4 + 1/2", id: "fraction-calculator", values: { num1: "3", den1: "4", operation: "add", num2: "1", den2: "2" }, expected: "5/4" },
  { name: "Discount 25% off $120", id: "discount-calculator", values: { originalPrice: "120", discountPercent: "25", taxPercent: "0" }, expected: "$90.00" },

  // Date & Time
  { name: "Age 1995-06-15 to 2026-12-31", id: "age-calculator", values: { birthDate: "1995-06-15", asOfDate: "2026-12-31" }, expected: "31y 6m 16d" },
  { name: "Days Dec 1 to Dec 31 (excl)", id: "days-between-dates-calculator", values: { startDate: "2026-12-01", endDate: "2026-12-31", includeEndDate: "no" }, expected: "30" },
  { name: "Days Dec 1 to Dec 31 (incl)", id: "days-between-dates-calculator", values: { startDate: "2026-12-01", endDate: "2026-12-31", includeEndDate: "yes" }, expected: "31" },
  { name: "Time 09:15 to 17:45", id: "time-duration-calculator", values: { startHours: "9", startMinutes: "15", startSeconds: "0", endHours: "17", endMinutes: "45", endSeconds: "0" }, expected: "08:30:00" },

  // Financial
  { name: "Loan $25k @ 6.5% / 5yr", id: "loan-calculator", values: { principal: "25000", annualRate: "6.5", termYears: "5" }, expected: "$489.15" },
  { name: "EMI 0% loan $12k / 1yr", id: "emi-calculator", values: { principal: "12000", annualRate: "0", termYears: "1" }, expected: "$1,000.00" },
  { name: "Simple Interest $1k @ 5% / 3yr", id: "simple-interest-calculator", values: { principal: "1000", annualRate: "5", years: "3" }, expected: "$150.00" },
  { name: "Compound Interest $10k @ 7% / 10yr monthly", id: "compound-interest-calculator", values: { principal: "10000", annualRate: "7", years: "10", compoundsPerYear: "12" }, expected: "$20,096.61" },
  { name: "Savings $5k + $300/mo @ 5% / 10yr", id: "savings-calculator", values: { initialDeposit: "5000", monthlyContribution: "300", annualRate: "5", years: "10" }, expected: "$54,819.73" },
  { name: "Salary $60k/yr", id: "salary-calculator", values: { amount: "60000", payPeriod: "annual", hoursPerWeek: "40", weeksPerYear: "52" }, expected: "$60,000.00" },

  // Health
  { name: "BMI 70kg / 175cm", id: "bmi-calculator", values: { unitSystem: "metric", weight: "70", height: "175" }, expected: "22.9" },
  { name: "BMR Male 30y 75kg 178cm", id: "bmr-calculator", values: { gender: "male", age: "30", weightKg: "75", heightCm: "178" }, expected: "1,718" },
  { name: "Ideal Weight Devine Male 175cm", id: "ideal-weight-calculator", values: { gender: "male", heightCm: "175" }, expected: "70.5 kg" },

  // Conversions
  { name: "10 ft to m", id: "length-converter", values: { value: "10", fromUnit: "ft", toUnit: "m" }, expected: "3.048", precision: 3 },
  { name: "70 kg to lb", id: "weight-converter", values: { value: "70", fromUnit: "kg", toUnit: "lb" }, expected: "154.32", precision: 2 },
  { name: "25 C to F", id: "temperature-converter", values: { value: "25", fromUnit: "C", toUnit: "F" }, expected: "77", precision: 2 },
  { name: "100 km/h to mph", id: "speed-converter", values: { value: "100", fromUnit: "kph", toUnit: "mph" }, expected: "62.14", precision: 2 },

  // Everyday
  { name: "Fuel 350km @ 7.5 L/100 @ $1.65", id: "fuel-cost-calculator", values: { efficiencyMode: "l-per-100km", distance: "350", efficiency: "7.5", fuelPrice: "1.65" }, expected: "$43.31" },
  { name: "Tip $84.50 @ 15% split 2", id: "tip-calculator", values: { billAmount: "84.50", tipPercent: "15", people: "2" }, expected: "$48.59" },
  { name: "GPA standard 5 courses", id: "gpa-calculator", values: { courses: "A, 3\nA-, 4\nB+, 3\nB, 3\nA, 2" }, expected: "3.58" },
  { name: "Final grade 86→90 w=30%", id: "grade-calculator", values: { currentGrade: "86", desiredGrade: "90", finalWeight: "30" }, expected: "99.3%" },

  // Phase 2
  { name: "Mortgage $350k/$70k @ 6.5%/30yr + tax/ins", id: "mortgage-calculator", values: { homePrice: "350000", downPayment: "70000", annualRate: "6.5", termYears: "30", annualPropertyTax: "3600", annualInsurance: "1200" }, expected: "$2,169.79" },
  { name: "SIP 5000/mo @ 12%/10yr", id: "sip-calculator", values: { monthlyInvestment: "5000", expectedReturn: "12", years: "10" }, expected: "$1,161,695.38" },
  { name: "GST Add 18% on 1000", id: "gst-sales-tax-calculator", values: { mode: "add", amount: "1000", taxRate: "18" }, expected: "$1,180.00" },
  { name: "GST Remove 20% from 120", id: "gst-sales-tax-calculator", values: { mode: "remove", amount: "120", taxRate: "20" }, expected: "$100.00" },
  { name: "Concrete 4x3m 10cm +10%", id: "concrete-calculator", values: { unitSystem: "metric", length: "4", width: "3", depth: "10", wastePercent: "10" }, expected: "1.32" },
  { name: "Paint 4x4x2.5m 1d 1w 2c", id: "paint-calculator", values: { roomLength: "4", roomWidth: "4", wallHeight: "2.5", doors: "1", windows: "1", coats: "2", coveragePerLiter: "10" }, expected: "7.34" },
  { name: "Flooring 5x4m +10% 2m2/box", id: "flooring-calculator", values: { length: "5", width: "4", wastePercent: "10", boxCoverage: "2" }, expected: "22" },
  { name: "Ohm's Law 12V 2A -> Power", id: "ohms-law-calculator", values: { voltage: "12", current: "2", resistance: "" }, expected: "24" },
  { name: "ROI $10k -> $14.5k", id: "roi-calculator", values: { invested: "10000", returned: "14500", years: "2" }, expected: "+45%" },
  { name: "Working days Jan 2027 - 1 holiday", id: "working-days-calculator", values: { startDate: "2027-01-01", endDate: "2027-01-31", holidays: "1" }, expected: "20" },
];

let passed = 0;
for (const t of TESTS) {
  const res = runCalculation(t.id, t.values, { currency: t.currency || "USD", precision: t.precision ?? 2 });
  assert.equal(res.error, undefined, `[${t.name}] Unexpected error: ${res.error}`);
  assert.equal(
    res.primaryValue,
    t.expected,
    `[${t.name}] Expected "${t.expected}", got "${res.primaryValue}"`
  );
  assert.ok(res.steps.length > 0, `[${t.name}] Expected live calculation steps`);
  passed++;
  console.log(`PASS  ${t.name} -> ${res.primaryValue}`);
}

console.log(`\nVerified ${passed}/${TESTS.length} formula tests successfully.`);

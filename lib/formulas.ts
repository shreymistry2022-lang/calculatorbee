import type { CalculationResult, CalculationStep } from "./types";

export const CURRENCIES: Record<string, { symbol: string; code: string; label: string }> = {
  USD: { symbol: "$", code: "USD", label: "USD ($)" },
  EUR: { symbol: "€", code: "EUR", label: "EUR (€)" },
  GBP: { symbol: "£", code: "GBP", label: "GBP (£)" },
  INR: { symbol: "₹", code: "INR", label: "INR (₹)" },
  CAD: { symbol: "CA$", code: "CAD", label: "CAD (CA$)" },
  AUD: { symbol: "A$", code: "AUD", label: "AUD (A$)" },
  JPY: { symbol: "¥", code: "JPY", label: "JPY (¥)" },
};

function fmt(n: number, decimals = 2): string {
  if (!Number.isFinite(n)) return "—";
  const rounded = Object.is(Number(n.toFixed(decimals)), -0) ? 0 : Number(n.toFixed(decimals));
  return rounded.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

function fmtMoney(n: number, currency = "USD", decimals = 2): string {
  const info = CURRENCIES[currency] || CURRENCIES.USD;
  if (!Number.isFinite(n)) return "—";
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  return `${sign}${info.symbol}${abs.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

function num(v: string | undefined, fallback = NaN): number {
  if (v === undefined || v.trim() === "") return fallback;
  const parsed = Number(v.replace(/,/g, "").trim());
  return Number.isFinite(parsed) ? parsed : NaN;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function fail(message: string): CalculationResult {
  return {
    primaryLabel: "Result",
    primaryValue: "—",
    secondaryMetrics: [],
    steps: [],
    summary: "",
    error: message,
  };
}

function parseDateUTC(str: string | undefined): Date | null {
  if (!str) return null;
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

function diffYMD(start: Date, end: Date): { years: number; months: number; days: number } {
  let s = start;
  let e = end;
  if (s > e) {
    s = end;
    e = start;
  }
  let years = e.getUTCFullYear() - s.getUTCFullYear();
  let months = e.getUTCMonth() - s.getUTCMonth();
  let days = e.getUTCDate() - s.getUTCDate();
  if (days < 0) {
    const prevMonthEnd = new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), 0));
    days += prevMonthEnd.getUTCDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  return { years, months, days };
}

function countWeekdays(start: Date, end: Date): number {
  let s = new Date(start.getTime());
  let e = new Date(end.getTime());
  if (s > e) {
    const tmp = s;
    s = e;
    e = tmp;
  }
  const totalDays = Math.round((e.getTime() - s.getTime()) / 86400000);
  if (totalDays > 40000) return Math.round((totalDays * 5) / 7);
  let weekdays = 0;
  const cur = new Date(s.getTime());
  while (cur < e) {
    const day = cur.getUTCDay();
    if (day !== 0 && day !== 6) weekdays++;
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return weekdays;
}

/* ---------- UNIT CONVERSION TABLES ---------- */
export interface UnitSpec {
  label: string;
  symbol: string;
  toBase: number;
}

export const LENGTH_UNITS: Record<string, UnitSpec> = {
  m: { label: "Meters", symbol: "m", toBase: 1 },
  km: { label: "Kilometers", symbol: "km", toBase: 1000 },
  cm: { label: "Centimeters", symbol: "cm", toBase: 0.01 },
  mm: { label: "Millimeters", symbol: "mm", toBase: 0.001 },
  in: { label: "Inches", symbol: "in", toBase: 0.0254 },
  ft: { label: "Feet", symbol: "ft", toBase: 0.3048 },
  yd: { label: "Yards", symbol: "yd", toBase: 0.9144 },
  mi: { label: "Miles", symbol: "mi", toBase: 1609.344 },
};

export const WEIGHT_UNITS: Record<string, UnitSpec> = {
  kg: { label: "Kilograms", symbol: "kg", toBase: 1 },
  g: { label: "Grams", symbol: "g", toBase: 0.001 },
  mg: { label: "Milligrams", symbol: "mg", toBase: 0.000001 },
  t: { label: "Metric Tons", symbol: "t", toBase: 1000 },
  lb: { label: "Pounds", symbol: "lb", toBase: 0.45359237 },
  oz: { label: "Ounces", symbol: "oz", toBase: 0.028349523125 },
  st: { label: "Stones", symbol: "st", toBase: 6.35029318 },
};

export const SPEED_UNITS: Record<string, UnitSpec> = {
  mps: { label: "Meters per second", symbol: "m/s", toBase: 1 },
  kph: { label: "Kilometers per hour", symbol: "km/h", toBase: 1 / 3.6 },
  mph: { label: "Miles per hour", symbol: "mph", toBase: 0.44704 },
  kn: { label: "Knots", symbol: "kn", toBase: 0.514444444444 },
  fps: { label: "Feet per second", symbol: "ft/s", toBase: 0.3048 },
};

export function convertTemperature(value: number, from: string, to: string): { result: number; steps: CalculationStep[] } {
  const steps: CalculationStep[] = [];
  let celsius = value;
  if (from === "F") {
    celsius = ((value - 32) * 5) / 9;
    steps.push({
      title: "Convert Fahrenheit to Celsius",
      expression: `(${fmt(value, 4)} − 32) × 5 / 9 = ${fmt(celsius, 4)} °C`,
    });
  } else if (from === "K") {
    celsius = value - 273.15;
    steps.push({
      title: "Convert Kelvin to Celsius",
      expression: `${fmt(value, 4)} − 273.15 = ${fmt(celsius, 4)} °C`,
    });
  } else {
    steps.push({
      title: "Starting value in Celsius",
      expression: `${fmt(value, 4)} °C`,
    });
  }

  let out = celsius;
  if (to === "F") {
    out = (celsius * 9) / 5 + 32;
    steps.push({
      title: "Convert Celsius to Fahrenheit",
      expression: `(${fmt(celsius, 4)} × 9 / 5) + 32 = ${fmt(out, 4)} °F`,
    });
  } else if (to === "K") {
    out = celsius + 273.15;
    steps.push({
      title: "Convert Celsius to Kelvin",
      expression: `${fmt(celsius, 4)} + 273.15 = ${fmt(out, 4)} K`,
    });
  } else if (from !== "C") {
    steps.push({
      title: "Final value in Celsius",
      expression: `${fmt(out, 4)} °C`,
    });
  }
  return { result: out, steps };
}

/* ---------- MAIN CALCULATOR DISPATCHER ---------- */
export function runCalculation(
  calculatorId: string,
  values: Record<string, string>,
  options?: { currency?: string; precision?: number }
): CalculationResult {
  const currency = options?.currency || values.currency || "USD";
  const precision = Math.min(8, Math.max(0, options?.precision ?? 2));

  switch (calculatorId) {
    /* ============ MATH (8) ============ */
    case "percentage-calculator": {
      const mode = values.mode || "percent-of";
      const a = num(values.valueA);
      const b = num(values.valueB);
      if (Number.isNaN(a) || Number.isNaN(b)) {
        return fail("Please enter valid numbers for both fields.");
      }
      if (mode === "percent-of") {
        const res = (a * b) / 100;
        return {
          primaryLabel: `${fmt(a, precision)}% of ${fmt(b, precision)}`,
          primaryValue: fmt(res, precision),
          secondaryMetrics: [
            { label: "Decimal equivalent", value: fmt(a / 100, 4) },
            { label: "Remaining amount", value: fmt(b - res, precision) },
            { label: "Combined total", value: fmt(b + res, precision) },
          ],
          steps: [
            { title: "Identify the formula", expression: "Result = (P × N) / 100" },
            { title: "Substitute your values", expression: `Result = (${fmt(a, 4)} × ${fmt(b, 4)}) / 100` },
            { title: "Multiply the numerator", expression: `Result = ${fmt(a * b, 4)} / 100` },
            { title: "Divide by 100", expression: `Result = ${fmt(res, precision)}` },
          ],
          summary: `${fmt(a, precision)}% of ${fmt(b, precision)} is ${fmt(res, precision)}.`,
        };
      }
      if (mode === "what-percent") {
        if (b === 0) return fail("The total (whole) value cannot be zero.");
        const pct = (a / b) * 100;
        return {
          primaryLabel: `${fmt(a, precision)} as a % of ${fmt(b, precision)}`,
          primaryValue: `${fmt(pct, precision)}%`,
          secondaryMetrics: [
            { label: "Decimal ratio", value: fmt(a / b, 4) },
            { label: "Remaining %", value: `${fmt(100 - pct, precision)}%` },
          ],
          steps: [
            { title: "Identify the formula", expression: "Percentage = (Part / Whole) × 100" },
            { title: "Substitute your values", expression: `Percentage = (${fmt(a, 4)} / ${fmt(b, 4)}) × 100` },
            { title: "Compute the decimal ratio", expression: `Percentage = ${fmt(a / b, 6)} × 100` },
            { title: "Convert to percentage", expression: `Percentage = ${fmt(pct, precision)}%` },
          ],
          summary: `${fmt(a, precision)} is ${fmt(pct, precision)}% of ${fmt(b, precision)}.`,
        };
      }
      // percent-difference
      const avg = (Math.abs(a) + Math.abs(b)) / 2;
      if (avg === 0) return fail("Both numbers cannot be zero when computing percentage difference.");
      const diff = Math.abs(a - b);
      const pctDiff = (diff / avg) * 100;
      return {
        primaryLabel: "Percentage Difference",
        primaryValue: `${fmt(pctDiff, precision)}%`,
        secondaryMetrics: [
          { label: "Absolute difference", value: fmt(diff, precision) },
          { label: "Average of values", value: fmt(avg, precision) },
        ],
        steps: [
          { title: "Identify the formula", expression: "% Diff = |A − B| / ((|A| + |B|) / 2) × 100" },
          { title: "Find absolute difference", expression: `|${fmt(a, 4)} − ${fmt(b, 4)}| = ${fmt(diff, 4)}` },
          { title: "Find average of magnitudes", expression: `(|${fmt(a, 4)}| + |${fmt(b, 4)}|) / 2 = ${fmt(avg, 4)}` },
          { title: "Calculate percentage difference", expression: `(${fmt(diff, 4)} / ${fmt(avg, 4)}) × 100 = ${fmt(pctDiff, precision)}%` },
        ],
        summary: `The percentage difference between ${fmt(a, precision)} and ${fmt(b, precision)} is ${fmt(pctDiff, precision)}%.`,
      };
    }

    case "percentage-increase-calculator": {
      const start = num(values.initialValue);
      const end = num(values.finalValue);
      if (Number.isNaN(start) || Number.isNaN(end)) return fail("Enter valid numbers for both values.");
      if (start === 0) return fail("Initial value cannot be zero for percentage increase.");
      const diff = end - start;
      const pct = (diff / Math.abs(start)) * 100;
      return {
        primaryLabel: pct >= 0 ? "Percentage Increase" : "Percentage Change (Decrease)",
        primaryValue: `${pct >= 0 ? "+" : ""}${fmt(pct, precision)}%`,
        secondaryMetrics: [
          { label: "Net change", value: `${diff >= 0 ? "+" : ""}${fmt(diff, precision)}` },
          { label: "Multiplier", value: `${fmt(end / start, 4)}×` },
        ],
        steps: [
          { title: "Identify the formula", expression: "% Increase = ((Final − Initial) / |Initial|) × 100" },
          { title: "Subtract initial from final", expression: `${fmt(end, 4)} − ${fmt(start, 4)} = ${fmt(diff, 4)}` },
          { title: "Divide by initial value", expression: `${fmt(diff, 4)} / ${fmt(Math.abs(start), 4)} = ${fmt(diff / Math.abs(start), 6)}` },
          { title: "Multiply by 100", expression: `${fmt(diff / Math.abs(start), 6)} × 100 = ${fmt(pct, precision)}%` },
        ],
        summary: `Moving from ${fmt(start, precision)} to ${fmt(end, precision)} is a change of ${pct >= 0 ? "+" : ""}${fmt(pct, precision)}%.`,
      };
    }

    case "percentage-decrease-calculator": {
      const start = num(values.initialValue);
      const end = num(values.finalValue);
      if (Number.isNaN(start) || Number.isNaN(end)) return fail("Enter valid numbers for both values.");
      if (start === 0) return fail("Initial value cannot be zero for percentage decrease.");
      const drop = start - end;
      const pct = (drop / Math.abs(start)) * 100;
      return {
        primaryLabel: pct >= 0 ? "Percentage Decrease" : "Negative Decrease (Increase)",
        primaryValue: `${fmt(pct, precision)}%`,
        secondaryMetrics: [
          { label: "Amount decreased", value: fmt(drop, precision) },
          { label: "Remaining share", value: `${fmt((end / start) * 100, precision)}%` },
        ],
        steps: [
          { title: "Identify the formula", expression: "% Decrease = ((Initial − Final) / |Initial|) × 100" },
          { title: "Subtract final from initial", expression: `${fmt(start, 4)} − ${fmt(end, 4)} = ${fmt(drop, 4)}` },
          { title: "Divide by initial value", expression: `${fmt(drop, 4)} / ${fmt(Math.abs(start), 4)} = ${fmt(drop / Math.abs(start), 6)}` },
          { title: "Multiply by 100", expression: `${fmt(drop / Math.abs(start), 6)} × 100 = ${fmt(pct, precision)}%` },
        ],
        summary: `Moving from ${fmt(start, precision)} down to ${fmt(end, precision)} is a ${fmt(pct, precision)}% decrease.`,
      };
    }

    case "average-calculator": {
      const raw = (values.numbers || "").trim();
      if (!raw) return fail("Enter at least one number separated by commas, spaces, or new lines.");
      const parts = raw
        .split(/[\s,;]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      const nums = parts.map((p) => Number(p));
      if (nums.length === 0 || nums.some((x) => !Number.isFinite(x))) {
        return fail("All entries must be valid numbers separated by commas or spaces.");
      }
      const sum = nums.reduce((a, b) => a + b, 0);
      const count = nums.length;
      const mean = sum / count;
      const sorted = [...nums].sort((a, b) => a - b);
      const mid = Math.floor(count / 2);
      const median = count % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
      const minVal = sorted[0];
      const maxVal = sorted[sorted.length - 1];
      const range = maxVal - minVal;
      return {
        primaryLabel: "Average (Arithmetic Mean)",
        primaryValue: fmt(mean, precision),
        secondaryMetrics: [
          { label: "Sum", value: fmt(sum, precision) },
          { label: "Count", value: String(count) },
          { label: "Median", value: fmt(median, precision) },
          { label: "Range (Max − Min)", value: fmt(range, precision) },
          { label: "Min / Max", value: `${fmt(minVal, precision)} / ${fmt(maxVal, precision)}` },
        ],
        steps: [
          { title: "List the values", expression: sorted.map((n) => fmt(n, 4)).join(", ") },
          { title: "Add all numbers together", expression: `Sum = ${fmt(sum, 4)}` },
          { title: "Count the values", expression: `n = ${count}` },
          { title: "Divide sum by count", expression: `Mean = ${fmt(sum, 4)} / ${count} = ${fmt(mean, precision)}` },
        ],
        summary: `For the ${count} entered numbers, the average is ${fmt(mean, precision)}, median is ${fmt(median, precision)}, and sum is ${fmt(sum, precision)}.`,
      };
    }

    case "ratio-calculator": {
      const a = num(values.a);
      const b = num(values.b);
      if (Number.isNaN(a) || Number.isNaN(b)) return fail("Enter valid numbers for A and B.");
      if (a === 0 && b === 0) return fail("Both values cannot be zero.");
      const isIntegers = Number.isInteger(a) && Number.isInteger(b);
      const factor = isIntegers ? gcd(a, b) : 1;
      const sa = isIntegers ? a / factor : a;
      const sb = isIntegers ? b / factor : b;
      const total = a + b;
      const shareA = total !== 0 ? (a / total) * 100 : 0;
      const shareB = total !== 0 ? (b / total) * 100 : 0;
      const targetScale = num(values.scaleTo, NaN);
      const steps: CalculationStep[] = [
        { title: "Original ratio", expression: `${fmt(a, 4)} : ${fmt(b, 4)}` },
        {
          title: isIntegers ? "Find greatest common divisor (GCD)" : "Normalize ratio",
          expression: isIntegers ? `GCD(${a}, ${b}) = ${factor}` : "Decimal ratio retained directly",
        },
        {
          title: "Simplified ratio",
          expression: `${fmt(sa, precision)} : ${fmt(sb, precision)}`,
        },
      ];
      if (!Number.isNaN(targetScale) && a !== 0) {
        steps.push({
          title: "Scaled equivalent",
          expression: `If A = ${fmt(targetScale, 2)}, then B = ${fmt((targetScale * b) / a, precision)}`,
        });
      }
      const metrics = [
        { label: "Share of A", value: `${fmt(shareA, 1)}%` },
        { label: "Share of B", value: `${fmt(shareB, 1)}%` },
        { label: "Decimal (A ÷ B)", value: b !== 0 ? fmt(a / b, 4) : "Undefined" },
      ];
      if (!Number.isNaN(targetScale) && a !== 0) {
        metrics.push({ label: `Scaled B (when A=${fmt(targetScale, 2)})`, value: fmt((targetScale * b) / a, precision) });
      }
      return {
        primaryLabel: "Simplified Ratio (A : B)",
        primaryValue: `${fmt(sa, precision)} : ${fmt(sb, precision)}`,
        secondaryMetrics: metrics,
        steps,
        summary: `The ratio ${fmt(a, 2)}:${fmt(b, 2)} simplifies to ${fmt(sa, precision)}:${fmt(sb, precision)}.`,
        breakdownBar: total > 0 ? [
          { label: "Part A", value: a, color: "yellow" },
          { label: "Part B", value: b, color: "pink" },
        ] : undefined,
      };
    }

    case "fraction-calculator": {
      const n1 = num(values.num1);
      const d1 = num(values.den1);
      const n2 = num(values.num2);
      const d2 = num(values.den2);
      const op = values.operation || "add";
      if ([n1, d1, n2, d2].some(Number.isNaN)) return fail("Enter valid integers for both fractions.");
      if (d1 === 0 || d2 === 0) return fail("Denominators cannot be zero.");
      if (![n1, d1, n2, d2].every(Number.isInteger)) return fail("Please use whole numbers (integers) for numerators and denominators.");

      let rn = 0;
      let rd = 1;
      let opSymbol = "+";
      if (op === "add") {
        rn = n1 * d2 + n2 * d1;
        rd = d1 * d2;
        opSymbol = "+";
      } else if (op === "subtract") {
        rn = n1 * d2 - n2 * d1;
        rd = d1 * d2;
        opSymbol = "−";
      } else if (op === "multiply") {
        rn = n1 * n2;
        rd = d1 * d2;
        opSymbol = "×";
      } else {
        if (n2 === 0) return fail("Cannot divide by a fraction with numerator 0.");
        rn = n1 * d2;
        rd = d1 * n2;
        opSymbol = "÷";
      }
      if (rd < 0) {
        rn = -rn;
        rd = -rd;
      }
      const g = gcd(rn, rd);
      const sn = rn / g;
      const sd = rd / g;
      const decimal = sn / sd;
      const whole = Math.trunc(sn / sd);
      const rem = Math.abs(sn % sd);
      const mixed = rem === 0 ? `${whole}` : whole !== 0 ? `${whole} ${rem}/${sd}` : `${sn}/${sd}`;
      return {
        primaryLabel: "Simplified Fraction",
        primaryValue: sd === 1 ? `${sn}` : `${sn}/${sd}`,
        secondaryMetrics: [
          { label: "Decimal value", value: fmt(decimal, Math.max(4, precision)) },
          { label: "Mixed number", value: mixed },
          { label: "Percentage", value: `${fmt(decimal * 100, 2)}%` },
        ],
        steps: [
          { title: "Expression", expression: `${n1}/${d1} ${opSymbol} ${n2}/${d2}` },
          { title: "Compute unsimplified result", expression: `${rn}/${rd}` },
          { title: "Find GCD to simplify", expression: `GCD(${Math.abs(rn)}, ${rd}) = ${g}` },
          { title: "Divide numerator & denominator by GCD", expression: `${sn}/${sd} = ${fmt(decimal, 4)}` },
        ],
        summary: `${n1}/${d1} ${opSymbol} ${n2}/${d2} equals ${sd === 1 ? sn : `${sn}/${sd}`} (${fmt(decimal, 4)}).`,
      };
    }

    case "discount-calculator": {
      const price = num(values.originalPrice);
      const pct = num(values.discountPercent);
      const taxPct = num(values.taxPercent, 0);
      if (Number.isNaN(price) || price < 0) return fail("Enter a valid non-negative original price.");
      if (Number.isNaN(pct) || pct < 0 || pct > 100) return fail("Discount percentage must be between 0 and 100.");
      if (Number.isNaN(taxPct) || taxPct < 0) return fail("Sales tax cannot be negative.");
      const savings = (price * pct) / 100;
      const discounted = price - savings;
      const tax = (discounted * taxPct) / 100;
      const finalPrice = discounted + tax;
      return {
        primaryLabel: "Final Sale Price",
        primaryValue: fmtMoney(finalPrice, currency, precision),
        secondaryMetrics: [
          { label: "You save", value: fmtMoney(savings, currency, precision), highlight: true },
          { label: "Price after discount", value: fmtMoney(discounted, currency, precision) },
          { label: "Sales tax added", value: fmtMoney(tax, currency, precision) },
        ],
        steps: [
          { title: "Calculate discount amount", expression: `${fmt(price, 2)} × (${fmt(pct, 2)} / 100) = ${fmt(savings, 2)}` },
          { title: "Subtract discount from original price", expression: `${fmt(price, 2)} − ${fmt(savings, 2)} = ${fmt(discounted, 2)}` },
          ...(taxPct > 0
            ? [{ title: "Add sales tax", expression: `${fmt(discounted, 2)} + (${fmt(discounted, 2)} × ${fmt(taxPct, 2)}%) = ${fmt(finalPrice, 2)}` }]
            : []),
        ],
        summary: `With ${fmt(pct, 1)}% off ${fmtMoney(price, currency, precision)}, you save ${fmtMoney(savings, currency, precision)} and pay ${fmtMoney(finalPrice, currency, precision)}.`,
        breakdownBar: price > 0 ? [
          { label: "You Pay", value: discounted, color: "charcoal" },
          { label: "You Save", value: savings, color: "yellow" },
        ] : undefined,
      };
    }

    case "scientific-calculator": {
      return {
        primaryLabel: "Scientific Calculator",
        primaryValue: "Ready",
        secondaryMetrics: [],
        steps: [],
        summary: "Use the keypad to evaluate trigonometric, logarithmic, power, and arithmetic expressions.",
      };
    }

    /* ============ DATE & TIME (4) ============ */
    case "age-calculator": {
      const birth = parseDateUTC(values.birthDate);
      const asOf = parseDateUTC(values.asOfDate) || new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
      if (!birth) return fail("Please select a valid date of birth.");
      if (birth > asOf) return fail("Date of birth cannot be after the target date.");
      const { years, months, days } = diffYMD(birth, asOf);
      const totalDays = Math.round((asOf.getTime() - birth.getTime()) / 86400000);
      const totalWeeks = Math.floor(totalDays / 7);
      const totalMonths = years * 12 + months;
      // Next birthday
      let nextBday = new Date(Date.UTC(asOf.getUTCFullYear(), birth.getUTCMonth(), birth.getUTCDate()));
      if (nextBday <= asOf) {
        nextBday = new Date(Date.UTC(asOf.getUTCFullYear() + 1, birth.getUTCMonth(), birth.getUTCDate()));
      }
      const daysToNext = Math.round((nextBday.getTime() - asOf.getTime()) / 86400000);
      return {
        primaryLabel: "Exact Age",
        primaryValue: `${years}y ${months}m ${days}d`,
        secondaryMetrics: [
          { label: "Total months", value: fmt(totalMonths, 0) },
          { label: "Total weeks", value: fmt(totalWeeks, 0) },
          { label: "Total days lived", value: fmt(totalDays, 0) },
          { label: "Days until next birthday", value: fmt(daysToNext, 0), highlight: true },
        ],
        steps: [
          { title: "Start date (DOB)", expression: values.birthDate || "" },
          { title: "Target date", expression: asOf.toISOString().slice(0, 10) },
          { title: "Calendar difference", expression: `${years} years, ${months} months, ${days} days` },
          { title: "Exact elapsed days", expression: `${totalDays.toLocaleString("en-US")} days (${totalWeeks.toLocaleString("en-US")} weeks)` },
        ],
        summary: `You are ${years} years, ${months} months, and ${days} days old (${totalDays.toLocaleString("en-US")} total days).`,
      };
    }

    case "date-difference-calculator": {
      const d1 = parseDateUTC(values.startDate);
      const d2 = parseDateUTC(values.endDate);
      if (!d1 || !d2) return fail("Please select valid start and end dates.");
      const { years, months, days } = diffYMD(d1, d2);
      const totalDays = Math.abs(Math.round((d2.getTime() - d1.getTime()) / 86400000));
      const weeks = Math.floor(totalDays / 7);
      const remDays = totalDays % 7;
      const weekdays = countWeekdays(d1, d2);
      return {
        primaryLabel: "Date Difference",
        primaryValue: `${years}y ${months}m ${days}d`,
        secondaryMetrics: [
          { label: "Total days", value: fmt(totalDays, 0) },
          { label: "Weeks + days", value: `${weeks}w ${remDays}d` },
          { label: "Approx. hours", value: fmt(totalDays * 24, 0) },
          { label: "Weekdays (Mon–Fri)", value: fmt(weekdays, 0) },
        ],
        steps: [
          { title: "Normalize dates in UTC", expression: `${d1.toISOString().slice(0, 10)} → ${d2.toISOString().slice(0, 10)}` },
          { title: "Elapsed calendar breakdown", expression: `${years} years, ${months} months, ${days} days` },
          { title: "Total elapsed days", expression: `${totalDays.toLocaleString("en-US")} days (${weeks} weeks, ${remDays} days)` },
        ],
        summary: `The span between the two dates is ${years} years, ${months} months, and ${days} days (${totalDays.toLocaleString("en-US")} total days).`,
      };
    }

    case "days-between-dates-calculator": {
      const d1 = parseDateUTC(values.startDate);
      const d2 = parseDateUTC(values.endDate);
      const includeEnd = values.includeEndDate === "yes";
      if (!d1 || !d2) return fail("Please select valid start and end dates.");
      const baseDays = Math.abs(Math.round((d2.getTime() - d1.getTime()) / 86400000));
      const totalDays = baseDays + (includeEnd ? 1 : 0);
      const weekdays = countWeekdays(d1, d2) + (includeEnd && d2.getUTCDay() !== 0 && d2.getUTCDay() !== 6 ? 1 : 0);
      const weekendDays = Math.max(0, totalDays - weekdays);
      return {
        primaryLabel: includeEnd ? "Days Between (Inclusive)" : "Days Between Dates",
        primaryValue: fmt(totalDays, 0),
        primaryUnit: "days",
        secondaryMetrics: [
          { label: "Weeks", value: fmt(totalDays / 7, 2) },
          { label: "Weekdays (Mon–Fri)", value: fmt(weekdays, 0) },
          { label: "Weekend days", value: fmt(weekendDays, 0) },
          { label: "Total hours", value: fmt(totalDays * 24, 0) },
        ],
        steps: [
          { title: "Subtract UTC timestamps", expression: `|t₂ − t₁| / 86,400,000 ms = ${baseDays} days` },
          ...(includeEnd ? [{ title: "Include end date", expression: `${baseDays} + 1 = ${totalDays} days` }] : []),
          { title: "Convert to weeks", expression: `${totalDays} / 7 = ${fmt(totalDays / 7, 2)} weeks` },
        ],
        summary: `There are ${totalDays.toLocaleString("en-US")} ${includeEnd ? "inclusive " : ""}days between the selected dates.`,
      };
    }

    case "time-duration-calculator": {
      const sh = num(values.startHours, 0);
      const sm = num(values.startMinutes, 0);
      const ss = num(values.startSeconds, 0);
      const eh = num(values.endHours, 0);
      const em = num(values.endMinutes, 0);
      const es = num(values.endSeconds, 0);
      const crossMidnight = values.crossMidnight === "yes";
      if ([sh, sm, ss, eh, em, es].some((x) => Number.isNaN(x) || x < 0)) {
        return fail("Please enter valid non-negative hours, minutes, and seconds.");
      }
      const startTotal = sh * 3600 + sm * 60 + ss;
      let endTotal = eh * 3600 + em * 60 + es;
      if (crossMidnight || endTotal < startTotal) {
        if (endTotal < startTotal) endTotal += 86400;
      }
      const diffSec = endTotal - startTotal;
      const hrs = Math.floor(diffSec / 3600);
      const mins = Math.floor((diffSec % 3600) / 60);
      const secs = Math.floor(diffSec % 60);
      const pad = (x: number) => String(x).padStart(2, "0");
      return {
        primaryLabel: "Elapsed Time Duration",
        primaryValue: `${pad(hrs)}:${pad(mins)}:${pad(secs)}`,
        secondaryMetrics: [
          { label: "Total hours (decimal)", value: fmt(diffSec / 3600, 3) },
          { label: "Total minutes", value: fmt(diffSec / 60, 2) },
          { label: "Total seconds", value: fmt(diffSec, 0) },
        ],
        steps: [
          { title: "Convert start time to seconds", expression: `(${sh}×3600) + (${sm}×60) + ${ss} = ${startTotal} s` },
          { title: "Convert end time to seconds", expression: `${endTotal} s` },
          { title: "Subtract start from end", expression: `${endTotal} − ${startTotal} = ${diffSec} s` },
          { title: "Format as HH:MM:SS", expression: `${hrs}h ${mins}m ${secs}s` },
        ],
        summary: `The duration is ${hrs} hours, ${mins} minutes, and ${secs} seconds (${fmt(diffSec / 3600, 2)} decimal hours).`,
      };
    }

    /* ============ FINANCIAL (6) ============ */
    case "loan-calculator":
    case "emi-calculator": {
      const principal = num(values.principal);
      const annualRate = num(values.annualRate);
      const years = num(values.termYears);
      if (Number.isNaN(principal) || principal <= 0) return fail("Enter a loan amount greater than 0.");
      if (Number.isNaN(annualRate) || annualRate < 0) return fail("Annual interest rate cannot be negative.");
      if (Number.isNaN(years) || years <= 0) return fail("Loan term must be greater than 0 years.");
      const n = Math.round(years * 12);
      const r = annualRate / 100 / 12;
      const monthly =
        r === 0
          ? principal / n
          : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPayment = monthly * n;
      const totalInterest = totalPayment - principal;
      const interestRatio = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;
      return {
        primaryLabel: calculatorId === "emi-calculator" ? "Monthly EMI" : "Monthly Payment",
        primaryValue: fmtMoney(monthly, currency, precision),
        secondaryMetrics: [
          { label: "Total interest payable", value: fmtMoney(totalInterest, currency, precision), highlight: true },
          { label: "Total repayment", value: fmtMoney(totalPayment, currency, precision) },
          { label: "Number of payments", value: `${n} months` },
          { label: "Interest share", value: `${fmt(interestRatio, 1)}%` },
        ],
        steps: [
          { title: "Monthly interest rate (r)", expression: `${fmt(annualRate, 3)}% / 12 / 100 = ${r.toFixed(6)}` },
          { title: "Total monthly payments (n)", expression: `${fmt(years, 2)} × 12 = ${n}` },
          r === 0
            ? { title: "Zero-interest payment", expression: `${fmt(principal, 2)} / ${n} = ${fmt(monthly, precision)}` }
            : {
                title: "Apply amortization formula",
                expression: `M = P × [r(1+r)^n] / [(1+r)^n − 1] = ${fmtMoney(monthly, currency, precision)}`,
              },
          { title: "Total interest", expression: `(${fmtMoney(monthly, currency, 2)} × ${n}) − ${fmtMoney(principal, currency, 2)} = ${fmtMoney(totalInterest, currency, precision)}` },
        ],
        summary: `For a ${fmtMoney(principal, currency, 0)} loan at ${fmt(annualRate, 2)}% over ${fmt(years, 1)} years, your monthly payment is ${fmtMoney(monthly, currency, precision)} with ${fmtMoney(totalInterest, currency, precision)} in total interest.`,
        breakdownBar: [
          { label: "Principal", value: principal, color: "charcoal" },
          { label: "Total Interest", value: Math.max(0, totalInterest), color: "pink" },
        ],
      };
    }

    case "simple-interest-calculator": {
      const p = num(values.principal);
      const r = num(values.annualRate);
      const t = num(values.years);
      if (Number.isNaN(p) || p < 0) return fail("Enter a valid principal amount.");
      if (Number.isNaN(r) || r < 0) return fail("Interest rate cannot be negative.");
      if (Number.isNaN(t) || t < 0) return fail("Time period cannot be negative.");
      const interest = (p * r * t) / 100;
      const total = p + interest;
      return {
        primaryLabel: "Total Interest Earned",
        primaryValue: fmtMoney(interest, currency, precision),
        secondaryMetrics: [
          { label: "Final total amount", value: fmtMoney(total, currency, precision), highlight: true },
          { label: "Principal amount", value: fmtMoney(p, currency, precision) },
          { label: "Interest per year", value: fmtMoney(t > 0 ? interest / t : 0, currency, precision) },
        ],
        steps: [
          { title: "Identify the formula", expression: "I = (P × R × T) / 100" },
          { title: "Substitute your values", expression: `I = (${fmt(p, 2)} × ${fmt(r, 2)} × ${fmt(t, 2)}) / 100` },
          { title: "Compute interest", expression: `I = ${fmtMoney(interest, currency, precision)}` },
          { title: "Add to principal", expression: `A = P + I = ${fmtMoney(total, currency, precision)}` },
        ],
        summary: `Simple interest on ${fmtMoney(p, currency, 0)} at ${fmt(r, 2)}% for ${fmt(t, 1)} years is ${fmtMoney(interest, currency, precision)}, giving a total of ${fmtMoney(total, currency, precision)}.`,
        breakdownBar: [
          { label: "Principal", value: p, color: "charcoal" },
          { label: "Interest", value: interest, color: "yellow" },
        ],
      };
    }

    case "compound-interest-calculator": {
      const p = num(values.principal);
      const r = num(values.annualRate) / 100;
      const t = num(values.years);
      const n = num(values.compoundsPerYear, 12);
      if (Number.isNaN(p) || p < 0) return fail("Enter a valid principal amount.");
      if (Number.isNaN(r) || r < 0) return fail("Interest rate cannot be negative.");
      if (Number.isNaN(t) || t < 0) return fail("Time period cannot be negative.");
      if (Number.isNaN(n) || n <= 0) return fail("Compounding frequency must be greater than zero.");
      const amount = p * Math.pow(1 + r / n, n * t);
      const interest = amount - p;
      const apy = (Math.pow(1 + r / n, n) - 1) * 100;
      return {
        primaryLabel: "Future Value",
        primaryValue: fmtMoney(amount, currency, precision),
        secondaryMetrics: [
          { label: "Total interest earned", value: fmtMoney(interest, currency, precision), highlight: true },
          { label: "Principal invested", value: fmtMoney(p, currency, precision) },
          { label: "Effective annual rate (APY)", value: `${fmt(apy, 2)}%` },
          { label: "Compounding periods", value: `${fmt(n * t, 0)}` },
        ],
        steps: [
          { title: "Identify the formula", expression: "A = P × (1 + r / n)^(n × t)" },
          { title: "Substitute your values", expression: `A = ${fmt(p, 2)} × (1 + ${r.toFixed(4)} / ${n})^(${n} × ${t})` },
          { title: "Evaluate growth factor", expression: `Factor = ${Math.pow(1 + r / n, n * t).toFixed(6)}` },
          { title: "Compute final amount & interest", expression: `A = ${fmtMoney(amount, currency, precision)}; Interest = ${fmtMoney(interest, currency, precision)}` },
        ],
        summary: `Compounded ${n} times per year at ${fmt(r * 100, 2)}%, ${fmtMoney(p, currency, 0)} grows to ${fmtMoney(amount, currency, precision)} after ${fmt(t, 1)} years.`,
        breakdownBar: [
          { label: "Principal", value: p, color: "charcoal" },
          { label: "Compound Interest", value: interest, color: "yellow" },
        ],
      };
    }

    case "savings-calculator": {
      const initial = num(values.initialDeposit, 0);
      const monthly = num(values.monthlyContribution, 0);
      const annualRate = num(values.annualRate, 0) / 100;
      const years = num(values.years);
      if (Number.isNaN(initial) || initial < 0) return fail("Initial deposit cannot be negative.");
      if (Number.isNaN(monthly) || monthly < 0) return fail("Monthly contribution cannot be negative.");
      if (Number.isNaN(annualRate) || annualRate < 0) return fail("Annual interest rate cannot be negative.");
      if (Number.isNaN(years) || years <= 0) return fail("Time period must be greater than 0 years.");
      const months = Math.round(years * 12);
      const r = annualRate / 12;
      const futureInitial = initial * Math.pow(1 + r, months);
      const futureContrib = r === 0 ? monthly * months : monthly * ((Math.pow(1 + r, months) - 1) / r);
      const total = futureInitial + futureContrib;
      const totalContrib = initial + monthly * months;
      const interestEarned = total - totalContrib;
      return {
        primaryLabel: "Estimated Future Savings",
        primaryValue: fmtMoney(total, currency, precision),
        secondaryMetrics: [
          { label: "Total contributions", value: fmtMoney(totalContrib, currency, precision) },
          { label: "Interest earned", value: fmtMoney(interestEarned, currency, precision), highlight: true },
          { label: "Total months", value: `${months}` },
        ],
        steps: [
          { title: "Grow initial deposit", expression: `${fmt(initial, 2)} × (1 + ${r.toFixed(5)})^${months} = ${fmtMoney(futureInitial, currency, 2)}` },
          { title: "Grow monthly contributions", expression: `FV(contrib) = ${fmtMoney(futureContrib, currency, 2)}` },
          { title: "Sum both components", expression: `${fmtMoney(futureInitial, currency, 2)} + ${fmtMoney(futureContrib, currency, 2)} = ${fmtMoney(total, currency, precision)}` },
          { title: "Subtract total deposited", expression: `Interest = ${fmtMoney(total, currency, 2)} − ${fmtMoney(totalContrib, currency, 2)} = ${fmtMoney(interestEarned, currency, precision)}` },
        ],
        summary: `Starting with ${fmtMoney(initial, currency, 0)} and saving ${fmtMoney(monthly, currency, 0)}/month at ${fmt(annualRate * 100, 2)}% yields ${fmtMoney(total, currency, precision)} after ${fmt(years, 1)} years.`,
        breakdownBar: [
          { label: "Deposits", value: totalContrib, color: "charcoal" },
          { label: "Interest", value: Math.max(0, interestEarned), color: "yellow" },
        ],
      };
    }

    case "salary-calculator": {
      const amount = num(values.amount);
      const period = values.payPeriod || "annual";
      const hoursPerWeek = num(values.hoursPerWeek, 40);
      const weeksPerYear = num(values.weeksPerYear, 52);
      if (Number.isNaN(amount) || amount < 0) return fail("Enter a valid salary or wage amount.");
      if (Number.isNaN(hoursPerWeek) || hoursPerWeek <= 0) return fail("Hours per week must be greater than 0.");
      if (Number.isNaN(weeksPerYear) || weeksPerYear <= 0) return fail("Weeks per year must be greater than 0.");

      let annual = amount;
      if (period === "hourly") annual = amount * hoursPerWeek * weeksPerYear;
      else if (period === "daily") annual = amount * 5 * weeksPerYear;
      else if (period === "weekly") annual = amount * weeksPerYear;
      else if (period === "biweekly") annual = amount * (weeksPerYear / 2);
      else if (period === "monthly") annual = amount * 12;

      const monthly = annual / 12;
      const biweekly = annual / (weeksPerYear / 2);
      const weekly = annual / weeksPerYear;
      const daily = weekly / 5;
      const hourly = weekly / hoursPerWeek;

      return {
        primaryLabel: "Annual Gross Salary",
        primaryValue: fmtMoney(annual, currency, precision),
        secondaryMetrics: [
          { label: "Monthly", value: fmtMoney(monthly, currency, precision) },
          { label: "Bi-weekly", value: fmtMoney(biweekly, currency, precision) },
          { label: "Weekly", value: fmtMoney(weekly, currency, precision) },
          { label: "Daily (5-day week)", value: fmtMoney(daily, currency, precision) },
          { label: "Hourly", value: fmtMoney(hourly, currency, precision), highlight: true },
        ],
        steps: [
          { title: "Normalize to annual gross pay", expression: `Annual = ${fmtMoney(annual, currency, precision)}` },
          { title: "Divide by 12 months", expression: `Monthly = ${fmtMoney(monthly, currency, precision)}` },
          { title: `Divide by ${weeksPerYear} weeks`, expression: `Weekly = ${fmtMoney(weekly, currency, precision)}` },
          { title: `Divide by ${hoursPerWeek} hours/week`, expression: `Hourly = ${fmtMoney(hourly, currency, precision)}` },
        ],
        summary: `This equals ${fmtMoney(annual, currency, 0)} per year (${fmtMoney(monthly, currency, 0)}/month or ${fmtMoney(hourly, currency, 2)}/hour before taxes).`,
      };
    }

    /* ============ HEALTH (4) ============ */
    case "bmi-calculator": {
      const unitSystem = values.unitSystem || "metric";
      const weight = num(values.weight);
      const height = num(values.height);
      if (Number.isNaN(weight) || weight <= 0) return fail("Enter a valid weight greater than 0.");
      if (Number.isNaN(height) || height <= 0) return fail("Enter a valid height greater than 0.");

      let bmi = 0;
      let weightKg = weight;
      let heightM = height / 100;
      const steps: CalculationStep[] = [];
      if (unitSystem === "metric") {
        heightM = height / 100;
        bmi = weight / (heightM * heightM);
        steps.push({ title: "Convert height to meters", expression: `${fmt(height, 1)} cm / 100 = ${fmt(heightM, 3)} m` });
        steps.push({ title: "Square the height", expression: `${fmt(heightM, 3)}² = ${fmt(heightM * heightM, 4)} m²` });
        steps.push({ title: "Divide weight by height²", expression: `${fmt(weight, 1)} / ${fmt(heightM * heightM, 4)} = ${fmt(bmi, 2)}` });
      } else {
        bmi = (weight / (height * height)) * 703;
        weightKg = weight * 0.45359237;
        heightM = height * 0.0254;
        steps.push({ title: "Imperial BMI formula", expression: "BMI = (weight in lb / height in in²) × 703" });
        steps.push({ title: "Substitute your values", expression: `(${fmt(weight, 1)} / ${fmt(height, 1)}²) × 703 = ${fmt(bmi, 2)}` });
      }

      let category = "Normal weight";
      if (bmi < 18.5) category = "Underweight";
      else if (bmi < 25) category = "Normal weight";
      else if (bmi < 30) category = "Overweight";
      else category = "Obesity";

      const minHealthyKg = 18.5 * heightM * heightM;
      const maxHealthyKg = 24.9 * heightM * heightM;
      const healthyRange =
        unitSystem === "metric"
          ? `${fmt(minHealthyKg, 1)} – ${fmt(maxHealthyKg, 1)} kg`
          : `${fmt(minHealthyKg / 0.45359237, 1)} – ${fmt(maxHealthyKg / 0.45359237, 1)} lb`;

      return {
        primaryLabel: "Body Mass Index (BMI)",
        primaryValue: fmt(bmi, 1),
        primaryUnit: "kg/m²",
        secondaryMetrics: [
          { label: "WHO category", value: category, highlight: true },
          { label: "Healthy reference range", value: healthyRange },
          { label: "Weight (kg)", value: `${fmt(weightKg, 1)} kg` },
        ],
        steps,
        summary: `Your estimated BMI is ${fmt(bmi, 1)}, which falls in the "${category}" category for adults.`,
      };
    }

    case "bmr-calculator": {
      const gender = values.gender || "male";
      const age = num(values.age);
      const weightKg = num(values.weightKg);
      const heightCm = num(values.heightCm);
      if (Number.isNaN(age) || age <= 0 || age > 120) return fail("Enter a valid age between 1 and 120.");
      if (Number.isNaN(weightKg) || weightKg <= 0) return fail("Enter a valid weight in kilograms.");
      if (Number.isNaN(heightCm) || heightCm <= 0) return fail("Enter a valid height in centimeters.");

      const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
      const bmr = gender === "male" ? base + 5 : base - 161;
      const offsetStr = gender === "male" ? "+ 5" : "− 161";

      return {
        primaryLabel: "Estimated BMR (Mifflin-St Jeor)",
        primaryValue: fmt(bmr, 0),
        primaryUnit: "kcal/day",
        secondaryMetrics: [
          { label: "Sedentary TDEE (×1.2)", value: `${fmt(bmr * 1.2, 0)} kcal` },
          { label: "Lightly active (×1.375)", value: `${fmt(bmr * 1.375, 0)} kcal` },
          { label: "Moderately active (×1.55)", value: `${fmt(bmr * 1.55, 0)} kcal` },
          { label: "Very active (×1.725)", value: `${fmt(bmr * 1.725, 0)} kcal` },
        ],
        steps: [
          { title: "Mifflin-St Jeor base term", expression: `(10 × ${fmt(weightKg, 1)}) + (6.25 × ${fmt(heightCm, 1)}) − (5 × ${age})` },
          { title: "Evaluate base sum", expression: `${fmt(10 * weightKg, 1)} + ${fmt(6.25 * heightCm, 1)} − ${fmt(5 * age, 1)} = ${fmt(base, 1)}` },
          { title: `Apply sex constant (${gender})`, expression: `${fmt(base, 1)} ${offsetStr} = ${fmt(bmr, 0)} kcal/day` },
        ],
        summary: `Your estimated Basal Metabolic Rate is about ${fmt(bmr, 0)} calories per day at rest.`,
      };
    }

    case "calorie-calculator": {
      const gender = values.gender || "male";
      const age = num(values.age);
      const weightKg = num(values.weightKg);
      const heightCm = num(values.heightCm);
      const activity = num(values.activityLevel, 1.55);
      if (Number.isNaN(age) || age <= 0 || age > 120) return fail("Enter a valid age between 1 and 120.");
      if (Number.isNaN(weightKg) || weightKg <= 0) return fail("Enter a valid weight in kilograms.");
      if (Number.isNaN(heightCm) || heightCm <= 0) return fail("Enter a valid height in centimeters.");

      const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (gender === "male" ? 5 : -161);
      const tdee = bmr * activity;
      return {
        primaryLabel: "Estimated Daily Maintenance Calories",
        primaryValue: fmt(tdee, 0),
        primaryUnit: "kcal/day",
        secondaryMetrics: [
          { label: "Estimated BMR", value: `${fmt(bmr, 0)} kcal/day` },
          { label: "Mild weight loss (−250)", value: `${fmt(Math.max(1200, tdee - 250), 0)} kcal/day` },
          { label: "Moderate loss (−500)", value: `${fmt(Math.max(1200, tdee - 500), 0)} kcal/day`, highlight: true },
          { label: "Mild gain (+250)", value: `${fmt(tdee + 250, 0)} kcal/day` },
        ],
        steps: [
          { title: "Calculate BMR (Mifflin-St Jeor)", expression: `BMR = ${fmt(bmr, 0)} kcal/day` },
          { title: "Multiply by activity factor", expression: `TDEE = ${fmt(bmr, 0)} × ${activity} = ${fmt(tdee, 0)} kcal/day` },
          { title: "Goal adjustments", expression: `−500 kcal/day ≈ 0.45 kg (1 lb)/week deficit estimate` },
        ],
        summary: `To maintain your current weight at this activity level, your estimated energy need is ${fmt(tdee, 0)} kcal/day.`,
      };
    }

    case "ideal-weight-calculator": {
      const gender = values.gender || "male";
      const heightCm = num(values.heightCm);
      if (Number.isNaN(heightCm) || heightCm < 120 || heightCm > 250) {
        return fail("Enter a valid adult height between 120 cm and 250 cm.");
      }
      const inches = heightCm / 2.54;
      const over60 = Math.max(0, inches - 60);
      const devine = gender === "male" ? 50 + 2.3 * over60 : 45.5 + 2.3 * over60;
      const robinson = gender === "male" ? 52 + 1.9 * over60 : 49 + 1.7 * over60;
      const miller = gender === "male" ? 56.2 + 1.41 * over60 : 53.1 + 1.36 * over60;
      const hM = heightCm / 100;
      const bmiLow = 18.5 * hM * hM;
      const bmiHigh = 24.9 * hM * hM;
      return {
        primaryLabel: "Devine Formula Estimate",
        primaryValue: `${fmt(devine, 1)} kg`,
        primaryUnit: `(${fmt(devine / 0.45359237, 1)} lb)`,
        secondaryMetrics: [
          { label: "Healthy BMI range (18.5–24.9)", value: `${fmt(bmiLow, 1)} – ${fmt(bmiHigh, 1)} kg`, highlight: true },
          { label: "Robinson formula", value: `${fmt(robinson, 1)} kg` },
          { label: "Miller formula", value: `${fmt(miller, 1)} kg` },
        ],
        steps: [
          { title: "Convert height to inches", expression: `${fmt(heightCm, 1)} cm / 2.54 = ${fmt(inches, 2)} in` },
          { title: "Inches above 5 ft (60 in)", expression: `${fmt(inches, 2)} − 60 = ${fmt(over60, 2)} in` },
          {
            title: "Apply Devine formula",
            expression: `${gender === "male" ? 50 : 45.5} + (2.3 × ${fmt(over60, 2)}) = ${fmt(devine, 1)} kg`,
          },
        ],
        summary: `Reference formulas estimate around ${fmt(devine, 1)} kg, while the healthy adult BMI range for ${fmt(heightCm, 0)} cm is ${fmt(bmiLow, 1)}–${fmt(bmiHigh, 1)} kg.`,
      };
    }

    /* ============ CONVERSIONS (4) ============ */
    case "length-converter":
    case "weight-converter":
    case "speed-converter": {
      const value = num(values.value);
      if (Number.isNaN(value)) return fail("Enter a valid number to convert.");
      const table =
        calculatorId === "length-converter"
          ? LENGTH_UNITS
          : calculatorId === "weight-converter"
          ? WEIGHT_UNITS
          : SPEED_UNITS;
      const fromKey = values.fromUnit || Object.keys(table)[0];
      const toKey = values.toUnit || Object.keys(table)[1];
      const from = table[fromKey];
      const to = table[toKey];
      if (!from || !to) return fail("Select valid units.");
      const baseVal = value * from.toBase;
      const result = baseVal / to.toBase;
      const dec = Math.max(2, precision);
      return {
        primaryLabel: `${fmt(value, dec)} ${from.symbol} in ${to.label}`,
        primaryValue: fmt(result, dec),
        primaryUnit: to.symbol,
        secondaryMetrics: [
          { label: "Conversion factor", value: `1 ${from.symbol} = ${fmt(from.toBase / to.toBase, 6)} ${to.symbol}` },
          { label: "Inverse factor", value: `1 ${to.symbol} = ${fmt(to.toBase / from.toBase, 6)} ${from.symbol}` },
        ],
        steps: [
          { title: "Convert to base unit", expression: `${fmt(value, 4)} × ${from.toBase} = ${fmt(baseVal, 6)}` },
          { title: `Convert to ${to.label}`, expression: `${fmt(baseVal, 6)} / ${to.toBase} = ${fmt(result, dec)} ${to.symbol}` },
        ],
        summary: `${fmt(value, dec)} ${from.label.toLowerCase()} equals ${fmt(result, dec)} ${to.label.toLowerCase()}.`,
      };
    }

    case "temperature-converter": {
      const value = num(values.value);
      const from = values.fromUnit || "C";
      const to = values.toUnit || "F";
      if (Number.isNaN(value)) return fail("Enter a valid temperature value.");
      const { result, steps } = convertTemperature(value, from, to);
      const unitSym = to === "K" ? "K" : `°${to}`;
      const fromSym = from === "K" ? "K" : `°${from}`;
      const cVal = convertTemperature(value, from, "C").result;
      const fVal = convertTemperature(value, from, "F").result;
      const kVal = convertTemperature(value, from, "K").result;
      return {
        primaryLabel: `${fmt(value, precision)} ${fromSym} converted`,
        primaryValue: fmt(result, precision),
        primaryUnit: unitSym,
        secondaryMetrics: [
          { label: "Celsius", value: `${fmt(cVal, 2)} °C` },
          { label: "Fahrenheit", value: `${fmt(fVal, 2)} °F` },
          { label: "Kelvin", value: `${fmt(kVal, 2)} K` },
        ],
        steps,
        summary: `${fmt(value, precision)} ${fromSym} is equal to ${fmt(result, precision)} ${unitSym}.`,
      };
    }

    /* ============ EVERYDAY (4) ============ */
    case "fuel-cost-calculator": {
      const distance = num(values.distance);
      const efficiency = num(values.efficiency);
      const fuelPrice = num(values.fuelPrice);
      const mode = values.efficiencyMode || "l-per-100km";
      if (Number.isNaN(distance) || distance < 0) return fail("Enter a valid trip distance.");
      if (Number.isNaN(efficiency) || efficiency <= 0) return fail("Fuel efficiency must be greater than 0.");
      if (Number.isNaN(fuelPrice) || fuelPrice < 0) return fail("Fuel price cannot be negative.");

      let fuelNeeded = 0;
      let fuelUnit = "L";
      const steps: CalculationStep[] = [];
      if (mode === "mpg") {
        fuelNeeded = distance / efficiency;
        fuelUnit = "gal";
        steps.push({ title: "Calculate fuel needed (gallons)", expression: `${fmt(distance, 1)} mi / ${fmt(efficiency, 1)} mpg = ${fmt(fuelNeeded, 2)} gal` });
      } else if (mode === "km-per-l") {
        fuelNeeded = distance / efficiency;
        fuelUnit = "L";
        steps.push({ title: "Calculate fuel needed (liters)", expression: `${fmt(distance, 1)} km / ${fmt(efficiency, 1)} km/L = ${fmt(fuelNeeded, 2)} L` });
      } else {
        fuelNeeded = (distance / 100) * efficiency;
        fuelUnit = "L";
        steps.push({ title: "Calculate fuel needed (liters)", expression: `(${fmt(distance, 1)} / 100) × ${fmt(efficiency, 1)} = ${fmt(fuelNeeded, 2)} L` });
      }
      const totalCost = fuelNeeded * fuelPrice;
      const costPerDist = distance > 0 ? totalCost / distance : 0;
      steps.push({ title: "Multiply by fuel price", expression: `${fmt(fuelNeeded, 2)} ${fuelUnit} × ${fmtMoney(fuelPrice, currency, 2)} = ${fmtMoney(totalCost, currency, precision)}` });

      return {
        primaryLabel: "Estimated Trip Fuel Cost",
        primaryValue: fmtMoney(totalCost, currency, precision),
        secondaryMetrics: [
          { label: "Fuel required", value: `${fmt(fuelNeeded, 2)} ${fuelUnit}`, highlight: true },
          { label: mode === "mpg" ? "Cost per mile" : "Cost per km", value: fmtMoney(costPerDist, currency, 3) },
          { label: "Round-trip estimate", value: fmtMoney(totalCost * 2, currency, precision) },
        ],
        steps,
        summary: `A one-way trip of ${fmt(distance, 0)} ${mode === "mpg" ? "miles" : "km"} uses about ${fmt(fuelNeeded, 2)} ${fuelUnit} and costs ${fmtMoney(totalCost, currency, precision)}.`,
      };
    }

    case "tip-calculator": {
      const bill = num(values.billAmount);
      const tipPct = num(values.tipPercent, 15);
      const people = Math.max(1, Math.round(num(values.people, 1)));
      if (Number.isNaN(bill) || bill < 0) return fail("Enter a valid bill amount.");
      if (Number.isNaN(tipPct) || tipPct < 0) return fail("Tip percentage cannot be negative.");
      const tipAmount = (bill * tipPct) / 100;
      const total = bill + tipAmount;
      const perPerson = total / people;
      const tipPerPerson = tipAmount / people;
      return {
        primaryLabel: people > 1 ? "Total Per Person" : "Total Bill with Tip",
        primaryValue: fmtMoney(perPerson, currency, precision),
        secondaryMetrics: [
          { label: "Tip amount", value: fmtMoney(tipAmount, currency, precision), highlight: true },
          { label: "Grand total", value: fmtMoney(total, currency, precision) },
          { label: "Tip per person", value: fmtMoney(tipPerPerson, currency, precision) },
        ],
        steps: [
          { title: "Calculate tip", expression: `${fmt(bill, 2)} × (${fmt(tipPct, 1)} / 100) = ${fmtMoney(tipAmount, currency, 2)}` },
          { title: "Add tip to bill", expression: `${fmtMoney(bill, currency, 2)} + ${fmtMoney(tipAmount, currency, 2)} = ${fmtMoney(total, currency, 2)}` },
          ...(people > 1 ? [{ title: "Split equally", expression: `${fmtMoney(total, currency, 2)} / ${people} = ${fmtMoney(perPerson, currency, precision)} per person` }] : []),
        ],
        summary: `A ${fmt(tipPct, 1)}% tip on ${fmtMoney(bill, currency, 2)} is ${fmtMoney(tipAmount, currency, 2)}. Total is ${fmtMoney(total, currency, 2)}${people > 1 ? ` (${fmtMoney(perPerson, currency, 2)} each for ${people} people)` : ""}.`,
        breakdownBar: bill > 0 ? [
          { label: "Base Bill", value: bill, color: "charcoal" },
          { label: "Tip", value: tipAmount, color: "pink" },
        ] : undefined,
      };
    }

    case "gpa-calculator": {
      const raw = (values.courses || "").trim();
      if (!raw) return fail("Enter courses as 'grade, credits' one per line (e.g., 4.0, 3).");
      const lines = raw.split(/\n+/).map((l) => l.trim()).filter(Boolean);
      const letterMap: Record<string, number> = {
        "A+": 4.0, A: 4.0, "A-": 3.7,
        "B+": 3.3, B: 3.0, "B-": 2.7,
        "C+": 2.3, C: 2.0, "C-": 1.7,
        "D+": 1.3, D: 1.0, "D-": 0.7,
        F: 0.0,
      };
      let totalPoints = 0;
      let totalCredits = 0;
      const steps: CalculationStep[] = [];
      for (let i = 0; i < lines.length; i++) {
        const parts = lines[i].split(/[,\s]+/).filter(Boolean);
        if (parts.length < 2) {
          return fail(`Line ${i + 1} needs both grade and credits (e.g., "A, 3" or "3.7, 4").`);
        }
        const gRaw = parts[0].toUpperCase();
        const gradeVal = gRaw in letterMap ? letterMap[gRaw] : Number(gRaw);
        const credits = Number(parts[1]);
        if (!Number.isFinite(gradeVal) || gradeVal < 0 || gradeVal > 5) {
          return fail(`Invalid grade "${parts[0]}" on line ${i + 1}. Use A–F or 0.0–4.0.`);
        }
        if (!Number.isFinite(credits) || credits <= 0) {
          return fail(`Invalid credits "${parts[1]}" on line ${i + 1}.`);
        }
        const qPts = gradeVal * credits;
        totalPoints += qPts;
        totalCredits += credits;
        steps.push({
          title: `Course ${i + 1}`,
          expression: `${gradeVal.toFixed(2)} × ${credits} cr = ${qPts.toFixed(2)} pts`,
        });
      }
      const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
      steps.push({
        title: "Divide total quality points by credits",
        expression: `${totalPoints.toFixed(2)} / ${totalCredits} = ${gpa.toFixed(2)}`,
      });
      return {
        primaryLabel: "Cumulative GPA",
        primaryValue: gpa.toFixed(2),
        primaryUnit: "/ 4.00",
        secondaryMetrics: [
          { label: "Total credits", value: fmt(totalCredits, 1) },
          { label: "Total quality points", value: fmt(totalPoints, 2) },
          { label: "Courses counted", value: String(lines.length) },
        ],
        steps,
        summary: `Across ${lines.length} courses (${fmt(totalCredits, 1)} credits), your GPA is ${gpa.toFixed(2)}.`,
      };
    }

    case "grade-calculator": {
      const currentGrade = num(values.currentGrade);
      const desiredGrade = num(values.desiredGrade);
      const finalWeight = num(values.finalWeight);
      if (Number.isNaN(currentGrade) || currentGrade < 0) return fail("Enter a valid current grade percentage.");
      if (Number.isNaN(desiredGrade) || desiredGrade < 0) return fail("Enter a valid target grade percentage.");
      if (Number.isNaN(finalWeight) || finalWeight <= 0 || finalWeight > 100) {
        return fail("Final exam weight must be between 1% and 100%.");
      }
      const w = finalWeight / 100;
      const needed = (desiredGrade - currentGrade * (1 - w)) / w;
      const status =
        needed <= 0
          ? "Already achieved!"
          : needed <= 100
          ? "Achievable"
          : "Exceeds 100% (extra credit needed)";
      return {
        primaryLabel: "Score Needed on Final Exam",
        primaryValue: `${fmt(needed, 1)}%`,
        secondaryMetrics: [
          { label: "Status", value: status, highlight: true },
          { label: "Current weight completed", value: `${fmt(100 - finalWeight, 1)}%` },
          { label: "Final exam weight", value: `${fmt(finalWeight, 1)}%` },
        ],
        steps: [
          { title: "Identify the formula", expression: "Required = (Target − Current × (1 − w)) / w" },
          { title: "Substitute decimal weight w", expression: `w = ${finalWeight} / 100 = ${w.toFixed(2)}` },
          { title: "Compute weighted current contribution", expression: `${fmt(currentGrade, 1)} × ${(1 - w).toFixed(2)} = ${fmt(currentGrade * (1 - w), 2)}` },
          { title: "Solve for final exam score", expression: `(${fmt(desiredGrade, 1)} − ${fmt(currentGrade * (1 - w), 2)}) / ${w.toFixed(2)} = ${fmt(needed, 2)}%` },
        ],
        summary: `To finish with ${fmt(desiredGrade, 1)}%, you need ${fmt(needed, 1)}% on the final exam worth ${fmt(finalWeight, 1)}%.`,
      };
    }

    /* ============ PHASE 2: FINANCIAL, CONSTRUCTION, ENGINEERING, BUSINESS, HEALTH, DATE ============ */
    case "mortgage-calculator": {
      const homePrice = num(values.homePrice);
      const downPayment = num(values.downPayment, 0);
      const annualRate = num(values.annualRate);
      const years = num(values.termYears);
      const annualTax = num(values.annualPropertyTax, 0);
      const annualIns = num(values.annualInsurance, 0);
      if (Number.isNaN(homePrice) || homePrice <= 0) return fail("Enter a home price greater than 0.");
      if (Number.isNaN(downPayment) || downPayment < 0 || downPayment >= homePrice) {
        return fail("Down payment must be non-negative and less than the home price.");
      }
      if (Number.isNaN(annualRate) || annualRate < 0) return fail("Interest rate cannot be negative.");
      if (Number.isNaN(years) || years <= 0) return fail("Loan term must be greater than 0 years.");
      const loanAmount = homePrice - downPayment;
      const n = Math.round(years * 12);
      const r = annualRate / 100 / 12;
      const piMonthly =
        r === 0
          ? loanAmount / n
          : (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const taxMonthly = annualTax / 12;
      const insMonthly = annualIns / 12;
      const totalMonthly = piMonthly + taxMonthly + insMonthly;
      const totalInterest = piMonthly * n - loanAmount;
      const downPct = (downPayment / homePrice) * 100;
      return {
        primaryLabel: "Estimated Monthly Mortgage",
        primaryValue: fmtMoney(totalMonthly, currency, precision),
        secondaryMetrics: [
          { label: "Principal & Interest", value: fmtMoney(piMonthly, currency, precision), highlight: true },
          { label: "Loan amount", value: fmtMoney(loanAmount, currency, 0) },
          { label: "Down payment (%)", value: `${fmt(downPct, 1)}%` },
          { label: "Total interest", value: fmtMoney(totalInterest, currency, 0) },
          { label: "Tax + Insurance / mo", value: fmtMoney(taxMonthly + insMonthly, currency, precision) },
        ],
        steps: [
          { title: "Calculate loan principal", expression: `${fmtMoney(homePrice, currency, 0)} − ${fmtMoney(downPayment, currency, 0)} = ${fmtMoney(loanAmount, currency, 0)}` },
          { title: "Monthly rate & payment count", expression: `r = ${r.toFixed(6)}, n = ${n} months` },
          { title: "Principal & Interest payment", expression: `M = ${fmtMoney(piMonthly, currency, precision)} / month` },
          ...(taxMonthly + insMonthly > 0
            ? [{ title: "Add property tax & insurance", expression: `${fmtMoney(piMonthly, currency, 2)} + ${fmtMoney(taxMonthly, currency, 2)} + ${fmtMoney(insMonthly, currency, 2)} = ${fmtMoney(totalMonthly, currency, precision)}` }]
            : []),
        ],
        summary: `Borrowing ${fmtMoney(loanAmount, currency, 0)} at ${fmt(annualRate, 2)}% for ${fmt(years, 0)} years gives an estimated ${fmtMoney(totalMonthly, currency, precision)}/month payment.`,
        breakdownBar: [
          { label: "Principal", value: loanAmount, color: "charcoal" },
          { label: "Total Interest", value: Math.max(0, totalInterest), color: "yellow" },
        ],
      };
    }

    case "sip-calculator": {
      const monthly = num(values.monthlyInvestment);
      const annualReturn = num(values.expectedReturn);
      const years = num(values.years);
      if (Number.isNaN(monthly) || monthly <= 0) return fail("Enter a monthly SIP amount greater than 0.");
      if (Number.isNaN(annualReturn) || annualReturn < 0) return fail("Expected annual return cannot be negative.");
      if (Number.isNaN(years) || years <= 0) return fail("Investment duration must be greater than 0 years.");
      const n = Math.round(years * 12);
      const i = annualReturn / 100 / 12;
      // Standard SIP annuity-due formula (invested at start of each month)
      const fv = i === 0 ? monthly * n : monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
      const invested = monthly * n;
      const gains = fv - invested;
      return {
        primaryLabel: "Estimated Maturity Value",
        primaryValue: fmtMoney(fv, currency, precision),
        secondaryMetrics: [
          { label: "Total invested", value: fmtMoney(invested, currency, 0) },
          { label: "Estimated wealth gain", value: fmtMoney(gains, currency, 0), highlight: true },
          { label: "Total monthly installments", value: `${n}` },
        ],
        steps: [
          { title: "Convert annual rate to monthly", expression: `i = ${fmt(annualReturn, 2)}% / 12 / 100 = ${i.toFixed(6)}` },
          { title: "Calculate total months", expression: `n = ${fmt(years, 1)} × 12 = ${n}` },
          { title: "Apply SIP annuity-due formula", expression: `FV = P × [((1+i)^n − 1) / i] × (1+i) = ${fmtMoney(fv, currency, precision)}` },
          { title: "Subtract total invested", expression: `Gain = ${fmtMoney(fv, currency, 0)} − ${fmtMoney(invested, currency, 0)} = ${fmtMoney(gains, currency, 0)}` },
        ],
        summary: `Investing ${fmtMoney(monthly, currency, 0)}/month at ${fmt(annualReturn, 1)}% for ${fmt(years, 0)} years yields an estimated ${fmtMoney(fv, currency, precision)} (${fmtMoney(gains, currency, 0)} gain).`,
        breakdownBar: [
          { label: "Invested", value: invested, color: "charcoal" },
          { label: "Est. Returns", value: Math.max(0, gains), color: "yellow" },
        ],
      };
    }

    case "gst-sales-tax-calculator": {
      const amount = num(values.amount);
      const rate = num(values.taxRate);
      const mode = values.mode || "add";
      if (Number.isNaN(amount) || amount < 0) return fail("Enter a valid non-negative amount.");
      if (Number.isNaN(rate) || rate < 0) return fail("Tax rate cannot be negative.");
      if (mode === "add") {
        const tax = (amount * rate) / 100;
        const total = amount + tax;
        return {
          primaryLabel: "Total Price (Tax Inclusive)",
          primaryValue: fmtMoney(total, currency, precision),
          secondaryMetrics: [
            { label: "Base amount (pre-tax)", value: fmtMoney(amount, currency, precision) },
            { label: `Tax amount (${fmt(rate, 2)}%)`, value: fmtMoney(tax, currency, precision), highlight: true },
          ],
          steps: [
            { title: "Calculate tax amount", expression: `${fmt(amount, 2)} × (${fmt(rate, 2)} / 100) = ${fmtMoney(tax, currency, precision)}` },
            { title: "Add tax to base price", expression: `${fmt(amount, 2)} + ${fmt(tax, 2)} = ${fmtMoney(total, currency, precision)}` },
          ],
          summary: `Adding ${fmt(rate, 2)}% tax to ${fmtMoney(amount, currency, precision)} adds ${fmtMoney(tax, currency, precision)} for a total of ${fmtMoney(total, currency, precision)}.`,
          breakdownBar: amount > 0 ? [
            { label: "Net Price", value: amount, color: "charcoal" },
            { label: "Tax", value: tax, color: "yellow" },
          ] : undefined,
        };
      }
      // remove tax (inclusive -> exclusive)
      const base = amount / (1 + rate / 100);
      const tax = amount - base;
      return {
        primaryLabel: "Pre-Tax Base Amount",
        primaryValue: fmtMoney(base, currency, precision),
        secondaryMetrics: [
          { label: "Tax extracted", value: fmtMoney(tax, currency, precision), highlight: true },
          { label: "Inclusive total", value: fmtMoney(amount, currency, precision) },
        ],
        steps: [
          { title: "Divide inclusive price by (1 + rate/100)", expression: `${fmt(amount, 2)} / (1 + ${fmt(rate / 100, 4)}) = ${fmtMoney(base, currency, precision)}` },
          { title: "Subtract base to isolate tax", expression: `${fmt(amount, 2)} − ${fmt(base, 2)} = ${fmtMoney(tax, currency, precision)}` },
        ],
        summary: `A tax-inclusive price of ${fmtMoney(amount, currency, precision)} at ${fmt(rate, 2)}% contains ${fmtMoney(tax, currency, precision)} in tax (base: ${fmtMoney(base, currency, precision)}).`,
        breakdownBar: amount > 0 ? [
          { label: "Base Price", value: base, color: "charcoal" },
          { label: "Tax", value: tax, color: "yellow" },
        ] : undefined,
      };
    }

    case "concrete-calculator": {
      const unitSystem = values.unitSystem || "metric";
      const length = num(values.length);
      const width = num(values.width);
      const depth = num(values.depth);
      const wastePct = num(values.wastePercent, 10);
      if ([length, width, depth].some((x) => Number.isNaN(x) || x <= 0)) {
        return fail("Enter positive values for length, width, and thickness.");
      }
      if (Number.isNaN(wastePct) || wastePct < 0) return fail("Waste buffer cannot be negative.");
      if (unitSystem === "metric") {
        // length/width in meters, depth in centimeters
        const depthM = depth / 100;
        const netM3 = length * width * depthM;
        const totalM3 = netM3 * (1 + wastePct / 100);
        const totalYd3 = totalM3 / 0.764554857984;
        const bags40kg = Math.ceil(totalM3 / 0.019);
        return {
          primaryLabel: "Total Concrete Volume (with waste)",
          primaryValue: fmt(totalM3, precision),
          primaryUnit: "m³",
          secondaryMetrics: [
            { label: "Net slab volume", value: `${fmt(netM3, precision)} m³` },
            { label: "Cubic yards", value: `${fmt(totalYd3, precision)} yd³` },
            { label: "Est. 40 kg bags", value: `${bags40kg} bags`, highlight: true },
          ],
          steps: [
            { title: "Convert thickness to meters", expression: `${fmt(depth, 1)} cm / 100 = ${fmt(depthM, 3)} m` },
            { title: "Calculate net volume", expression: `${fmt(length, 2)} × ${fmt(width, 2)} × ${fmt(depthM, 3)} = ${fmt(netM3, 3)} m³` },
            { title: `Add ${fmt(wastePct, 0)}% waste buffer`, expression: `${fmt(netM3, 3)} × ${fmt(1 + wastePct / 100, 2)} = ${fmt(totalM3, precision)} m³` },
          ],
          summary: `For a ${fmt(length, 1)} m × ${fmt(width, 1)} m slab (${fmt(depth, 0)} cm thick) with ${fmt(wastePct, 0)}% waste, order about ${fmt(totalM3, precision)} m³ (~${bags40kg} × 40 kg bags).`,
        };
      }
      // imperial: length/width in feet, depth in inches
      const depthFt = depth / 12;
      const netFt3 = length * width * depthFt;
      const totalFt3 = netFt3 * (1 + wastePct / 100);
      const totalYd3 = totalFt3 / 27;
      const bags80lb = Math.ceil(totalFt3 / 0.6);
      return {
        primaryLabel: "Total Concrete Volume (with waste)",
        primaryValue: fmt(totalYd3, precision),
        primaryUnit: "yd³",
        secondaryMetrics: [
          { label: "Total cubic feet", value: `${fmt(totalFt3, precision)} ft³` },
          { label: "Cubic meters", value: `${fmt(totalYd3 * 0.764555, precision)} m³` },
          { label: "Est. 80 lb bags", value: `${bags80lb} bags`, highlight: true },
        ],
        steps: [
          { title: "Convert thickness to feet", expression: `${fmt(depth, 1)} in / 12 = ${fmt(depthFt, 3)} ft` },
          { title: "Calculate net cubic feet", expression: `${fmt(length, 2)} × ${fmt(width, 2)} × ${fmt(depthFt, 3)} = ${fmt(netFt3, 2)} ft³` },
          { title: `Add ${fmt(wastePct, 0)}% waste & convert to yd³`, expression: `${fmt(totalFt3, 2)} / 27 = ${fmt(totalYd3, precision)} yd³` },
        ],
        summary: `For a ${fmt(length, 1)} ft × ${fmt(width, 1)} ft slab (${fmt(depth, 0)} in thick) with ${fmt(wastePct, 0)}% waste, order about ${fmt(totalYd3, precision)} yd³ (~${bags80lb} × 80 lb bags).`,
      };
    }

    case "paint-calculator": {
      const length = num(values.roomLength);
      const width = num(values.roomWidth);
      const height = num(values.wallHeight);
      const doors = Math.max(0, Math.round(num(values.doors, 1)));
      const windows = Math.max(0, Math.round(num(values.windows, 1)));
      const coats = Math.max(1, Math.round(num(values.coats, 2)));
      const coverage = num(values.coveragePerLiter, 10);
      if ([length, width, height].some((x) => Number.isNaN(x) || x <= 0)) {
        return fail("Enter positive room dimensions in meters.");
      }
      if (Number.isNaN(coverage) || coverage <= 0) return fail("Coverage rate must be greater than 0.");
      const perimeter = 2 * (length + width);
      const grossArea = perimeter * height;
      const deductions = doors * 1.9 + windows * 1.4;
      const netArea = Math.max(0, grossArea - deductions);
      const totalPaintArea = netArea * coats;
      const liters = totalPaintArea / coverage;
      const gallons = liters * 0.264172;
      return {
        primaryLabel: "Estimated Paint Needed",
        primaryValue: fmt(liters, precision),
        primaryUnit: "liters",
        secondaryMetrics: [
          { label: "US gallons equiv.", value: `${fmt(gallons, 2)} gal` },
          { label: "Net wall area (1 coat)", value: `${fmt(netArea, 1)} m²` },
          { label: `Total area (${coats} coats)`, value: `${fmt(totalPaintArea, 1)} m²`, highlight: true },
        ],
        steps: [
          { title: "Room perimeter", expression: `2 × (${fmt(length, 2)} + ${fmt(width, 2)}) = ${fmt(perimeter, 2)} m` },
          { title: "Gross wall area minus openings", expression: `${fmt(grossArea, 2)} − (${doors}×1.9 + ${windows}×1.4) = ${fmt(netArea, 2)} m²` },
          { title: `Multiply by ${coats} coat(s)`, expression: `${fmt(netArea, 2)} × ${coats} = ${fmt(totalPaintArea, 2)} m²` },
          { title: "Divide by coverage rate", expression: `${fmt(totalPaintArea, 2)} / ${fmt(coverage, 1)} m²/L = ${fmt(liters, precision)} L` },
        ],
        summary: `Painting ${coats} coat(s) over ${fmt(netArea, 1)} m² of net wall area requires approximately ${fmt(liters, precision)} liters (${fmt(gallons, 2)} US gal).`,
      };
    }

    case "flooring-calculator": {
      const length = num(values.length);
      const width = num(values.width);
      const wastePct = num(values.wastePercent, 10);
      const boxCoverage = num(values.boxCoverage, 2);
      if ([length, width].some((x) => Number.isNaN(x) || x <= 0)) {
        return fail("Enter positive room length and width.");
      }
      if (Number.isNaN(wastePct) || wastePct < 0) return fail("Waste percentage cannot be negative.");
      if (Number.isNaN(boxCoverage) || boxCoverage <= 0) return fail("Coverage per box must be greater than 0.");
      const baseArea = length * width;
      const wasteArea = (baseArea * wastePct) / 100;
      const totalArea = baseArea + wasteArea;
      const boxes = Math.ceil(totalArea / boxCoverage);
      return {
        primaryLabel: "Total Flooring Needed (with waste)",
        primaryValue: fmt(totalArea, precision),
        primaryUnit: "sq units",
        secondaryMetrics: [
          { label: "Room base area", value: fmt(baseArea, precision) },
          { label: `Waste allowance (${fmt(wastePct, 0)}%)`, value: fmt(wasteArea, precision) },
          { label: "Boxes to buy (rounded up)", value: `${boxes} boxes`, highlight: true },
        ],
        steps: [
          { title: "Calculate base area", expression: `${fmt(length, 2)} × ${fmt(width, 2)} = ${fmt(baseArea, precision)}` },
          { title: `Add ${fmt(wastePct, 0)}% cutting waste`, expression: `${fmt(baseArea, 2)} × ${fmt(1 + wastePct / 100, 2)} = ${fmt(totalArea, precision)}` },
          { title: "Divide by box coverage & round up", expression: `ceil(${fmt(totalArea, 2)} / ${fmt(boxCoverage, 2)}) = ${boxes} boxes` },
        ],
        summary: `A ${fmt(length, 1)} × ${fmt(width, 1)} space with ${fmt(wastePct, 0)}% waste needs ${fmt(totalArea, precision)} sq units (${boxes} boxes).`,
      };
    }

    case "ohms-law-calculator": {
      const v = num(values.voltage, NaN);
      const i = num(values.current, NaN);
      const r = num(values.resistance, NaN);
      const hasV = !Number.isNaN(v);
      const hasI = !Number.isNaN(i);
      const hasR = !Number.isNaN(r);
      const count = [hasV, hasI, hasR].filter(Boolean).length;
      if (count < 2) {
        return fail("Enter any two of Voltage (V), Current (I), or Resistance (R).");
      }
      let outV = v;
      let outI = i;
      let outR = r;
      const steps: CalculationStep[] = [];
      if (hasV && hasI && !hasR) {
        if (i === 0) return fail("Current cannot be 0 when solving for Resistance.");
        outR = v / i;
        steps.push({ title: "Solve Resistance (R = V / I)", expression: `${fmt(v, 3)} V / ${fmt(i, 3)} A = ${fmt(outR, precision)} Ω` });
      } else if (hasV && hasR && !hasI) {
        if (r === 0) return fail("Resistance cannot be 0 when solving for Current.");
        outI = v / r;
        steps.push({ title: "Solve Current (I = V / R)", expression: `${fmt(v, 3)} V / ${fmt(r, 3)} Ω = ${fmt(outI, precision)} A` });
      } else if (hasI && hasR && !hasV) {
        outV = i * r;
        steps.push({ title: "Solve Voltage (V = I × R)", expression: `${fmt(i, 3)} A × ${fmt(r, 3)} Ω = ${fmt(outV, precision)} V` });
      } else {
        steps.push({ title: "All three entered (using V & I for power)", expression: `V = ${fmt(v, 3)} V, I = ${fmt(i, 3)} A, R = ${fmt(r, 3)} Ω` });
      }
      const power = outV * outI;
      steps.push({ title: "Calculate Electrical Power (P = V × I)", expression: `${fmt(outV, 3)} V × ${fmt(outI, 3)} A = ${fmt(power, precision)} W` });
      return {
        primaryLabel: "Electrical Power (P)",
        primaryValue: fmt(power, precision),
        primaryUnit: "W",
        secondaryMetrics: [
          { label: "Voltage (V)", value: `${fmt(outV, precision)} V` },
          { label: "Current (I)", value: `${fmt(outI, precision)} A` },
          { label: "Resistance (R)", value: `${fmt(outR, precision)} Ω`, highlight: true },
        ],
        steps,
        summary: `V = ${fmt(outV, precision)} V, I = ${fmt(outI, precision)} A, R = ${fmt(outR, precision)} Ω, Power = ${fmt(power, precision)} W.`,
      };
    }

    case "roi-calculator": {
      const invested = num(values.invested);
      const returned = num(values.returned);
      const years = num(values.years, NaN);
      if (Number.isNaN(invested) || invested <= 0) return fail("Enter an initial investment greater than 0.");
      if (Number.isNaN(returned) || returned < 0) return fail("Final value returned cannot be negative.");
      const profit = returned - invested;
      const roiPct = (profit / invested) * 100;
      const hasYears = !Number.isNaN(years) && years > 0;
      const cagr = hasYears ? (Math.pow(returned / invested, 1 / years) - 1) * 100 : NaN;
      return {
        primaryLabel: "Return on Investment (ROI)",
        primaryValue: `${roiPct >= 0 ? "+" : ""}${fmt(roiPct, precision)}%`,
        secondaryMetrics: [
          { label: "Net profit / loss", value: fmtMoney(profit, currency, precision), highlight: true },
          { label: "Amount invested", value: fmtMoney(invested, currency, 0) },
          { label: "Final value", value: fmtMoney(returned, currency, 0) },
          ...(hasYears ? [{ label: "Annualized ROI (CAGR)", value: `${cagr >= 0 ? "+" : ""}${fmt(cagr, 2)}%` }] : []),
        ],
        steps: [
          { title: "Compute net gain", expression: `${fmtMoney(returned, currency, 2)} − ${fmtMoney(invested, currency, 2)} = ${fmtMoney(profit, currency, 2)}` },
          { title: "Divide by initial investment", expression: `${fmt(profit, 2)} / ${fmt(invested, 2)} = ${fmt(profit / invested, 4)}` },
          { title: "Multiply by 100", expression: `${fmt(roiPct, precision)}%` },
          ...(hasYears ? [{ title: "Annualized CAGR", expression: `(Final / Initial)^(1/${years}) − 1 = ${fmt(cagr, 2)}%` }] : []),
        ],
        summary: `A return of ${fmtMoney(returned, currency, 0)} on ${fmtMoney(invested, currency, 0)} yields ${roiPct >= 0 ? "+" : ""}${fmt(roiPct, precision)}% ROI (${fmtMoney(profit, currency, precision)} net).`,
      };
    }

    case "body-fat-calculator": {
      const gender = values.gender || "male";
      const heightCm = num(values.heightCm);
      const neckCm = num(values.neckCm);
      const waistCm = num(values.waistCm);
      const hipCm = num(values.hipCm, 95);
      if ([heightCm, neckCm, waistCm].some((x) => Number.isNaN(x) || x <= 0)) {
        return fail("Enter positive measurements in centimeters.");
      }
      let bf = 0;
      if (gender === "male") {
        if (waistCm <= neckCm) return fail("Waist measurement must be larger than neck measurement.");
        bf =
          495 /
            (1.0324 - 0.19077 * Math.log10(waistCm - neckCm) + 0.15456 * Math.log10(heightCm)) -
          450;
      } else {
        if (waistCm + hipCm <= neckCm) return fail("Waist + Hip must be larger than neck measurement.");
        bf =
          495 /
            (1.29579 - 0.35004 * Math.log10(waistCm + hipCm - neckCm) + 0.221 * Math.log10(heightCm)) -
          450;
      }
      bf = Math.max(2, Math.min(70, bf));
      let category = "Fitness";
      if (gender === "male") {
        if (bf < 6) category = "Essential fat";
        else if (bf < 14) category = "Athletes";
        else if (bf < 18) category = "Fitness";
        else if (bf < 25) category = "Average";
        else category = "Above average";
      } else {
        if (bf < 14) category = "Essential fat";
        else if (bf < 21) category = "Athletes";
        else if (bf < 25) category = "Fitness";
        else if (bf < 32) category = "Average";
        else category = "Above average";
      }
      return {
        primaryLabel: "Estimated Body Fat (US Navy)",
        primaryValue: `${fmt(bf, 1)}%`,
        secondaryMetrics: [
          { label: "ACE reference band", value: category, highlight: true },
          { label: "Estimated lean mass %", value: `${fmt(100 - bf, 1)}%` },
        ],
        steps: [
          { title: "Method", expression: "U.S. Navy Circumference Formula (cm)" },
          { title: "Apply logarithmic equation", expression: `Body Fat ≈ ${fmt(bf, 2)}%` },
        ],
        summary: `Estimated body fat is ${fmt(bf, 1)}% (${category} reference band; informational estimate only).`,
        breakdownBar: [
          { label: "Lean Mass", value: 100 - bf, color: "charcoal" },
          { label: "Est. Body Fat", value: bf, color: "yellow" },
        ],
      };
    }

    case "working-days-calculator": {
      const d1 = parseDateUTC(values.startDate);
      const d2 = parseDateUTC(values.endDate);
      const holidays = Math.max(0, Math.round(num(values.holidays, 0)));
      if (!d1 || !d2) return fail("Select valid start and end dates.");
      const baseDays = Math.abs(Math.round((d2.getTime() - d1.getTime()) / 86400000));
      const rawWeekdays = countWeekdays(d1, d2) + (d2.getUTCDay() !== 0 && d2.getUTCDay() !== 6 ? 1 : 0);
      const businessDays = Math.max(0, rawWeekdays - holidays);
      const weekendDays = Math.max(0, baseDays + 1 - rawWeekdays);
      return {
        primaryLabel: "Working Days (excl. weekends & holidays)",
        primaryValue: fmt(businessDays, 0),
        primaryUnit: "days",
        secondaryMetrics: [
          { label: "Mon–Fri weekdays", value: fmt(rawWeekdays, 0) },
          { label: "Holidays deducted", value: fmt(holidays, 0) },
          { label: "Weekend days", value: fmt(weekendDays, 0) },
          { label: "Est. work hours (8h/day)", value: `${fmt(businessDays * 8, 0)} hrs`, highlight: true },
        ],
        steps: [
          { title: "Count inclusive calendar days", expression: `${baseDays + 1} total days` },
          { title: "Remove Saturdays & Sundays", expression: `${rawWeekdays} Monday–Friday weekdays` },
          { title: "Subtract public holidays", expression: `${rawWeekdays} − ${holidays} = ${businessDays} working days` },
        ],
        summary: `There are ${businessDays} working days (${businessDays * 8} hours at 8 hrs/day) in the selected range.`,
      };
    }

    default:
      return fail(`Calculator "${calculatorId}" is not registered yet.`);
  }
}

import { CalculatorDefinition } from "../types";

export const CONVERSION_CALCULATORS: CalculatorDefinition[] = [
  {
    id: "length-converter",
    name: "Length Converter",
    slug: "length-converter",
    category: "conversion",
    description: "Convert meters, kilometers, centimeters, millimeters, inches, feet, yards, and miles.",
    icon: "Ruler",
    keywords: ["length converter", "feet to meters", "cm to inches", "km to miles"],
    seoTitle: "Length Converter – Meters, Feet, Inches, Miles & KM",
    metaDescription: "Instant length and distance converter using exact international conversion factors for meters, feet, inches, yards, miles, km, cm, and mm.",
    popular: true,
    widgetKind: "unit-converter",
    unitType: "length",
    supportsPrecision: true,
    fields: [
      { key: "value", label: "Value", type: "number", defaultValue: "10", step: "any" },
      { key: "fromUnit", label: "From unit", type: "select", defaultValue: "ft", options: [] },
      { key: "toUnit", label: "To unit", type: "select", defaultValue: "m", options: [] },
    ],
    education: {
      introduction:
        "Modern length conversions rely on exact international standards: 1 inch is defined as exactly 25.4 millimeters (0.0254 m), and 1 foot equals exactly 0.3048 meters. This converter translates any unit through meters as the base unit for maximum accuracy.",
      formula: "Target = (Value × FromFactorToMeters) / ToFactorToMeters",
      variables: [
        { symbol: "Value", name: "Input Length", description: "Numeric measurement in the source unit." },
        { symbol: "m", name: "Meter (Base)", description: "SI base unit of length used internally for exact conversion." },
      ],
      workedExample: {
        question: "Convert 10 feet to meters.",
        steps: [
          "Exact factor: 1 foot = 0.3048 meters.",
          "Multiply: 10 × 0.3048 = 3.048 meters.",
        ],
        answer: "10 feet = 3.048 meters.",
      },
      realWorldExample: {
        title: "Measuring Room Dimensions for Flooring",
        scenario: "A blueprint lists a room as 12 ft × 15 ft, but flooring is priced per square meter.",
        outcome: "Converting lengths first (3.6576 m × 4.572 m) makes metric area calculation exact.",
      },
      resultInterpretation:
        "Use decimal precision controls if you need engineering tolerances beyond two decimal places.",
      assumptions: ["Uses exact 1959 International Yard and Pound Agreement definitions."],
      limitations: ["Does not convert historical or nautical survey feet."],
      howToUse: [
        "Type the value you want to convert.",
        "Select source and target units, or click the swap button to reverse.",
        "Read the exact result and inverse conversion factor.",
      ],
      faqs: [
        { question: "How many cm are in 1 inch?", answer: "By international definition, 1 inch equals exactly 2.54 centimeters." },
        { question: "How many meters are in 1 mile?", answer: "1 international mile equals exactly 1,609.344 meters (1.609344 km)." },
        { question: "How do I convert feet to meters quickly?", answer: "Multiply feet by 0.3048 (or estimate by multiplying by 0.3)." },
        { question: "Is this converter exact?", answer: "Yes, every metric-to-imperial factor uses the exact international SI definition." },
      ],
      references: [
        { title: "NIST Guide to the SI (Length Units)", publisher: "National Institute of Standards and Technology", url: "https://www.nist.gov/pml/owm" },
      ],
    },
    relatedCalculators: ["weight-converter", "temperature-converter", "speed-converter"],
    relatedGuides: ["how-to-convert-feet-to-meters"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "weight-converter",
    name: "Weight Converter",
    slug: "weight-converter",
    category: "conversion",
    description: "Convert kilograms, grams, milligrams, metric tons, pounds, ounces, and stones.",
    icon: "Weight",
    keywords: ["weight converter", "kg to lb", "kilograms to pounds", "grams to ounces"],
    seoTitle: "Weight Converter – Kilograms, Pounds, Grams, Ounces & Stones",
    metaDescription: "Convert weight and mass units instantly between kg, lb, g, mg, metric tons, oz, and stones with exact SI factors and formulas.",
    widgetKind: "unit-converter",
    unitType: "weight",
    supportsPrecision: true,
    fields: [
      { key: "value", label: "Value", type: "number", defaultValue: "70", step: "any" },
      { key: "fromUnit", label: "From unit", type: "select", defaultValue: "kg", options: [] },
      { key: "toUnit", label: "To unit", type: "select", defaultValue: "lb", options: [] },
    ],
    education: {
      introduction:
        "Switching between metric (kilograms, grams) and imperial (pounds, ounces, stones) comes up daily in fitness, cooking, shipping, and travel. This tool uses the exact international avoirdupois pound (0.45359237 kg).",
      formula: "Target = (Value × FromFactorToKg) / ToFactorToKg",
      variables: [
        { symbol: "kg", name: "Kilogram (Base)", description: "SI base unit of mass." },
        { symbol: "lb", name: "Pound", description: "Exactly 0.45359237 kilograms." },
      ],
      workedExample: {
        question: "Convert 70 kg to pounds.",
        steps: [
          "Exact definition: 1 lb = 0.45359237 kg.",
          "Divide 70 by 0.45359237 = 154.3236 lb.",
        ],
        answer: "70 kg ≈ 154.32 lb.",
      },
      realWorldExample: {
        title: "Checking Airline Baggage Limits",
        scenario: "An airline allows 23 kg per checked suitcase, and your luggage scale reads in pounds.",
        outcome: "23 kg equals 50.71 lb, helping you avoid overweight baggage fees.",
      },
      resultInterpretation:
        "Results use exact standard mass units. For rough mental math, multiply kilograms by 2.2 to estimate pounds.",
      assumptions: ["Uses international avoirdupois pounds and ounces (not troy ounces)."],
      limitations: ["Not intended for precious-metal troy weight conversions."],
      howToUse: [
        "Enter the weight value.",
        "Pick source and target units (click swap to invert).",
        "Check the displayed value and conversion steps.",
      ],
      faqs: [
        { question: "How many pounds are in 1 kg?", answer: "1 kilogram equals approximately 2.20462 pounds." },
        { question: "How many grams are in 1 ounce?", answer: "1 avoirdupois ounce equals approximately 28.3495 grams." },
        { question: "How many pounds are in 1 stone?", answer: "1 stone equals exactly 14 pounds (about 6.35 kg)." },
        { question: "Why is mass sometimes called weight?", answer: "In everyday life on Earth, people use 'weight' to mean mass in kg or lb, even though physics distinguishes force (newtons) from mass." },
      ],
      references: [
        { title: "NIST SI Mass Units", publisher: "National Institute of Standards and Technology" },
      ],
    },
    relatedCalculators: ["length-converter", "temperature-converter", "bmi-calculator"],
    relatedGuides: ["how-to-convert-kg-to-pounds"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "temperature-converter",
    name: "Temperature Converter",
    slug: "temperature-converter",
    category: "conversion",
    description: "Convert temperatures accurately between Celsius (°C), Fahrenheit (°F), and Kelvin (K).",
    icon: "Thermometer",
    keywords: ["temperature converter", "celsius to fahrenheit", "fahrenheit to celsius", "kelvin converter"],
    seoTitle: "Temperature Converter – Celsius, Fahrenheit & Kelvin",
    metaDescription: "Convert Celsius, Fahrenheit, and Kelvin temperatures instantly. View all three scales simultaneously along with exact step-by-step formulas.",
    widgetKind: "unit-converter",
    unitType: "temperature",
    supportsPrecision: true,
    fields: [
      { key: "value", label: "Temperature", type: "number", defaultValue: "25", step: "any" },
      { key: "fromUnit", label: "From scale", type: "select", defaultValue: "C", options: [] },
      { key: "toUnit", label: "To scale", type: "select", defaultValue: "F", options: [] },
    ],
    education: {
      introduction:
        "Unlike length or weight, temperature scales have different zero points. Celsius sets water's freezing point at 0 °C, Fahrenheit uses 32 °F, and Kelvin starts at absolute zero (0 K = −273.15 °C). That is why temperature conversion uses both multiplication and an offset.",
      formula: "°F = (°C × 9/5) + 32   |   °C = (°F − 32) × 5/9   |   K = °C + 273.15",
      variables: [
        { symbol: "°C", name: "Celsius", description: "Standard metric temperature scale." },
        { symbol: "°F", name: "Fahrenheit", description: "Common temperature scale in the United States." },
        { symbol: "K", name: "Kelvin", description: "SI thermodynamic absolute temperature scale." },
      ],
      workedExample: {
        question: "Convert 25 °C to Fahrenheit.",
        steps: [
          "Multiply Celsius by 9/5 (1.8): 25 × 1.8 = 45.",
          "Add 32: 45 + 32 = 77 °F.",
        ],
        answer: "25 °C = 77 °F (298.15 K).",
      },
      realWorldExample: {
        title: "Baking & Travel Weather Checks",
        scenario: "An oven recipe specifies 180 °C, but your oven dial reads in Fahrenheit.",
        outcome: "180 × 1.8 + 32 = 356 °F (commonly rounded to 350–355 °F).",
      },
      resultInterpretation:
        "The supporting metrics card shows your input across all three major temperature scales simultaneously.",
      assumptions: ["Uses exact ITS-90 scale offsets (273.15 for Kelvin)."],
      limitations: ["Physical temperatures cannot go below absolute zero (−273.15 °C / 0 K)."],
      howToUse: [
        "Enter the temperature (negative values supported).",
        "Select source and target scales.",
        "Read all three equivalent values immediately.",
      ],
      faqs: [
        { question: "At what temperature are Celsius and Fahrenheit equal?", answer: "Both scales read the exact same value at −40° (−40 °C = −40 °F)." },
        { question: "What is water's boiling point in °C, °F, and K?", answer: "At standard sea-level pressure: 100 °C, 212 °F, and 373.15 K." },
        { question: "What is normal human body temperature?", answer: "About 37 °C, which equals 98.6 °F." },
        { question: "Why doesn't Kelvin use a degree symbol?", answer: "By SI convention, Kelvin is written simply as 'K' (e.g., 300 K), not '°K'." },
      ],
      references: [
        { title: "SI Temperature Scale Definitions", publisher: "BIPM / NIST" },
      ],
    },
    relatedCalculators: ["length-converter", "weight-converter", "speed-converter"],
    relatedGuides: ["how-to-convert-celsius-to-fahrenheit"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "speed-converter",
    name: "Speed Converter",
    slug: "speed-converter",
    category: "conversion",
    description: "Convert km/h, mph, meters per second (m/s), knots, and feet per second.",
    icon: "Gauge",
    keywords: ["speed converter", "km/h to mph", "mph to km/h", "m/s to km/h"],
    seoTitle: "Speed Converter – km/h, mph, m/s, Knots & ft/s",
    metaDescription: "Convert speed units accurately between kilometers per hour, miles per hour, meters per second, knots, and feet per second.",
    widgetKind: "unit-converter",
    unitType: "speed",
    supportsPrecision: true,
    fields: [
      { key: "value", label: "Speed value", type: "number", defaultValue: "100", step: "any" },
      { key: "fromUnit", label: "From unit", type: "select", defaultValue: "kph", options: [] },
      { key: "toUnit", label: "To unit", type: "select", defaultValue: "mph", options: [] },
    ],
    education: {
      introduction:
        "Speed expresses distance traveled per unit of time. This converter routes every value through the SI unit meters per second (m/s) to switch accurately between road speeds (km/h, mph), aviation/marine speeds (knots), and physics units (m/s, ft/s).",
      formula: "Target = (Value × FromFactorTo_m/s) / ToFactorTo_m/s",
      variables: [
        { symbol: "m/s", name: "Meters per second", description: "SI derived unit of speed." },
        { symbol: "kn", name: "Knots", description: "1 nautical mile (1,852 m) per hour." },
      ],
      workedExample: {
        question: "Convert 100 km/h to mph.",
        steps: [
          "Convert km/h to m/s: 100 / 3.6 = 27.7778 m/s.",
          "Convert m/s to mph: 27.7778 / 0.44704 = 62.137 mph.",
        ],
        answer: "100 km/h ≈ 62.14 mph.",
      },
      realWorldExample: {
        title: "Driving Abroad",
        scenario: "A highway speed limit sign reads 100 km/h in a rental car showing mph.",
        outcome: "100 km/h is roughly 62 mph, keeping you safely within the speed limit.",
      },
      resultInterpretation:
        "For quick highway mental math, multiply km/h by 0.62 to estimate mph, or multiply mph by 1.61 for km/h.",
      assumptions: ["Uses international mile (1,609.344 m) and nautical mile (1,852 m)."],
      limitations: ["Does not calculate pace (min/km or min/mi)."],
      howToUse: [
        "Enter a speed value.",
        "Choose source and target units.",
        "View the converted speed and exact conversion factor.",
      ],
      faqs: [
        { question: "How do I convert m/s to km/h?", answer: "Multiply meters per second by exactly 3.6 (since there are 3,600 seconds in an hour and 1,000 meters in a km)." },
        { question: "What is 1 knot in km/h?", answer: "1 knot equals exactly 1.852 km/h (about 1.151 mph)." },
        { question: "What is 60 mph in km/h?", answer: "60 mph equals about 96.56 km/h." },
        { question: "Why do pilots and sailors use knots?", answer: "Because nautical miles align directly with degrees of latitude on Earth's surface." },
      ],
      references: [
        { title: "NIST SI Derived Units", publisher: "National Institute of Standards and Technology" },
      ],
    },
    relatedCalculators: ["length-converter", "fuel-cost-calculator", "time-duration-calculator"],
    relatedGuides: ["how-to-convert-feet-to-meters"],
    lastUpdated: "2026-12-31",
  },
];

import { CalculatorDefinition } from "../types";

export const DATE_TIME_CALCULATORS: CalculatorDefinition[] = [
  {
    id: "age-calculator",
    name: "Age Calculator",
    slug: "age-calculator",
    category: "date-time",
    description: "Find your exact age in years, months, days, weeks, and total days until your next birthday.",
    icon: "Cake",
    keywords: ["age calculator", "calculate age from date of birth", "how old am I calculator", "age in years months days"],
    seoTitle: "Age Calculator – Exact Age in Years, Months & Days",
    metaDescription: "Calculate your exact age from your date of birth in years, months, days, weeks, and total days lived, plus a countdown to your next birthday.",
    popular: true,
    fields: [
      { key: "birthDate", label: "Date of birth", type: "date", defaultValue: "1995-06-15" },
      { key: "asOfDate", label: "Age as of date", type: "date", defaultValue: "2026-12-31" },
    ],
    education: {
      introduction:
        "An age calculator measures the exact calendar time elapsed between a birth date and a target date. Because months vary between 28, 29, 30, and 31 days and leap years add an extra day every four years, calendar subtraction is more accurate than simply dividing total days by 365.",
      formula: "Exact Age = (Years, Months, Days) between DOB and Target Date (accounting for leap years)",
      variables: [
        { symbol: "DOB", name: "Date of Birth", description: "Starting calendar date." },
        { symbol: "Target Date", name: "As-Of Date", description: "Reference date used to measure current or future age." },
      ],
      workedExample: {
        question: "How old is someone born on June 15, 1995 on December 31, 2026?",
        steps: [
          "Year difference: 2026 − 1995 = 31 years.",
          "Month difference: December (12) − June (6) = 6 months.",
          "Day difference: 31 − 15 = 16 days.",
        ],
        answer: "31 years, 6 months, and 16 days old.",
      },
      realWorldExample: {
        title: "Eligibility Verification",
        scenario: "Checking a child's exact age on a school enrollment cutoff date.",
        outcome: "Enter the birth date as DOB and the enrollment deadline as the target date to verify exact years and months.",
      },
      resultInterpretation:
        "Along with years, months, and days, the calculator displays total months, weeks, elapsed days, and the countdown to the next birthday.",
      assumptions: ["Uses the standard Gregorian calendar in UTC to avoid daylight saving time off-by-one errors."],
      limitations: ["Legal age definitions for leap-day birthdays (Feb 29) can vary by jurisdiction."],
      howToUse: [
        "Pick your Date of Birth.",
        "Keep today's date or select a different target date.",
        "Read your exact age breakdown and next-birthday countdown.",
      ],
      faqs: [
        { question: "Does the age calculator account for leap years?", answer: "Yes. Exact day counts include every February 29 occurring between the two dates." },
        { question: "Can I calculate my age on a future date?", answer: "Yes, set the 'Age as of date' to any future date to find out how old you will be." },
        { question: "Why might total days differ slightly from years × 365?", answer: "Every leap year adds an extra day (about once every 4 years), so 30 years typically contains 7 or 8 leap days." },
        { question: "Is my birth date saved or sent anywhere?", answer: "No. All date math runs locally in your browser." },
      ],
      references: [
        { title: "Gregorian Calendar & Leap Year Rules", publisher: "U.S. Naval Observatory" },
      ],
    },
    relatedCalculators: ["date-difference-calculator", "days-between-dates-calculator", "time-duration-calculator"],
    relatedGuides: ["how-to-calculate-age", "how-to-calculate-days-between-dates"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "date-difference-calculator",
    name: "Date Difference Calculator",
    slug: "date-difference-calculator",
    category: "date-time",
    description: "Find the exact span between any two dates in years, months, days, weeks, and weekdays.",
    icon: "CalendarRange",
    keywords: [
      "date difference calculator",
      "time between dates calculator",
      "date duration calculator",
      "time between dates",
    ],
    seoTitle: "Date Difference & Time Between Dates Calculator",
    metaDescription: "Free time between dates calculator to find exact years, months, days, weeks, approximate hours, and Monday–Friday weekdays between any two calendar dates.",
    popular: true,
    fields: [
      { key: "startDate", label: "Start date", type: "date", defaultValue: "2026-01-01" },
      { key: "endDate", label: "End date", type: "date", defaultValue: "2026-12-31" },
    ],
    education: {
      introduction:
        "The Date Difference Calculator measures how much time separates any two calendar dates. It breaks the span into human-readable years, months, and days alongside raw counts of total days, weeks, and business weekdays.",
      formula: "Duration = |Date₂ − Date₁| in Gregorian calendar units & UTC days",
      variables: [
        { symbol: "Date₁", name: "Start Date", description: "First calendar date." },
        { symbol: "Date₂", name: "End Date", description: "Second calendar date." },
      ],
      workedExample: {
        question: "How long is the span from January 1, 2026 to December 31, 2026?",
        steps: [
          "Subtract timestamps in UTC: 364 elapsed days.",
          "Convert days to weeks: 364 ÷ 7 = 52 weeks, 0 days.",
          "Calendar breakdown: 0 years, 11 months, 30 days.",
        ],
        answer: "11 months and 30 days (364 elapsed days).",
      },
      realWorldExample: {
        title: "Project Timeline Planning",
        scenario: "A team schedules a product launch from March 1 to September 15.",
        outcome: "The calculator reports exact weeks and Monday–Friday working weekdays to plan sprints.",
      },
      resultInterpretation:
        "Weekday counts exclude Saturdays and Sundays, but do not automatically subtract regional public holidays.",
      assumptions: ["Order of dates does not cause an error; absolute span is always returned."],
      limitations: ["Does not account for regional public holidays when counting weekdays."],
      howToUse: [
        "Choose a start date and an end date.",
        "View the years/months/days span and weekday count.",
      ],
      faqs: [
        { question: "Are start and end dates both counted?", answer: "By default, this measures elapsed days between the dates (end − start). Use our Days Between Dates calculator if you want an inclusive count." },
        { question: "How does it avoid daylight saving errors?", answer: "Both dates are normalized to UTC midnight before subtracting timestamps." },
        { question: "What counts as a weekday?", answer: "Monday through Friday are counted; Saturday and Sunday are excluded." },
        { question: "Does it work across centuries?", answer: "Yes, standard Gregorian calendar rules apply accurately." },
      ],
      references: [
        { title: "ISO 8601 Date Representation", publisher: "International Organization for Standardization" },
      ],
    },
    relatedCalculators: ["days-between-dates-calculator", "working-days-calculator", "age-calculator", "time-duration-calculator"],
    relatedGuides: ["how-to-calculate-days-between-dates"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "days-between-dates-calculator",
    name: "Days Between Dates Calculator",
    slug: "days-between-dates-calculator",
    category: "date-time",
    description: "Count total days, weeks, weekdays, and weekend days between two dates (exclusive or inclusive).",
    icon: "CalendarDays",
    keywords: ["days between dates calculator", "day counter", "inclusive days calculator"],
    seoTitle: "Days Between Dates Calculator – Exact Day Counter",
    metaDescription: "Count exact days, weeks, weekdays, and weekend days between two dates with an optional inclusive end-date toggle.",
    recent: true,
    fields: [
      { key: "startDate", label: "Start date", type: "date", defaultValue: "2026-12-01" },
      { key: "endDate", label: "End date", type: "date", defaultValue: "2026-12-31" },
      {
        key: "includeEndDate",
        label: "Include end date in count?",
        type: "select",
        defaultValue: "no",
        options: [
          { label: "No (elapsed days)", value: "no" },
          { label: "Yes (+1 day, inclusive)", value: "yes" },
        ],
      },
    ],
    education: {
      introduction:
        "Sometimes you need an exact day count—like hotel nights (exclusive) or sprint/challenge duration (inclusive). This day counter lets you toggle inclusive counting in one click and automatically splits the total into weekdays and weekend days.",
      formula: "Days = |t₂ − t₁| / 86,400,000 + (1 if inclusive)",
      variables: [
        { symbol: "t₁, t₂", name: "UTC Timestamps", description: "Start and end dates measured in milliseconds at UTC midnight." },
        { symbol: "86,400,000", name: "Milliseconds/Day", description: "Exact number of milliseconds in a standard 24-hour UTC day." },
      ],
      workedExample: {
        question: "How many days are between Dec 1 and Dec 31, 2026?",
        steps: [
          "Subtract dates: 31 − 1 = 30 elapsed days.",
          "If inclusive of both Dec 1 and Dec 31: 30 + 1 = 31 days.",
        ],
        answer: "30 elapsed days (31 inclusive days).",
      },
      realWorldExample: {
        title: "Hotel Booking vs. Vacation Days",
        scenario: "Checking in Dec 1 and checking out Dec 5.",
        outcome: "You stay 4 nights (exclusive) across 5 calendar days (inclusive).",
      },
      resultInterpretation:
        "Use exclusive mode for nights, interest accrual periods, or deadlines. Use inclusive mode for multi-day events or contracts counting both boundary dates.",
      assumptions: ["Calculated on the Gregorian calendar in UTC."],
      limitations: ["Public holidays are not automatically subtracted."],
      howToUse: [
        "Select your start and end dates.",
        "Toggle whether to include the end date.",
        "Read total days, weeks, weekdays, and weekend days.",
      ],
      faqs: [
        { question: "When should I turn on 'Include end date'?", answer: "Turn it on when both the first and last day count as active days (for example, a 30-day habit challenge)." },
        { question: "Are leap days counted?", answer: "Yes, every leap day between the start and end dates is included." },
        { question: "Can I put the later date first?", answer: "Yes, the calculator always displays the positive day count between the two dates." },
        { question: "Does this show weekend days separately?", answer: "Yes, it reports both weekdays (Mon–Fri) and weekend days (Sat–Sun)." },
      ],
      references: [
        { title: "UTC Time Standard", publisher: "NIST Time and Frequency Division" },
      ],
    },
    relatedCalculators: ["date-difference-calculator", "working-days-calculator", "age-calculator", "time-duration-calculator"],
    relatedGuides: ["how-to-calculate-days-between-dates"],
    lastUpdated: "2026-12-31",
  },
  {
    id: "time-duration-calculator",
    name: "Time Duration Calculator",
    slug: "time-duration-calculator",
    category: "date-time",
    description: "Calculate elapsed hours, minutes, seconds, and decimal hours between two times.",
    icon: "Clock",
    keywords: ["time duration calculator", "hours calculator", "elapsed time calculator"],
    seoTitle: "Time Duration Calculator – Hours, Minutes & Seconds",
    metaDescription: "Calculate exact elapsed time between start and end times in HH:MM:SS, decimal hours, total minutes, and total seconds. Supports overnight shifts.",
    fields: [
      { key: "startHours", label: "Start hour (0–23)", type: "number", defaultValue: "9", min: 0, max: 23, step: "1" },
      { key: "startMinutes", label: "Start minute", type: "number", defaultValue: "15", min: 0, max: 59, step: "1" },
      { key: "startSeconds", label: "Start second", type: "number", defaultValue: "0", min: 0, max: 59, step: "1" },
      { key: "endHours", label: "End hour (0–23)", type: "number", defaultValue: "17", min: 0, max: 23, step: "1" },
      { key: "endMinutes", label: "End minute", type: "number", defaultValue: "45", min: 0, max: 59, step: "1" },
      { key: "endSeconds", label: "End second", type: "number", defaultValue: "0", min: 0, max: 59, step: "1" },
    ],
    education: {
      introduction:
        "Converting times to decimal hours for timesheets, flights, or workouts is error-prone when done mentally (remember 8:30 is 8.5 hours, not 8.3). This calculator converts both timestamps into total seconds for exact duration math.",
      formula: "Duration (s) = (H₂·3600 + M₂·60 + S₂) − (H₁·3600 + M₁·60 + S₁)",
      variables: [
        { symbol: "H, M, S", name: "Hours, Minutes, Seconds", description: "24-hour clock components of start and end timestamps." },
      ],
      workedExample: {
        question: "How long is a shift from 09:15 to 17:45?",
        steps: [
          "Start in seconds: (9 × 3600) + (15 × 60) = 33,300 s.",
          "End in seconds: (17 × 3600) + (45 × 60) = 63,900 s.",
          "Difference: 63,900 − 33,300 = 30,600 s = 8h 30m 00s = 8.5 decimal hours.",
        ],
        answer: "08:30:00 (8.500 decimal hours).",
      },
      realWorldExample: {
        title: "Timesheet Decimal Conversion",
        scenario: "You work from 09:15 to 17:45 and need decimal hours for payroll.",
        outcome: "8 hours 30 minutes converts cleanly to 8.50 billable hours.",
      },
      resultInterpretation:
        "If the end time is earlier than the start time, the calculator assumes the span crosses midnight into the next day.",
      assumptions: ["Uses 24-hour clock format (0–23)."],
      limitations: ["Does not automatically deduct unpaid lunch breaks."],
      howToUse: [
        "Enter the start time in 24-hour format.",
        "Enter the end time in 24-hour format.",
        "Read HH:MM:SS, decimal hours, total minutes, and total seconds.",
      ],
      faqs: [
        { question: "Does it handle overnight shifts?", answer: "Yes. If the end time is earlier than the start time (e.g., 22:00 to 06:00), it automatically wraps past midnight (8 hours)." },
        { question: "How do I convert minutes to decimal hours?", answer: "Divide minutes by 60. For example, 15 minutes = 0.25 hours, 30 minutes = 0.50 hours, 45 minutes = 0.75 hours." },
        { question: "What is 17:00 in 12-hour time?", answer: "17:00 is 5:00 PM." },
        { question: "Can I enter seconds too?", answer: "Yes, seconds are supported for precise timing." },
      ],
      references: [
        { title: "24-Hour Time Notation", publisher: "International Organization for Standardization" },
      ],
    },
    relatedCalculators: ["days-between-dates-calculator", "date-difference-calculator", "salary-calculator"],
    relatedGuides: ["how-to-calculate-days-between-dates"],
    lastUpdated: "2026-12-31",
  },
];

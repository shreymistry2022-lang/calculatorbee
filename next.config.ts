import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Category alias redirects -> canonical category URLs
      { source: "/calculators/financial", destination: "/financial/", permanent: true },
      { source: "/calculators/math", destination: "/math/", permanent: true },
      { source: "/calculators/health-fitness", destination: "/health/", permanent: true },
      { source: "/calculators/health", destination: "/health/", permanent: true },
      { source: "/calculators/date-time", destination: "/date-time/", permanent: true },
      { source: "/calculators/conversion", destination: "/conversion/", permanent: true },
      { source: "/calculators/everyday", destination: "/everyday/", permanent: true },
      { source: "/calculators/construction", destination: "/construction/", permanent: true },
      { source: "/calculators/engineering", destination: "/engineering/", permanent: true },
      { source: "/calculators/education", destination: "/education/", permanent: true },
      { source: "/calculators/business", destination: "/business/", permanent: true },
      // Flat calculator URL redirects -> canonical category/slug URLs
      { source: "/calculators/percentage-calculator", destination: "/math/percentage-calculator/", permanent: true },
      { source: "/calculators/percentage-increase-calculator", destination: "/math/percentage-increase-calculator/", permanent: true },
      { source: "/calculators/percentage-decrease-calculator", destination: "/math/percentage-decrease-calculator/", permanent: true },
      { source: "/calculators/average-calculator", destination: "/math/average-calculator/", permanent: true },
      { source: "/calculators/ratio-calculator", destination: "/math/ratio-calculator/", permanent: true },
      { source: "/calculators/fraction-calculator", destination: "/math/fraction-calculator/", permanent: true },
      { source: "/calculators/discount-calculator", destination: "/math/discount-calculator/", permanent: true },
      { source: "/calculators/scientific-calculator", destination: "/math/scientific-calculator/", permanent: true },
      { source: "/calculators/age-calculator", destination: "/date-time/age-calculator/", permanent: true },
      { source: "/calculators/date-difference-calculator", destination: "/date-time/date-difference-calculator/", permanent: true },
      { source: "/calculators/days-between-dates-calculator", destination: "/date-time/days-between-dates-calculator/", permanent: true },
      { source: "/calculators/time-duration-calculator", destination: "/date-time/time-duration-calculator/", permanent: true },
      { source: "/calculators/loan-calculator", destination: "/financial/loan-calculator/", permanent: true },
      { source: "/calculators/emi-calculator", destination: "/financial/emi-calculator/", permanent: true },
      { source: "/calculators/simple-interest-calculator", destination: "/financial/simple-interest-calculator/", permanent: true },
      { source: "/calculators/compound-interest-calculator", destination: "/financial/compound-interest-calculator/", permanent: true },
      { source: "/calculators/savings-calculator", destination: "/financial/savings-calculator/", permanent: true },
      { source: "/calculators/salary-calculator", destination: "/financial/salary-calculator/", permanent: true },
      { source: "/calculators/bmi-calculator", destination: "/health/bmi-calculator/", permanent: true },
      { source: "/calculators/bmr-calculator", destination: "/health/bmr-calculator/", permanent: true },
      { source: "/calculators/calorie-calculator", destination: "/health/calorie-calculator/", permanent: true },
      { source: "/calculators/ideal-weight-calculator", destination: "/health/ideal-weight-calculator/", permanent: true },
      { source: "/calculators/length-converter", destination: "/conversion/length-converter/", permanent: true },
      { source: "/calculators/weight-converter", destination: "/conversion/weight-converter/", permanent: true },
      { source: "/calculators/temperature-converter", destination: "/conversion/temperature-converter/", permanent: true },
      { source: "/calculators/speed-converter", destination: "/conversion/speed-converter/", permanent: true },
      { source: "/calculators/fuel-cost-calculator", destination: "/everyday/fuel-cost-calculator/", permanent: true },
      { source: "/calculators/tip-calculator", destination: "/everyday/tip-calculator/", permanent: true },
      { source: "/calculators/gpa-calculator", destination: "/everyday/gpa-calculator/", permanent: true },
      { source: "/calculators/grade-calculator", destination: "/everyday/grade-calculator/", permanent: true },
    ];
  },
};

export default nextConfig;

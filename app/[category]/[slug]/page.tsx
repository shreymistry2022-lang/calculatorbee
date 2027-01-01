import { notFound } from "next/navigation";
import { ALL_CALCULATORS, getCalculatorByRoute } from "@/lib/calculators";
import { getCategoryName } from "@/lib/categories";
import { buildMetadata, softwareAppJsonLd, webPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CalculatorShell } from "@/components/CalculatorShell";
import { ScientificCalculator } from "@/components/ScientificCalculator";
import { UnitConverterUI } from "@/components/UnitConverterUI";
import { EducationalSection } from "@/components/EducationalSection";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return ALL_CALCULATORS.map((calc) => ({
    category: calc.category,
    slug: calc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const calc = getCalculatorByRoute(category, slug);
  if (!calc) return {};
  return buildMetadata({
    title: calc.seoTitle,
    description: calc.metaDescription,
    path: `/${calc.category}/${calc.slug}/`,
  });
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const calc = getCalculatorByRoute(category, slug);
  if (!calc) notFound();

  const categoryName = getCategoryName(calc.category);
  const path = `/${calc.category}/${calc.slug}/`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <JsonLd
        data={webPageJsonLd({
          name: calc.seoTitle,
          description: calc.metaDescription,
          path,
          dateModified: calc.lastUpdated,
        })}
      />
      <JsonLd
        data={softwareAppJsonLd({
          name: calc.name,
          description: calc.description,
          path,
          category: categoryName.replace(" Calculators", ""),
        })}
      />

      <Breadcrumbs
        items={[
          { name: categoryName, path: `/${calc.category}/` },
          { name: calc.name, path },
        ]}
      />

      <header className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#252525] sm:text-4xl">
          {calc.name}
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#3A3A3A]">
          {calc.description}
        </p>
      </header>

      {/* Interactive Calculator Widget */}
      {calc.widgetKind === "scientific" ? (
        <ScientificCalculator />
      ) : calc.widgetKind === "unit-converter" ? (
        <UnitConverterUI calc={calc} />
      ) : (
        <CalculatorShell calc={calc} />
      )}

      <AdSlot placement="in-content" />

      {/* Full A–I Educational Section (Server-Rendered HTML) */}
      <EducationalSection calc={calc} />
    </div>
  );
}

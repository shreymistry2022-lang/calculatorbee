import { ALL_CALCULATORS } from "../lib/calculators/index";
import { CATEGORIES } from "../lib/categories";
import { GUIDES } from "../lib/guides";

// Note: uses node --experimental-strip-types
let errors = 0;
function check(ok: boolean, msg: string) {
  if (!ok) {
    console.error(`FAIL: ${msg}`);
    errors++;
  }
}

const calcIds = new Set(ALL_CALCULATORS.map((c) => c.id));
const guideSlugs = new Set(GUIDES.map((g) => g.slug));
const catSlugs = new Set(CATEGORIES.map((c) => c.slug));

// 1. Check duplicate titles & meta descriptions across all indexable registry entities
const titles = new Map<string, string>();
const descriptions = new Map<string, string>();

function registerMeta(label: string, title: string, desc: string) {
  const tKey = title.trim().toLowerCase();
  const dKey = desc.trim().toLowerCase();
  check(title.trim().length >= 20, `${label}: SEO title too short ("${title}")`);
  check(title.trim().length <= 75, `${label}: SEO title long (${title.length} chars) "${title}"`);
  check(desc.trim().length >= 70, `${label}: meta description too short (${desc.length} chars)`);
  check(desc.trim().length <= 180, `${label}: meta description long (${desc.length} chars)`);
  check(!titles.has(tKey), `Duplicate title between "${titles.get(tKey)}" and "${label}"`);
  check(!descriptions.has(dKey), `Duplicate description between "${descriptions.get(dKey)}" and "${label}"`);
  titles.set(tKey, label);
  descriptions.set(dKey, label);
}

for (const cat of CATEGORIES) {
  registerMeta(`category:${cat.slug}`, cat.seoTitle, cat.metaDescription);
}
for (const calc of ALL_CALCULATORS) {
  registerMeta(`calc:${calc.id}`, calc.seoTitle, calc.metaDescription);
  check(catSlugs.has(calc.category), `calc:${calc.id} has unknown category "${calc.category}"`);
  check(calc.keywords.length >= 2, `calc:${calc.id} should have at least 2 target keywords`);
  check(calc.education.faqs.length >= 4, `calc:${calc.id} has < 4 FAQs (${calc.education.faqs.length})`);
  check(calc.education.variables.length >= 1, `calc:${calc.id} missing variable definitions`);
  check(calc.education.references.length >= 1, `calc:${calc.id} missing references`);
  check(calc.relatedCalculators.length >= 3, `calc:${calc.id} has < 3 related calculators`);

  for (const rel of calc.relatedCalculators) {
    check(calcIds.has(rel), `calc:${calc.id} links to missing relatedCalculator "${rel}"`);
  }
  for (const g of calc.relatedGuides) {
    check(guideSlugs.has(g), `calc:${calc.id} links to missing relatedGuide "${g}"`);
  }
}

for (const g of GUIDES) {
  registerMeta(`guide:${g.slug}`, g.seoTitle, g.metaDescription);
  check(g.sections.length >= 1, `guide:${g.slug} has no content sections`);
  check(g.faqs.length >= 1, `guide:${g.slug} has no FAQs`);
  for (const rel of g.relatedCalculators) {
    check(calcIds.has(rel), `guide:${g.slug} links to missing calculator "${rel}"`);
  }
  for (const rg of g.relatedGuides) {
    check(guideSlugs.has(rg), `guide:${g.slug} links to missing guide "${rg}"`);
  }
}

// 2. Check orphan calculators (ensure every calc is linked from at least one other calc or guide)
const inbound = new Map<string, number>();
for (const id of calcIds) inbound.set(id, 0);
for (const c of ALL_CALCULATORS) {
  for (const rel of c.relatedCalculators) {
    if (rel !== c.id) inbound.set(rel, (inbound.get(rel) || 0) + 1);
  }
}
for (const g of GUIDES) {
  for (const rel of g.relatedCalculators) {
    inbound.set(rel, (inbound.get(rel) || 0) + 1);
  }
}
for (const [id, count] of inbound.entries()) {
  check(count > 0, `Orphan calculator (0 inbound related links): "${id}"`);
}

console.log(`Audited ${CATEGORIES.length} categories, ${ALL_CALCULATORS.length} calculators, ${GUIDES.length} guides.`);
if (errors === 0) {
  console.log("PASS: All SEO metadata, uniqueness, link integrity, and orphan checks passed.");
} else {
  console.error(`FOUND ${errors} SEO issue(s).`);
  process.exit(1);
}

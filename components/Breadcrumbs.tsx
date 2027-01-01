import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const full = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(full)} />
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-[#3A3A3A]">
          {full.map((item, idx) => {
            const isLast = idx === full.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 text-[#999999]"
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    className="rounded-md border border-[#EFE5CE] bg-[#FEF9E7] px-2 py-0.5 font-bold text-[#252525]"
                    aria-current="page"
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="inline-flex items-center gap-1 rounded px-1 py-0.5 hover:bg-[#FEF9E7] hover:text-[#252525]"
                  >
                    {idx === 0 && <Home className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{item.name}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

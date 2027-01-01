import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-retro-grid border-b border-[#EFE5CE]">
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
        <div className="retro-card w-full p-8 sm:p-10">
          <div className="retro-display mx-auto mb-6 max-w-xs px-6 py-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#999999]">
              Syntax Error
            </p>
            <p className="mt-1 text-5xl font-extrabold text-[#F5B82E]">404</p>
          </div>
          <h1 className="text-2xl font-extrabold text-[#252525] sm:text-3xl">
            Calculator Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#3A3A3A]">
            The page you requested could not be found. It may have moved, or the URL may contain a typo.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/" className="retro-btn retro-btn-yellow px-5 py-2.5 text-sm">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <Link href="/sitemap/" className="retro-btn retro-btn-pink px-5 py-2.5 text-sm">
              <Search className="h-4 w-4" />
              Browse All Calculators
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

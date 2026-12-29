import { ArrowUp } from "lucide-react";
import { siteContent } from "@/data/siteContent";

export function Footer() {
  return (
    <footer className="border-t border-[#7DB2FF]/15 bg-[#030A1F] py-8 text-[#8DA5D1]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <a
            href="#top"
            className="text-base font-bold tracking-tight text-white hover:opacity-90"
          >
            {siteContent.brand.name}
          </a>
          <p className="mt-0.5 text-xs text-[#8DA5D1]">
            © {siteContent.brand.copyrightYear} {siteContent.brand.name}. All rights reserved.
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#7DB2FF]/25 bg-[#0A1C4E]/50 px-3.5 py-1.5 font-mono-tech text-xs text-[#DCE8FF] transition-colors hover:border-[#7DB2FF]/60 hover:text-white"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

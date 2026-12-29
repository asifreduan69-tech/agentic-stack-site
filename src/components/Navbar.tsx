"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteContent } from "@/data/siteContent";

function BrandMark() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        width="32"
        height="32"
        rx="9"
        fill="url(#as-mark-bg)"
        stroke="#7DB2FF"
        strokeOpacity="0.35"
      />
      <path
        d="M8.5 11.5H19.5M8.5 16H23.5M12.5 20.5H23.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="22.5" cy="11.5" r="2.1" fill="#7DB2FF" />
      <circle cx="9.5" cy="20.5" r="2.1" fill="#3B6BFF" />
      <defs>
        <linearGradient id="as-mark-bg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1B45B8" />
          <stop offset="1" stopColor="#07143A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#7DB2FF]/15 bg-[#030A1F]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark />
          <span className="text-lg font-bold tracking-tight">
            {siteContent.brand.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {siteContent.navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A9BADB] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteContent.navigation.primaryCta.href}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6BFF] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(59,107,255,0.65)] transition-colors hover:bg-[#527DFF]"
          >
            {siteContent.navigation.primaryCta.label}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#7DB2FF]/25 bg-[#0C1E52]/70 text-white transition-colors hover:bg-[#14307D]/80 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#7DB2FF]/15 bg-[#051030]/95 px-4 py-4 shadow-2xl backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {siteContent.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-base font-medium text-[#D5E2FA] transition-colors hover:bg-[#132E7A]/60 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteContent.navigation.primaryCta.href}
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#3B6BFF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#527DFF]"
            >
              {siteContent.navigation.primaryCta.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

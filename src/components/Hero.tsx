import { ArrowUpRight, Play } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { AnimatedWorkflow } from "./AnimatedWorkflow";

export function Hero() {
  const { hero, brand } = siteContent;

  return (
    <section
      id="top"
      className="bg-hero-royal relative scroll-mt-20 overflow-x-clip border-b border-[#7DB2FF]/15"
    >
      {/* Faint rounded grid pattern overlay */}
      <div
        aria-hidden="true"
        className="bg-rounded-grid pointer-events-none absolute inset-0 opacity-90"
      />

      {/* Soft royal-blue radial glow behind the right-side cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#2E66FF]/25 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Two-line headline with light-blue highlight, subtext, two pill buttons */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7DB2FF]/25 bg-[#0B1E54]/70 px-3.5 py-1.5 backdrop-blur-md">
              <span
                className="h-2 w-2 rounded-full bg-[#7DB2FF] shadow-[0_0_8px_#7DB2FF]"
                aria-hidden="true"
              />
              <span className="font-mono-tech text-[11px] font-medium text-[#C5D8FA]">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.16] tracking-tight text-white sm:text-5xl lg:text-[42px] xl:text-[48px]">
              <span className="block lg:whitespace-nowrap">
                {hero.headlineLine1Start}
                <span className="inline-block rounded-lg border border-[#7DB2FF]/40 bg-[#3B6BFF]/25 px-2.5 py-0.5 text-[#8BC0FF]">
                  {hero.headlineHighlight}
                </span>
              </span>
              <span className="mt-1.5 block lg:whitespace-nowrap">{hero.headlineLine2}</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A9BADB] sm:text-lg">
              {hero.subheadline}
            </p>

            {/* Two pill buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-[#3B6BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(59,107,255,0.75)] transition-all hover:bg-[#527DFF]"
              >
                {hero.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-[#7DB2FF]/35 bg-[#07153D]/60 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#7DB2FF]/70 hover:bg-[#112A70]/70"
              >
                <Play className="h-3.5 w-3.5 text-[#7DB2FF]" aria-hidden="true" />
                {hero.secondaryCta.label}
              </a>
            </div>

            <p className="font-mono-tech mt-7 text-xs text-[#8DA5D1]">
              {brand.availabilityLabel} · {brand.location}
            </p>
          </div>

          {/* Right column: Staggered floating sample cards */}
          <div className="lg:col-span-7">
            <AnimatedWorkflow />
          </div>
        </div>
      </div>
    </section>
  );
}

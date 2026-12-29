import { ShieldCheck } from "lucide-react";
import { siteContent } from "@/data/siteContent";

export function About() {
  const { about } = siteContent;

  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Founder Card */}
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#7DB2FF]">
              {about.eyebrow}
            </p>

            <div className="glass-card mt-5 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#7DB2FF]/35 bg-[#163996]/70 text-2xl font-bold text-white">
                  {about.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-white">{about.founderName}</p>
                  <p className="mt-0.5 text-xs text-[#A9BADB]">{about.founderRole}</p>
                </div>
              </div>

              <div className="mt-5 border-t border-[#7DB2FF]/15 pt-4">
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#8DA5D1]">
                  Core Engineering Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {about.coreStack.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-[#0A1C4E]/80 px-2.5 py-1 font-mono-tech text-[11px] text-[#DCE8FF] ring-1 ring-[#7DB2FF]/20"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Bio & Principles */}
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {about.headline}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#A9BADB]">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {about.principles.map((item) => (
                <div key={item.title} className="glass-card p-4">
                  <div className="flex items-center gap-2 text-[#7DB2FF]">
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A9BADB]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

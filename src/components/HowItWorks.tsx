import { Compass, FlaskConical, LifeBuoy, Wrench } from "lucide-react";
import { siteContent } from "@/data/siteContent";

const stageIcons = {
  Audit: Compass,
  Build: Wrench,
  Test: FlaskConical,
  Support: LifeBuoy,
};

export function HowItWorks() {
  const { howItWorks } = siteContent;

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-y border-[#7DB2FF]/15 bg-[#061233]/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#7DB2FF]">
              {howItWorks.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {howItWorks.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#A9BADB] sm:text-base lg:col-span-5">
            {howItWorks.description}
          </p>
        </div>

        {/* 4-Stage Stepper Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.stages.map((stage, idx) => {
            const Icon = stageIcons[stage.title];
            return (
              <div key={stage.title} className="glass-card relative flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7DB2FF]/30 bg-[#143387]/60 text-[#8BC0FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-[#8DA5D1]">
                    STEP {stage.number}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-white">{stage.title}</h3>
                <p className="mt-1 text-xs font-semibold text-[#7DB2FF]">
                  {stage.headline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A9BADB]">
                  {stage.description}
                </p>

                <div className="mt-auto pt-5">
                  <div className="rounded-xl border border-[#7DB2FF]/15 bg-[#040E2A]/75 px-3 py-2.5">
                    <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#8DA5D1]">
                      Deliverable
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#E3EDFF]">
                      {stage.deliverable}
                    </p>
                  </div>
                </div>

                {idx < howItWorks.stages.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 top-11 hidden h-0.5 w-3 bg-[#7DB2FF]/35 lg:block"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

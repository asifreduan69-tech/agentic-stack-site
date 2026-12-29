"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import {
  siteContent,
  type CaseStudy,
  type WorkflowCategory,
} from "@/data/siteContent";

function actorBadge(actor: CaseStudy["demoSimulation"][number]["actor"]) {
  switch (actor) {
    case "Trigger":
      return "bg-[#1A3E99] text-[#DCE8FF]";
    case "Agent":
      return "bg-[#3B6BFF] text-white";
    case "Validation":
      return "bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/35";
    case "Human Gate":
      return "bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/35";
    default:
      return "bg-[#132E7A] text-[#C7DAFF]";
  }
}

export function CaseStudies() {
  const [selectedCategory, setSelectedCategory] = useState<WorkflowCategory>("All");
  const [activeDemo, setActiveDemo] = useState<CaseStudy | null>(null);
  const [demoStep, setDemoStep] = useState(0);

  const filtered =
    selectedCategory === "All"
      ? siteContent.caseStudies
      : siteContent.caseStudies.filter((c) => c.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDemo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openDemo = (study: CaseStudy) => {
    setActiveDemo(study);
    setDemoStep(0);
  };

  return (
    <section id="case-studies" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#7DB2FF]">
              {siteContent.caseStudiesSection.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {siteContent.caseStudiesSection.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#A9BADB] sm:text-base lg:col-span-5">
            {siteContent.caseStudiesSection.description}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#7DB2FF]/15 py-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter case studies by category"
          >
            {siteContent.caseStudiesSection.categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#3B6BFF] text-white shadow-[0_6px_20px_-6px_rgba(59,107,255,0.75)]"
                      : "border border-[#7DB2FF]/25 bg-[#0A1A47]/60 text-[#A9BADB] hover:border-[#7DB2FF]/55 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-mono-tech text-xs text-[#8DA5D1]">
            Showing {filtered.length} of {siteContent.caseStudies.length} workflows
          </span>
        </div>

        {/* Case Study Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {filtered.map((study) => (
            <article
              key={study.id}
              className="glass-card flex flex-col p-6 transition-transform duration-300 hover:-translate-y-0.5"
            >
              {/* Top row */}
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tech text-xs font-semibold text-[#7DB2FF]">
                  WORKFLOW {study.number}
                </span>
                <span className="rounded-full border border-[#7DB2FF]/25 bg-[#102664]/70 px-3 py-1 font-mono-tech text-[11px] font-medium text-[#C7DAFF]">
                  {study.category}
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
                {study.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#A9BADB]">{study.tagline}</p>

              {/* Problem */}
              <div className="mt-5 rounded-xl border border-[#7DB2FF]/15 bg-[#051030]/65 p-4">
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white">
                  1. Problem
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A9BADB]">
                  {study.problem}
                </p>
              </div>

              {/* Steps */}
              <div className="mt-4">
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white">
                  2. Workflow Steps
                </p>
                <ol className="mt-2.5 space-y-2">
                  {study.steps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm text-[#B7C7E6]"
                    >
                      <span className="font-mono-tech mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#16368A]/70 text-[11px] font-semibold text-[#8BC0FF]">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Demo Preview Box */}
              <div className="mt-5 rounded-xl border border-[#7DB2FF]/20 bg-[#0A1D52]/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white">
                    3. Demo (Sample Walkthrough)
                  </p>
                  <button
                    type="button"
                    onClick={() => openDemo(study)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6BFF] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#527DFF]"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Run interactive demo
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#A9BADB]">
                  {study.demoSummary}
                </p>
                <p className="font-mono-tech mt-2 text-[11px] text-[#7DB2FF]">
                  {study.demoUrlPlaceholder}
                </p>
              </div>

              {/* Result Placeholder (No Invented Numbers) */}
              <div className="mt-4 rounded-xl border border-dashed border-[#7DB2FF]/35 bg-[#081742]/60 p-4">
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white">
                  4. Result
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A9BADB]">
                  {study.resultPlaceholder}
                </p>
              </div>

              {/* Stack tags + footer */}
              <div className="mt-auto pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#0A1C4E]/80 px-2.5 py-1 font-mono-tech text-[11px] text-[#C5D8FA] ring-1 ring-[#7DB2FF]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#7DB2FF]/15 pt-3.5 text-xs text-[#8DA5D1]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 shrink-0 text-[#7DB2FF]" aria-hidden="true" />
                    {study.statusNote}
                  </span>
                  {study.repoUrl && (
                    <a
                      href={study.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#7DB2FF]/30 bg-[#0A1C4E]/80 px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#C5D8FA] transition-colors hover:border-[#7DB2FF]/70 hover:text-white"
                    >
                      GitHub: {study.repoName || "View repo"}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Workflow Demo Modal */}
      {activeDemo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020614]/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveDemo(null)}
        >
          <div
            className="glass-card max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#7DB2FF]/15 pb-4">
              <div>
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#7DB2FF]">
                  Interactive Sample Walkthrough · {activeDemo.number}
                </p>
                <h3
                  id="demo-modal-title"
                  className="mt-1 text-2xl font-bold text-white"
                >
                  {activeDemo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDemo(null)}
                aria-label="Close demo modal"
                className="rounded-xl border border-[#7DB2FF]/25 bg-[#0A1C4E] p-2 text-white hover:bg-[#14307D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Step Pills */}
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {activeDemo.demoSimulation.map((s, idx) => {
                const isCurrent = idx === demoStep;
                return (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setDemoStep(idx)}
                    className={`rounded-xl border px-3 py-2 text-left transition-all ${
                      isCurrent
                        ? "border-[#7DB2FF] bg-[#244EC2]/45 shadow-xs"
                        : "border-[#7DB2FF]/20 bg-[#07153C]/70 hover:border-[#7DB2FF]/45"
                    }`}
                  >
                    <p className="font-mono-tech text-[10px] font-semibold text-[#8DA5D1]">
                      STEP 0{idx + 1}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-semibold text-white">
                      {s.label}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Step Input -> Output Card */}
            {(() => {
              const current = activeDemo.demoSimulation[demoStep];
              return (
                <div className="mt-5 rounded-2xl border border-[#7DB2FF]/20 bg-[#051030]/80 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-[11px] font-semibold ${actorBadge(
                        current.actor
                      )}`}
                    >
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {current.actor}
                    </span>
                    <span className="font-mono-tech text-xs text-[#8DA5D1]">
                      Stage {demoStep + 1} of {activeDemo.demoSimulation.length}
                    </span>
                  </div>

                  <h4 className="mt-3 text-lg font-semibold text-white">
                    {current.label}
                  </h4>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#7DB2FF]/15 bg-[#091945]/80 p-3.5">
                      <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#8DA5D1]">
                        Sample Input / Check
                      </p>
                      <p className="font-mono-tech mt-1.5 text-xs leading-relaxed text-[#E3EDFF]">
                        {current.inputPreview}
                      </p>
                    </div>
                    <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5">
                      <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                        Sample Verified Output
                      </p>
                      <p className="font-mono-tech mt-1.5 text-xs leading-relaxed text-[#E3EDFF]">
                        {current.outputPreview}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={demoStep === 0}
                  onClick={() => setDemoStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1 rounded-full border border-[#7DB2FF]/25 bg-[#0A1C4E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#14307D] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  disabled={demoStep === activeDemo.demoSimulation.length - 1}
                  onClick={() =>
                    setDemoStep((s) =>
                      Math.min(activeDemo.demoSimulation.length - 1, s + 1)
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-[#3B6BFF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#527DFF] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next step
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <a
                href="#contact"
                onClick={() => setActiveDemo(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7DB2FF] hover:underline"
              >
                Want a workflow like this? Book a free audit
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

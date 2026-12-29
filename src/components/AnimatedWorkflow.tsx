"use client";

import { useEffect, useState } from "react";
import {
  BellRing,
  CheckCircle2,
  Cpu,
  FileJson,
  ListChecks,
  Pause,
  Play,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import { siteContent, type SampleTaskItem } from "@/data/siteContent";

const stepIcons = [Zap, Cpu, ShieldCheck, UserCheck];

function statusPillClasses(status: SampleTaskItem["status"]) {
  if (status === "Verified") {
    return "border-emerald-400/35 bg-emerald-500/15 text-emerald-200";
  }
  if (status === "Awaiting approval") {
    return "border-amber-400/35 bg-amber-500/15 text-amber-200";
  }
  return "border-sky-400/40 bg-sky-500/20 text-sky-200";
}

function statusDotClasses(status: SampleTaskItem["status"]) {
  if (status === "Verified") return "bg-emerald-400";
  if (status === "Awaiting approval") return "bg-amber-400";
  return "bg-sky-400";
}

export function AnimatedWorkflow() {
  const { workflowRunCard, taskListCard, outputReadyCard } = siteContent.hero;
  const steps = workflowRunCard.steps;

  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  const currentStep = steps[activeStep] ?? steps[0];

  const handleStepClick = (idx: number) => {
    setActiveStep(idx);
    setIsPlaying(false);
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start sm:gap-5">
      {/* Left staggered column: Workflow Run card (offset slightly lower on desktop) */}
      <div className="animate-float-a hover:[animation-play-state:paused] sm:col-span-6 sm:mt-8">
        <div className="glass-card p-5">
          {/* Card Header */}
          <div className="flex items-center justify-between gap-2 border-b border-[#7DB2FF]/15 pb-3.5">
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#7DB2FF] shadow-[0_0_10px_#7DB2FF]" />
              <span className="whitespace-nowrap text-sm font-semibold text-white">
                {workflowRunCard.title}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span className="whitespace-nowrap rounded-full border border-[#7DB2FF]/25 bg-[#122B70]/60 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#BBD2FF]">
                {workflowRunCard.sampleBadge}
              </span>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause workflow steps" : "Play workflow steps"}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#7DB2FF]/25 bg-[#0A1C4E]/80 text-[#C7DAFF] transition-colors hover:border-[#7DB2FF]/50 hover:text-white"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* 4 Workflow Steps lighting up in order */}
          <div className="mt-4 space-y-2.5" role="list" aria-label="Sample workflow run steps">
            {steps.map((step, idx) => {
              const Icon = stepIcons[idx] ?? Cpu;
              const isActive = idx === activeStep;
              const isCompleted = idx < activeStep;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleStepClick(idx)}
                  aria-pressed={isActive}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[#7DB2FF]/75 bg-[#2A5CE0]/35 shadow-[0_0_24px_-6px_rgba(92,148,255,0.65)]"
                      : isCompleted
                      ? "border-[#7DB2FF]/25 bg-[#112A6E]/45 hover:border-[#7DB2FF]/45"
                      : "border-[#7DB2FF]/12 bg-[#07153C]/50 hover:border-[#7DB2FF]/35"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isActive
                          ? "bg-[#3B6BFF] text-white shadow-[0_0_14px_rgba(59,107,255,0.75)]"
                          : isCompleted
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-[#102561] text-[#8DA5D1]"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-semibold ${
                          isActive ? "text-white" : "text-[#D7E4FC]"
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="truncate text-xs text-[#9BB0D6]">{step.detail}</p>
                    </div>
                  </div>

                  <span
                    className={`font-mono-tech shrink-0 text-[10px] font-semibold uppercase tracking-wider ${
                      isActive
                        ? "text-[#7DB2FF]"
                        : isCompleted
                        ? "text-emerald-300"
                        : "text-[#6D85B2]"
                    }`}
                  >
                    {isActive ? "Active" : isCompleted ? "Done" : `0${idx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live active step readout */}
          <div
            aria-live="polite"
            className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-[#7DB2FF]/15 bg-[#051030]/75 px-3.5 py-2 text-xs text-[#A9BADB]"
          >
            <span className="truncate">
              <strong className="font-semibold text-[#7DB2FF]">
                {currentStep.label}:
              </strong>{" "}
              {currentStep.detail}
            </span>
            <span className="font-mono-tech shrink-0 text-[11px] text-[#8DA5D1]">
              {activeStep + 1}/{steps.length}
            </span>
          </div>
        </div>
      </div>

      {/* Right staggered column: Output Ready notification (top) + Task List (bottom) */}
      <div className="flex flex-col gap-4 sm:col-span-6 sm:gap-5">
        {/* Card 2: Output Ready notification */}
        <div className="animate-float-b hover:[animation-play-state:paused]">
          <div className="glass-card p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                  <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="whitespace-nowrap text-sm font-semibold text-white">
                  {outputReadyCard.title}
                </span>
              </div>
              <span className="whitespace-nowrap rounded-full border border-[#7DB2FF]/25 bg-[#122B70]/60 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#BBD2FF]">
                {outputReadyCard.sampleBadge}
              </span>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-[#A9BADB]">
              {outputReadyCard.subtitle}
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#7DB2FF]/20 bg-[#061338]/75 px-3 py-2">
              <span className="flex items-center gap-2 font-mono-tech text-[11px] text-[#DCE8FF]">
                <FileJson className="h-3.5 w-3.5 shrink-0 text-[#7DB2FF]" aria-hidden="true" />
                <span>{outputReadyCard.artifactLabel}</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {outputReadyCard.meta}
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Task list with status tags */}
        <div className="animate-float-c hover:[animation-play-state:paused]">
          <div className="glass-card p-4">
            <div className="flex items-center justify-between gap-2 border-b border-[#7DB2FF]/15 pb-3">
              <div className="flex items-center gap-2">
                <ListChecks className="h-4 w-4 shrink-0 text-[#7DB2FF]" aria-hidden="true" />
                <span className="whitespace-nowrap text-sm font-semibold text-white">
                  {taskListCard.title}
                </span>
              </div>
              <span className="whitespace-nowrap rounded-full border border-[#7DB2FF]/25 bg-[#122B70]/60 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#BBD2FF]">
                {taskListCard.sampleBadge}
              </span>
            </div>

            <ul className="mt-3 space-y-2.5">
              {taskListCard.tasks.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#7DB2FF]/12 bg-[#07153C]/55 px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="font-mono-tech text-[10px] text-[#8DA5D1]">
                      {item.queue}
                    </p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusPillClasses(
                      item.status
                    )}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${statusDotClasses(
                        item.status
                      )}`}
                      aria-hidden="true"
                    />
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

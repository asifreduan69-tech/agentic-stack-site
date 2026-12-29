"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Copy, Mail, Send } from "lucide-react";
import { siteContent } from "@/data/siteContent";

interface FormErrors {
  name?: string;
  email?: string;
  task?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const { contact, brand } = siteContent;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [task, setTask] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    task: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!EMAIL_RE.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (task.trim().length < 12) {
      next.task =
        "Please describe the task in at least a short sentence so I can review it properly.";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim() !== "") return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      name: name.trim(),
      email: email.trim(),
      task: task.trim(),
    };

    setSubmitting(true);
    try {
      if (contact.formEndpoint) {
        await fetch(contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
      }
      setSubmittedData(payload);
      setName("");
      setEmail("");
      setTask("");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const text = `Agentic Stack — Free Audit Request\nName: ${submittedData.name}\nEmail: ${submittedData.email}\nMost time-consuming task: ${submittedData.task}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedData
    ? `mailto:${brand.email}?subject=${encodeURIComponent(
        `Free Workflow Audit Request — ${submittedData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submittedData.name}\nEmail: ${submittedData.email}\n\nTask that takes the most time:\n${submittedData.task}`
      )}`
    : `mailto:${brand.email}`;

  return (
    <section
      id="contact"
      className="bg-hero-royal relative scroll-mt-20 border-t border-[#7DB2FF]/15 py-16 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-rounded-grid pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left intro */}
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#7DB2FF]">
              {contact.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {contact.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A9BADB] sm:text-base">
              {contact.description}
            </p>

            <p className="font-mono-tech mt-6 text-xs text-[#8DA5D1]">
              {contact.responseExpectation}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {contact.socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#7DB2FF]/25 bg-[#0A1C4E]/60 px-4 py-2 text-xs font-medium text-[#DCE8FF] transition-colors hover:border-[#7DB2FF]/65 hover:text-white"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Glass Form Card */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8">
              {submittedData ? (
                <div role="status" aria-live="polite" className="space-y-4">
                  <div className="flex items-center gap-2.5 text-emerald-300">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="text-2xl font-bold text-white">
                      Audit request received
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#A9BADB]">
                    Thanks, <span className="font-semibold text-white">{submittedData.name}</span>.
                    Your workflow audit request has been validated and prepared below.
                  </p>

                  <div className="rounded-xl border border-[#7DB2FF]/20 bg-[#051030]/80 p-4 text-xs">
                    <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#8DA5D1]">
                      Submitted Summary
                    </p>
                    <dl className="mt-2.5 space-y-1.5 text-white">
                      <div>
                        <dt className="inline font-semibold">Email: </dt>
                        <dd className="inline text-[#B7C7E6]">{submittedData.email}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold">Most time-consuming task:</dt>
                        <dd className="mt-0.5 text-[#B7C7E6]">{submittedData.task}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6BFF] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#527DFF]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open in email client
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#7DB2FF]/30 bg-[#0A1C4E]/80 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#7DB2FF]/65"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      {copied ? "Copied!" : "Copy summary"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="text-xs font-semibold text-[#A9BADB] underline-offset-4 hover:text-white hover:underline"
                    >
                      Send another request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot anti-spam field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company_website">Company Website</label>
                    <input
                      id="company_website"
                      name="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="audit-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#DCE8FF]"
                      >
                        Name
                      </label>
                      <input
                        id="audit-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={contact.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "audit-name-error" : undefined}
                        className="mt-2 block w-full rounded-xl border border-[#7DB2FF]/25 bg-[#051030]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E85B3] focus:border-[#7DB2FF] focus:outline-none focus:ring-2 focus:ring-[#3B6BFF]/35"
                      />
                      {errors.name && (
                        <p id="audit-name-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="audit-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#DCE8FF]"
                      >
                        Email
                      </label>
                      <input
                        id="audit-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={contact.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "audit-email-error" : undefined}
                        className="mt-2 block w-full rounded-xl border border-[#7DB2FF]/25 bg-[#051030]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E85B3] focus:border-[#7DB2FF] focus:outline-none focus:ring-2 focus:ring-[#3B6BFF]/35"
                      />
                      {errors.email && (
                        <p id="audit-email-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="audit-task"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#DCE8FF]"
                    >
                      The task that takes the most time
                    </label>
                    <textarea
                      id="audit-task"
                      name="task"
                      rows={4}
                      required
                      value={task}
                      onChange={(e) => {
                        setTask(e.target.value);
                        if (errors.task) setErrors((prev) => ({ ...prev, task: undefined }));
                      }}
                      placeholder={contact.taskPlaceholder}
                      aria-invalid={Boolean(errors.task)}
                      aria-describedby={errors.task ? "audit-task-error" : undefined}
                      className="mt-2 block w-full rounded-xl border border-[#7DB2FF]/25 bg-[#051030]/80 px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-[#6E85B3] focus:border-[#7DB2FF] focus:outline-none focus:ring-2 focus:ring-[#3B6BFF]/35"
                    />
                    {errors.task && (
                      <p id="audit-task-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                        {errors.task}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3B6BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(59,107,255,0.75)] transition-colors hover:bg-[#527DFF] disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {submitting ? "Sending..." : contact.submitLabel}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

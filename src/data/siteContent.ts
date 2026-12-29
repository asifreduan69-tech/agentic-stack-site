// ============================================================================
// AGENTIC STACK — SINGLE EDITABLE CONTENT FILE
// ============================================================================
// Edit all agency details, case studies, process steps, bio, and contact
// settings here. Search for "[PLACEHOLDER" to find every field awaiting your
// real links, metrics, or personal details.
// ============================================================================

export type WorkflowCategory =
  | "All"
  | "Finance & Docs"
  | "Sales & Lead Ops"
  | "Support & QA";

export interface HeroWorkflowStep {
  id: string;
  label: string;
  detail: string;
}

export interface SampleTaskItem {
  title: string;
  queue: string;
  status: "Verified" | "Awaiting approval" | "Running";
}

export interface DemoStep {
  label: string;
  actor: "Trigger" | "Agent" | "Validation" | "Human Gate" | "Output";
  inputPreview: string;
  outputPreview: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  category: Exclude<WorkflowCategory, "All">;
  title: string;
  tagline: string;
  stack: string[];
  problem: string;
  steps: string[];
  demoSummary: string;
  demoUrlPlaceholder: string;
  demoSimulation: DemoStep[];
  resultPlaceholder: string;
  statusNote: string;
  repoUrl?: string;
  repoName?: string;
}

export interface ProcessStage {
  number: string;
  title: "Audit" | "Build" | "Test" | "Support";
  headline: string;
  description: string;
  deliverable: string;
}

export const siteContent = {
  brand: {
    name: "Agentic Stack",
    tagline: "Agentic workflow automation for modern businesses",
    siteUrl: "https://agenticstack.example.com", // [PLACEHOLDER: Replace with your live domain]
    email: "hello@agenticstack.example.com", // [PLACEHOLDER: Replace with your business email]
    location: "[PLACEHOLDER: Your City / Timezone — Remote Worldwide]",
    availabilityLabel: "Accepting new automation audits",
    copyrightYear: "2026",
  },

  seo: {
    title: "Agentic Stack — Agentic Workflow Automation for Businesses",
    description:
      "Agentic Stack designs, builds, and maintains reliable AI-powered workflow automations with human-in-the-loop guardrails for operations, finance, and customer teams.",
    keywords: [
      "agentic workflow automation",
      "AI automation agency",
      "business process automation",
      "human-in-the-loop AI workflows",
      "Agentic Stack",
    ],
  },

  navigation: {
    links: [
      { label: "Case Studies", href: "#case-studies" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "About", href: "#about" },
    ],
    primaryCta: {
      label: "Book a free audit",
      href: "#contact",
    },
  },

  hero: {
    eyebrow: "Agentic Workflow Automation Agency",
    headlineLine1Start: "Automate Your ",
    headlineHighlight: "Operations",
    headlineLine2: "With AI Workflows",
    subheadline:
      "Agentic Stack builds end-to-end AI workflows that read documents, run code checks, and pause for human approval before taking action.",
    primaryCta: {
      label: "Book a free audit",
      href: "#contact",
    },
    secondaryCta: {
      label: "See it in action",
      href: "#case-studies",
    },
    workflowRunCard: {
      title: "Workflow Run",
      sampleBadge: "Sample data",
      runId: "RUN-1042",
      steps: [
        {
          id: "trigger",
          label: "Trigger",
          detail: "New vendor invoice PDF received via intake channel",
        },
        {
          id: "reads",
          label: "Agent reads",
          detail: "Extracts line items, VAT, and vendor fields to strict JSON",
        },
        {
          id: "checks",
          label: "Checks",
          detail: "Code verifies totals, date format, and duplicate hash",
        },
        {
          id: "approves",
          label: "Human approves",
          detail: "Reviewer confirms summary with one click before sync",
        },
      ] as HeroWorkflowStep[],
    },
    taskListCard: {
      title: "Workflow Queue",
      sampleBadge: "Sample data",
      tasks: [
        {
          title: "Invoice #408 ledger sync",
          queue: "Finance & Docs",
          status: "Verified",
        },
        {
          title: "Website audit pitch draft",
          queue: "Sales & Lead Ops",
          status: "Awaiting approval",
        },
        {
          title: "Staging login regression check",
          queue: "Support & QA",
          status: "Running",
        },
      ] as SampleTaskItem[],
    },
    outputReadyCard: {
      title: "Output ready",
      sampleBadge: "Sample data",
      subtitle: "Verified spreadsheet row and audit log prepared for review.",
      artifactLabel: "invoice_batch_summary.json",
      meta: "All checks passed",
    },
  },

  caseStudiesSection: {
    eyebrow: "Workflow Case Studies",
    title: "Real automation blueprints, built for reliability.",
    description:
      "Each workflow below shows the manual bottleneck, the exact agentic steps, an interactive demo you can step through right now, and a clearly marked slot for your verified results.",
    categories: [
      "All",
      "Finance & Docs",
      "Sales & Lead Ops",
      "Support & QA",
    ] as WorkflowCategory[],
  },

  caseStudies: [
    {
      id: "invoice-receipt-pipeline",
      number: "01",
      category: "Finance & Docs",
      title: "Invoice & Receipt Entry Agent",
      tagline: "Background Drive Inbox → Vision AI extraction → validated Google Sheets Ledger with human approval.",
      stack: ["Python", "Gemini Vision", "Google Drive", "Google Sheets", "SQLite"],
      problem:
        "Teams receive printed, handwritten, and multi-page PDF bills across folders and email, then manually key line items into spreadsheets — causing math errors, duplicate entries, and slow reconciliation.",
      steps: [
        "Poll a Google Drive Inbox folder every 5 minutes (with an exclusive run lock to prevent overlap), archive original JPG/PNG/PDF files, and skip or reject exact SHA-256 duplicates.",
        "Extract vendor, invoice number, date, currency, line items, subtotal, discount, VAT, total, and a handwritten flag into strict JSON — returning null for unreadable fields and treating bill text strictly as data.",
        "Validate in plain Python (Decimal line math, subtotal - discount + VAT = total with rounding tolerance, non-future date, Laplacian image-blur detection) and check duplicates by vendor + invoice number + total.",
        "Route every bill to a Google Sheets Review tab (Status dropdown: Pending / Approve / Reject); on Approve, re-run all checks, write exactly once to Ledger & Line Items, and move files to Processed or Rejected.",
      ],
      demoSummary:
        "Interactive walkthrough of the real background pipeline — covering clean bills, exact file copies, business duplicates, wrong totals, blurry scans, and multi-page PDFs.",
      demoUrlPlaceholder: "Verified locally & synced live to Google Sheets (Review, Ledger, Line Items, Audit Log)",
      demoSimulation: [
        {
          label: "Drive Inbox & Hash Check",
          actor: "Trigger",
          inputPreview: "01_clean.png & 02_same_file_copy.png uploaded to Drive Inbox",
          outputPreview: "01_clean.png archived (SHA-256 logged) · 02_same_file_copy.png rejected with 0 new Review rows",
        },
        {
          label: "Vision JSON + Blur Guard",
          actor: "Agent",
          inputPreview: "Gemini Vision extracts strict JSON · Pillow checks image sharpness",
          outputPreview:
            '01_clean.png: total=3565.00 (sharpness=19.8) · 05_blurry.jpg flagged (sharpness=6.7 < 10.0)',
        },
        {
          label: "Code Math & Duplicate Block",
          actor: "Validation",
          inputPreview: "Re-runs Decimal math & (vendor + invoice # + total) check on Approve",
          outputPreview: "04_wrong_total.png (5000 vs 3910) & duplicate without reason both BLOCKED until fixed",
        },
        {
          label: "Ledger Write & Drive Move",
          actor: "Human Gate",
          inputPreview: "Human sets Status = Approve (or fixes total to 3910) in Review tab",
          outputPreview: "Written exactly once to Ledger & Line Items · File moved to Processed (or Rejected)",
        },
      ],
      resultPlaceholder:
        "Verified end-to-end across 2 test kits (16/16 test scenarios passed): clean bills, exact file-hash copies, business duplicates, wrong-total bills, blurry images, and 2-page PDFs — with zero double-writes to Ledger. [PLACEHOLDER: Add client production metrics once deployed for a client.]",
      statusNote: "Built & verified live with Google Drive + Google Sheets · 16/16 test-kit scenarios passed.",
      repoUrl: "https://github.com/asifreduan69-tech/drive-invoice-worker",
      repoName: "asifreduan69-tech/drive-invoice-worker",
    },
    {
      id: "website-audit-outreach-agent",
      number: "02",
      category: "Sales & Lead Ops",
      title: "website-audit-outreach-agent — Website Audit & Outreach Agent",
      tagline: "Business URL → Playwright crawl + mobile screenshots → evidence-backed audit, grounded demo bot, and approval dashboard.",
      stack: ["Python", "Playwright", "SQLite", "FastAPI", "Gemini API"],
      problem:
        "Agencies and B2B teams spend hours manually reviewing prospect websites, spotting conversion gaps, and writing personalized outreach emails before every discovery call.",
      steps: [
        "Crawl up to 15 public pages while respecting robots.txt to gather real services, FAQs, contact options, and hours.",
        "Audit booking paths, mobile layout, chat visibility, and SEO fundamentals — flagging only evidence-backed gaps.",
        "Generate a grounded demo assistant restricted strictly to the collected public pages.",
        "Draft a concise email and LinkedIn note and hold everything in an Approval dashboard (never auto-sending).",
      ],
      demoSummary:
        "Step through how a prospect URL is audited for real gaps and turned into an approval-ready pitch.",
      demoUrlPlaceholder: "[PLACEHOLDER: Add link to dashboard screenshot or demo recording]",
      demoSimulation: [
        {
          label: "Public Site Crawl",
          actor: "Trigger",
          inputPreview: "URL submitted + niche selected · robots.txt checked first",
          outputPreview: "9 public pages collected (Services, FAQ, Contact, Hours)",
        },
        {
          label: "Evidence-Backed Audit",
          actor: "Agent",
          inputPreview: "Check booking link, mobile viewport, alt text, title & meta tags",
          outputPreview: "Top 3 verified gaps linked directly to page URLs & screenshots",
        },
        {
          label: "Grounded Demo & Draft",
          actor: "Validation",
          inputPreview: "Draft <80-word outreach referencing 1 verified gap + demo link",
          outputPreview: "No invented claims detected · Demo marked noindex & unofficial",
        },
        {
          label: "Human Approval Queue",
          actor: "Human Gate",
          inputPreview: "Shown on review dashboard with [Approve] [Edit] [Reject]",
          outputPreview: "Logged to tracker sheet · Sent only after explicit human approval",
        },
      ],
      resultPlaceholder:
        "Verified end-to-end (6/6 automated tests + live run on automationintesting.online: 8 pages crawled, 20 knowledge items with source URLs, 8 mobile screenshots, grounded Demo Bot admitting unknowns, pending drafts in FastAPI dashboard). [PLACEHOLDER: Add client outreach reply rate once used on live campaigns.]",
      statusNote: "Built & verified live · 6/6 automated tests + live SPA crawl passed.",
      repoUrl: "https://github.com/asifreduan69-tech/website-audit-outreach-agent",
      repoName: "asifreduan69-tech/website-audit-outreach-agent",
    },
    {
      id: "property-inquiry-booking-agent",
      number: "03",
      category: "Sales & Lead Ops",
      title: "Lead Qualification & Viewing Booking Agent",
      tagline: "Verified catalog Q&A, lead scoring, and conflict-free appointment booking.",
      stack: ["Python", "SQLite / Postgres", "LLM API", "Calendar Sync"],
      problem:
        "Incoming buyer and client inquiries wait hours for a manual reply, while ungrounded chatbots risk inventing prices, availability, or double-booking appointments.",
      steps: [
        "Index only verified, currently available records from your central database (never exposing private internal data).",
        "Answer prospect questions strictly from verified fields; admit unknowns and hand off negotiation or legal questions to a human.",
        "Qualify leads on budget, preferred location, and timeline, saving structured notes to the CRM database.",
        "Book viewing or call slots with transactional conflict checks so double-booking cannot happen.",
      ],
      demoSummary:
        "Walk through a prospect chat that answers from verified data, escalates an unknown question, and books a clean slot.",
      demoUrlPlaceholder: "[PLACEHOLDER: Add link to chat demo recording]",
      demoSimulation: [
        {
          label: "Prospect Inquiry",
          actor: "Trigger",
          inputPreview: '"Looking for a 2-bed unit under budget — can I visit Thursday at 3 PM?"',
          outputPreview: "Intent classified: Property search + Viewing request",
        },
        {
          label: "Verified Catalog Lookup",
          actor: "Agent",
          inputPreview: "Query available records only (exclude sold/private broker fields)",
          outputPreview: "2 matching available listings returned with exact verified attributes",
        },
        {
          label: "Conflict & Guardrail Check",
          actor: "Validation",
          inputPreview: "Check Thursday 3:00 PM slot availability & block invented pricing",
          outputPreview: "Slot open · No double-booking · Legal/negotiation guard active",
        },
        {
          label: "Booking & Handoff Saved",
          actor: "Output",
          inputPreview: "Save qualified lead + confirm appointment",
          outputPreview: "Lead record created · Viewing slot locked · Summary sent to agent",
        },
      ],
      resultPlaceholder:
        "[PLACEHOLDER: Add your verified outcome — e.g., response speed or qualified bookings measured after launch.]",
      statusNote: "Built & pushed to GitHub · Replace result & demo link with your live deployment metrics.",
      repoUrl: "https://github.com/asifreduan69-tech/real-estate-seo-support-agents",
      repoName: "asifreduan69-tech/real-estate-seo-support-agents",
    },
    {
      id: "pr-regression-agent",
      number: "04",
      category: "Support & QA",
      title: "pr-regression-agent — Automated PR Regression & Fix Agent",
      tagline: "PR preview tests (signup, login, checkout) → 5-way failure classifier → guarded fix PR.",
      stack: ["TypeScript", "Playwright", "Next.js", "GitHub Actions", "Gemini API"],
      problem:
        "Fast-moving teams ship UI or backend tweaks that silently break signup, login, or checkout flows in preview before anyone notices — while noisy test suites create false alarms.",
      steps: [
        "Run locked TypeScript Playwright tests (signup, login, test-mode checkout) on every PR preview with CODEOWNERS + CI lock-guard protection and zero fixed sleeps.",
        "On any failure, capture screenshots, traces, console logs, and network errors, rerun twice (2x) to detect flakiness, and compare against the base branch preview.",
        "Classify into new regression, already broken on base, flaky, environment problem, or possibly intentional change — posting one redacted sticky PR comment and asking the author if intent is unclear.",
        "For confirmed unintentional regressions only, branch from the PR (max 2 attempts, <=5 files, <=100 lines, 0 test edits), retest all 3 journeys on an isolated preview, and open a fix PR waiting for human merge.",
      ],
      demoSummary:
        "Interactive walkthrough of a broken login PR caught on preview, classified as a new regression, patched on an isolated fix branch, and re-verified 3/3.",
      demoUrlPlaceholder: "Verified live across all 5 Definition-of-Done scenarios (0 test files touched)",
      demoSimulation: [
        {
          label: "Locked Preview Run",
          actor: "Trigger",
          inputPreview: "PR modifies login form submit handler · All 3 journeys executed on preview",
          outputPreview: "Signup PASS · Login FAIL (3/3 runs; passed on base) · Screenshot + trace saved",
        },
        {
          label: "5-Way Classification",
          actor: "Validation",
          inputPreview: "Compare failure with PR title/body & 2x reruns (redact tokens & PII)",
          outputPreview: "Classified: NEW REGRESSION · Sticky PR comment posted with likely cause",
        },
        {
          label: "Guarded Fix Branch",
          actor: "Agent",
          inputPreview: "Branch fix/pr-99 from PR · Enforce <=5 files, <=100 lines, 0 locked file edits",
          outputPreview: "Minimal patch in app/login/page.tsx (1 file, 2 lines) · Lock guard PASSED",
        },
        {
          label: "Isolated Retest & Fix PR",
          actor: "Human Gate",
          inputPreview: "Build & run all 3 Playwright journeys on isolated preview server",
          outputPreview: "3/3 journeys PASS · Fix PR opened targeting PR branch (never auto-merged)",
        },
      ],
      resultPlaceholder:
        "Verified live across all 5 test cases: harmless PR (3/3 pass), broken login (new_regression), intentional redesign (author question, no patch), flaky test (labeled flaky), and real bug (fix PR with 1 file, 2 lines, 0 test edits, 3/3 pass). [PLACEHOLDER: Add production repo metrics once adopted.]",
      statusNote: "Built & verified live · 5/5 Definition-of-Done scenarios passed.",
      repoUrl: "https://github.com/asifreduan69-tech/pr-regression-agent",
      repoName: "asifreduan69-tech/pr-regression-agent",
    },
  ] as CaseStudy[],

  howItWorks: {
    eyebrow: "How It Works",
    title: "Four clear stages from manual chaos to dependable automation.",
    description:
      "Every engagement follows a disciplined engineering sequence so you see working software quickly without risking live customer or financial data.",
    stages: [
      {
        number: "01",
        title: "Audit",
        headline: "Map the bottleneck before writing code",
        description:
          "We walk through your current process, tools, edge cases, and failure points to confirm what should be automated — and where a human should stay in control.",
        deliverable: "Workflow map, risk checklist & fixed scope",
      },
      {
        number: "02",
        title: "Build",
        headline: "Engineer modular agents with code guardrails",
        description:
          "We build the pipeline using strict schemas, deterministic validation, retry logic, and clean approval interfaces connected to your existing stack.",
        deliverable: "Working workflow in your staging environment",
      },
      {
        number: "03",
        title: "Test",
        headline: "Stress-test edge cases on real scenarios",
        description:
          "Before anything goes live, we test malformed inputs, missing fields, duplicates, and fallback handoffs so failures degrade gracefully instead of silently.",
        deliverable: "Verified test suite, run logs & approval sign-off",
      },
      {
        number: "04",
        title: "Support",
        headline: "Monitor, refine, and keep it running smoothly",
        description:
          "After launch, we track run health, update prompts or integrations when upstream APIs change, and expand workflows as your operations grow.",
        deliverable: "Monitoring, documentation & ongoing maintenance",
      },
    ] as ProcessStage[],
  },

  about: {
    eyebrow: "About Me",
    founderName: "Asif Reduan",
    founderRole: "Founder & AI Workflow Engineer, Agentic Stack",
    initials: "AR",
    headline: "Practical AI engineering built for real business operations.",
    paragraphs: [
      "[PLACEHOLDER: Add 2–3 sentences about your background — what led you to build Agentic Stack and the types of businesses or workflows you enjoy automating most.]",
      "At Agentic Stack, every workflow is built around three non-negotiable rules: never guess when data is missing, validate critical logic in plain code rather than trusting a model blindly, and keep humans one click away from every high-stakes decision.",
    ],
    principles: [
      {
        title: "Grounded by default",
        text: "Agents answer and act only from verified business data — never invented facts or fabricated numbers.",
      },
      {
        title: "Human-in-the-loop safety",
        text: "Sensitive emails, ledger updates, and code changes pause for explicit approval before execution.",
      },
      {
        title: "Built to be owned",
        text: "Clean, modular codebases with clear documentation and environment-based secrets — no black boxes.",
      },
    ],
    coreStack: [
      "Python",
      "TypeScript",
      "Next.js",
      "Gemini API",
      "Playwright",
      "PostgreSQL / SQLite",
      "Google Workspace",
      "GitHub Actions",
    ],
  },

  contact: {
    eyebrow: "Book a Free Audit",
    title: "Tell me the task that eats up your week.",
    description:
      "Share the repetitive workflow slowing your team down. I'll review it and reply with a clear, no-pressure breakdown of whether an agentic workflow makes sense and how it would work.",
    formEndpoint: "", // [PLACEHOLDER: Optional — add your Formspree / API endpoint URL to send submissions directly]
    responseExpectation: "[PLACEHOLDER: e.g., Typically replies within 1 business day]",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@company.com",
    taskPlaceholder:
      "Example: Every day we copy invoice PDFs from email into Google Sheets and double-check totals manually...",
    submitLabel: "Request free workflow audit",
    socialLinks: [
      {
        label: "GitHub",
        href: "https://github.com",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/foryou/",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/?hl=en",
      },
      {
        label: "Email",
        href: "mailto:hello@agenticstack.example.com", // [PLACEHOLDER: Replace with your real email]
      },
    ],
  },
} as const;

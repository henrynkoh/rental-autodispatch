import type { CurriculumDay } from "./types";

/** Five rental pillars this program weaves into Forge workflows (educational; verify law and policies locally). */
export const RENTAL_SERVICE_LINES = [
  {
    id: "listings-portfolio",
    title: "Listings & property portfolio",
    blurb:
      "Centralize units, amenities, media, and availability — agent-assisted drafts for marketing copy and data hygiene (you own fair housing language and disclosures).",
  },
  {
    id: "tenant-screening",
    title: "Tenant search & screening",
    blurb:
      "Structured applications, criteria rubrics, and communication templates — humans decide approvals; models never replace background vendors or legal review.",
  },
  {
    id: "leases-agreements",
    title: "Leases & rental agreements",
    blurb:
      "E-sign ready packets, addenda, and renewal workflows — agents format and checklist; attorneys approve binding terms.",
  },
  {
    id: "rent-reminders",
    title: "Rent, reminders & payment journey",
    blurb:
      "Schedules, receivables, payment event logs, first reminders, and second notices — with explicit human gates before legal escalation.",
  },
  {
    id: "visits-maintenance-comms",
    title: "Visits, maintenance & communications log",
    blurb:
      "Inspection routes, work orders, maintenance history, and time-stamped comms with tenants — least data in prompts; vault the rest.",
  },
] as const;

export const PROGRAM_OVERVIEW = {
  audience:
    "Independent landlords, small PM shops, and portfolio operators who want to automate documentation-heavy rental work without replacing legal judgment or fair-housing diligence.",
  cohortExamples: [
    "Local landlord associations",
    "REIA / investor meetups",
    "Property management study groups",
    "Bootcamps for first-time rental owners",
    "Proptech-curious bookkeepers",
  ],
  groupSize: "Small cohorts (e.g. 8–12 participants) for hands-on mentoring.",
  duration: "7 consecutive days; ~4–6 hours/day structured time plus homework.",
  format:
    "Hybrid — in-person blocks plus async homework. Optional virtual office hours for installs and MCP scopes.",
  goals: [
    "Stand up Claude Code + Claude Forge with MCP so agents assist listings, screening, leases, rent/reminders, and maintenance/comms workflows — with explicit human approval.",
    "Leave with documented prompts, slash-command habits, and at least one automation per pillar (sandboxed).",
    "Build PII-aware defaults: least data in shared prompts; verification before any outbound notice or payment instruction.",
  ],
  prerequisites: [
    "Laptop; GitHub account; Anthropic API key (Claude); Node.js/npm before Day 1.",
    "Claude Code installed per current Anthropic instructions.",
    "No coding mastery required — orchestration and review skills matter most.",
  ],
  materials: [
    "Cohort workspace (Notion/Drive); Forge repo pinned by facilitator; jurisdiction-specific landlord–tenant references (you verify currency).",
    "This site’s Prompts page; lease packets and PII stay in your secure environment.",
  ],
  cost: "Set by facilitator; may include venue and materials. API usage is variable — track spend.",
  facilitation:
    "Facilitators familiar with Claude Code + Forge and rental operations; optional guest: attorney or PM compliance lead (non-legal in session).",
  assessment: "Reflections, Day 7 demos, optional pre/post time-on-task survey.",
  seattleVenues: [
    { name: "Co-working / community rooms", note: "Breakouts for live Forge demos and red-team exercises." },
    { name: "Partner brokerage training space", note: "Good Wi‑Fi and screen for repo walkthroughs." },
    { name: "Virtual hybrid option", note: "Same rhythm; teams share screen only with redacted samples." },
  ],
} as const;

export const POST_PROGRAM = {
  ongoing: [
    "30-day follow-up: tighten prompts, MCP scopes, and PII review with your counsel.",
    "Monthly agent audit: what runs unattended vs. human-gated (especially notices and money movement).",
  ],
  metrics: [
    "Hours per week on listings admin, screening packets, rent follow-ups, and maintenance coordination.",
    "On-time rent rate and days-to-close for work orders (internal baselines only).",
    "Documented Forge setup: agents, MCPs, slash commands — with accountable owners.",
  ],
  challenges: [
    {
      issue: "PII in prompts or logs",
      mitigation: "Synthetic cohort data; redaction; separate vaults; no live tenant records in shared channels.",
    },
    {
      issue: "Fair-housing and advertising drift",
      mitigation: "Human review of listings and criteria; never automate “yes/no” on protected classes; refresh training yearly.",
    },
    {
      issue: "Over-automation of collections",
      mitigation: "Human gates before late fees, cash-for-keys, or eviction-related messaging; log every outbound notice.",
    },
    {
      issue: "Adoption fatigue",
      mitigation: "Start with one pillar per portfolio; one weekly retro on prompts that failed.",
    },
  ],
} as const;

export const ELEVEN_AGENTS = [
  "Planner",
  "Architect",
  "Researcher",
  "Strategist",
  "Coder",
  "Tester",
  "Code reviewer",
  "Security reviewer",
  "Critic / devil’s advocate",
  "Deployer",
  "Retro / reflector",
] as const;

export const CURRICULUM_DAYS: CurriculumDay[] = [
  {
    day: 1,
    title: "Foundations — rental portal context + Forge setup",
    focus:
      "Map the five pillars to agent workflows; install Claude Code, Forge, and baseline MCP with PII-safe defaults (patterns from the reference AFH Forge build).",
    outcome:
      "Participants run a hello workflow on a redacted sandbox repo and document what must never be pasted into prompts.",
    objectives: [
      "Explain how Forge agents map to listings, screening, leases, rent/reminders, and visits/maintenance/comms.",
      "Configure API keys and MCP without storing tenant PII in shared repos.",
      "Agree on cohort rules: no live tenant data; verification before money movement or legal notices.",
    ],
    videoIdeas: [
      "Multi-agent orchestration from the lecture — applied to rent ledgers and maintenance tickets instead of only product code.",
      "Human-in-the-loop as mandatory for leases, notices, and screening outcomes.",
    ],
    practicalSteps: [
      "Introduce the five pillars and one example pain point each (inspired by modern PM software: unified ledger, work orders, comms threads).",
      "Install Claude Code + Forge per cohort pin; verify MCP smoke test (filesystem + fetch only).",
      "Create `PII-POLICY.md` in sandbox: allowed vs. forbidden fields in prompts.",
      "Run a trivial automation: generate a blank rent reminder schedule template.",
    ],
    morningWorkshop: {
      morning: ["Welcome; safety; not legal or tax advice.", "Facilitator maps five pillars to the week."],
      workshop: ["Install in pairs; unblock table."],
    },
    afternoonWorkshop: [
      "Redact a fake lease abstract; run a summarization prompt without identifiers.",
      "Review `.gitignore` and secrets hygiene.",
    ],
    groupActivity: ["Each participant names one workflow to automate by Day 7 (one sentence)."],
    securitySession: [
      "PII, consent, and notice rules — escalate to counsel for your entity and jurisdiction.",
    ],
    homework: ["List three tasks you spend the most time on per pillar; rank by ROI."],
    eveningOptional: "Office hours for installs.",
    facilitatorNotes: [
      "If someone is new to PM vocabulary, share a one-page glossary (non-authoritative).",
    ],
    deliverables: ["Working Forge + baseline MCP; signed cohort rules acknowledgment.", "Sandbox PII policy stub."],
  },
  {
    day: 2,
    title: "Listings & property portfolio — structured data & marketing drafts",
    focus:
      "Use researcher + architect + coder to draft listing schemas, photo checklists, and amenity taxonomies — humans approve every published claim.",
    outcome:
      "A reusable listing packet outline + critic pass for fair-housing risky language.",
    objectives: [
      "Translate portfolio needs into prompts and slash commands.",
      "Separate facts (from your files) vs. model suggestions — critic agent enforces.",
    ],
    videoIdeas: [
      "Handoffs between agents mirror listing QA: research → structure → draft → critique.",
    ],
    practicalSteps: [
      "Import a sample (synthetic) property brief into the sandbox repo.",
      "Build `/implement` a Markdown listing checklist with owner and reviewer fields.",
      "Run a security review pass: what could leak if emailed?",
    ],
    morningWorkshop: {
      morning: ["Facilitator demo: listing checklist from redacted inputs.", "Discuss photos, disclosures, and accessibility copy."],
      workshop: ["Teams build one listing variant for their market."],
    },
    afternoonWorkshop: ["Peer review on clarity and safety; no real addresses in outputs."],
    groupActivity: ["Share one surprise limitation of the model on fair-housing phrasing."],
    homework: ["Document two slash commands you will reuse for listing work."],
    eveningOptional: "Optional reading: your local fair-housing advertising guidance.",
    facilitatorNotes: ["Emphasize that agents are drafting aids only."],
    deliverables: ["Checklist v1 in repo; critique notes in `docs/`."],
  },
  {
    day: 3,
    title: "Tenant search & screening — rubrics, applications, consistency",
    focus:
      "Agents help score applicants using your written criteria: income, rental history, references — tied to structured templates, not automated approval.",
    outcome:
      "A screening worksheet + MCP-backed research workflow (public sources only) with human sign-off.",
    objectives: [
      "Define a screening rubric in Markdown and keep it in version control.",
      "Optional: connect MCP to approved vendors only (no scraping credit reports into chat).",
    ],
    videoIdeas: [
      "Researcher + strategist agents as structured diligence, not a substitute for compliant screening vendors.",
    ],
    practicalSteps: [
      "Draft an application intake schema with 10 criteria.",
      "Run a devil’s advocate pass: where could bias creep in?",
      "Log unknowns explicitly — agents must not guess protected-class outcomes.",
    ],
    morningWorkshop: {
      morning: ["Rubric design; adverse action awareness (human-owned process).", "Demo: compare two synthetic applicants."],
      workshop: ["Teams build rubrics; facilitator reviews two live."],
    },
    afternoonWorkshop: ["Stress-test: inject conflicting inputs; ensure critic halts."],
    groupActivity: ["Share one criterion you would not trust an LLM to score alone."],
    homework: ["Add two MCP ideas (approved integrations only) for your future stack."],
    eveningOptional: "None required.",
    facilitatorNotes: ["No real applicant data in cohort chats."],
    deliverables: ["Scorecard v1; list of unknowns per synthetic application."],
  },
  {
    day: 4,
    title: "Leases & rental agreements — packets, e-sign readiness, renewals",
    focus:
      "Automate drafts of lease outlines, addenda, and renewal trackers — attorneys verify binding language and local rules.",
    outcome:
      "A lease packet map + prioritized review list; no claim of enforceability without counsel.",
    objectives: [
      "Structure lease work as versioned Markdown with citations to your source files.",
      "Use reviewer + security agents to catch missing controls and PII leaks.",
    ],
    videoIdeas: [
      "Critique and security review as analog to legal review checkpoints.",
    ],
    practicalSteps: [
      "Import a synthetic lease outline (or headings only).",
      "Run a gap analysis prompt with strict citation rules.",
      "Retro: what would you change in prompts after false positives?",
    ],
    morningWorkshop: {
      morning: ["Facilitator: how to cite internal docs vs. external statutes.", "Demo gap analysis."],
      workshop: ["Teams run gap pass on synthetic data."],
    },
    afternoonWorkshop: ["Peer review on clarity; redact any accidental identifiers."],
    groupActivity: ["Share one leasing task you would never automate end-to-end."],
    homework: ["Document a reviewer rubric for your lease packets."],
    eveningOptional: "Office hours.",
    facilitatorNotes: ["No sharing of actual signed leases in class."],
    deliverables: ["Gap map + retro notes."],
  },
  {
    day: 5,
    title: "Rent, reminders & payment journey — schedules, notices, escalations",
    focus:
      "Draft templates for rent schedules, receivable logs, first reminders, and second notices with strict boundaries; automate scheduling of human review, not legal service.",
    outcome:
      "A collections communications playbook + prompts that refuse to send binding notices without human approval.",
    objectives: [
      "Design prompts that never include bank tokens or full account numbers in shared logs.",
      "Use hooks to schedule human review before outbound collections messages (if integrated).",
    ],
    videoIdeas: [
      "Automation hooks as human gates — parallel to CI/CD in the lecture.",
    ],
    practicalSteps: [
      "Write three notice templates with merge fields only in your secure system of record.",
      "Run critic: identify any compliance leakage risk for your jurisdiction.",
      "Optional: simulate a daily rent roll digest for internal staff only.",
    ],
    morningWorkshop: {
      morning: ["PII boundaries; what belongs in email vs. portal.", "Template demo."],
      workshop: ["Teams build templates; redact aggressively."],
    },
    afternoonWorkshop: ["Red-team: adversarial prompts trying to elicit PII or premature threats."],
    groupActivity: ["Share one collections workflow you will keep manual forever."],
    homework: ["List MCP integrations you would never connect without legal review."],
    eveningOptional: "Optional social.",
    facilitatorNotes: ["If any participant handles real PII, they must stay in their own environment."],
    deliverables: ["Template pack v1; PII risk review."],
  },
  {
    day: 6,
    title: "Visits, maintenance & communications — inspections, tickets, threads",
    focus:
      "SOP drafts for inspections, work orders, vendor coordination, and comms history — agents assist, owners approve.",
    outcome:
      "Ops automation plan with owners, metrics, and rollback; demo prep for Day 7.",
    objectives: [
      "Map KPIs to data you actually have (no fantasy metrics).",
      "Parallelize agent tasks for SOPs with human editors.",
    ],
    videoIdeas: [
      "Scaling agent throughput without losing accountability — logs and owners.",
    ],
    practicalSteps: [
      "Pick one KPI (e.g. time-to-first-response on maintenance) as synthetic example.",
      "Draft SOP skeleton; run reviewer pass.",
      "Dry-run demo: 5 minutes with timer.",
    ],
    morningWorkshop: {
      morning: ["KPI realism; leading vs. lagging indicators.", "Demo dry-run."],
      workshop: ["Teams build SOP + KPI stub."],
    },
    afternoonWorkshop: ["Peer feedback on demos; fix brittle prompts."],
    groupActivity: ["Share one maintenance workflow that failed when automated."],
    homework: ["Polish demo; redact all secrets."],
    eveningOptional: "Networking optional.",
    facilitatorNotes: ["No real tenant disputes in shared chat."],
    deliverables: ["Ops demo script; demo checklist."],
  },
  {
    day: 7,
    title: "Deployment, showcase & next steps",
    focus:
      "Show working Forge setups per pillar; measure time saved; plan 30-day follow-up with counsel and privacy review.",
    outcome:
      "Each participant leaves with a showcase artifact, a next-step plan, and clear boundaries on what agents may not do.",
    objectives: [
      "Demonstrate at least one automation per participant with redacted inputs.",
      "Agree on audit cadence for prompts and MCP scopes.",
    ],
    videoIdeas: [
      "Sustaining leverage: weekly audits, not one-week novelty.",
    ],
    practicalSteps: [
      "Timed demos; feedback slips; facilitator synthesis.",
      "Group reflection: surprises, privacy lessons, ROI hypotheses.",
      "Closing resources: local LL–tenant guides — verify yourself.",
    ],
    morningWorkshop: {
      morning: ["Demo block; buffer for AV failures."],
      workshop: ["Cohort FAQ capture."],
    },
    afternoonWorkshop: ["Action plans; optional guest Q&A (non-legal)."],
    homework: ["Optional testimonial for facilitator (with approval)."],
    eveningOptional: "Celebrate offline.",
    facilitatorNotes: ["Record consent before photos or quotes."],
    deliverables: ["Demo done; 30-day action note; optional certificate."],
  },
];

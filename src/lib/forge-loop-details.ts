/**
 * Deep-dive copy for Forge loop UI (educational; not legal, tax, or fair-housing advice).
 * Patterns adapted from https://github.com/henrynkoh/claude-forge-afh — verify citations locally.
 */

export type DetailLink = { label: string; href: string };

export type DetailSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: DetailLink[];
};

export type ForgeLoopDetail = {
  id: string;
  title: string;
  eyebrow: string;
  sections: DetailSection[];
};

/** Parallel to ELEVEN_AGENTS order in curriculum-days.ts */
export const ELEVEN_AGENT_SLUGS = [
  "planner",
  "architect",
  "researcher",
  "strategist",
  "coder",
  "tester",
  "code-reviewer",
  "security-reviewer",
  "critic-devils-advocate",
  "deployer",
  "retro-reflector",
] as const;

const disclaimer =
  "Educational overview only. Confirm requirements with qualified counsel, licensed professionals, and your jurisdiction’s landlord–tenant rules. Agents do not replace attorneys, brokers, courts, or compliant screening vendors.";

function d(): DetailSection {
  return {
    heading: "Disclaimer",
    paragraphs: [disclaimer],
  };
}

export const FORGE_LOOP_DETAILS: Record<string, ForgeLoopDetail> = {
  "listings-portfolio": {
    id: "listings-portfolio",
    title: "Listings & property portfolio",
    eyebrow: "Marketing + structured property data",
    sections: [
      d(),
      {
        heading: "What strong listing ops usually include",
        paragraphs: [
          "Leading rental platforms emphasize accurate availability, rich but truthful amenities, consistent photo standards, and disclosures appropriate to your market. The portal pattern is a single portfolio view: units, rents, fees, and marketing status — with audit trails when copy changes.",
          "Separate “public marketing” artifacts from “internal underwriting” notes so reviewers do not mix audiences.",
        ],
        bullets: [
          "Fair housing: avoid preference language; have a human review listings and screening criteria on a schedule.",
          "Treat the model as drafting checklists and question lists — not as a substitute for your compliance review.",
        ],
      },
      {
        heading: "Where agents help (Forge pattern)",
        paragraphs: [
          "Planner scopes which assets belong in v1. Researcher pulls only public sources (municipal guides, published handouts). Architect structures templates. Critic challenges scope creep. Security reviewer flags if drafts could expose tenant PII if emailed.",
        ],
      },
      {
        heading: "References to bookmark (verify currency)",
        paragraphs: ["Use primary sources for binding requirements; LLMs paraphrase and drift."],
        links: [
          { label: "HUD — Fair Housing advertising guidance", href: "https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_overview" },
          { label: "Reference Forge AFH repo (methodology sibling)", href: "https://github.com/henrynkoh/claude-forge-afh" },
        ],
      },
    ],
  },

  "tenant-screening": {
    id: "tenant-screening",
    title: "Tenant search & screening",
    eyebrow: "Applications & consistent criteria",
    sections: [
      d(),
      {
        heading: "Privacy and fair housing boundaries",
        paragraphs: [
          "Screening touches sensitive financial and personal data. Follow your screening vendor agreements, FCRA/adverse-action obligations where applicable, and fair-housing rules governing consistent criteria and documentation.",
          "Default-minimum disclosure in prompts and logs: no full SSNs, no unredacted reports in chat, no automated approval solely from an LLM score.",
        ],
        bullets: [
          "No automated tenancy decisions: models may draft language; humans decide approvals and denials.",
          "Document criteria before applications arrive; avoid ad-hoc changes that look arbitrary.",
        ],
      },
      {
        heading: "Workflow pieces teams automate safely",
        bullets: [
          "Internal intake schemas with PII segregated from model prompts; synthetic narratives for class.",
          "Checklists for application completeness: ID, income, references — with reviewer slots.",
          "Devil’s advocate pass on rubrics: bias and missing evidence.",
        ],
      },
    ],
  },

  "leases-agreements": {
    id: "leases-agreements",
    title: "Leases & rental agreements",
    eyebrow: "Packets, addenda, renewals",
    sections: [
      d(),
      {
        heading: "What “lease automation” means here",
        paragraphs: [
          "In this curriculum, agents improve packet assembly, version control, and review checklists — not replace counsel. Local rules vary for notices, deposits, rent control, and fees.",
          "“Lease consulting” means improving traceability: who approved which clause, which addendum attaches to which unit, and when renewals trigger.",
        ],
      },
      {
        heading: "Documentation hygiene patterns",
        bullets: [
          "Single source of truth per template; revision dates; named owners.",
          "Evidence trails: signed PDFs stored in your system of record — not in model chat logs.",
          "Corrective loops: when a clause conflicts with policy, who fixes it and by when.",
        ],
      },
      {
        heading: "Where agents help",
        paragraphs: [
          "Agents can draft outlines, convert messy notes into structured tables, and run second-pass consistency checks — with humans verifying every legal claim and every tenant-specific fact.",
        ],
      },
    ],
  },

  "rent-reminders": {
    id: "rent-reminders",
    title: "Rent, reminders & payment journey",
    eyebrow: "Schedules · logs · escalation hygiene",
    sections: [
      d(),
      {
        heading: "Payment journey logging (best-practice shape)",
        paragraphs: [
          "Modern PM tools treat rent as a timeline: invoice/due date, attempted charges, partial payments, reversals, and manual adjustments — each with actor and timestamp. Reminders are staged: friendly nudge, firm reminder, second notice — with jurisdiction-specific rules for late fees and formal notices.",
        ],
        bullets: [
          "Never paste bank tokens or full account numbers into LLM prompts.",
          "Humans own legal escalation; agents draft internal summaries only.",
        ],
      },
      {
        heading: "Forge handoffs",
        paragraphs: [
          "Architect locks schemas for rent schedules and notice templates. Tester defines table-top cases (partial pay, holiday weekend). Security reviewer ensures exports do not leak tenant contact lists.",
        ],
      },
    ],
  },

  "visits-maintenance-comms": {
    id: "visits-maintenance-comms",
    title: "Visits, maintenance & communications log",
    eyebrow: "Inspections · tickets · message history",
    sections: [
      d(),
      {
        heading: "Operations span people, process, and place",
        paragraphs: [
          "Field visits (move-in/move-out, periodic inspections) generate photos, punch lists, and tenant acknowledgements. Maintenance ties vendor WOs to access coordination and completion proof. Communications history should be searchable, dated, and least-privilege — like CRM threads in leading PM suites.",
        ],
      },
      {
        heading: "KPIs that survive reality",
        bullets: [
          "Time to first response on maintenance; time to close by priority.",
          "Inspection completion rate vs. schedule; repeat issue rate by asset.",
          "Comms: median time for tenant questions in business hours (set honest baselines).",
        ],
      },
      {
        heading: "How Forge maps here",
        paragraphs: [
          "Coder + architect produce SOP drafts and ticket templates; tester defines scenarios; deployer packages internal-only automation; retro/reflector captures brittle prompts after busy weeks.",
        ],
      },
    ],
  },

  planner: {
    id: "planner",
    title: "Planner",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Turns vague rental goals into scoped work: which pillar, which artifact, which deadline, which human approvers, and what “done” means.",
        ],
        bullets: [
          "Outputs: scope one-pagers, milestone lists, risk flags (PII, regulatory, operational).",
          "Handoff: to Architect for structure, Researcher for sources, Strategist for tradeoffs.",
        ],
      },
      {
        heading: "Rental examples",
        bullets: [
          "Listings: “Deliver photo checklist + disclosure prompts by Friday — no unverified amenities.”",
          "Rent: “Draft reminder templates only — service of formal notices stays with humans.”",
          "Maintenance: “WO schema v1 for one building — SLA fields optional.”",
        ],
      },
    ],
  },

  architect: {
    id: "architect",
    title: "Architect",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Designs templates, folder layouts, and information architecture so drafts stay consistent — critical when leases, ledgers, and comms must share naming and revision rules.",
        ],
      },
      {
        heading: "Rental examples",
        bullets: [
          "Repo layout: `listings/`, `leases/`, `rent-schedules/`, `maintenance/`, `redacted-samples/`.",
          "Field naming: `tenant_id` never in cohort repos; use `synthetic_case_id` in class.",
        ],
      },
    ],
  },

  researcher: {
    id: "researcher",
    title: "Researcher",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Gathers citations from public sources: statutes, agency guides, and vendor manuals. Flags what is uncertain or jurisdiction-specific.",
        ],
      },
      {
        heading: "Rental examples",
        bullets: [
          "Capture links to state landlord–tenant chapters from official legislative sites.",
          "For local rules, prefer municipal portals — not forum posts.",
        ],
      },
    ],
  },

  strategist: {
    id: "strategist",
    title: "Strategist",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Weighs tradeoffs when multiple compliant paths exist: centralized vs distributed workflows, buy vs build for templates.",
        ],
      },
      {
        heading: "Rental examples",
        bullets: [
          "Choose one: deep process on one building vs light templates across many doors.",
          "Balance automation: what can run unattended vs what must ping a human (money, notices, access).",
        ],
      },
    ],
  },

  coder: {
    id: "coder",
    title: "Coder",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Implements automations in Claude Code: scripts, hooks, slash-command wrappers — turning Architect’s schemas into working artifacts.",
        ],
      },
      {
        heading: "Rental examples",
        bullets: [
          "Hook that blocks commit if filenames match `*SSN*` or `*bank*` in cohort sandboxes.",
          "Slash command `/rent-schedule` that inserts a blank reminder timeline table.",
        ],
      },
    ],
  },

  tester: {
    id: "tester",
    title: "Tester",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Defines acceptance checks: does this rubric score consistently? Does this notice template leak identifiers?",
        ],
      },
      {
        heading: "Rental examples",
        bullets: [
          "Negative test: inject a fake bank number — must be refused or redacted.",
          "Collections template: no threats or misstated deadlines.",
        ],
      },
    ],
  },

  "code-reviewer": {
    id: "code-reviewer",
    title: "Code reviewer",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Reviews automation and templates like code: clarity, edge cases, failure modes — including outdated regulatory snippets embedded in prompts.",
        ],
      },
    ],
  },

  "security-reviewer": {
    id: "security-reviewer",
    title: "Security reviewer",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Threat-models rental workflows: PII in logs, unsafe MCP defaults, overbroad file access, risky exports to email.",
        ],
      },
    ],
  },

  "critic-devils-advocate": {
    id: "critic-devils-advocate",
    title: "Critic / devil’s advocate",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Challenges assumptions: Is this scope creep? Is this claim sourced? Would a tenant misread this notice? Would a regulator question this ad?",
        ],
      },
    ],
  },

  deployer: {
    id: "deployer",
    title: "Deployer",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Packages releases for internal use: tagged templates and hook configs — not public deployment of tenant data.",
        ],
      },
    ],
  },

  "retro-reflector": {
    id: "retro-reflector",
    title: "Retro / reflector",
    eyebrow: "Forge agent role",
    sections: [
      d(),
      {
        heading: "Accountability",
        paragraphs: [
          "Captures lessons after drills: which prompts failed, which skills need edits, which MCP tools tempted shortcuts.",
        ],
      },
    ],
  },

  evaluate: {
    id: "evaluate",
    title: "Evaluate",
    eyebrow: "Phase — readiness & rubrics",
    sections: [
      d(),
      {
        heading: "What you measure",
        paragraphs: [
          "Evaluation scores listing readiness, screening completeness, or maintenance SLA risk using rubrics you own. Agents may compute scores from structured fields — they do not replace attorneys, courts, or vendors.",
        ],
      },
    ],
  },

  implement: {
    id: "implement",
    title: "Implement",
    eyebrow: "Phase — drafts & artifacts",
    sections: [
      d(),
      {
        heading: "What gets built",
        paragraphs: [
          "Implementation turns redacted inputs into checklists, templates, and repo artifacts. Critic and security reviewers block scope creep before drafts circulate.",
        ],
      },
    ],
  },

  critique: {
    id: "critique",
    title: "Critique",
    eyebrow: "Phase — review gates",
    sections: [
      d(),
      {
        heading: "Who reviews what",
        paragraphs: [
          "Code reviewer + security reviewer + critic combine for anything touching money, notices, or tenant data.",
        ],
      },
    ],
  },

  retro: {
    id: "retro",
    title: "Retro",
    eyebrow: "Phase — learn & update skills",
    sections: [
      d(),
      {
        heading: "After cohort or after incidents",
        paragraphs: [
          "Retro captures what failed in prompts and processes: unclear scope, missing reviewer, MCP overreach. Updates skills and hooks for the next cycle.",
        ],
      },
    ],
  },
};

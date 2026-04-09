/** Copy-paste prompts for Claude Code + Claude Forge in rental management contexts. Not legal or tax advice. */

export const CLAUDE_MD_TEMPLATE = `## Claude Forge + Rental Management Hub (project memory)

You work inside a Claude Code workspace with Claude Forge: agents, slash commands, skills, hooks, and MCP — for rental portfolio workflows.

### Your job
- Follow AGENTS.md / Forge conventions; never claim legal outcomes or fair-housing compliance without human verification.
- Cite paths to internal Markdown; do not invent rent amounts, notice deadlines, or court rules.
- PII: default deny — no tenant names, bank tokens, or full screening reports in shared logs or cohort demos.

### Context (keep short; update weekly)
- Pillars active: listings, screening, leases, rent/reminders, visits/maintenance/comms.
- What is out of scope for automation (e.g. service of notices, adverse actions, wire instructions).

### Style
- Bullets; separate plan vs. draft vs. critique vs. retro.
- Flag uncertainty and required professional review (attorney, broker, accountant).

### Safety
- Redact in demos. .gitignore for .env. Rotate keys if leaked.
`;

export type PromptItem = { id: string; title: string; body: string };

export const PROMPTS: PromptItem[] = [
  {
    id: "forge-rental-bootstrap",
    title: "Forge bootstrap for rental repo",
    body: `We operate a rental portfolio using Claude Forge.

List:
1) Agent lineup for: listings, screening, leases, rent/reminders, maintenance/comms.
2) Slash commands to use first (evaluate / implement / critique / retro — use our Forge’s exact names).
3) MCP servers for phase 1 (files, fetch) vs phase 2 (approved integrations only).

End with one paragraph: human approval gates for money, notices, and PII.`,
  },
  {
    id: "listing-compliance-pass",
    title: "Listing copy + disclosure checklist",
    body: `From these redacted property notes (paste or path):
- Produce a listing checklist with owner, due date, and reviewer columns.
- Critic pass: any fair-housing risky phrasing?
- Do not assert regulatory compliance; list questions for local counsel as bullets.`,
  },
  {
    id: "screening-rubric",
    title: "Tenant screening scorecard",
    body: `Given a synthetic application brief (no real name):
- 10 scoring criteria with weights aligned to our written policy.
- Devil’s advocate: top 5 fairness / documentation gaps.
- Unknowns: what must a human verify with our screening vendor?`,
  },
  {
    id: "lease-gap-pass",
    title: "Lease packet gap analysis",
    body: `Using only our internal lease outlines (paths cited):
- Gap analysis vs. our checklist (not vs. live statute — we verify separately).
- Security reviewer: any line that could expose PII if emailed?
- Output: prioritized fix list with owners.`,
  },
  {
    id: "rent-reminder-safe",
    title: "Rent reminder template (internal)",
    body: `Draft a friendly first reminder with merge fields ONLY for our secure CRM — no tenant names in this prompt output.
- Tone: concise, non-threatening.
- Critic: flag any language that could be read as a legal threat.
- Refuse to include late fee amounts unless human provides them.`,
  },
  {
    id: "payment-journey-summary",
    title: "Payment journey log summary",
    body: `Given a redacted timeline of charges and payments (synthetic):
- Narrate the journey in neutral operations language.
- Retro: what automation would have failed here without a human?
- No bank or card numbers.`,
  },
  {
    id: "maintenance-sla-stub",
    title: "Maintenance SOP + SLA stub",
    body: `Pick one category (e.g. water intrusion — synthetic).
- SOP outline with roles and escalation.
- One leading and one lagging KPI we can measure honestly.
- Retro: what breaks if we auto-text tenants without review?`,
  },
  {
    id: "comms-thread-export-review",
    title: "Communications history review",
    body: `We plan to export message threads to [DESTINATION].

For each thread: sensitivity class, retention period, and whether LLM summarization is allowed.
Refuse to summarize threads containing unredacted PII in this chat.`,
  },
  {
    id: "mcp-scope-review-pii",
    title: "MCP scope review (PII)",
    body: `We plan MCP servers: [LIST].

For each: data class, read/write, blast radius if wrong, vendor agreement if any.
Refuse connections that would exfiltrate tenant PII to unapproved third parties.`,
  },
  {
    id: "retro-rental-week",
    title: "Retro after cohort week",
    body: `Summarize: which pillar benefited most, which prompt failed, and three prompt or hook changes for next month.
Keep under 300 words; no tenant data.`,
  },
];

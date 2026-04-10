# Rental Management Hub

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

**Same structure, layout, and UI** as [claude-forge-afh](https://github.com/henrynkoh/claude-forge-afh) — **rental property management portal** content for operators automating documentation-heavy work with **Claude Code + Claude Forge** (agents, slash commands, skills, hooks, MCP).

## Pillars (five)

- **Listings & property portfolio** — units, amenities, marketing drafts (human review for fair housing & disclosures).
- **Tenant search & screening** — applications, criteria rubrics; humans approve; vendors handle reports.
- **Leases & rental agreements** — packets, addenda, renewals; counsel approves binding terms.
- **Rent, reminders & payment journey** — schedules, receivables logs, first reminders, second notices; human gates before legal escalation.
- **Visits, maintenance & communications** — inspections, work orders, tenant contact & message history with least-privilege defaults.

Methodology: multi-agent patterns from [this lecture](https://www.youtube.com/watch?v=rSvpKOyaefU). **Educational only** — not legal, tax, or fair-housing advice.

## Run locally

```bash
cd rental-management-hub
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Docs

| Doc | Purpose |
|-----|---------|
| [docs/QUICKSTART.md](./docs/QUICKSTART.md) | Install & first clicks |
| [docs/MANUAL.md](./docs/MANUAL.md) | Routes, `src/lib` modules & troubleshooting |
| [docs/TUTORIAL.md](./docs/TUTORIAL.md) | Facilitator walkthrough |
| [docs/marketing/README.md](./docs/marketing/README.md) | Ad & post copy index (Facebook, Instagram, Threads, blogs, newsletter, email) |
| [docs/marketing/rental-management-hub-ads.md](./docs/marketing/rental-management-hub-ads.md) | **Rental Management Hub** channel copy (property-manager focus) |

**Visual playbook** (methodology panels, separated from main landing content): **`/visual-playbook`** when the app is running, or see `src/lib/playbook-data.ts`.

## Env

```bash
# Optional: GitHub FAB + docs deep links
NEXT_PUBLIC_GITHUB_REPO_URL=https://github.com/your-org/rental-management-hub
```

## Legal

See site footer. Verify landlord–tenant law, lease terms, privacy rules, screening obligations, and tool terms with qualified advisors before production use.

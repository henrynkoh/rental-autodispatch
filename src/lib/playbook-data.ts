/** Reference panels shipped under /public/playbook — educational visuals for the cohort playbook. */
export const PLAYBOOK_IMAGE_BASE = "/playbook" as const;

export type PlaybookSection = {
  slug: string;
  title: string;
  subtitle: string;
  imageFile: string;
  /** Structured copy transcribed / summarized from the reference graphic */
  blocks: readonly {
    heading: string;
    items: readonly string[];
  }[];
};

export const PLAYBOOK_SECTIONS: readonly PlaybookSection[] = [
  {
    slug: "finance-dept",
    title: "Finance department automation",
    subtitle: "COLLECT → MANAGE → REPORT (yellow HUD)",
    imageFile: "01-finance.png",
    blocks: [
      {
        heading: "COLLECT — 매출 자동 추적",
        items: [
          "거래 자동 수집 · Automatic transaction collection",
          "수입/지출 기록 · Income & expense logging",
          "증빙 자동 매칭 · Automatic evidence matching",
          "Agents: #15",
        ],
      },
      {
        heading: "MANAGE — 비용 자동 관리",
        items: [
          "예산 대비 분석 · Budget vs. actual",
          "이상 지출 감지 · Anomaly detection",
          "절세 전략 · Tax-saving strategies (verify with a pro)",
          "Agents: #16, #17",
        ],
      },
      {
        heading: "REPORT — 보고서 자동 생성",
        items: [
          "주간/월간 리포트 · Weekly & monthly reports",
          "현금흐름 예측 · Cash-flow forecasting",
          "대시보드 · Dashboard",
          "Agents: #18 · Automation ~92%",
        ],
      },
    ],
  },
  {
    slug: "bonus-items",
    title: "Bonus items unlocked",
    subtitle: "부가혜택 11종 · Eleven companion deliverables",
    imageFile: "02-bonus-items.png",
    blocks: [
      {
        heading: "01–06",
        items: [
          "7부서 30에이전트 설계 템플릿",
          "CLAUDE.md 마스터 템플릿",
          "Rules / Skills / Hooks 실전 예제",
          "MCP 6종 원클릭 설치",
          "Windows 설치 전자책",
          "프롬프트 패턴 가이드",
        ],
      },
      {
        heading: "07–11",
        items: [
          "텔레그램 QnA 영구 접근권",
          "DB~인증 6단계 가이드",
          "디버깅 가이드",
          "배포 가이드",
          "실전 프로젝트 가이드",
        ],
      },
    ],
  },
  {
    slug: "curriculum",
    title: "강의 커리큘럼",
    subtitle: "Lecture curriculum · Part 0–7",
    imageFile: "03-curriculum.png",
    blocks: [
      {
        heading: "Parts",
        items: [
          "PART 0 — 전체 시스템 미리보기 · Full system preview",
          "PART 1–2 — 클로드 코드 기초 세팅 · Claude Code basics",
          "PART 3–4 — 에이전트 제작 핵심 기법 · Core agent skills",
          "PART 5 — 실전 자동화 워크플로우 구축 · Real automation workflows",
          "PART 6 — 7부서 30에이전트 전체 빌딩 · Build 30 agents / 7 departments",
          "PART 7 — 최종 프로젝트: 나만의 AI 조직 완성 · Capstone AI org",
          "비전공자도 따라할 수 있게 설계 · Designed for non-majors",
        ],
      },
    ],
  },
  {
    slug: "marketing-dept",
    title: "Marketing department automation",
    subtitle: "RESEARCH → CREATE → PUBLISH (cyan HUD)",
    imageFile: "04-marketing.png",
    blocks: [
      {
        heading: "RESEARCH — 키워드 리서치",
        items: ["경쟁사 분석", "검색량 조사", "기획 키워드 발굴", "Agent #1"],
      },
      {
        heading: "CREATE — 블로그 자동 작성",
        items: ["SEO 최적화", "톤 & 매너 통일", "이미지 자동 생성", "Agents #2, #3"],
      },
      {
        heading: "PUBLISH — SNS 자동 발행",
        items: ["일정 관리", "멀티 플랫폼", "성과 리포트", "Agents #4, #5 · 5 agents online · ~98%"],
      },
    ],
  },
  {
    slug: "thirty-agents",
    title: "30 AI agents",
    subtitle: "지금 이 순간 · 동시에 일하고 있습니다",
    imageFile: "05-thirty-agents.png",
    blocks: [
      {
        heading: "Operating model",
        items: [
          "30+ autonomous agents across departments (marketing, sales, finance, support, …).",
          "마케팅부: 블로그 작성 · 영업부: 제안서 · 재무부: 매출 집계 — event-driven handoffs.",
          "사람 한 명도 없이 24/7 가동은 교육용 비유; 실제 운영에서는 승인·감사·PII 게이트가 필요합니다.",
        ],
      },
    ],
  },
  {
    slug: "support-dept",
    title: "Customer support automation",
    subtitle: "CLASSIFY → RESPOND → MEASURE (green HUD)",
    imageFile: "06-support.png",
    blocks: [
      {
        heading: "CLASSIFY — 문의 자동 분류",
        items: ["유형별 라우팅", "긴급도 판단", "감정 분석", "Agent #11"],
      },
      {
        heading: "RESPOND — FAQ 자동 응답",
        items: ["지식 베이스 검색", "맞춤 답변 생성", "에스컬레이션 판단", "Agents #12, #13"],
      },
      {
        heading: "MEASURE — 만족도 분석",
        items: ["CSAT 스코어", "이슈 패턴 감지", "개선 리포트", "Agent #14 · ~97%"],
      },
    ],
  },
  {
    slug: "tool-mix",
    title: "어떻게 조합할까",
    subtitle: "How to combine coding, assistant, and evolving stacks",
    imageFile: "07-tool-mix.png",
    blocks: [
      {
        heading: "CODING :: Claude Code",
        items: [
          "SWE-bench class performance (benchmarks move — verify current numbers).",
          "Agent teams & multi-agent collaboration.",
          "1M token-class context windows (provider-dependent).",
        ],
      },
      {
        heading: "ASSISTANT :: OpenClaw",
        items: ["완전 로컬 프라이버시 옵션", "50+ 메신저 연동 가능성", "무료/오픈 계열 도구 조합"],
      },
      {
        heading: "EVOLVING :: Hermes Agent",
        items: ["자기 진화 학습 루프", "FTS5 영속 메모리 패턴", "저비용 VPS에서 실험"],
      },
    ],
  },
  {
    slug: "autonomous-dispatch",
    title: "Autonomous dispatch",
    subtitle: "에이전트끼리 자율 협업 · Event-driven multi-agent routing",
    imageFile: "08-autonomous-dispatch.png",
    blocks: [
      {
        heading: "Principle",
        items: [
          "사람이 매번 지시하지 않아도 완료 이벤트가 다음 에이전트를 트리거합니다.",
          "예: MKT-2 블로그 작성자 → “블로그 완료” → SAL-1 리드 분석가.",
          "SUP-3 만족도 분석가 → “리포트 요청” → FIN-1 매출 추적자.",
        ],
      },
      {
        heading: "Metrics (illustrative)",
        items: [
          "지시: 0건 (strikethrough in graphic — emphasizes autonomous handoffs).",
          "자동 협업: 147건/일 (example throughput — tune to your telemetry).",
        ],
      },
      {
        heading: "Skills to practice",
        items: [
          "Multi-agent system (MAS) design with narrow roles.",
          "Orchestration: queues, topics, or explicit agent inboxes.",
          "Event-driven communication: status updates and SLAs.",
          "Measure manual vs. automated interventions.",
        ],
      },
    ],
  },
] as const;

/** Short bullets woven into the landing page (not a substitute for the full playbook). */
export const AI_METHODS_SUMMARY = [
  {
    title: "Curriculum spine",
    desc: "Parts 0–7: environment setup → agent craft → automation workflows → 7×30 agent build → capstone AI org.",
  },
  {
    title: "Department playbooks",
    desc: "Marketing (research/create/publish), finance (collect/manage/report), and support (classify/respond/measure) with explicit agent IDs and handoffs.",
  },
  {
    title: "Autonomous dispatch",
    desc: "Completion events route work across agents (blog → lead → satisfaction → revenue) with measurable collaboration throughput.",
  },
  {
    title: "Tool mix",
    desc: "Combine coding (Claude Code), assistant surfaces (local-first options), and evolving memory (FTS, feedback loops) instead of a single monolith.",
  },
] as const;

export type AIMethodExpanded = {
  id: string;
  title: string;
  desc: string;
  tag: string;
  agentRoster: readonly string[];
  departmentWorkstreams: readonly {
    department: string;
    mission: string;
    activities: readonly string[];
    handoffEvents: readonly string[];
  }[];
  dispatchSequence: readonly string[];
  automationBacklog: readonly string[];
  kpis: readonly string[];
  guardrails: readonly string[];
  outputs: readonly string[];
};

/** Expanded, click-to-open operating runbooks for the home AI methodology section. */
export const AI_METHODS_EXPANDED: readonly AIMethodExpanded[] = [
  {
    id: "curriculum-spine",
    title: "Curriculum spine",
    tag: "PART 0-7 execution map",
    desc: "Full training path from setup to capstone deployment for AFH rental operations, with each phase mapped to explicit agent jobs and human review gates.",
    agentRoster: [
      "OPS-0 Program Orchestrator",
      "ARC-1 Architecture Planner",
      "SEC-2 Privacy & Compliance Reviewer",
      "BLD-3 Implementation Builder",
      "TST-4 Test Harness Agent",
      "RET-5 Retro & Improvement Agent",
    ],
    departmentWorkstreams: [
      {
        department: "Foundation",
        mission: "Install a stable base stack before automation.",
        activities: [
          "Provision Claude Code workspace and pin project conventions in CLAUDE.md.",
          "Connect baseline MCP servers with least-privilege scopes and synthetic training data.",
          "Set naming rules for prompts, hooks, and department agent IDs.",
        ],
        handoffEvents: [
          "foundation.ready",
          "mcp.scopes_validated",
          "sandbox.dataset_loaded",
        ],
      },
      {
        department: "Skill Building",
        mission: "Train teams on role-based prompting and reviewer loops.",
        activities: [
          "Practice planner -> coder -> tester -> critic handoffs on small slices.",
          "Run failure drills for malformed tenant records and missing rent ledger rows.",
          "Measure token/cycle cost and optimize prompts with reusable templates.",
        ],
        handoffEvents: [
          "slice.design_approved",
          "slice.tests_passed",
          "slice.retro_logged",
        ],
      },
      {
        department: "Capstone",
        mission: "Ship an autonomous, auditable AFH workflow.",
        activities: [
          "Assemble cross-department pipelines for marketing, leasing, finance, and support.",
          "Define SLA, escalation policy, and stop conditions for every autonomous branch.",
          "Publish Day 7 demo metrics and a 30-day hardening plan.",
        ],
        handoffEvents: [
          "capstone.dispatch_enabled",
          "capstone.audit_snapshot_created",
          "capstone.go_live_reviewed",
        ],
      },
    ],
    dispatchSequence: [
      "OPS-0 emits `workflow.plan_requested` when a business objective is selected.",
      "ARC-1 transforms objective into department tasks and emits `design.ready_for_build`.",
      "BLD-3 and TST-4 run build/verify loop until `build.validated`.",
      "SEC-2 checks privacy + fair-housing constraints before `ready.for_human_approval`.",
      "RET-5 captures misses and emits `prompt.refinement_backlog` for next cycle.",
    ],
    automationBacklog: [
      "Auto-generate daily standup status from agent event logs.",
      "Auto-refresh prompt library with high-performing variants.",
      "Auto-tag failures by root cause (prompt, data, tool, permission, policy).",
      "Auto-produce facilitator notes for next cohort run.",
      "Auto-prepare Day 7 showcase script from completed milestones.",
    ],
    kpis: [
      "Time-to-first-workflow (target under 90 minutes).",
      "Prompt reuse ratio across teams.",
      "Average handoff latency between agents.",
      "Human intervention rate per module.",
      "Defect escape rate after review gates.",
    ],
    guardrails: [
      "No live tenant PII in shared exercises.",
      "Legal/payment messages require explicit human approval.",
      "All outbound automations must include trace ID and audit trail.",
      "Escalate when confidence score or policy checks fall below threshold.",
    ],
    outputs: [
      "Cohort-ready implementation checklist.",
      "Versioned agent roster + ownership matrix.",
      "Audit-ready event timeline.",
      "30-day post-cohort execution plan.",
    ],
  },
  {
    id: "department-playbooks",
    title: "Department playbooks",
    tag: "Marketing -> leasing -> satisfaction",
    desc: "Autonomous department collaboration for AFH properties: marketing demand generation, prospective tenant lead analysis, rent-agreement drafting, and tenant satisfaction optimization.",
    agentRoster: [
      "MKT-2 Blog Writer",
      "MKT-3 SNS Attention Lead",
      "SAL-1 Prospective Tenant Lead Analyst",
      "LEG-4 Rent Agreement Creator",
      "SUP-3 Tenant Satisfaction Analyst",
      "REV-8 Human Approval Coordinator",
    ],
    departmentWorkstreams: [
      {
        department: "Marketing",
        mission: "Generate qualified inbound tenant demand.",
        activities: [
          "Create neighborhood-specific blog posts for AFH units (schools, commute, amenities).",
          "Generate platform-native snippets for Instagram, Threads, Facebook, Naver, and Tistory.",
          "Run A/B hooks for view-to-inquiry conversion and schedule publishing windows.",
        ],
        handoffEvents: [
          "content.blog_published",
          "social.campaign_live",
          "inquiry.new_lead",
        ],
      },
      {
        department: "Leasing",
        mission: "Move qualified leads to compliant agreements.",
        activities: [
          "Score prospective tenant leads from inquiry quality, fit, and timeline.",
          "Generate pre-screening checklist with fair-housing safe wording.",
          "Draft rent agreement packets and clause variants for human/legal review.",
        ],
        handoffEvents: [
          "lead.qualified",
          "lead.needs_followup",
          "agreement.draft_ready",
        ],
      },
      {
        department: "Support",
        mission: "Improve retention and service quality after move-in.",
        activities: [
          "Classify tenant messages by urgency, sentiment, and maintenance category.",
          "Generate FAQ-first response drafts with escalation policies.",
          "Track satisfaction trends and emit churn-risk alerts to operations.",
        ],
        handoffEvents: [
          "ticket.classified",
          "ticket.response_drafted",
          "tenant.risk_detected",
        ],
      },
    ],
    dispatchSequence: [
      "MKT-2 publishes a listing-support blog and emits `content.blog_published`.",
      "MKT-3 amplifies to SNS channels and emits `inquiry.new_lead` with campaign metadata.",
      "SAL-1 scores lead quality and routes to `lead.qualified` or `lead.needs_followup`.",
      "LEG-4 drafts agreement package and emits `agreement.draft_ready` for REV-8.",
      "REV-8 requests human sign-off, then dispatches onboarding tasks to SUP-3.",
      "SUP-3 continuously analyzes tenant feedback and routes improvement tickets back to marketing/leasing/ops.",
    ],
    automationBacklog: [
      "Auto-sync lead scores to CRM.",
      "Auto-create agreement version diffs by property type.",
      "Auto-build tenant onboarding message cadence after signature.",
      "Auto-open escalation channel when complaint sentiment spikes.",
      "Auto-link support complaints to listing promises for quality control.",
    ],
    kpis: [
      "Lead-to-tour conversion rate.",
      "Tour-to-signed agreement rate.",
      "Average agreement turnaround time.",
      "First response time for tenant tickets.",
      "30/60/90-day tenant satisfaction score.",
    ],
    guardrails: [
      "Screening remains human-supervised and policy-compliant.",
      "No automated final legal commitments without approved templates.",
      "All outbound communications must respect opt-in and platform rules.",
      "Fair-housing sensitive attributes are excluded from scoring prompts.",
    ],
    outputs: [
      "Campaign calendar + channel copy pack.",
      "Qualified lead board with next-best actions.",
      "Agreement draft bundle with review checklist.",
      "Tenant satisfaction dashboard + retention actions.",
    ],
  },
  {
    id: "autonomous-dispatch",
    title: "Autonomous dispatch",
    tag: "Zero manual micromanagement",
    desc: "Event-driven routing fabric that lets specialized agents collaborate end-to-end with low human overhead while preserving mandatory approval points.",
    agentRoster: [
      "DSP-1 Event Router",
      "OBS-2 Telemetry Monitor",
      "FIN-1 Revenue Tracker",
      "SUP-3 Tenant Satisfaction Analyst",
      "SAL-1 Lead Analyst",
      "OPS-9 Escalation Manager",
    ],
    departmentWorkstreams: [
      {
        department: "Routing Layer",
        mission: "Deliver reliable handoffs across all departments.",
        activities: [
          "Normalize event names, payload schema, and correlation IDs.",
          "Validate event contracts before fan-out to downstream agents.",
          "Retry transient failures and dead-letter unresolved tasks.",
        ],
        handoffEvents: [
          "dispatch.received",
          "dispatch.forwarded",
          "dispatch.failed",
        ],
      },
      {
        department: "Observability Layer",
        mission: "Detect drift and prevent silent automation failures.",
        activities: [
          "Track event throughput, queue lag, and failed handoff rates.",
          "Alert OPS-9 on SLA breaches and repetitive error signatures.",
          "Generate daily dispatch digest for operators.",
        ],
        handoffEvents: [
          "sla.breach_detected",
          "dispatch.error_pattern",
          "dispatch.daily_digest_ready",
        ],
      },
      {
        department: "Business Outcome Layer",
        mission: "Translate events into measurable AFH rental outcomes.",
        activities: [
          "Tie lead conversion events to revenue forecasts.",
          "Correlate support sentiment with renewal probability.",
          "Route upsell/deal-making opportunities to human operators.",
        ],
        handoffEvents: [
          "revenue.forecast_updated",
          "renewal.risk_changed",
          "deal.human_attention_required",
        ],
      },
    ],
    dispatchSequence: [
      "DSP-1 receives `content.blog_published` and forwards lead tasks to SAL-1.",
      "SAL-1 emits `lead.qualified`, triggering LEG-4 agreement drafting workflow.",
      "Agreement completion emits `lease.signed`, creating rent setup + onboarding tasks.",
      "SUP-3 feedback events update FIN-1 retention-adjusted revenue forecasts.",
      "OBS-2 logs latency/error metrics and escalates anomalies to OPS-9.",
      "OPS-9 requests manual intervention only when thresholds are crossed.",
    ],
    automationBacklog: [
      "Cross-channel deduplication for repeated lead events.",
      "Adaptive throttling to avoid notification flood.",
      "Agent auto-reassignment when one queue is overloaded.",
      "Incident replay mode for debugging dispatch chains.",
      "Anomaly-driven runbook recommendations.",
    ],
    kpis: [
      "Autonomous collaboration count per day.",
      "Median handoff completion time.",
      "Dispatch failure and retry rate.",
      "Manual override frequency.",
      "Business impact per event family (revenue/retention).",
    ],
    guardrails: [
      "High-risk branches require dual confirmation.",
      "Every event must carry source agent + timestamp + trace ID.",
      "Dead-letter queues are reviewed daily by humans.",
      "Escalation policy is mandatory for all financial/legal actions.",
    ],
    outputs: [
      "Live dispatch map.",
      "Department-level automation heatmap.",
      "Incident and recovery timeline.",
      "Weekly automation effectiveness report.",
    ],
  },
  {
    id: "purchase-financing-and-dealmaking",
    title: "Property purchase financing & deal-making",
    tag: "Acquisition to stabilization",
    desc: "A full AFH acquisition workflow linking underwriting, financing options, offer strategy, closing coordination, and post-close rental launch with autonomous agent support.",
    agentRoster: [
      "ACQ-1 Deal Intake Agent",
      "UW-2 Underwriting Analyst",
      "FIN-3 Financing Scenario Agent",
      "NEG-4 Offer & Negotiation Drafter",
      "CLS-5 Closing Checklist Agent",
      "LCH-6 Rental Launch Coordinator",
    ],
    departmentWorkstreams: [
      {
        department: "Acquisition",
        mission: "Identify and triage viable properties quickly.",
        activities: [
          "Ingest MLS and off-market leads into standardized deal cards.",
          "Estimate rehab scope bands and rent potential assumptions.",
          "Prioritize opportunities by risk-adjusted cash-flow potential.",
        ],
        handoffEvents: [
          "deal.intake_completed",
          "deal.prelim_score_ready",
          "deal.reject_or_advance",
        ],
      },
      {
        department: "Financing",
        mission: "Compare debt structures and capital stack options.",
        activities: [
          "Model DSCR, conventional, and private financing scenarios.",
          "Estimate rate/term sensitivity and breakeven occupancy.",
          "Package lender-ready summaries and supporting assumptions.",
        ],
        handoffEvents: [
          "finance.model_completed",
          "finance.best_option_selected",
          "finance.lender_packet_ready",
        ],
      },
      {
        department: "Deal-Making & Launch",
        mission: "Close safely, then transition into rental operations.",
        activities: [
          "Draft offer language alternatives with contingency matrix.",
          "Coordinate due diligence deadlines and closing document checklist.",
          "Auto-seed post-close marketing, agreement templates, and support SOPs.",
        ],
        handoffEvents: [
          "offer.package_ready",
          "closing.timeline_synced",
          "post_close.launch_ready",
        ],
      },
    ],
    dispatchSequence: [
      "ACQ-1 emits `deal.intake_completed` after normalizing property data.",
      "UW-2 scores investment fit and routes viable deals to FIN-3.",
      "FIN-3 generates scenario matrix and emits `finance.best_option_selected`.",
      "NEG-4 drafts offer package and routes to human decision maker.",
      "CLS-5 tracks contingencies and closing milestones.",
      "LCH-6 triggers marketing/leasing/support runbooks immediately after close.",
    ],
    automationBacklog: [
      "Auto-import lender feedback into financing model revisions.",
      "Auto-generate negotiation playbooks by seller profile.",
      "Auto-create task board from purchase contract milestones.",
      "Auto-launch listing creatives and lead capture assets at closing.",
      "Auto-connect first 90-day stabilization KPI board.",
    ],
    kpis: [
      "Deal triage speed (hours from intake to score).",
      "Offer acceptance rate.",
      "Time from accepted offer to close.",
      "Days from close to first qualified tenant lead.",
      "Stabilization occupancy and NOI trajectory.",
    ],
    guardrails: [
      "Financial models are directional and require professional review.",
      "No autonomous offer submission without human authorization.",
      "Closing tasks include legal/counsel checkpoints.",
      "Assumptions are versioned and audit-visible.",
    ],
    outputs: [
      "Acquisition funnel dashboard.",
      "Financing scenario matrix + lender packet.",
      "Offer/negotiation draft pack.",
      "Post-close 90-day rental launch plan.",
    ],
  },
] as const;

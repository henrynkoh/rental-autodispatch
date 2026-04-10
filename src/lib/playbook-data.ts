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

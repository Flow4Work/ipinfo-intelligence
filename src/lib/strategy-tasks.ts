export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Tour IPinfo products and data sets",
    "ko": "IPinfo 제품과 데이터셋 살펴보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Review Lite, Core, Plus, Max and enterprise plans.",
      "Note which emerging data sets are least documented."
    ],
    "stepsKo": [
      "Lite, Core, Plus, Max와 엔터프라이즈 플랜을 살펴봅니다.",
      "설명이 가장 적은 신규 데이터셋을 메모합니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "baseline",
    "phase": 0,
    "start": 2,
    "end": 12,
    "kind": "analytics",
    "en": "Instrument the signup funnel baseline",
    "ko": "가입 퍼널 기준선 계측 세팅",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Track docs, pricing and signup events in PostHog.",
      "Record the day one baseline for visits and signups."
    ],
    "stepsKo": [
      "문서, 가격, 가입 이벤트를 PostHog에 기록합니다.",
      "첫날 방문·가입 기준선을 숫자로 남깁니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "discover-plan",
    "phase": 0,
    "start": 3,
    "end": 14,
    "kind": "planning",
    "en": "Set up the discovery cadence",
    "ko": "고객 발견 루틴 세팅",
    "channels": [
      "docs",
      "gmail"
    ],
    "steps": [
      "Write one interview guide and list feedback sources.",
      "Open a shared log for problems and outcomes."
    ],
    "stepsKo": [
      "인터뷰 가이드 하나와 피드백 출처를 정리합니다.",
      "문제와 성과를 남길 공용 로그를 엽니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "feedback-loop",
    "phase": 0,
    "start": 5,
    "end": 26,
    "kind": "documentation",
    "en": "Stand up the feedback loop doc",
    "ko": "피드백 루프 문서 운영",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Tag sales, support and solutions engineering signals weekly.",
      "Write the top pattern up for the founder."
    ],
    "stepsKo": [
      "세일즈·서포트·솔루션 엔지니어링 신호를 매주 태그합니다.",
      "가장 큰 패턴을 창업자에게 정리해 올립니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "discover-plan"
    ],
    "repeatEvery": 7
  },
  {
    "id": "weekly-review",
    "phase": 3,
    "start": 14,
    "end": 90,
    "kind": "monitoring",
    "en": "Review adoption signals weekly",
    "ko": "주간 채택 신호 리뷰",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Read adoption, funnel and feedback numbers together.",
      "Pick one opportunity to investigate and log it."
    ],
    "stepsKo": [
      "채택·퍼널·피드백 수치를 함께 읽습니다.",
      "조사할 기회 하나를 고르고 기록합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "competitor-scan",
    "phase": 0,
    "start": 8,
    "end": 22,
    "kind": "research",
    "en": "Scan rivals' emerging data products",
    "ko": "경쟁사 신규 데이터 제품 조사",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "List rival data products and how they package them.",
      "Note which capabilities are already sold and at what price."
    ],
    "stepsKo": [
      "경쟁사 데이터 제품과 패키징 방식을 정리합니다.",
      "이미 팔리는 역량과 가격대를 적어 둡니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "pricing-review",
    "phase": 1,
    "start": 12,
    "end": 30,
    "kind": "research",
    "en": "Audit the plan ladder and limits",
    "ko": "요금제 사다리와 한도 점검",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Compare Lite, Core, Plus and Max limits side by side.",
      "Flag where the jump between plans confuses buyers."
    ],
    "stepsKo": [
      "Lite, Core, Plus, Max 한도를 나란히 비교합니다.",
      "플랜 간 차이가 헷갈리는 지점을 표시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "competitor-scan",
      "baseline"
    ]
  },
  {
    "id": "use-case-map",
    "phase": 0,
    "start": 15,
    "end": 40,
    "kind": "research",
    "en": "Map emerging data use cases",
    "ko": "신규 데이터 사용 사례 정리",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Match data fields to the decisions customers make.",
      "Write the buyer and the evidence for each use case."
    ],
    "stepsKo": [
      "데이터 필드를 고객의 의사결정에 연결합니다.",
      "사용 사례별 구매자와 근거를 적습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "discover-plan",
      "feedback-loop"
    ]
  },
  {
    "id": "ai-referral-audit",
    "phase": 1,
    "start": 20,
    "end": 45,
    "kind": "analytics",
    "en": "Track AI referral traffic to docs",
    "ko": "문서로 오는 AI 유입 측정",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Tag AI referrers and measure sessions that end in signup.",
      "List the docs pages those visitors land on."
    ],
    "stepsKo": [
      "AI 유입을 구분해 가입으로 이어지는 세션을 측정합니다.",
      "그 방문자가 도착하는 문서 페이지를 정리합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline"
    ]
  },
  {
    "id": "adoption-dashboard",
    "phase": 3,
    "start": 30,
    "end": 80,
    "kind": "analytics",
    "en": "Build the adoption dashboard",
    "ko": "채택 현황 대시보드 만들기",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Chart signups, first API calls and upgrades in one view.",
      "Add the feedback themes from the weekly review."
    ],
    "stepsKo": [
      "가입, 첫 API 호출, 업그레이드를 한 화면에 그립니다.",
      "주간 리뷰의 피드백 주제를 함께 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline",
      "ai-referral-audit"
    ],
    "repeatEvery": 7
  },
  {
    "id": "docs-rewrite",
    "phase": 1,
    "start": 24,
    "end": 50,
    "kind": "documentation",
    "en": "Rewrite top docs pages answer first",
    "ko": "주요 문서 페이지 답변 우선 개편",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Add a plain answer and sample response to five API pages.",
      "Put one use case above the parameter table."
    ],
    "stepsKo": [
      "API 문서 다섯 곳에 쉬운 답변과 응답 예시를 넣습니다.",
      "파라미터 표 위에 사용 사례 하나를 둡니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ai-referral-audit",
      "use-case-map"
    ]
  },
  {
    "id": "monthly-learning",
    "phase": 3,
    "start": 30,
    "end": 90,
    "kind": "monitoring",
    "en": "Run the monthly learning review",
    "ko": "월간 학습 리뷰 운영",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Share what each launched product taught and what to stop.",
      "Agree the next proposal to test with the founder."
    ],
    "stepsKo": [
      "출시 제품이 가르친 것과 중단할 것을 공유합니다.",
      "창업자와 다음에 검증할 제안을 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-review",
      "baseline"
    ],
    "repeatEvery": 30
  },
  {
    "id": "demo-video",
    "phase": 1,
    "start": 24,
    "end": 50,
    "kind": "video",
    "en": "Record a two minute API demo",
    "ko": "2분 API 데모 영상 제작",
    "channels": [
      "docs",
      "youtube"
    ],
    "steps": [
      "Show one lookup returning geo, ASN and privacy fields.",
      "Cut a short version for the docs and product pages."
    ],
    "stepsKo": [
      "조회 한 번으로 위치·ASN·프라이버시 필드가 나오는 모습을 담습니다.",
      "문서와 제품 페이지용 짧은 버전을 잘라 냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "use-case-map"
    ]
  },
  {
    "id": "pricing-test",
    "phase": 2,
    "start": 35,
    "end": 68,
    "kind": "conversion",
    "en": "Test clearer plan cards on pricing",
    "ko": "가격 페이지 카드 명확성 실험",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Compare current cards with clearer annual pricing.",
      "Show what Core adds over Lite in one line."
    ],
    "stepsKo": [
      "현재 카드와 연간 가격이 더 분명한 카드를 비교합니다.",
      "Core가 Lite보다 무엇을 더하는지 한 줄로 보여줍니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "pricing-review",
      "baseline"
    ],
    "repeatEvery": 30
  },
  {
    "id": "signup-test",
    "phase": 2,
    "start": 40,
    "end": 72,
    "kind": "testing",
    "en": "Test a shorter signup flow",
    "ko": "짧은 가입 플로우 실험",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Compare current signup with a two field free start.",
      "Ask company and use case after the key works."
    ],
    "stepsKo": [
      "현재 가입과 두 칸짜리 무료 시작을 비교합니다.",
      "회사와 사용 사례는 키가 동작한 뒤에 묻습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline",
      "ai-referral-audit"
    ]
  },
  {
    "id": "partner-outreach",
    "phase": 2,
    "start": 40,
    "end": 75,
    "kind": "partner",
    "en": "Line up integration and data partners",
    "ko": "통합·데이터 파트너 접촉",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Reach out to cloud marketplaces and data platforms.",
      "Ask whether a listing or joint guide brings signups."
    ],
    "stepsKo": [
      "클라우드 마켓플레이스와 데이터 플랫폼에 연락합니다.",
      "등록이나 공동 가이드가 가입을 데려오는지 확인합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "competitor-scan",
      "use-case-map"
    ]
  },
  {
    "id": "onboarding-emails",
    "phase": 2,
    "start": 45,
    "end": 78,
    "kind": "experiment",
    "en": "Test upgrade prompts for free keys",
    "ko": "무료 키 업그레이드 안내 실험",
    "channels": [
      "analytics",
      "gmail"
    ],
    "steps": [
      "Nudge accounts at 80 percent of their plan limit.",
      "Compare in-app prompt, email prompt and no prompt."
    ],
    "stepsKo": [
      "플랜 한도의 80%에 닿은 계정에 안내를 보냅니다.",
      "앱 내 안내, 이메일 안내, 무안내를 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "signup-test",
      "baseline"
    ]
  },
  {
    "id": "community-seed",
    "phase": 3,
    "start": 45,
    "end": 82,
    "kind": "seeding",
    "en": "Share use cases in developer communities",
    "ko": "개발자 커뮤니티에 사례 공유",
    "channels": [
      "reddit",
      "docs"
    ],
    "steps": [
      "Answer real IP data questions with working examples.",
      "Link the matching docs page without pitching."
    ],
    "stepsKo": [
      "실제 IP 데이터 질문에 동작하는 예시로 답합니다.",
      "홍보 없이 맞는 문서 페이지를 링크합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "use-case-map",
      "ai-referral-audit"
    ]
  },
  {
    "id": "customer-webinar",
    "phase": 3,
    "start": 58,
    "end": 84,
    "kind": "event",
    "en": "Host a small customer discovery webinar",
    "ko": "소규모 고객 발견 웨비나 개최",
    "channels": [
      "gmail",
      "youtube"
    ],
    "steps": [
      "Ask five customers to show how they use the data.",
      "Turn the recording into discovery notes."
    ],
    "stepsKo": [
      "고객 다섯 곳에 데이터 활용 방식을 보여 달라고 합니다.",
      "녹화를 발견 노트로 정리합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "use-case-map",
      "community-seed"
    ]
  }
];

const roadmapVersion = "20261222-ipinfo-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'ipinfo-growth-strategy-v1';
    const revisionKey = 'ipinfo-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Start with a full tour of Lite, Core, Plus, Max and enterprise plans, plus the emerging data sets (Places, Residential Proxy, Hosted Domains, Company) and the API and database delivery formats.",
    "briefKo": "Lite, Core, Plus, Max와 엔터프라이즈 플랜, 신규 데이터셋(Places, Residential Proxy, Hosted Domains, Company), API·데이터베이스 전달 형식을 먼저 훑습니다.",
    "kpi": "All public plans and data sets reviewed",
    "kpiKo": "공개 플랜·데이터셋 전부 검토",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the events that mark the path from docs or pricing to signup, first API request and upgrade, and record current volumes as the day one baseline.",
    "briefKo": "문서·가격 페이지에서 가입, 첫 API 요청, 업그레이드까지 가는 이벤트를 정의하고 현재 수치를 첫날 기준선으로 기록합니다.",
    "kpi": "Baseline recorded for docs views, plan clicks, signups and first API requests",
    "kpiKo": "문서 조회·플랜 클릭·가입·첫 API 요청 기준선 기록",
    "gate": "Events reviewed with the data team before any test",
    "gateKo": "실험 전 데이터 팀과 이벤트 검토",
    "url": "/market-research/channels"
  },
  "discover-plan": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Set a simple discovery cadence: one interview guide, the feedback sources (solutions engineering, sales, support) and one shared log for problems, workarounds and outcomes.",
    "briefKo": "발견 활동의 리듬을 잡습니다. 인터뷰 가이드 하나, 피드백 출처(솔루션 엔지니어링·세일즈·서포트), 문제·우회 방법·성과를 남길 공용 로그를 만듭니다.",
    "kpi": "Interview guide and one shared feedback log in use",
    "kpiKo": "인터뷰 가이드와 공용 피드백 로그 운영",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "feedback-loop": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Stand up a lightweight weekly triage where signals from support, sales and solutions engineering are tagged and the top pattern is written up for the founder.",
    "briefKo": "서포트·세일즈·솔루션 엔지니어링의 신호를 태그하고 가장 큰 패턴을 창업자에게 정리해 올리는 가벼운 주간 분류 루틴을 만듭니다.",
    "kpi": "Signals triaged per week and patterns sent to the founder",
    "kpiKo": "주당 분류한 신호 수와 창업자에게 보낸 패턴 수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "weekly-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every week read adoption, funnel, feedback and market numbers together, pick the single next opportunity to investigate and log the decision.",
    "briefKo": "매주 채택·퍼널·피드백·시장 수치를 함께 읽고 다음에 조사할 기회 하나를 고르고 결정을 기록합니다.",
    "kpi": "One logged decision per week",
    "kpiKo": "주 1건 의사결정 기록",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "competitor-scan": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Review the public products, pricing and packaging of competing IP data and proxy detection vendors to see which emerging capabilities are already sold and how.",
    "briefKo": "IP 데이터·프록시 탐지 경쟁사의 공개 제품, 가격, 패키징을 살펴 어떤 신규 역량이 이미 어떤 방식으로 팔리는지 확인합니다.",
    "kpi": "Ten rivals mapped on product, price and packaging",
    "kpiKo": "경쟁사 10곳의 제품·가격·패키징 정리",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "pricing-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Lay out what each plan adds (web lookups, API requests, Places, privacy and residential proxy data) and where the jump from free to $26 and from $212 to custom pricing is hard to follow.",
    "briefKo": "각 플랜이 무엇을 더하는지(웹 조회, API 요청, Places, 프라이버시·레지덴셜 프록시 데이터) 정리하고 무료에서 $26, $212에서 맞춤 가격으로 뛰는 구간이 왜 헷갈리는지 짚습니다.",
    "kpi": "One page comparing every plan limit and gap",
    "kpiKo": "플랜 한도와 빈틈을 정리한 1페이지",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "use-case-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "For Places, Residential Proxy, Hosted Domains and Company data, write down the buyer, the decision the field supports and the evidence that customers already ask for it.",
    "briefKo": "Places, Residential Proxy, Hosted Domains, Company 데이터별로 구매자, 그 필드가 돕는 의사결정, 고객이 이미 요청한다는 근거를 적습니다.",
    "kpi": "Eight use cases with buyer, decision and evidence",
    "kpiKo": "구매자·의사결정·근거를 갖춘 사용 사례 8건",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "ai-referral-audit": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Vaneform estimates 5.5% of ipinfo.io visits come from generative AI; separate those sessions in the funnel and find which docs pages they land on.",
    "briefKo": "Vaneform은 ipinfo.io 방문의 5.5%가 생성형 AI에서 온다고 추정합니다. 퍼널에서 이 세션을 따로 보고 어느 문서 페이지에 도착하는지 찾습니다.",
    "kpi": "AI-referred sessions and docs-to-signup rate by page",
    "kpiKo": "페이지별 AI 경유 세션과 문서→가입률",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "adoption-dashboard": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Put funnel events, the plan limits reached and feedback themes on one weekly view so launches and pricing tests are judged on adoption, not releases.",
    "briefKo": "퍼널 이벤트, 도달한 플랜 한도, 피드백 주제를 주간 한 화면에 모아 출시와 가격 실험을 릴리스가 아닌 채택으로 판단하게 합니다.",
    "kpi": "One weekly dashboard used in the signal review",
    "kpiKo": "주간 신호 리뷰에서 쓰는 대시보드 1개",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "docs-rewrite": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Take the five API pages that AI and search visitors land on and open each with what the API returns, a sample response and one use case before the parameter tables.",
    "briefKo": "AI·검색 유입이 닿는 API 문서 다섯 곳을 골라 파라미터 표보다 먼저 반환값, 응답 예시, 사용 사례 하나로 시작하게 고칩니다.",
    "kpi": "Five pages with the answer-first block live",
    "kpiKo": "답변 우선 블록을 넣은 문서 5곳 게시",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "monthly-learning": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Close each month with a short written review of what shipped, what adoption showed, what was stopped and what the next proposal will test.",
    "briefKo": "매달 마지막에 무엇을 출시했고 채택은 어땠는지, 무엇을 멈췄고 다음 제안이 무엇을 검증할지 짧게 글로 남깁니다.",
    "kpi": "One written review per month read by the founder and leads",
    "kpiKo": "월 1회 창업자·리드가 읽는 리뷰 문서",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "demo-video": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record a short screen demo of a single IP lookup that shows geolocation, ASN and privacy detection in one response, for the docs and a product page.",
    "briefKo": "IP 조회 한 번에 지오로케이션, ASN, 프라이버시 탐지가 한 응답으로 나오는 모습을 짧게 화면 녹화해 문서와 제품 페이지에 씁니다.",
    "kpi": "Demo published on docs and one product page",
    "kpiKo": "문서와 제품 페이지 1곳에 데모 게시",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "pricing-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A/B the pricing cards: monthly price, annual total and one saving line instead of two unexplained yearly numbers, with a short note on what Core adds over Lite.",
    "briefKo": "가격 카드를 A/B 합니다. 설명 없는 연간 숫자 두 개 대신 월 가격, 연간 총액, 절약액 한 줄을 보여주고 Core가 Lite보다 무엇을 더하는지 짧게 적습니다.",
    "kpi": "Plan card click rate and signup starts per pricing view",
    "kpiKo": "가격 페이지 조회당 카드 클릭률과 가입 시작 수",
    "gate": "At least 14 days and 2,000 pricing views per arm",
    "gateKo": "각 안 최소 14일·가격 페이지 조회 2,000회",
    "url": "/market-research/competitors"
  },
  "signup-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test whether a free API key can be issued after email alone, with company and use case asked after the key works, against today's longer form.",
    "briefKo": "이메일만으로 무료 API 키를 먼저 발급하고 회사·사용 사례는 키가 동작한 뒤 묻는 짧은 폼을 현재 긴 폼과 비교합니다.",
    "kpi": "Signup completion rate and first API request within 24 hours",
    "kpiKo": "가입 완료율과 24시간 내 첫 API 요청률",
    "gate": "Read only after 200 completions per arm",
    "gateKo": "각 안 200건 완료 후 판정",
    "url": "/market-research/channels"
  },
  "partner-outreach": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pick the integrations and cloud marketplaces where buyers already look up IP data, and test whether a listing or joint guide brings qualified signups.",
    "briefKo": "구매자가 이미 IP 데이터를 찾는 통합·클라우드 마켓플레이스를 골라 등록이나 공동 가이드가 유효 가입을 데려오는지 확인합니다.",
    "kpi": "Partner conversations started and qualified referrals per partner",
    "kpiKo": "시작한 파트너 논의 수와 파트너별 유효 유입",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "onboarding-emails": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Randomize free accounts that near the Lite web lookup or request limit into in-app prompt, email prompt and no prompt, and compare upgrades within 14 days.",
    "briefKo": "Lite 웹 조회·요청 한도에 가까워진 무료 계정을 앱 내 안내, 이메일 안내, 무안내로 무작위 배정하고 14일 내 업그레이드를 비교합니다.",
    "kpi": "Free-to-Core upgrade rate within 14 days",
    "kpiKo": "14일 내 무료→Core 업그레이드율",
    "gate": "Guardrail: first-month churn and support contacts stay flat",
    "gateKo": "보호 지표: 첫 달 이탈과 지원 문의 유지",
    "url": "/market-research/channels"
  },
  "community-seed": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Hacker News already discusses IPinfo's free country-level plan and latency-based geolocation; post short, useful answers with runnable examples where developers ask about geolocation, VPN detection and ASN lookups.",
    "briefKo": "Hacker News에서 이미 IPinfo 무료 국가 단위 플랜과 지연 시간 기반 지오로케이션 이야기가 오갑니다. 개발자가 지오로케이션, VPN 탐지, ASN 조회를 묻는 곳에 실행 가능한 예시를 곁들인 짧은 답을 올립니다.",
    "kpi": "Helpful posts per month and signups from community referrals",
    "kpiKo": "월 유용 게시물 수와 커뮤니티 추천 가입",
    "gate": "No promotional posts; answer the question first",
    "gateKo": "홍보 글 금지, 질문에 먼저 답하기",
    "url": "/market-research/opportunities"
  },
  "customer-webinar": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Invite five to ten customers from fraud, payments and cybersecurity teams to show how they use IPinfo data, and turn the recording into discovery notes and a short write-up.",
    "briefKo": "부정거래·결제·보안 팀 고객 5~10곳을 초청해 IPinfo 데이터를 어떻게 쓰는지 보여 달라고 하고, 녹화를 발견 노트와 짧은 글로 정리합니다.",
    "kpi": "Five customer stories captured and ten discovery notes",
    "kpiKo": "고객 사례 5건과 발견 노트 10건 확보",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  }
};

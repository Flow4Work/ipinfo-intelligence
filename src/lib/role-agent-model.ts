type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "discovery",
    "name": [
      "Customer discovery loop",
      "고객 발견 루프"
    ],
    "steps": [
      "Interview customers and internal teams on how IPinfo data is used today, log each problem, workaround and outcome in the feedback log, and tag the patterns worth investigating.",
      "IPinfo 데이터가 지금 어떻게 쓰이는지 고객과 내부 팀을 인터뷰해 문제·우회 방법·성과를 피드백 로그에 남기고, 조사할 만한 패턴을 태그로 묶는다."
    ],
    "measurement": [
      "New discovery notes logged per week and the share tagged to an opportunity",
      "주당 새로 기록한 발견 노트 수와 기회에 태그된 비율"
    ],
    "channels": [
      "product",
      "docs",
      "gmail"
    ]
  },
  {
    "id": "proposal",
    "name": [
      "Evidence-backed proposal loop",
      "근거 기반 제안 루프"
    ],
    "steps": [
      "Turn a pattern into a one-page proposal that states the problem, the evidence, the data capability behind it, the commercial case and the smallest test, then walk it through the founder review.",
      "패턴을 문제, 근거, 뒷받침하는 데이터 역량, 사업성, 가장 작은 검증까지 담은 1페이지 제안으로 바꾸고 창업자 리뷰에서 함께 검토한다."
    ],
    "measurement": [
      "Proposals reviewed per month and how many were approved, deferred, stopped or tested",
      "월간 검토한 제안 수와 승인·보류·중단·검증으로 나뉜 비율"
    ],
    "channels": [
      "docs",
      "slack",
      "product"
    ]
  },
  {
    "id": "launch",
    "name": [
      "Launch and adoption loop",
      "출시·확산 루프"
    ],
    "steps": [
      "Work with product marketing and commercial owners on positioning, packaging and launch, then follow adoption and customer outcomes for four weeks and log what the launch taught.",
      "프로덕트 마케팅·커머셜 담당과 포지셔닝, 패키징, 출시를 함께 진행하고 4주간 채택과 고객 성과를 추적해 배운 점을 기록한다."
    ],
    "measurement": [
      "Activation and adoption of each launched product, plus the customer outcome reported",
      "출시 제품별 활성화·채택률과 보고된 고객 성과"
    ],
    "channels": [
      "product",
      "analytics",
      "docs"
    ]
  },
  {
    "id": "pricing",
    "name": [
      "Pricing and packaging experiment loop",
      "가격·패키징 실험 루프"
    ],
    "steps": [
      "Pick one packaging or pricing assumption on the public plan ladder, agree the primary metric and guardrail with commercial colleagues, run the test for at least 14 days and decide to scale or stop on the evidence.",
      "공개 요금제 사다리의 패키징·가격 가정 하나를 골라 주 지표와 보호 지표를 커머셜 동료와 합의하고 최소 14일 실험한 뒤 근거로 확대·중단을 결정한다."
    ],
    "measurement": [
      "Upgrade rate and revenue per visitor on the tested step, next to support contacts",
      "실험한 단계의 업그레이드율·방문자당 매출과 지원 문의 수"
    ],
    "channels": [
      "analytics",
      "product",
      "docs"
    ]
  },
  {
    "id": "review",
    "name": [
      "Weekly signal review",
      "주간 신호 리뷰"
    ],
    "steps": [
      "Every week read adoption, funnel, feedback and market signals together, pick the one opportunity to investigate next and update the plan.",
      "매주 채택·퍼널·피드백·시장 신호를 함께 읽고 다음에 조사할 기회 하나를 고르며 계획을 갱신한다."
    ],
    "measurement": [
      "Decisions logged per week and the time from signal to decision",
      "주당 기록한 의사결정 수와 신호에서 결정까지 걸린 시간"
    ],
    "channels": [
      "analytics",
      "slack",
      "docs"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "discovery",
  "baseline": "review",
  "discover-plan": "discovery",
  "feedback-loop": "discovery",
  "weekly-review": "review",
  "competitor-scan": "proposal",
  "pricing-review": "pricing",
  "use-case-map": "discovery",
  "ai-referral-audit": "launch",
  "adoption-dashboard": "review",
  "docs-rewrite": "launch",
  "monthly-learning": "review",
  "demo-video": "launch",
  "pricing-test": "pricing",
  "signup-test": "launch",
  "partner-outreach": "launch",
  "onboarding-emails": "launch",
  "community-seed": "launch",
  "customer-webinar": "launch"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}

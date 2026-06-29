export type Comparison = {
  slug: string;
  competitor: string;
  title: string;
  desc: string;
  summary: string;
  vigilo_wins: string[];
  competitor_wins: string[];
  verdict: string;
};

export const COMPARISONS: Comparison[] = [
  {
    slug: "langsmith-alternatives",
    competitor: "LangSmith",
    title: "LangSmith Alternatives",
    desc: "Looking for a LangSmith alternative? Compare Vigilo vs LangSmith for LLM observability, pricing, and framework support.",
    summary: "LangSmith is LangChain's official tracing product. It works well inside the LangChain ecosystem but has limited support for other frameworks and an opaque pricing model at scale.",
    vigilo_wins: [
      "Framework-agnostic — works with CrewAI, AutoGen, OpenAI Agents, and more",
      "Transparent per-trace pricing with a free tier forever",
      "OpenTelemetry-compatible ingest — no vendor lock-in",
      "Cost analytics and alert rules on all paid plans",
    ],
    competitor_wins: [
      "Deeper LangChain-specific integrations (LCEL graph visualisation)",
      "Dataset management and prompt hub built in",
      "Larger existing community and tutorials",
    ],
    verdict: "If your stack is 100% LangChain, LangSmith is the path of least resistance. If you run multiple frameworks or want predictable pricing, Vigilo is the better fit.",
  },
  {
    slug: "helicone-alternatives",
    competitor: "Helicone",
    title: "Helicone Alternatives",
    desc: "Comparing Helicone alternatives? See how Vigilo stacks up for LLM proxy-based monitoring, cost tracking, and agent observability.",
    summary: "Helicone uses a proxy model — all your LLM traffic routes through their servers. This gives effortless setup but introduces latency and a single point of failure in your stack.",
    vigilo_wins: [
      "No proxy — SDK is direct, zero added latency",
      "Full agent trace trees with parent/child spans",
      "P50/P95/P99 latency tracking per agent",
      "Supports any model provider without reconfiguration",
    ],
    competitor_wins: [
      "Zero-code setup via proxy for OpenAI-compatible endpoints",
      "Built-in prompt caching and A/B testing features",
    ],
    verdict: "Helicone is the fastest setup for simple OpenAI call logging. Vigilo is the better choice when you need agent-level observability, direct instrumentation, or non-OpenAI providers.",
  },
  {
    slug: "arize-phoenix-alternatives",
    competitor: "Arize Phoenix",
    title: "Arize Phoenix Alternatives",
    desc: "Evaluating Arize Phoenix alternatives? Compare Vigilo vs Phoenix for LLM tracing, evals, and production monitoring.",
    summary: "Arize Phoenix is an open-source observability tool with a focus on LLM evaluation. It is powerful but requires self-hosting, infrastructure management, and has a steep learning curve.",
    vigilo_wins: [
      "Fully managed — no infrastructure to run or scale",
      "Start in minutes, not hours",
      "Built-in alerting on latency, cost, and error rate",
      "Generous cloud-hosted free tier",
    ],
    competitor_wins: [
      "Open-source and fully self-hostable",
      "Deep evaluation (LLM-as-judge, human feedback loops)",
      "No per-trace cost at high volumes when self-hosted",
    ],
    verdict: "Phoenix is excellent for teams with infrastructure capacity who need deep evals. Vigilo is the better choice for teams who want production-grade monitoring without the ops overhead.",
  },
];

export function getComparison(slug: string): Comparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}

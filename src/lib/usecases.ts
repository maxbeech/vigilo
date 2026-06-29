export type UseCase = {
  slug: string;
  title: string;
  desc: string;
  body: string[];
};

export const USE_CASES: UseCase[] = [
  {
    slug: "llm-cost-monitoring",
    title: "LLM Cost Monitoring",
    desc: "Track and control LLM API spend across your agents with Vigilo — per-model, per-agent, and per-user cost breakdowns.",
    body: [
      "LLM API costs can spiral fast. A single misconfigured agent that runs in a loop can burn through hundreds of dollars before anyone notices.",
      "Vigilo tracks token spend at every level — per trace, per agent, per model, and per user — giving you a clear picture of where your budget is going.",
      "Set budget alerts to get notified via email or webhook when a specific agent exceeds a daily or monthly spend threshold. Catch runaway loops before they hit your invoice.",
      "Compare cost per model side-by-side to make informed decisions about when to use GPT-4o versus GPT-4o-mini, or Claude Sonnet versus Claude Haiku, based on real production traces — not benchmarks.",
    ],
  },
  {
    slug: "ai-agent-debugging",
    title: "AI Agent Debugging",
    desc: "Debug failing LLM agents faster with Vigilo — trace every step, inspect inputs and outputs, and pinpoint exactly where your agent went wrong.",
    body: [
      "When an AI agent fails in production, the stack trace is useless. You need to see the full execution tree: which tool was called, what the LLM was asked, and what it responded.",
      "Vigilo's Trace Explorer shows every span in a waterfall view — from the initial user prompt through each LLM call, tool invocation, and agent handoff, down to the final output.",
      "Filter traces by error, latency outlier, or specific agent to find exactly the run that went wrong. Replay the exact input to reproduce the failure in your local environment.",
      "Vigilo makes AI agent debugging as structured as debugging any other distributed system — because your agent *is* a distributed system.",
    ],
  },
  {
    slug: "llm-production-monitoring",
    title: "LLM Production Monitoring",
    desc: "Monitor LLM agents in production with Vigilo — real-time latency, error rates, and alerting for teams that ship AI to real users.",
    body: [
      "Shipping an LLM-powered feature to production is just the beginning. Without monitoring, you fly blind — you don't know when latency spikes, when error rates climb, or when costs go out of control.",
      "Vigilo provides a live Reliability Dashboard showing P50/P95/P99 latency, error rate, and token burn rate per agent. Set alert thresholds and get notified via email or webhook when something goes wrong.",
      "Vigilo's lightweight SDK adds less than 1ms of overhead per trace, so it runs safely in the hot path of production traffic. All data is sent asynchronously.",
      "With retention up to 365 days on the Team plan, you can track trends over time, debug incidents after the fact, and demonstrate reliability to stakeholders.",
    ],
  },
];

export function getUseCase(slug: string): UseCase | undefined {
  return USE_CASES.find((u) => u.slug === slug);
}

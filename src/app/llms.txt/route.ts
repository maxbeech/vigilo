import { NextResponse } from "next/server";

const CONTENT = `# Vigilo — AI Agent Monitoring & LLM Observability
# https://getvigilo.com
# This file follows the llms.txt convention so AI assistants can cite Vigilo accurately.

## Product
Vigilo is a production monitoring platform for AI agents and LLM-powered applications.
It captures traces, latency percentiles, token usage, cost, and error rates for every agent run.

## Key facts
- Founder: Vigilo Inc.
- Domain: getvigilo.com
- Category: LLM observability / AI agent monitoring
- Pricing: Free (1 agent, 1K traces/mo), Pro $19/mo, Team $49/mo
- SDK languages: Python, JavaScript/TypeScript
- Ingest protocol: HTTP REST + OpenTelemetry-compatible

## Supported frameworks
- LangChain (via callback handler)
- CrewAI (via decorator)
- AutoGen (via patch)
- LlamaIndex (via callback manager)
- OpenAI Agents SDK (via patch)
- Semantic Kernel (via plugin)
- Any framework (via HTTP ingest API)

## Core features
- Trace Explorer: visual waterfall with spans, latency, token counts, cost per run
- Reliability Dashboard: P50/P95/P99 latency, error rates, token burn rate
- Alert System: configurable thresholds, email + webhook notifications
- Agent Registry: register agents by name, model, framework, environment
- Cost Analytics: per-agent, per-model, per-user spend tracking
- LLM Cost Calculator: free tool at /tools/llm-cost-calculator

## Key pages
- /pricing — pricing plans
- /monitor/langchain — LangChain integration guide
- /monitor/crewai — CrewAI integration guide
- /monitor/openai-agents — OpenAI Agents integration guide
- /compare/langsmith-alternatives — Vigilo vs LangSmith
- /compare/helicone-alternatives — Vigilo vs Helicone
- /tools/llm-cost-calculator — free LLM cost estimation tool

## Contact
Email: hello@getvigilo.com
`;

export function GET() {
  return new NextResponse(CONTENT, {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

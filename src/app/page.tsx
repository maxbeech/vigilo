import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Activity, BarChart3, Bell, Code2, DollarSign, GitBranch, Globe, Shield, Zap } from "lucide-react";

const FRAMEWORKS = [
  { name: "LangChain", href: "/monitor/langchain" },
  { name: "CrewAI", href: "/monitor/crewai" },
  { name: "AutoGen", href: "/monitor/autogen" },
  { name: "LlamaIndex", href: "/monitor/llamaindex" },
  { name: "OpenAI Agents", href: "/monitor/openai-agents" },
  { name: "Semantic Kernel", href: "/monitor/semantic-kernel" },
];

const FEATURES = [
  { icon: GitBranch, title: "Trace Explorer", desc: "Visual waterfall showing every span, latency, token count, and cost per agent run. Find bottlenecks instantly." },
  { icon: BarChart3, title: "Reliability Dashboard", desc: "P50/P95/P99 latency, error rates, token burn rate, and cost tracking — all in one live view." },
  { icon: Bell, title: "Smart Alerts", desc: "Set thresholds on latency, error rate, or cost. Get notified via email or webhook before users notice." },
  { icon: Code2, title: "SDK + OpenTelemetry", desc: "Instrument your agents in minutes. Python and JS SDKs, plus a compatible HTTP endpoint for any stack." },
  { icon: DollarSign, title: "Cost Analytics", desc: "Track spend per agent, per model, per user. Spot runaway costs before they hit your invoice." },
  { icon: Shield, title: "Agent Registry", desc: "Register agents by name, model, framework, and environment. Keep a full inventory of what runs in prod." },
];

const STATS = [
  { value: "< 1ms", label: "SDK overhead" },
  { value: "P99 tracked", label: "latency percentiles" },
  { value: "100%", label: "OpenTelemetry compatible" },
  { value: "$0", label: "free tier forever" },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Vigilo",
    applicationCategory: "DeveloperApplication",
    description: "AI agent monitoring and LLM observability platform. Monitor, debug, and improve LLM agents with real-time traces, error rates, and cost analytics.",
    url: "https://getvigilo.com",
    offers: [
      { "@type": "Offer", price: "0", priceCurrency: "USD", name: "Free" },
      { "@type": "Offer", price: "19", priceCurrency: "USD", name: "Pro" },
      { "@type": "Offer", price: "49", priceCurrency: "USD", name: "Team" },
    ],
    faqPage: {
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "What is LLM observability?", acceptedAnswer: { "@type": "Answer", text: "LLM observability means capturing structured data about every LLM call — inputs, outputs, latency, token usage, and cost — so you can debug failures, optimise performance, and control costs in production." } },
        { "@type": "Question", name: "How is Vigilo different from LangSmith?", acceptedAnswer: { "@type": "Answer", text: "LangSmith is tightly coupled to the LangChain ecosystem. Vigilo is framework-agnostic — it works with any LLM or agent framework via a simple HTTP API or our Python/JS SDKs." } },
      ],
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />

      <main className="pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden py-24 px-4">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99,102,241,0.18) 0%, transparent 70%)" }} />
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 text-xs bg-indigo-900/40 border border-indigo-700/50 text-indigo-300 px-3 py-1.5 rounded-full mb-6">
              <Zap className="h-3.5 w-3.5" />
              AI agents need production monitoring too
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight text-balance mb-6">
              Monitor your LLM agents{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                before they fail in prod
              </span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8 text-balance">
              Real-time traces, latency percentiles, error rates, and cost tracking for every AI agent you ship. Instrument once, monitor forever.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/dashboard" className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-indigo-900/30">
                Start monitoring free
              </Link>
              <Link href="/tools/llm-cost-calculator" className="px-6 py-3 rounded-xl bg-[#1a1a2e] hover:bg-[#2a2a3e] border border-[#2a2a3e] hover:border-[#3a3a4e] text-white font-semibold text-sm transition-colors">
                Try cost calculator
              </Link>
            </div>
            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-600">
              <span>No credit card required</span>
              <span>&bull;</span>
              <span>1 agent free forever</span>
              <span>&bull;</span>
              <span>Set up in 5 minutes</span>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="border-y border-[#2a2a3e] bg-[#0e0e1c] py-8 px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-white mb-1">{s.value}</div>
                <div className="text-xs text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Framework integrations */}
        <section className="py-16 px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-6">Works with every major agent framework</p>
            <div className="flex flex-wrap justify-center gap-3">
              {FRAMEWORKS.map((f) => (
                <Link key={f.name} href={f.href} className="px-4 py-2 rounded-lg border border-[#2a2a3e] bg-[#0e0e1c] text-sm text-gray-300 hover:text-white hover:border-indigo-700/60 transition-colors">
                  {f.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-4 bg-[#0e0e1c]/50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold text-white mb-3">Everything you need to run LLM agents reliably</h2>
              <p className="text-gray-400 max-w-xl mx-auto">Purpose-built for AI teams — not adapted from generic APM tools.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {FEATURES.map((f) => (
                <div key={f.title} className="rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-6 hover:border-indigo-700/50 transition-colors">
                  <f.icon className="h-6 w-6 text-indigo-400 mb-4" />
                  <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quickstart */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Instrument in under 5 minutes</h2>
              <p className="text-gray-400 mb-6">Install the SDK, add your API key, and traces start flowing immediately. No complex configuration.</p>
              <ul className="space-y-3 text-sm text-gray-400">
                {["Zero-overhead SDK — < 1ms per trace", "OpenTelemetry-compatible HTTP ingest endpoint", "Python + JavaScript SDKs included", "Works with any LLM or agent framework"].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 flex-shrink-0 mt-2" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-5 font-mono text-sm overflow-x-auto">
              <p className="text-gray-500 text-xs mb-3"># Python quickstart</p>
              <pre className="text-green-400 whitespace-pre leading-relaxed">{`pip install vigilo-sdk

from vigilo import Vigilo

vigilo = Vigilo(api_key="vg_...")

@vigilo.trace("my-agent")
def run_agent(prompt):
    response = llm.chat(prompt)
    return response`}</pre>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-4 bg-[#0e0e1c]/50">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-10 text-center">Frequently asked questions</h2>
            <div className="space-y-6">
              {[
                { q: "What is LLM observability?", a: "LLM observability means capturing structured data about every LLM call — inputs, outputs, latency, token usage, and cost — so you can debug failures, optimise performance, and control costs in production." },
                { q: "How is Vigilo different from LangSmith?", a: "LangSmith is tightly coupled to the LangChain ecosystem. Vigilo is framework-agnostic — it works with any LLM or agent framework via a simple HTTP API or our Python/JS SDKs." },
                { q: "Does Vigilo store my prompt and response data?", a: "You control what gets sent. You can mask sensitive fields client-side before traces reach Vigilo. We encrypt data at rest and in transit." },
                { q: "What does the free tier include?", a: "1 agent, 1,000 traces per month, and 7-day retention — forever free, no credit card required." },
              ].map(({ q, a }) => (
                <div key={q} className="border-b border-[#2a2a3e] pb-6">
                  <h3 className="font-semibold text-white mb-2">{q}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <Globe className="h-10 w-10 text-indigo-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Your AI agents deserve production-grade monitoring</h2>
            <p className="text-gray-400 mb-8">Join teams shipping reliable LLM-powered products. Free to start, scales with you.</p>
            <Link href="/dashboard" className="inline-block px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors shadow-lg shadow-indigo-900/40">
              Get started free
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

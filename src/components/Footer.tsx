import Link from "next/link";
import { Activity } from "lucide-react";

const cols = [
  {
    title: "Product",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: "/dashboard", label: "Dashboard" },
      { href: "/tools/llm-cost-calculator", label: "Cost Calculator" },
    ],
  },
  {
    title: "Integrations",
    links: [
      { href: "/monitor/langchain", label: "LangChain" },
      { href: "/monitor/crewai", label: "CrewAI" },
      { href: "/monitor/openai-agents", label: "OpenAI Agents" },
      { href: "/monitor/llamaindex", label: "LlamaIndex" },
    ],
  },
  {
    title: "Compare",
    links: [
      { href: "/compare/langsmith-alternatives", label: "LangSmith Alternatives" },
      { href: "/compare/helicone-alternatives", label: "Helicone Alternatives" },
      { href: "/compare/arize-phoenix-alternatives", label: "Arize Phoenix Alternatives" },
    ],
  },
  {
    title: "Use Cases",
    links: [
      { href: "/use-case/llm-cost-monitoring", label: "LLM Cost Monitoring" },
      { href: "/use-case/ai-agent-debugging", label: "AI Agent Debugging" },
      { href: "/use-case/llm-production-monitoring", label: "Production Monitoring" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#2a2a3e] bg-[#09090f] mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-white mb-3">
              <Activity className="h-5 w-5 text-indigo-400" />
              Vigilo
            </Link>
            <p className="text-xs text-gray-500 leading-relaxed">
              AI agent monitoring &amp; LLM observability for production teams.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-gray-500 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#2a2a3e] pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-600">
          <span>&copy; {new Date().getFullYear()} Vigilo. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/llms.txt" className="hover:text-gray-400">llms.txt</Link>
            <Link href="/privacy" className="hover:text-gray-400">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-400">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

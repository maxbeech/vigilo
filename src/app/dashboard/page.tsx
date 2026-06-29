import { Metadata } from "next";
import Link from "next/link";
import { Activity, BarChart3, Bell, GitBranch, Plus, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Vigilo — AI agent monitoring dashboard",
};

const MOCK_AGENTS = [
  { name: "research-agent", framework: "CrewAI", env: "production", traces: 1243, errorRate: "0.8%", p99: "4.2s", cost: "$1.24" },
  { name: "summariser", framework: "LangChain", env: "production", traces: 8901, errorRate: "0.2%", p99: "1.8s", cost: "$0.43" },
  { name: "code-reviewer", framework: "OpenAI Agents", env: "staging", traces: 302, errorRate: "3.1%", p99: "6.7s", cost: "$2.10" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#09090f] flex">
      {/* Sidebar */}
      <aside className="w-56 border-r border-[#2a2a3e] bg-[#0e0e1c] flex flex-col py-5 px-4 fixed h-full">
        <Link href="/" className="flex items-center gap-2 font-bold text-white mb-8">
          <Activity className="h-5 w-5 text-indigo-400" />
          Vigilo
        </Link>
        <nav className="space-y-1 flex-1">
          {[
            { icon: BarChart3, label: "Overview", href: "/dashboard" },
            { icon: GitBranch, label: "Traces", href: "/dashboard/traces" },
            { icon: Shield, label: "Agents", href: "/dashboard/agents" },
            { icon: Bell, label: "Alerts", href: "/dashboard/alerts" },
          ].map(({ icon: Icon, label, href }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-[#1a1a2e] transition-colors"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-[#2a2a3e] pt-4">
          <Link href="/pricing" className="text-xs text-indigo-400 hover:text-indigo-300 block mb-1">Upgrade plan</Link>
          <p className="text-xs text-gray-600">Free plan &bull; 1 agent</p>
        </div>
      </aside>

      {/* Main */}
      <main className="ml-56 flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-xl font-bold text-white">Overview</h1>
            <p className="text-sm text-gray-500 mt-0.5">Last 24 hours</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors">
            <Plus className="h-4 w-4" />
            Register agent
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total traces", value: "10,446" },
            { label: "Error rate", value: "0.6%" },
            { label: "P99 latency", value: "4.2s" },
            { label: "Est. cost (24h)", value: "$3.77" },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-5">
              <p className="text-xs text-gray-500 mb-1">{label}</p>
              <p className="text-2xl font-bold text-white">{value}</p>
            </div>
          ))}
        </div>

        {/* Agent table */}
        <div className="rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#2a2a3e] flex items-center justify-between">
            <h2 className="font-semibold text-white">Registered agents</h2>
            <span className="text-xs text-gray-500">{MOCK_AGENTS.length} agents</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#2a2a3e] text-xs text-gray-500 uppercase tracking-wide">
                  {["Name", "Framework", "Env", "Traces (24h)", "Error rate", "P99", "Cost (24h)"].map((h) => (
                    <th key={h} className="px-6 py-3 text-left font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MOCK_AGENTS.map((a) => (
                  <tr key={a.name} className="border-b border-[#2a2a3e] hover:bg-[#1a1a2e] transition-colors cursor-pointer">
                    <td className="px-6 py-4 text-white font-medium">{a.name}</td>
                    <td className="px-6 py-4 text-gray-400">{a.framework}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${a.env === "production" ? "bg-green-900/50 text-green-300" : "bg-yellow-900/50 text-yellow-300"}`}>
                        {a.env}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-300">{a.traces.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={parseFloat(a.errorRate) > 2 ? "text-red-400" : "text-gray-300"}>{a.errorRate}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-300">{a.p99}</td>
                    <td className="px-6 py-4 text-gray-300">{a.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-6 text-center">
          <p className="text-sm text-gray-400 mb-3">Connect your first real agent to see live traces here.</p>
          <pre className="text-xs text-green-400 bg-[#1a1a2e] rounded-lg p-3 inline-block text-left">pip install vigilo-sdk</pre>
        </div>
      </main>
    </div>
  );
}

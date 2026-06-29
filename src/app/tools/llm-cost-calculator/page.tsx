"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DollarSign } from "lucide-react";

const MODELS = [
  { id: "gpt-4o", label: "GPT-4o", inputPer1k: 0.0025, outputPer1k: 0.01 },
  { id: "gpt-4o-mini", label: "GPT-4o mini", inputPer1k: 0.00015, outputPer1k: 0.0006 },
  { id: "gpt-4-turbo", label: "GPT-4 Turbo", inputPer1k: 0.01, outputPer1k: 0.03 },
  { id: "claude-sonnet-4", label: "Claude Sonnet 4", inputPer1k: 0.003, outputPer1k: 0.015 },
  { id: "claude-haiku-4", label: "Claude Haiku 4.5", inputPer1k: 0.0008, outputPer1k: 0.004 },
  { id: "claude-opus-4", label: "Claude Opus 4", inputPer1k: 0.015, outputPer1k: 0.075 },
  { id: "gemini-2.0-flash", label: "Gemini 2.0 Flash", inputPer1k: 0.0001, outputPer1k: 0.0004 },
  { id: "gemini-1.5-pro", label: "Gemini 1.5 Pro", inputPer1k: 0.00125, outputPer1k: 0.005 },
  { id: "llama-3.3-70b", label: "Llama 3.3 70B (Groq)", inputPer1k: 0.00059, outputPer1k: 0.00079 },
];

function fmt(n: number) {
  if (n < 0.01) return `$${n.toFixed(6)}`;
  return `$${n.toFixed(4)}`;
}

export default function LLMCostCalculator() {
  const [modelId, setModelId] = useState("gpt-4o");
  const [inputTokens, setInputTokens] = useState(1000);
  const [outputTokens, setOutputTokens] = useState(500);
  const [calls, setCalls] = useState(10000);

  const model = MODELS.find((m) => m.id === modelId) ?? MODELS[0];
  const perCallCost = (inputTokens / 1000) * model.inputPer1k + (outputTokens / 1000) * model.outputPer1k;
  const monthlyTotal = perCallCost * calls;

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <DollarSign className="h-10 w-10 text-indigo-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-white mb-2">LLM Cost Calculator</h1>
            <p className="text-gray-400">Estimate your monthly LLM spend across popular models.</p>
          </div>

          <div className="rounded-2xl border border-[#2a2a3e] bg-[#0e0e1c] p-8 space-y-6">
            {/* Model picker */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Model</label>
              <select
                value={modelId}
                onChange={(e) => setModelId(e.target.value)}
                className="w-full rounded-lg border border-[#2a2a3e] bg-[#1a1a2e] text-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {MODELS.map((m) => (
                  <option key={m.id} value={m.id}>{m.label}</option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-gray-600">
                Input: {fmt(model.inputPer1k)}/1K tokens &nbsp;&bull;&nbsp; Output: {fmt(model.outputPer1k)}/1K tokens
              </p>
            </div>

            {/* Inputs */}
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: "Input tokens / call", value: inputTokens, setter: setInputTokens, min: 1 },
                { label: "Output tokens / call", value: outputTokens, setter: setOutputTokens, min: 1 },
                { label: "Calls / month", value: calls, setter: setCalls, min: 1 },
              ].map(({ label, value, setter, min }) => (
                <div key={label}>
                  <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
                  <input
                    type="number"
                    min={min}
                    value={value}
                    onChange={(e) => setter(Math.max(min, Number(e.target.value)))}
                    className="w-full rounded-lg border border-[#2a2a3e] bg-[#1a1a2e] text-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              ))}
            </div>

            {/* Results */}
            <div className="rounded-xl border border-indigo-700/40 bg-indigo-950/30 p-6 text-center">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Cost per call</p>
                  <p className="text-2xl font-bold text-white">{fmt(perCallCost)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Monthly total ({calls.toLocaleString()} calls)</p>
                  <p className="text-2xl font-bold text-indigo-300">
                    {monthlyTotal < 1 ? fmt(monthlyTotal) : `$${monthlyTotal.toFixed(2)}`}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-600 text-center">
              Prices are approximate and based on publicly listed rates. Actual billing may vary. Updated June 2026.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-6">
            <h2 className="font-semibold text-white mb-4">Model comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#2a2a3e] text-xs text-gray-500 uppercase tracking-wide">
                    <th className="pb-2 text-left font-medium">Model</th>
                    <th className="pb-2 text-right font-medium">Input / 1K</th>
                    <th className="pb-2 text-right font-medium">Output / 1K</th>
                    <th className="pb-2 text-right font-medium">Your est.</th>
                  </tr>
                </thead>
                <tbody>
                  {MODELS.map((m) => {
                    const est = (inputTokens / 1000) * m.inputPer1k * calls + (outputTokens / 1000) * m.outputPer1k * calls;
                    return (
                      <tr
                        key={m.id}
                        className={`border-b border-[#2a2a3e] cursor-pointer hover:bg-[#1a1a2e]/50 transition-colors ${m.id === modelId ? "bg-indigo-950/20" : ""}`}
                        onClick={() => setModelId(m.id)}
                      >
                        <td className="py-2.5 text-gray-300">{m.label}</td>
                        <td className="py-2.5 text-right text-gray-400">{fmt(m.inputPer1k)}</td>
                        <td className="py-2.5 text-right text-gray-400">{fmt(m.outputPer1k)}</td>
                        <td className="py-2.5 text-right text-white font-medium">
                          {est < 1 ? fmt(est) : `$${est.toFixed(2)}`}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

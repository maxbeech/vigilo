import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Vigilo pricing — free for 1 agent, $19/mo Pro, $49/mo Team. Monitor LLM agents without breaking the bank.",
};

const PLANS = [
  {
    name: "Free",
    price: 0,
    desc: "For individuals experimenting with AI agents.",
    cta: "Start free",
    href: "/dashboard",
    highlight: false,
    features: [
      "1 agent",
      "1,000 traces / month",
      "7-day retention",
      "Trace Explorer",
      "Basic dashboard",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: 19,
    desc: "For teams shipping AI agents to production.",
    cta: "Start Pro trial",
    href: "/dashboard",
    highlight: true,
    features: [
      "10 agents",
      "100,000 traces / month",
      "90-day retention",
      "Full Trace Explorer",
      "Reliability Dashboard",
      "Alert rules (email + webhook)",
      "Cost analytics",
      "Priority support",
    ],
  },
  {
    name: "Team",
    price: 49,
    desc: "For organisations running many agents at scale.",
    cta: "Start Team trial",
    href: "/dashboard",
    highlight: false,
    features: [
      "Unlimited agents",
      "1,000,000 traces / month",
      "365-day retention",
      "Everything in Pro",
      "Team access & roles",
      "SSO (SAML)",
      "SLA + dedicated Slack",
      "Custom ingest rate limits",
    ],
  },
];

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PriceSpecification",
    name: "Vigilo Pricing",
    offers: PLANS.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price,
      priceCurrency: "USD",
      description: p.desc,
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="pt-16 min-h-screen">
        <section className="py-20 px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-3">Simple, transparent pricing</h1>
          <p className="text-gray-400 mb-14 max-w-xl mx-auto">Start free. Upgrade when you need more. No per-seat pricing, no hidden fees.</p>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-8 text-left flex flex-col ${
                  plan.highlight
                    ? "border-indigo-500 bg-indigo-950/40 shadow-lg shadow-indigo-900/20"
                    : "border-[#2a2a3e] bg-[#0e0e1c]"
                }`}
              >
                {plan.highlight && (
                  <div className="text-xs font-semibold text-indigo-300 uppercase tracking-widest mb-3">Most popular</div>
                )}
                <h2 className="text-xl font-bold text-white mb-1">{plan.name}</h2>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-400 text-sm">/mo</span>
                </div>
                <p className="text-sm text-gray-400 mb-6">{plan.desc}</p>

                <Link
                  href={plan.href}
                  className={`w-full py-2.5 rounded-lg text-sm font-semibold text-center transition-colors mb-8 ${
                    plan.highlight
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white"
                      : "bg-[#1a1a2e] hover:bg-[#2a2a3e] border border-[#2a2a3e] text-white"
                  }`}
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-3 mt-auto">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <Check className="h-4 w-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="py-12 px-4 border-t border-[#2a2a3e] bg-[#0e0e1c]">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xl font-semibold text-white mb-3">Need more? Custom enterprise plans available.</h2>
            <p className="text-gray-400 text-sm mb-6">Higher trace limits, on-prem deployment, custom data residency, and dedicated SLA support.</p>
            <a href="mailto:hello@getvigilo.com" className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">
              Contact us for enterprise pricing &rarr;
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

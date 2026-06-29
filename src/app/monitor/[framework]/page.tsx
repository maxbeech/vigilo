import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FRAMEWORKS, getFramework } from "@/lib/frameworks";
import JsonLd from "@/components/JsonLd";
import { Activity, Code2 } from "lucide-react";

type Props = { params: Promise<{ framework: string }> };

export async function generateStaticParams() {
  return FRAMEWORKS.map((f) => ({ framework: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { framework: slug } = await params;
  const fw = getFramework(slug);
  if (!fw) return { title: "Not found" };
  return {
    title: `Monitor ${fw.name} Agents`,
    description: fw.desc,
  };
}

export default async function MonitorFrameworkPage({ params }: Props) {
  const { framework: slug } = await params;
  const fw = getFramework(slug);
  if (!fw) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to monitor ${fw.name} agents with Vigilo`,
    description: fw.desc,
    step: [
      { "@type": "HowToStep", name: "Install Vigilo SDK", text: "pip install vigilo-sdk" },
      { "@type": "HowToStep", name: "Add instrumentation", text: fw.quickstart },
      { "@type": "HowToStep", name: "View traces in Vigilo dashboard", text: "Open the Vigilo dashboard to see real-time traces, latency, and cost." },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="pt-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 py-16">
          <div className="mb-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-gray-300">Vigilo</Link> &rsaquo; Integrations &rsaquo; {fw.name}
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">Monitor {fw.name} agents with Vigilo</h1>
          <p className="text-lg text-gray-400 mb-8 leading-relaxed">{fw.desc}</p>

          <div className="rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-6 mb-8">
            <h2 className="text-lg font-semibold text-white mb-2">Why monitor {fw.name} agents?</h2>
            <p className="text-gray-400 text-sm leading-relaxed">{fw.why}</p>
          </div>

          <div className="rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="h-5 w-5 text-indigo-400" />
              <h2 className="text-lg font-semibold text-white">Quickstart</h2>
            </div>
            <pre className="bg-[#1a1a2e] rounded-lg p-4 text-sm text-green-300 overflow-x-auto whitespace-pre">{fw.quickstart}</pre>
          </div>

          <div className="rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-6 mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">Frequently asked questions</h2>
            <div className="space-y-5">
              {fw.faqs.map(({ q, a }) => (
                <div key={q} className="border-b border-[#2a2a3e] pb-5 last:border-0 last:pb-0">
                  <h3 className="font-medium text-white mb-1.5">{q}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-indigo-700/40 bg-indigo-950/30 p-6 text-center">
            <Activity className="h-8 w-8 text-indigo-400 mx-auto mb-3" />
            <h2 className="font-semibold text-white mb-2">Start monitoring your {fw.name} agents</h2>
            <p className="text-sm text-gray-400 mb-4">Free for 1 agent. No credit card required.</p>
            <Link href="/dashboard" className="inline-block px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors">
              Get started free
            </Link>
          </div>
        </div>

        <div className="border-t border-[#2a2a3e] py-10 px-4 bg-[#0e0e1c]">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm text-gray-500 mb-4">Other integrations</p>
            <div className="flex flex-wrap gap-2">
              {FRAMEWORKS.filter((f) => f.slug !== slug).map((f) => (
                <Link key={f.slug} href={`/monitor/${f.slug}`} className="px-3 py-1.5 rounded-md border border-[#2a2a3e] text-sm text-gray-400 hover:text-white hover:border-indigo-700/50 transition-colors">
                  {f.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

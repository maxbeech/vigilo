import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { COMPARISONS, getComparison } from "@/lib/comparisons";
import { Check, X } from "lucide-react";

type Props = { params: Promise<{ alternative: string }> };

export async function generateStaticParams() {
  return COMPARISONS.map((c) => ({ alternative: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { alternative: slug } = await params;
  const c = getComparison(slug);
  if (!c) return { title: "Not found" };
  return { title: c.title, description: c.desc };
}

export default async function ComparisonPage({ params }: Props) {
  const { alternative: slug } = await params;
  const c = getComparison(slug);
  if (!c) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.desc,
    author: { "@type": "Organization", name: "Vigilo" },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="pt-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 py-16">
          <div className="mb-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-gray-300">Vigilo</Link> &rsaquo; Compare &rsaquo; {c.title}
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">{c.title}</h1>
          <p className="text-lg text-gray-400 mb-8">{c.desc}</p>

          <div className="rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-6 mb-8">
            <h2 className="font-semibold text-white mb-2">About {c.competitor}</h2>
            <p className="text-sm text-gray-400 leading-relaxed">{c.summary}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mb-8">
            <div className="rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-6">
              <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                <span className="h-5 w-5 rounded-full bg-indigo-600 flex items-center justify-center text-xs">V</span>
                Where Vigilo wins
              </h2>
              <ul className="space-y-3">
                {c.vigilo_wins.map((w) => (
                  <li key={w} className="flex items-start gap-2.5 text-sm text-gray-300">
                    <Check className="h-4 w-4 text-green-400 flex-shrink-0 mt-0.5" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#2a2a3e] bg-[#0e0e1c] p-6">
              <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                <span className="h-5 w-5 rounded-full bg-gray-700 flex items-center justify-center text-xs">{c.competitor[0]}</span>
                Where {c.competitor} wins
              </h2>
              <ul className="space-y-3">
                {c.competitor_wins.map((w) => (
                  <li key={w} className="flex items-start gap-2.5 text-sm text-gray-300">
                    <X className="h-4 w-4 text-gray-500 flex-shrink-0 mt-0.5" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-indigo-700/40 bg-indigo-950/30 p-6 mb-8">
            <h2 className="font-semibold text-white mb-2">Verdict</h2>
            <p className="text-sm text-gray-300 leading-relaxed">{c.verdict}</p>
          </div>

          <div className="text-center">
            <Link href="/dashboard" className="inline-block px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors">
              Try Vigilo free
            </Link>
            <p className="mt-2 text-xs text-gray-600">No credit card required</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

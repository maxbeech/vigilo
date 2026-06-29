import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { USE_CASES, getUseCase } from "@/lib/usecases";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return USE_CASES.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const uc = getUseCase(slug);
  if (!uc) return { title: "Not found" };
  return { title: uc.title, description: uc.desc };
}

export default async function UseCasePage({ params }: Props) {
  const { slug } = await params;
  const uc = getUseCase(slug);
  if (!uc) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: uc.title,
    description: uc.desc,
    author: { "@type": "Organization", name: "Vigilo" },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="pt-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 py-16">
          <div className="mb-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-gray-300">Vigilo</Link> &rsaquo; Use Cases &rsaquo; {uc.title}
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">{uc.title}</h1>
          <p className="text-lg text-gray-400 mb-10 leading-relaxed">{uc.desc}</p>
          <div className="prose prose-invert prose-sm max-w-none space-y-5">
            {uc.body.map((para, i) => (
              <p key={i} className="text-gray-300 leading-relaxed">{para}</p>
            ))}
          </div>
          <div className="mt-12 rounded-xl border border-indigo-700/40 bg-indigo-950/30 p-6 text-center">
            <h2 className="font-semibold text-white mb-2">Ready to get started?</h2>
            <p className="text-sm text-gray-400 mb-4">Free for 1 agent. No credit card required.</p>
            <Link href="/dashboard" className="inline-block px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors">
              Start monitoring free
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

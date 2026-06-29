import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Vigilo — AI Agent Monitoring & LLM Observability",
    template: "%s | Vigilo",
  },
  description:
    "Monitor, debug, and improve your LLM agents. Real-time traces, error rates, latency tracking, and cost analytics for AI teams.",
  keywords: [
    "llm observability",
    "ai agent monitoring",
    "llm monitoring tool",
    "ai agent debugging",
    "llm cost monitoring",
    "opentelemetry llm",
  ],
  openGraph: {
    title: "Vigilo — AI Agent Monitoring & LLM Observability",
    description:
      "Monitor, debug, and improve your LLM agents. Real-time traces, error rates, latency tracking, and cost analytics.",
    url: "https://getvigilo.com",
    siteName: "Vigilo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vigilo — AI Agent Monitoring & LLM Observability",
    description:
      "Monitor, debug, and improve your LLM agents.",
  },
  metadataBase: new URL("https://getvigilo.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#09090f] text-[#f0f0f5]">
        {children}
      </body>
    </html>
  );
}

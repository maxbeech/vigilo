"use client";
import Link from "next/link";
import { useState } from "react";
import { Activity, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/tools/llm-cost-calculator", label: "Cost Calculator" },
  { href: "/monitor/langchain", label: "Integrations" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-[#2a2a3e] bg-[#09090f]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Activity className="h-5 w-5 text-indigo-400" />
          <span className="text-white">Vigilo</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors">
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
          >
            Start free
          </Link>
        </div>

        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#2a2a3e] bg-[#09090f] px-4 py-4 flex flex-col gap-4 text-sm">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-gray-400 hover:text-white" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/dashboard" className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium text-center" onClick={() => setOpen(false)}>
            Start free
          </Link>
        </div>
      )}
    </nav>
  );
}

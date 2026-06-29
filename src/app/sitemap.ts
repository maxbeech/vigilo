import { MetadataRoute } from "next";
import { FRAMEWORKS } from "@/lib/frameworks";
import { COMPARISONS } from "@/lib/comparisons";
import { USE_CASES } from "@/lib/usecases";

const BASE = "https://getvigilo.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE, priority: 1.0 },
    { url: `${BASE}/pricing`, priority: 0.9 },
    { url: `${BASE}/tools/llm-cost-calculator`, priority: 0.8 },
    { url: `${BASE}/dashboard`, priority: 0.7 },
  ].map((p) => ({ ...p, lastModified: new Date(), changeFrequency: "weekly" as const }));

  const monitorPages = FRAMEWORKS.map((f) => ({
    url: `${BASE}/monitor/${f.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const comparePages = COMPARISONS.map((c) => ({
    url: `${BASE}/compare/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const useCasePages = USE_CASES.map((u) => ({
    url: `${BASE}/use-case/${u.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...monitorPages, ...comparePages, ...useCasePages];
}

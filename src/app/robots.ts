import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// All crawlers allowed, including AI search crawlers (GPTBot, OAI-SearchBot,
// PerplexityBot, ClaudeBot): they are how WellaraMD shows up in AI answers.
// No `host` line: Google ignores it; the www redirect and canonicals pick the host.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

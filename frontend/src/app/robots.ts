import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/bn/", "/en/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/admin", "/api/"],
      },
      {
        userAgent: [
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "Googlebot",
          "Google-Extended",
          "PerplexityBot",
          "ClaudeBot",
          "Claude-SearchBot",
          "Applebot-Extended",
          "Bingbot",
        ],
        allow: ["/", "/bn/", "/en/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/admin"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}

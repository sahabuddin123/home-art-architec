import type { MetadataRoute } from "next";
import { SERVICE_AREAS_DATA } from "@/data/serviceAreasData";
import { fetchSiteBootstrap } from "@/lib/api";
import { i18nConfig } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const { services, projects, articles } = await fetchSiteBootstrap();
  const routes = [
    "",
    "/services",
    "/packages",
    "/projects",
    "/calculator",
    "/insights",
    "/areas",
    "/about",
    "/contact",
  ];
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    for (const locale of i18nConfig.locales) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: now,
        changeFrequency:
          route === "" || route === "/projects" || route === "/insights" ? "weekly" : "monthly",
        priority: route === "" ? 1.0 : 0.88,
        alternates: {
          languages: {
            "bn-BD": `${baseUrl}/bn${route}`,
            "en-US": `${baseUrl}/en${route}`,
            "x-default": `${baseUrl}/bn${route}`,
          },
        },
      });
    }
  }

  for (const srv of services) {
    for (const locale of i18nConfig.locales) {
      entries.push({
        url: `${baseUrl}/${locale}/services/${srv.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.84,
        alternates: {
          languages: {
            "bn-BD": `${baseUrl}/bn/services/${srv.slug}`,
            "en-US": `${baseUrl}/en/services/${srv.slug}`,
            "x-default": `${baseUrl}/bn/services/${srv.slug}`,
          },
        },
      });
    }
  }

  for (const area of SERVICE_AREAS_DATA) {
    for (const locale of i18nConfig.locales) {
      entries.push({
        url: `${baseUrl}/${locale}/areas/${area.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.83,
        alternates: {
          languages: {
            "bn-BD": `${baseUrl}/bn/areas/${area.slug}`,
            "en-US": `${baseUrl}/en/areas/${area.slug}`,
            "x-default": `${baseUrl}/bn/areas/${area.slug}`,
          },
        },
      });
    }
  }

  for (const project of projects) {
    for (const locale of i18nConfig.locales) {
      entries.push({
        url: `${baseUrl}/${locale}/projects/${project.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            "bn-BD": `${baseUrl}/bn/projects/${project.slug}`,
            "en-US": `${baseUrl}/en/projects/${project.slug}`,
            "x-default": `${baseUrl}/bn/projects/${project.slug}`,
          },
        },
      });
    }
  }

  for (const art of articles) {
    for (const locale of i18nConfig.locales) {
      entries.push({
        url: `${baseUrl}/${locale}/insights/${art.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.78,
        alternates: {
          languages: {
            "bn-BD": `${baseUrl}/bn/insights/${art.slug}`,
            "en-US": `${baseUrl}/en/insights/${art.slug}`,
            "x-default": `${baseUrl}/bn/insights/${art.slug}`,
          },
        },
      });
    }
  }

  return entries;
}

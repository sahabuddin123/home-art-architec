"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building, Images, MapPin } from "lucide-react";
import { useState } from "react";
import type { ProjectItem } from "@/data/siteData";
import type { Locale } from "@/lib/i18n";
import { trackMarketingEvent } from "@/lib/tracking";

export function ProjectPortfolioGrid({
  locale,
  projects,
}: {
  locale: Locale;
  projects: ProjectItem[];
}) {
  const [filter, setFilter] = useState<string>("all");

  const categories = [
    { key: "all", label: locale === "bn" ? "সব প্রজেক্ট" : "All Projects" },
    { key: "residential", label: locale === "bn" ? "আবাসিক ভবন" : "Residential" },
    { key: "duplex", label: locale === "bn" ? "ডুপ্লেক্স ও ভিলা" : "Duplex & Villa" },
    { key: "supervision", label: locale === "bn" ? "সাইট ও কমার্শিয়াল সুপারভিশন" : "Site & Commercial Supervision" },
    { key: "geotechnical", label: locale === "bn" ? "সয়েল টেস্ট ও সার্ভে" : "Soil Test & Survey" },
  ];

  const visibleProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      {/* Filter Tabs */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => setFilter(cat.key)}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
              filter === cat.key
                ? "bg-primary text-white shadow-sm"
                : "border border-border bg-card text-foreground hover:border-primary/50"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
          >
            <Link
              href={`/${locale}/projects/${project.slug}`}
              onClick={() =>
                trackMarketingEvent(
                  "ViewContent",
                  {
                    content_name: project.title.en,
                    content_category: project.category,
                  },
                  { sendServerCapi: false, locale }
                )
              }
              className="relative aspect-4/3 w-full overflow-hidden bg-muted"
            >
              <Image
                src={project.image}
                alt={project.title[locale]}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="rounded-full bg-primary/95 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                  {project.categoryLabel[locale]}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs ${
                    project.status === "ongoing"
                      ? "bg-amber-500/95 text-slate-950"
                      : "bg-emerald-600/95 text-white"
                  }`}
                >
                  {project.status === "ongoing"
                    ? locale === "bn"
                      ? "চলমান"
                      : "Ongoing"
                    : locale === "bn"
                      ? "সম্পন্ন"
                      : "Completed"}
                </span>
              </div>
              {project.gallery && project.gallery.length > 1 && (
                <div className="absolute top-3 right-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                    <Images className="h-3 w-3 text-amber-400" aria-hidden="true" />
                    <span>{project.gallery.length}</span>
                  </span>
                </div>
              )}
              <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-xs text-white">
                <span className="inline-flex items-center gap-1 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  {project.location[locale]}
                </span>
                {project.areaSqft && (
                  <span className="rounded-md bg-slate-900/80 px-2 py-0.5 text-[11px] font-semibold">
                    {project.areaSqft}
                  </span>
                )}
              </div>
            </Link>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <Building className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{project.floors[locale]}</span>
                </div>
                <h3 className="text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                  <Link href={`/${locale}/projects/${project.slug}`}>{project.title[locale]}</Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {project.summary[locale]}
                </p>
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <Link
                  href={`/${locale}/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors"
                >
                  <span>{locale === "bn" ? "বিস্তারিত কেস স্টাডি" : "View Engineering Details"}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

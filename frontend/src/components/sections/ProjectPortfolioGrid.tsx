"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images, MapPin } from "lucide-react";
import { useState } from "react";
import type { ProjectItem } from "@/data/siteData";
import type { Locale } from "@/lib/i18n";
import { trackMarketingEvent } from "@/lib/tracking";

export function ProjectPortfolioGrid({
  locale,
  projects,
  limit,
}: {
  locale: Locale;
  projects: ProjectItem[];
  limit?: number;
}) {
  const [filter, setFilter] = useState<string>("all");

  const categories = [
    { key: "all", label: locale === "bn" ? "সব প্রজেক্ট" : "All" },
    { key: "residential", label: locale === "bn" ? "আবাসিক ভবন" : "Residential" },
    { key: "duplex", label: locale === "bn" ? "ডুপ্লেক্স ও ভিলা" : "Duplex & Villa" },
    { key: "supervision", label: locale === "bn" ? "সাইট সুপারভিশন" : "Site Supervision" },
    { key: "geotechnical", label: locale === "bn" ? "সয়েল টেস্ট ও সার্ভে" : "Soil & Survey" },
  ];

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const visibleProjects =
    limit && filter === "all" ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Mobile Horizontal Swipeable Chip Rail / Desktop Filter Pills */}
      <div className="-mx-4 mb-6 flex items-center gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:mb-8 sm:flex-wrap sm:px-0">
        {categories.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => setFilter(cat.key)}
            className={`min-h-10 shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-150 active:scale-[0.97] sm:text-[13px] ${
              filter === cat.key
                ? "bg-primary text-white shadow-2xs"
                : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Editorial Architectural Project Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xs transition-colors duration-150 hover:border-primary/40"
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
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              {project.gallery && project.gallery.length > 1 && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums backdrop-blur-xs">
                  <Images className="size-3 text-slate-200" aria-hidden="true" />
                  <span>{project.gallery.length}</span>
                </span>
              )}
            </Link>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-primary">
                    {project.categoryLabel[locale]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-muted-foreground">
                    <span
                      className={`size-1.5 rounded-full ${
                        project.status === "ongoing" ? "bg-amber-500" : "bg-emerald-500"
                      }`}
                    />
                    {project.status === "ongoing"
                      ? locale === "bn"
                        ? "চলমান"
                        : "Ongoing"
                      : locale === "bn"
                        ? "সম্পন্ন"
                        : "Completed"}
                  </span>
                </div>

                <h3 className="text-balance line-clamp-2 text-[17px] font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                  <Link href={`/${locale}/projects/${project.slug}`}>{project.title[locale]}</Link>
                </h3>

                <p className="mt-2 line-clamp-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {project.summary[locale]}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/80 pt-3.5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1 truncate">
                  <MapPin className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span className="truncate">{project.location[locale]}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-foreground tabular-nums">
                  <span>{project.floors[locale]}</span>
                  <ArrowUpRight className="size-3.5 text-primary" aria-hidden="true" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

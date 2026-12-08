import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Building2, Calendar, CheckCircle2, MapPin, Ruler } from "lucide-react";
import { PROJECTS_DATA } from "@/data/siteData";
import { fetchProjectBySlug, fetchSiteBootstrap } from "@/lib/api";
import { i18nConfig, isValidLocale, type Locale } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/seo";

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of i18nConfig.locales) {
    for (const prj of PROJECTS_DATA) {
      params.push({ locale, slug: prj.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const project = await fetchProjectBySlug(slug);
  const baseUrl = getSiteUrl();

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title[locale],
    description: project.summary[locale],
    alternates: {
      canonical: `${baseUrl}/${locale}/projects/${project.slug}`,
      languages: {
        "bn-BD": `${baseUrl}/bn/projects/${project.slug}`,
        "en-US": `${baseUrl}/en/projects/${project.slug}`,
      },
    },
    openGraph: {
      title: project.title[locale],
      description: project.summary[locale],
      url: `${baseUrl}/${locale}/projects/${project.slug}`,
      images: [{ url: `${baseUrl}${project.image}` }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const project = await fetchProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { settings } = await fetchSiteBootstrap();
  const baseUrl = getSiteUrl();

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title[locale],
    description: project.summary[locale],
    image: `${baseUrl}${project.image}`,
    locationCreated: {
      "@type": "Place",
      name: project.location[locale],
    },
    creator: {
      "@type": "Organization",
      name: "Home Art Architects",
      url: baseUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href={`/${locale}/projects`}
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{locale === "bn" ? "সকল প্রজেক্টে ফিরে যান" : "Back to Portfolio"}</span>
          </Link>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Image Gallery */}
            <div className="space-y-4 lg:col-span-7">
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl border border-border bg-muted shadow-lg">
                <Image
                  src={project.image}
                  alt={project.title[locale]}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              {project.gallery && project.gallery.length > 1 && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {project.gallery.map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border bg-muted"
                    >
                      <Image
                        src={img}
                        alt={`${project.title[locale]} view ${i + 1}`}
                        fill
                        sizes="240px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Project Metadata & Engineering Highlights */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <span className="inline-block rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
                  {project.categoryLabel[locale]}
                </span>
                <h1 className="mt-3 text-2xl font-extrabold text-foreground sm:text-3xl">
                  {project.title[locale]}
                </h1>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-card p-4 text-xs sm:text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-[11px] text-muted-foreground">
                      {locale === "bn" ? "লোকেশন" : "Location"}
                    </p>
                    <p className="font-semibold text-foreground">{project.location[locale]}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-[11px] text-muted-foreground">
                      {locale === "bn" ? "তলা" : "Storeys"}
                    </p>
                    <p className="font-semibold text-foreground">{project.floors[locale]}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <div>
                    <p className="text-[11px] text-muted-foreground">
                      {locale === "bn" ? "আয়তন" : "Area"}
                    </p>
                    <p className="font-semibold text-foreground">{project.areaSqft || "Custom"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <div>
                    <p className="text-[11px] text-muted-foreground">
                      {locale === "bn" ? "সাল ও স্ট্যাটাস" : "Year & Status"}
                    </p>
                    <p className="font-semibold text-foreground capitalize">
                      {project.year} • {project.status}
                    </p>
                  </div>
                </div>
              </div>

              <p data-aeo-summary="true" className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.summary[locale]}
              </p>

              {(project.foundation?.[locale] || project.structuralSystem?.[locale]) && (
                <div className="grid gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-xs sm:text-sm">
                  {project.foundation?.[locale] && (
                    <div>
                      <span className="font-bold text-primary">
                        {locale === "bn" ? "ফাউন্ডেশন সিস্টেম: " : "Foundation System: "}
                      </span>
                      <span className="text-foreground">{project.foundation[locale]}</span>
                    </div>
                  )}
                  {project.structuralSystem?.[locale] && (
                    <div>
                      <span className="font-bold text-primary">
                        {locale === "bn" ? "স্ট্রাকচারাল ফ্রেম: " : "Structural System: "}
                      </span>
                      <span className="text-foreground">{project.structuralSystem[locale]}</span>
                    </div>
                  )}
                </div>
              )}

              {(project.challenge?.[locale] || project.solution?.[locale]) && (
                <div className="space-y-3 rounded-2xl border border-border bg-card p-5 text-sm">
                  {project.challenge?.[locale] && (
                    <div>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-accent">
                        {locale === "bn" ? "প্রজেক্ট চ্যালেঞ্জ" : "Engineering Challenge"}
                      </h2>
                      <p className="mt-1 leading-relaxed text-muted-foreground">
                        {project.challenge[locale]}
                      </p>
                    </div>
                  )}
                  {project.solution?.[locale] && (
                    <div className="border-t border-border pt-3">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        {locale === "bn" ? "আমাদের প্রকৌশল সমাধান" : "Our Architectural & Structural Solution"}
                      </h2>
                      <p className="mt-1 leading-relaxed text-foreground">
                        {project.solution[locale]}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="rounded-2xl border border-border bg-card p-5">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-primary">
                  {locale === "bn" ? "প্রকৌশল বৈশিষ্ট্যসমূহ" : "Engineering Highlights"}
                </h2>
                <ul className="space-y-2.5">
                  {project.engineeringHighlights[locale].map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Link
                  href={`/${locale}/contact?service=${encodeURIComponent(project.categoryLabel[locale])}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-white shadow-md hover:bg-orange-700"
                >
                  <span>
                    {locale === "bn"
                      ? "এমন ভবনের ডিজাইন কোটেশন নিন"
                      : "Commission Similar Project"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`https://wa.me/${settings.contact.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-5 py-3.5 text-sm font-bold text-foreground hover:border-primary"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

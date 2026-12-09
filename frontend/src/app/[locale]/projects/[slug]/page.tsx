import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Layers,
  MapPin,
  Ruler,
} from "lucide-react";
import { BreadcrumbNav } from "@/components/ui/BreadcrumbNav";
import { InteractiveGallery } from "@/components/ui/InteractiveGallery";
import { PROJECTS_DATA, type ProjectItem, type ServiceItem } from "@/data/siteData";
import { fetchProjectBySlug, fetchSiteBootstrap } from "@/lib/api";
import { i18nConfig, isValidLocale, type Locale } from "@/lib/i18n";
import {
  buildPageAlternates,
  buildSeoKeywords,
  formatSeoDescription,
  formatSeoTitle,
  getSiteUrl,
} from "@/lib/seo";

function matchServicesForProject(project: ProjectItem, services: ServiceItem[]): ServiceItem[] {
  const wantedSlugs =
    project.category === "geotechnical"
      ? ["soil-test-geotechnical", "digital-land-survey", "structural-design"]
      : project.category === "commercial" || project.category === "supervision"
        ? [
            "consultancy-and-construction",
            "structural-design",
            "cost-estimating-boq",
            "paurashava-upazila-plan-approval",
          ]
        : [
            "architectural-design",
            "structural-design",
            "interior-exterior-3d-design",
            "paurashava-upazila-plan-approval",
          ];
  const matched = services.filter((s) => wantedSlugs.includes(s.slug));
  return matched.length > 0 ? matched : services.slice(0, 4);
}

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

  const titleObj = formatSeoTitle(project.title[locale], locale);
  const description = formatSeoDescription(project.summary[locale], locale);

  return {
    title: titleObj,
    description,
    keywords: buildSeoKeywords({
      locale,
      focus: project.category === "geotechnical" ? "soil" : "projects",
      extra: [project.title.en, project.title.bn, project.location.en, project.location.bn],
    }),
    alternates: buildPageAlternates(locale, `/projects/${project.slug}`),
    openGraph: {
      title: titleObj.absolute,
      description,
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

  const { settings, services } = await fetchSiteBootstrap();
  const baseUrl = getSiteUrl();
  const pageUrl = `${baseUrl}/${locale}/projects/${project.slug}`;
  const galleryImages =
    project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];
  const usedServices = matchServicesForProject(project, services);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#case-study`,
        additionalType: "https://schema.org/Project",
        name: project.title[locale],
        description: project.summary[locale],
        url: pageUrl,
        inLanguage: locale === "bn" ? "bn-BD" : "en-US",
        dateCreated: project.year,
        creativeWorkStatus: project.status,
        image: galleryImages.map((img) => (img.startsWith("http") ? img : `${baseUrl}${img}`)),
        locationCreated: {
          "@type": "Place",
          name: project.location[locale],
          address: {
            "@type": "PostalAddress",
            addressRegion: project.district || "Noakhali",
            addressCountry: "BD",
          },
        },
        creator: {
          "@type": "Organization",
          "@id": `${baseUrl}/#organization`,
          name: "Home Art Architects",
          url: baseUrl,
        },
        about: usedServices.map((s) => ({
          "@type": "Service",
          name: s.title[locale],
          url: `${baseUrl}/${locale}/services/${s.slug}`,
        })),
        keywords: [
          project.categoryLabel[locale],
          project.location[locale],
          project.floors[locale],
          project.areaSqft,
        ]
          .filter(Boolean)
          .join(", "),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: locale === "bn" ? "হোম" : "Home",
            item: `${baseUrl}/${locale}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: locale === "bn" ? "প্রজেক্টস" : "Projects",
            item: `${baseUrl}/${locale}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title[locale],
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <BreadcrumbNav
            items={[
              { label: locale === "bn" ? "হোম" : "Home", href: `/${locale}` },
              { label: locale === "bn" ? "প্রজেক্টস" : "Projects", href: `/${locale}/projects` },
              { label: project.title[locale] },
            ]}
          />
          <Link
            href={`/${locale}/projects`}
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{locale === "bn" ? "সকল প্রজেক্টে ফিরে যান" : "Back to Portfolio"}</span>
          </Link>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Interactive Lightbox Image Gallery */}
            <div className="lg:col-span-7">
              <InteractiveGallery
                images={
                  project.gallery && project.gallery.length > 0
                    ? project.gallery
                    : [project.image]
                }
                title={project.title[locale]}
                badgeText={project.categoryLabel[locale]}
              />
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

              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-primary">
                    {locale === "bn" ? "এই প্রজেক্টে ব্যবহৃত সেবাসমূহ" : "Services Used in This Project"}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {usedServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/${locale}/services/${srv.slug}`}
                      className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {srv.title[locale]}
                    </Link>
                  ))}
                </div>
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

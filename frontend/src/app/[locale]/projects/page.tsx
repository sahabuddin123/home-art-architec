import type { Metadata } from "next";
import { UI_DICTIONARY } from "@/data/siteData";
import { fetchSiteBootstrap } from "@/lib/api";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { buildSeoKeywords, buildUnifiedJsonLd, getSiteUrl } from "@/lib/seo";
import { ProjectPortfolioGrid } from "@/components/sections/ProjectPortfolioGrid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const baseUrl = getSiteUrl();

  const title =
    locale === "bn"
      ? "প্রজেক্ট পোর্টফোলিও, ডুপ্লেক্স ও বিল্ডিং ডিজাইন গ্যালারি — চৌমুহনী, নোয়াখালী"
      : "Building Design Portfolio, Duplexes & Site Supervision in Noakhali";

  const description =
    locale === "bn"
      ? "নোয়াখালী, চৌমুহনী, ফেনী ও লক্ষ্মীপুরে হোম আর্ট আর্কিটেক্টস্-এর ডিজাইনকৃত আবাসিক ভবন, ডুপ্লেক্স, সয়েল টেস্ট ও ৩৬,০০০ বর্গফুট সুপার মার্কেট সুপারভিশন প্রজেক্ট।"
      : "Explore real 3D architectural renders, multi-storey apartments, duplexes, SPT soil tests, and 36,000 sq.ft commercial construction supervision projects across Greater Noakhali and Feni.";

  return {
    title,
    description,
    keywords: buildSeoKeywords({ locale, focus: "projects" }),
    alternates: {
      canonical: `${baseUrl}/${locale}/projects`,
      languages: {
        "bn-BD": `${baseUrl}/bn/projects`,
        "en-US": `${baseUrl}/en/projects`,
      },
    },
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const { settings, services, projects } = await fetchSiteBootstrap();
  const t = UI_DICTIONARY[locale];

  const jsonLd = buildUnifiedJsonLd({
    locale,
    settings,
    services,
    projects,
    pagePath: "/projects",
    pageTitle: t.sections.projectsTitle,
    breadcrumbs: [
      { name: t.nav.home, path: `/${locale}` },
      { name: t.nav.projects, path: `/${locale}/projects` },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-border bg-blueprint py-14 sm:py-18">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold text-primary">
            {t.sections.projectsKicker}
          </p>
          <h1 className="mt-2 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            {t.sections.projectsTitle}
          </h1>
          <p data-aeo-summary="true" className="mt-3 text-pretty text-base text-muted-foreground">
            {t.sections.projectsSub}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ProjectPortfolioGrid locale={locale} projects={projects} />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock, UserCheck } from "lucide-react";
import { fetchSiteBootstrap } from "@/lib/api";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { buildSeoKeywords, buildUnifiedJsonLd, getSiteUrl } from "@/lib/seo";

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
      ? "সয়েল টেস্ট, প্ল্যান অনুমোদন ও বাড়ি নির্মাণ গাইড — নোয়াখালী"
      : "Soil Test, Paurashava Plan Approval & Civil Engineering Guides";

  const description =
    locale === "bn"
      ? "সয়েল টেস্ট, পাইল বনাম ফুটিং, পৌরসভা ও CDA প্ল্যান অনুমোদন, রড বাইন্ডিং চেকলিস্ট এবং প্রবাসীদের বাড়ি নির্মাণের বিস্তারিত প্রকৌশল গাইড।"
      : "Technical articles by Engr. Rezaul Hoque (IDEB #57239) covering SPT soil testing, Paurashava/CDA approvals, rebar inspection checklists, and NRB home building.";

  return {
    title,
    description,
    keywords: buildSeoKeywords({ locale, focus: "soil" }),
    alternates: {
      canonical: `${baseUrl}/${locale}/insights`,
      languages: {
        "bn-BD": `${baseUrl}/bn/insights`,
        "en-US": `${baseUrl}/en/insights`,
      },
    },
  };
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const { settings, services, articles } = await fetchSiteBootstrap();

  const jsonLd = buildUnifiedJsonLd({
    locale,
    settings,
    services,
    pagePath: "/insights",
    pageTitle: locale === "bn" ? "ইঞ্জিনিয়ারিং গাইড ও ব্লগ" : "Engineering Insights & Guides",
    breadcrumbs: [
      { name: locale === "bn" ? "হোম" : "Home", path: `/${locale}` },
      { name: locale === "bn" ? "প্রকৌশল গাইড" : "Insights", path: `/${locale}/insights` },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-border bg-blueprint py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary">
            <BookOpen className="h-4 w-4" />
            <span>
              {locale === "bn"
                ? "স্থাপত্য ও সিভিল ইঞ্জিনিয়ারিং নলেজ হাব"
                : "Architecture & Civil Engineering Knowledge Base"}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {locale === "bn"
              ? "বাড়ি নির্মাণের আগে জেনে নিন সঠিক প্রকৌশল নিয়ম ও খরচ বাঁচানোর কৌশল"
              : "Practical Engineering Guides for Landowners & NRB Home Builders"}
          </h1>
          <p data-aeo-summary="true" className="mt-4 text-base text-muted-foreground sm:text-lg">
            {locale === "bn"
              ? "ইঞ্জিঃ রেজাউল হক (IDEB #57239)-এর বাস্তব সাইট সুপারভিশন ও নোয়াখালী অঞ্চলের মাটির অভিজ্ঞতার আলোকে লিখিত গাইডলাইন।"
              : "Authored from real field supervision and geotechnical experience across Greater Noakhali, Feni, Lakshmipur & Chattogram."}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {articles.map((art) => (
              <article
                key={art.slug}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
              >
                <Link href={`/${locale}/insights/${art.slug}`} className="relative aspect-16/9 w-full overflow-hidden bg-muted">
                  <Image
                    src={art.image}
                    alt={art.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 rounded-full bg-slate-950/85 px-3.5 py-1 text-xs font-bold text-amber-400 backdrop-blur-xs">
                    {art.categoryLabel[locale]}
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <UserCheck className="h-3.5 w-3.5 text-primary" />
                        {art.author[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-accent" />
                        {art.readTime[locale]}
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold leading-snug text-foreground group-hover:text-primary transition-colors">
                      <Link href={`/${locale}/insights/${art.slug}`}>{art.title[locale]}</Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {art.excerpt[locale]}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border pt-4">
                    <Link
                      href={`/${locale}/insights/${art.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent"
                    >
                      <span>{locale === "bn" ? "সম্পূর্ণ গাইড পড়ুন" : "Read Complete Engineering Guide"}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

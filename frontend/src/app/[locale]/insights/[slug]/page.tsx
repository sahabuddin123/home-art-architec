import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, UserCheck } from "lucide-react";
import { ARTICLES_FALLBACK } from "@/data/extendedData";
import { fetchArticleBySlug, fetchSiteBootstrap } from "@/lib/api";
import { i18nConfig, isValidLocale, type Locale } from "@/lib/i18n";
import {
  buildPageAlternates,
  buildSeoKeywords,
  formatSeoDescription,
  formatSeoTitle,
  getSiteUrl,
} from "@/lib/seo";
import { BreadcrumbNav } from "@/components/ui/BreadcrumbNav";

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of i18nConfig.locales) {
    for (const art of ARTICLES_FALLBACK) {
      params.push({ locale, slug: art.slug });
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
  const article = await fetchArticleBySlug(slug);
  const baseUrl = getSiteUrl();

  if (!article) return { title: "Article Not Found" };

  const titleObj = formatSeoTitle(article.title[locale], locale);
  const description = formatSeoDescription(article.excerpt[locale], locale);

  return {
    title: titleObj,
    description,
    keywords: buildSeoKeywords({
      locale,
      focus: article.category === "soil" ? "soil" : article.category === "approval" ? "approval" : "services",
      extra: [article.title.en, article.title.bn],
    }),
    alternates: buildPageAlternates(locale, `/insights/${article.slug}`),
    openGraph: {
      type: "article",
      title: titleObj.absolute,
      description,
      url: `${baseUrl}/${locale}/insights/${article.slug}`,
      images: [{ url: `${baseUrl}${article.image}` }],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const article = await fetchArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { settings, services } = await fetchSiteBootstrap();
  const baseUrl = getSiteUrl();
  const pageUrl = `${baseUrl}/${locale}/insights/${article.slug}`;

  const matchedServiceSlug =
    article.category === "soil"
      ? "soil-test-geotechnical"
      : article.category === "approval"
        ? "paurashava-upazila-plan-approval"
        : article.category === "nrb"
          ? "consultancy-and-construction"
          : "structural-design";
  const matchedService = services.find((s) => s.slug === matchedServiceSlug) || services[0];

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: article.title[locale],
        description: article.excerpt[locale],
        image: `${baseUrl}${article.image}`,
        datePublished: article.publishedDate,
        inLanguage: locale === "bn" ? "bn-BD" : "en-US",
        author: {
          "@type": "Person",
          name: "Engr. Rezaul Hoque",
          identifier: "IDEB-57239",
        },
        publisher: {
          "@type": "Organization",
          name: "Home Art Architects",
          logo: {
            "@type": "ImageObject",
            url: `${baseUrl}/images/brand/logo-fb.jpg`,
          },
        },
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
            name: locale === "bn" ? "প্রকৌশল গাইড" : "Engineering Guides",
            item: `${baseUrl}/${locale}/insights`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title[locale],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <BreadcrumbNav
            items={[
              { label: locale === "bn" ? "হোম" : "Home", href: `/${locale}` },
              {
                label: locale === "bn" ? "প্রকৌশল গাইড" : "Engineering Guides",
                href: `/${locale}/insights`,
              },
              { label: article.title[locale] },
            ]}
          />
          <Link
            href={`/${locale}/insights`}
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{locale === "bn" ? "সকল প্রকৌশল গাইডে ফিরে যান" : "Back to All Insights"}</span>
          </Link>

          <div className="space-y-4">
            <span className="inline-block rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
              {article.categoryLabel[locale]}
            </span>

            <h1 className="text-2xl font-extrabold leading-tight text-foreground sm:text-4xl">
              {article.title[locale]}
            </h1>

            <div className="flex flex-wrap items-center gap-5 border-y border-border py-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                <UserCheck className="h-4 w-4 text-primary" />
                {article.author[locale]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-accent" />
                {article.readTime[locale]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-emerald-500" />
                {article.publishedDate}
              </span>
            </div>
          </div>

          <div className="relative my-8 aspect-16/9 w-full overflow-hidden rounded-3xl border border-border bg-muted shadow-md">
            <Image
              src={article.image}
              alt={article.title[locale]}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <p
            data-aeo-summary="true"
            className="rounded-2xl border-l-4 border-primary bg-muted/60 p-5 text-base font-medium leading-relaxed text-foreground"
          >
            {article.excerpt[locale]}
          </p>

          <div className="mt-8 space-y-8">
            {article.sections[locale].map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">{sec.heading}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {article.keyTakeaways[locale].length > 0 && (
            <div className="mt-10 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6 sm:p-8">
              <h3 className="mb-4 text-lg font-extrabold text-foreground">
                {locale === "bn"
                  ? "ইঞ্জিনিয়ারের মূল পরামর্শ (Key Takeaways)"
                  : "Engineer's Key Takeaways"}
              </h3>
              <ul className="space-y-2.5">
                {article.keyTakeaways[locale].map((kt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{kt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {matchedService && (
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {locale === "bn" ? "সংশ্লিষ্ট প্রকৌশল সেবা" : "Related Engineering Service"}
                </p>
                <p className="mt-1 text-base font-bold text-foreground">{matchedService.title[locale]}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {matchedService.shortDescription[locale]}
                </p>
              </div>
              <Link
                href={`/${locale}/services/${matchedService.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2.5 text-xs font-bold text-primary hover:bg-primary hover:text-white"
              >
                <span>{locale === "bn" ? "সেবার বিস্তারিত দেখুন" : "View Service Details"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {/* Author CTA Card */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-950 p-7 text-white sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {settings.founder.name[locale]} • IDEB #{settings.founder.idebNo}
              </p>
              <h3 className="text-lg font-extrabold sm:text-xl">
                {locale === "bn"
                  ? "আপনার জমির জন্য সঠিক ইঞ্জিনিয়ারিং সিদ্ধান্ত নিতে চান?"
                  : "Need Direct Engineering Advice for Your Land?"}
              </h3>
              <p className="text-xs text-slate-300">
                {settings.contact.landmark[locale]} • WhatsApp: {settings.contact.phoneWhatsapp}
              </p>
            </div>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-white hover:bg-orange-700"
            >
              <span>{locale === "bn" ? "ফ্রি কনসালটেশন নিন" : "Book Free Consultation"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, UserCheck } from "lucide-react";
import { ARTICLES_FALLBACK } from "@/data/extendedData";
import { fetchArticleBySlug, fetchSiteBootstrap } from "@/lib/api";
import { i18nConfig, isValidLocale, type Locale } from "@/lib/i18n";
import { buildSeoKeywords, getSiteUrl } from "@/lib/seo";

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

  return {
    title: article.title[locale],
    description: article.excerpt[locale],
    keywords: buildSeoKeywords({
      locale,
      focus: article.category === "soil" ? "soil" : article.category === "approval" ? "approval" : "services",
      extra: [article.title.en, article.title.bn],
    }),
    alternates: {
      canonical: `${baseUrl}/${locale}/insights/${article.slug}`,
      languages: {
        "bn-BD": `${baseUrl}/bn/insights/${article.slug}`,
        "en-US": `${baseUrl}/en/insights/${article.slug}`,
      },
    },
    openGraph: {
      type: "article",
      title: article.title[locale],
      description: article.excerpt[locale],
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

  const { settings } = await fetchSiteBootstrap();
  const baseUrl = getSiteUrl();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title[locale],
    description: article.excerpt[locale],
    image: `${baseUrl}${article.image}`,
    datePublished: article.publishedDate,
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { UI_DICTIONARY } from "@/data/siteData";
import { fetchSiteBootstrap } from "@/lib/api";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { buildUnifiedJsonLd, getSiteUrl } from "@/lib/seo";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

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
      ? "আমাদের ১৪টি স্থাপত্য ও প্রকৌশল সেবা | হোম আর্ট আর্কিটেক্টস্"
      : "14 Architectural & Structural Engineering Services | Home Art Architects";

  const description =
    locale === "bn"
      ? "বিল্ডিং প্ল্যান, আর্কিটেকচারাল ও স্ট্রাকচারাল ডিজাইন, ৩ডি ইন্টেরিয়র/এক্সটেরিয়র, সয়েল টেস্ট, ডিজিটাল সার্ভে, রেট্রোফিটিং ও পৌরসভা/সিডিএ প্ল্যান অনুমোদন।"
      : "Explore all 14 specialized services including architectural design, BNBC structural engineering, 3D renders, SPT soil testing, digital land survey, retrofitting, and CDA/Paurashava approvals.";

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/${locale}/services`,
      languages: {
        "bn-BD": `${baseUrl}/bn/services`,
        "en-US": `${baseUrl}/en/services`,
      },
    },
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const { settings, services } = await fetchSiteBootstrap();
  const t = UI_DICTIONARY[locale];

  const jsonLd = buildUnifiedJsonLd({
    locale,
    settings,
    services,
    pagePath: "/services",
    pageTitle: t.sections.servicesTitle,
    breadcrumbs: [
      { name: t.nav.home, path: `/${locale}` },
      { name: t.nav.services, path: `/${locale}/services` },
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
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            {t.sections.servicesKicker}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {t.sections.servicesTitle}
          </h1>
          <p data-aeo-summary="true" className="mt-4 text-base text-muted-foreground sm:text-lg">
            {t.sections.servicesSub}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6">
          {services.map((srv, idx) => (
            <article
              key={srv.slug}
              id={srv.slug}
              className="scroll-mt-28 rounded-3xl border border-border bg-card p-6 shadow-xs transition-all hover:border-primary/40 sm:p-8"
            >
              <div className="grid gap-6 lg:grid-cols-12">
                {srv.image && (
                  <div className="lg:col-span-4">
                    <Link
                      href={`/${locale}/services/${srv.slug}`}
                      className="group relative block aspect-4/3 h-full min-h-[210px] w-full overflow-hidden rounded-2xl border border-border bg-muted"
                    >
                      <Image
                        src={srv.image}
                        alt={srv.title[locale]}
                        fill
                        sizes="(max-width: 1024px) 100vw, 32vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-lg bg-slate-950/80 px-2.5 py-1 font-mono text-xs font-bold text-amber-400 backdrop-blur-xs">
                        SERVICE #{String(idx + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </div>
                )}

                <div className={`space-y-3 ${srv.image ? "lg:col-span-4" : "lg:col-span-7"}`}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <ServiceIcon name={srv.icon} className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold text-accent">
                        SERVICE #{String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
                        <Link href={`/${locale}/services/${srv.slug}`} className="hover:text-primary">
                          {srv.title[locale]}
                        </Link>
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {srv.fullDescription[locale]}
                  </p>

                  {srv.estimatedTimeline[locale] && (
                    <div className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1.5 text-xs font-semibold text-foreground">
                      <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>
                        {locale === "bn" ? "আনুমানিক সময়: " : "Estimated Timeline: "}
                        {srv.estimatedTimeline[locale]}
                      </span>
                    </div>
                  )}
                </div>

                <div className={`flex flex-col justify-between rounded-2xl border border-border bg-background p-5 ${srv.image ? "lg:col-span-4" : "lg:col-span-5"}`}>
                  <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-primary">
                      {locale === "bn" ? "ডেলিভারেবল ও আউটপুট" : "Engineering Deliverables"}
                    </p>
                    <ul className="space-y-2">
                      {srv.deliverables[locale].map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/${locale}/services/${srv.slug}`}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-white hover:bg-orange-700 transition-colors"
                  >
                    <span>
                      {locale === "bn" ? "কাজের ধাপ ও বিস্তারিত দেখুন" : "View Full Workflow & Quote"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

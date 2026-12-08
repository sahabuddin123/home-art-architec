import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { UI_DICTIONARY } from "@/data/siteData";
import { fetchSiteBootstrap } from "@/lib/api";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { buildSeoKeywords, buildUnifiedJsonLd, getSiteUrl } from "@/lib/seo";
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
      ? "১৪টি বিল্ডিং ডিজাইন, সয়েল টেস্ট ও সিভিল ইঞ্জিনিয়ারিং সেবা — চৌমুহনী, নোয়াখালী"
      : "14 Architectural, Structural, Soil Test & Plan Approval Services in Noakhali";

  const description =
    locale === "bn"
      ? "চৌমুহনী ও নোয়াখালীতে বিল্ডিং প্ল্যান, আর্কিটেকচারাল ও স্ট্রাকচারাল ডিজাইন, ৩ডি ভিউ, সয়েল টেস্ট, ডিজিটাল ল্যান্ড সার্ভে, রেট্রোফিটিং ও পৌরসভা/সিডিএ প্ল্যান অনুমোদন সেবা।"
      : "Explore 14 civil engineering & architectural services in Chowmuhani (Chowmuhuni), Noakhali, Feni & Lakshmipur: 3D duplex design, BNBC structural plans, SPT soil test, Total Station survey & Paurashava/CDA approvals.";

  return {
    title,
    description,
    keywords: buildSeoKeywords({ locale, focus: "services" }),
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

      <section className="border-b border-border bg-blueprint py-14 sm:py-18">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold text-primary">
            {t.sections.servicesKicker}
          </p>
          <h1 className="mt-2 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            {t.sections.servicesTitle}
          </h1>
          <p data-aeo-summary="true" className="mt-3 text-pretty text-base text-muted-foreground">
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
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>
                )}

                <div className={`space-y-3 ${srv.image ? "lg:col-span-4" : "lg:col-span-7"}`}>
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <ServiceIcon name={srv.icon} className="size-5" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-balance text-xl font-bold text-foreground sm:text-2xl">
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

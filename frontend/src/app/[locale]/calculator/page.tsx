import type { Metadata } from "next";
import { UI_DICTIONARY } from "@/data/siteData";
import { fetchSiteBootstrap } from "@/lib/api";
import { isValidLocale, type Locale } from "@/lib/i18n";
import {
  buildPageAlternates,
  buildSeoKeywords,
  buildUnifiedJsonLd,
  formatSeoDescription,
} from "@/lib/seo";
import { CostEstimator } from "@/components/sections/CostEstimator";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";

  const title = {
    absolute:
      locale === "bn"
        ? "বাড়ি নির্মাণের খরচ ও মালামাল ক্যালকুলেটর | হোম আর্ট"
        : "House Building Cost & BOQ Calculator BD | Home Art",
  };

  const description = formatSeoDescription(
    locale === "bn"
      ? "প্রতি তলার বর্গফুট, শতক বা কাঠার মাপ দিয়ে রড, সিমেন্ট, ইট, বালি ও মোট বাড়ি নির্মাণের আনুমানিক বাজেট হিসাব করুন — হোম আর্ট আর্কিটেক্টস্, চৌমুহনী।"
      : "Calculate RCC house construction budget, steel rebar tonnage, cement bags, bricks & sand in Sq.Ft, Decimal or Katha with Home Art Architects Noakhali.",
    locale
  );

  return {
    title,
    description,
    keywords: buildSeoKeywords({ locale, focus: "calculator" }),
    alternates: buildPageAlternates(locale, "/calculator"),
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const { settings, services, calculatorRates } = await fetchSiteBootstrap();
  const t = UI_DICTIONARY[locale];

  const jsonLd = buildUnifiedJsonLd({
    locale,
    settings,
    services,
    pagePath: "/calculator",
    pageTitle: t.sections.calculatorTitle,
    breadcrumbs: [
      { name: t.nav.home, path: `/${locale}` },
      { name: t.nav.calculator, path: `/${locale}/calculator` },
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
            {t.sections.calculatorKicker}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {t.sections.calculatorTitle}
          </h1>
          <p data-aeo-summary="true" className="mt-4 text-base text-muted-foreground sm:text-lg">
            {t.sections.calculatorSub}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <CostEstimator locale={locale} rates={calculatorRates} settings={settings} />
        </div>
      </section>
    </>
  );
}

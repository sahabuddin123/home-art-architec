import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  PhoneCall,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { UI_DICTIONARY } from "@/data/siteData";
import { matchAreaLabelToSlug } from "@/data/serviceAreasData";
import { fetchSiteBootstrap } from "@/lib/api";
import { isValidLocale, type Locale } from "@/lib/i18n";
import {
  buildPageAlternates,
  buildSeoKeywords,
  buildUnifiedJsonLd,
  formatSeoDescription,
  formatSeoTitle,
  getSiteUrl,
} from "@/lib/seo";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { OfficeAndHandoverShowcase } from "@/components/sections/OfficeAndHandoverShowcase";
import { ProjectPortfolioGrid } from "@/components/sections/ProjectPortfolioGrid";
import { CostEstimator } from "@/components/sections/CostEstimator";
import { LeadConsultationForm } from "@/components/sections/LeadConsultationForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const baseUrl = getSiteUrl();

  const { settings } = await fetchSiteBootstrap();

  const titleObj = formatSeoTitle(
    locale === "bn"
      ? "চৌমুহনী ও নোয়াখালীর সিভিল ইঞ্জিনিয়ার ও বিল্ডিং ডিজাইন"
      : "Civil Engineer & Architect in Chowmuhani, Noakhali",
    locale
  );

  const description = formatSeoDescription(
    locale === "bn"
      ? "ইঞ্জিঃ রেজাউল হকের (IDEB #57239) তত্ত্বাবধানে চৌমুহনী ও নোয়াখালীতে ৩ডি বিল্ডিং ডিজাইন, BNBC স্ট্রাকচারাল ডিজাইন, সয়েল টেস্ট ও পৌরসভা প্ল্যান অনুমোদন।"
      : "Consult Engr. Rezaul Hoque (IDEB #57239) at Home Art Architects in Chowmuhani, Noakhali for 3D house design, BNBC structural plans, SPT soil test & permits.",
    locale
  );

  return {
    title: titleObj,
    description,
    keywords: buildSeoKeywords({
      locale,
      focus: "home",
      dynamicKeywords: settings.seoKeywords,
    }),
    alternates: buildPageAlternates(locale, ""),
    openGraph: {
      title: titleObj.absolute,
      description,
      url: `${baseUrl}/${locale}`,
      siteName: "Home Art Architects",
      locale: locale === "bn" ? "bn_BD" : "en_US",
      type: "website",
      images: [
        {
          url: `${baseUrl}/images/projects/proj-duplex-1.jpg`,
          width: 1200,
          height: 630,
          alt:
            locale === "bn"
              ? "হোম আর্ট আর্কিটেক্টস্ — চৌমুহনী ও নোয়াখালীতে ৩ডি আবাসিক ভবন ডিজাইন"
              : "Home Art Architects 3D Residential Building Design in Chowmuhani, Noakhali",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titleObj.absolute,
      description,
      images: [`${baseUrl}/images/projects/proj-duplex-1.jpg`],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const {
    settings,
    uiContent,
    workflow,
    calculatorRates,
    services,
    projects,
    faqs,
    packages,
    testimonials,
    articles,
  } = await fetchSiteBootstrap();
  const t = UI_DICTIONARY[locale];

  // Curate 8 core disciplines on homepage so the grid stays balanced & breathable
  const featuredServices = [
    ...services.filter((s) => s.featured),
    ...services.filter((s) => !s.featured),
  ].slice(0, 8);

  const heroSubtitleText =
    locale === "en" && (uiContent.heroSubtitle.en?.length || 0) > 195
      ? t.hero.subtitle
      : uiContent.heroSubtitle[locale] || t.hero.subtitle;

  const jsonLd = buildUnifiedJsonLd({
    locale,
    settings,
    services,
    projects,
    faqs,
    testimonials,
    pagePath: "",
    breadcrumbs: [{ name: t.nav.home, path: `/${locale}` }],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {uiContent.announcementBanner?.enabled && (
        <div className="border-b border-border bg-muted px-4 py-2 text-center text-xs font-medium text-foreground">
          {uiContent.announcementBanner[locale]}
        </div>
      )}

      {/* HERO SECTION — Clean Editorial Architectural Balance */}
      <section className="relative overflow-hidden border-b border-border bg-blueprint py-9 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            {/* Hero Typography */}
            <div className="space-y-5 sm:space-y-6 lg:col-span-6">
              <h1 className="text-balance text-[1.75rem] font-extrabold leading-[1.2] text-foreground sm:text-4xl lg:text-[2.95rem] lg:leading-[1.16]">
                {uiContent.heroTitleLine1[locale] || t.hero.titleLine1}{" "}
                <span className="text-primary">
                  {uiContent.heroTitleHighlight[locale] || t.hero.titleHighlight}
                </span>
              </h1>

              <p
                data-aeo-summary="true"
                className="max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]"
              >
                {heroSubtitleText}
              </p>

              {/* Understated Architectural Credential Line */}
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs font-medium text-muted-foreground sm:text-[13px]">
                <span className="inline-flex items-center gap-1.5 text-foreground">
                  <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {locale === "bn"
                    ? `ইঞ্জিঃ রেজাউল হক (IDEB #${settings.founder.idebNo})`
                    : `Engr. Rezaul Hoque (IDEB #${settings.founder.idebNo})`}
                </span>
                <span className="hidden text-border sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {locale === "bn" ? "চৌমুহনী, নোয়াখালী" : "Chowmuhani, Noakhali"}
                </span>
              </div>

              {/* Mobile Full-Width Grid / Desktop Focused Dual CTA Hierarchy */}
              <div className="grid grid-cols-1 gap-2.5 pt-1 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:pt-2">
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:bg-orange-700 active:scale-[0.98] sm:px-6"
                >
                  <span>{t.hero.primaryBtn}</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  href={`/${locale}/projects`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.98] sm:px-6"
                >
                  <span>{t.hero.secondaryBtn}</span>
                </Link>
              </div>
            </div>

            {/* Unobstructed Clean Architectural Render Frame */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border bg-card p-1.5 shadow-md sm:rounded-3xl sm:p-2 sm:shadow-lg">
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-muted sm:rounded-2xl">
                  <Image
                    src={uiContent.heroImage || "/images/projects/proj-duplex-1.jpg"}
                    alt={
                      locale === "bn"
                        ? "চৌমুহনী ও নোয়াখালীতে হোম আর্ট আর্কিটেক্টস্ ডিজাইনকৃত ৬-তলা আধুনিক আবাসিক ভবন"
                        : "Modern 6-Storey Residential Building Design in Chowmuhani, Noakhali by Home Art Architects"
                    }
                    fill
                    priority
                    fetchPriority="high"
                    decoding="sync"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 90vw, 570px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Key Firm Metrics (Precision 2x2 Scorecard on Mobile, 4-Column on Desktop) */}
          <div className="mt-9 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card sm:mt-14 sm:grid-cols-4">
            {settings.stats.map((st, i) => (
              <div
                key={i}
                className={`flex flex-col items-center justify-center p-4 text-center sm:p-7 ${
                  i % 2 === 0 ? "border-r border-border" : "sm:border-r sm:border-border"
                } ${i < 2 ? "border-b border-border sm:border-b-0" : ""} sm:last:border-r-0`}
              >
                <span className="text-xl font-extrabold text-foreground tabular-nums sm:text-3xl">
                  {st.value}
                </span>
                <span className="mt-1 text-pretty text-[11.5px] font-medium leading-tight text-muted-foreground sm:text-[13px]">
                  {st.label[locale]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE ARCHITECTURAL & ENGINEERING SERVICES (Compact Media-Card on Mobile, 4-Col Grid on Desktop) */}
      <section id="services" className="py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-primary">
                {t.sections.servicesKicker}
              </p>
              <h2 className="mt-1.5 text-balance text-2xl font-bold text-foreground sm:mt-2 sm:text-3xl">
                {t.sections.servicesTitle}
              </h2>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t.sections.servicesSub}
              </p>
            </div>
            <Link
              href={`/${locale}/services`}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-primary hover:text-primary active:scale-[0.98]"
            >
              <span>{t.sections.viewAllServices}</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {featuredServices.map((srv) => (
              <Link
                key={srv.slug}
                href={`/${locale}/services/${srv.slug}`}
                className="group flex flex-row items-stretch overflow-hidden rounded-2xl border border-border bg-card transition-all duration-150 hover:border-primary/40 active:scale-[0.99] sm:flex-col sm:justify-between"
              >
                {srv.image && (
                  <div className="relative w-28 shrink-0 overflow-hidden bg-muted sm:aspect-16/10 sm:w-full">
                    <Image
                      src={srv.image}
                      alt={srv.title[locale]}
                      fill
                      sizes="(max-width: 640px) 120px, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                  <div>
                    <div className="mb-2 hidden size-9 items-center justify-center rounded-lg bg-primary/10 text-primary sm:mb-3 sm:inline-flex">
                      <ServiceIcon name={srv.icon} className="size-4" />
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-balance text-[15px] font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-base">
                        {srv.title[locale]}
                      </h3>
                      <ArrowUpRight
                        className="mt-0.5 size-4 shrink-0 text-primary sm:hidden"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 line-clamp-2 text-pretty text-xs leading-relaxed text-muted-foreground sm:mt-2 sm:text-[13px]">
                      {srv.shortDescription[locale]}
                    </p>
                  </div>

                  <div className="mt-4 hidden items-center justify-between border-t border-border/70 pt-3 text-xs font-semibold text-primary sm:flex">
                    <span>{locale === "bn" ? "বিস্তারিত দেখুন" : "Service Details"}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO (6 Curated Case Studies on Homepage) */}
      <section className="border-y border-border bg-muted/40 py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-primary">
                {t.sections.projectsKicker}
              </p>
              <h2 className="mt-2 text-balance text-2xl font-bold text-foreground sm:text-3xl">
                {t.sections.projectsTitle}
              </h2>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t.sections.projectsSub}
              </p>
            </div>
            <Link
              href={`/${locale}/projects`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            >
              <span>
                {locale === "bn"
                  ? `সব প্রজেক্ট দেখুন (${projects.length})`
                  : `View All ${projects.length} Projects`}
              </span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <ProjectPortfolioGrid locale={locale} projects={projects} limit={6} />
        </div>
      </section>

      {/* PRINCIPAL ENGINEER & CHOWMUHANI OFFICE SHOWCASE */}
      <section className="py-14 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:space-y-16 sm:px-6">
          <div className="grid items-center gap-8 rounded-2xl border border-border bg-card p-5 sm:gap-10 sm:rounded-3xl sm:p-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <div className="relative mx-auto aspect-4/5 max-w-xs overflow-hidden rounded-2xl border border-border bg-muted">
                <Image
                  src={settings.founder.image}
                  alt={settings.founder.name.en}
                  fill
                  sizes="(max-width: 768px) 280px, 340px"
                  className="object-cover"
                />
              </div>
              <div className="mx-auto flex max-w-xs items-center gap-3 rounded-xl border border-border bg-background p-2.5">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-border">
                  <Image
                    src={settings.founder.siteImage || "/images/brand/founder-site.jpg"}
                    alt={`${settings.founder.name.en} on construction site`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <p className="text-pretty text-xs font-medium leading-snug text-muted-foreground">
                  {locale === "bn"
                    ? "অফিস ডেস্ক থেকে সরাসরি নির্মাণ সাইটে প্রকৌশল তদারকি"
                    : "Direct oversight from CAD studio to active construction site"}
                </p>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <p className="text-xs font-semibold text-primary">
                {t.sections.founderKicker}
              </p>

              <div>
                <h2 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">
                  {settings.founder.name[locale]}
                </h2>
                <p className="mt-1 text-sm font-medium text-muted-foreground sm:text-base">
                  {settings.founder.role[locale]} • {settings.founder.qualifications[locale]}
                </p>
              </div>

              <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                {settings.founder.experienceNote[locale]}
              </p>

              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                {[
                  locale === "bn"
                    ? "BNBC-২০২০ বিল্ডিং কোড অনুযায়ী ভূমিকম্প সহনীয় ডিজাইন"
                    : "BNBC-2020 Earthquake & Wind Resistant Structural Design",
                  locale === "bn"
                    ? "৩৬,০০০+ বর্গফুট বাণিজ্যিক মার্কেটের সরাসরি রড বাইন্ডিং সুপারভিশন"
                    : "36,000+ Sq.Ft Commercial Rebar & Slab Casting Supervision",
                  locale === "bn"
                    ? "পৌরসভা, উপজেলা পরিষদ ও সিডিএ (CDA) অনুমোদন স্পেশালিস্ট"
                    : "Municipality (Paurashava), Upazila & CDA Approval Specialist",
                  locale === "bn"
                    ? "প্রবাসীদের জন্য হোয়াটসঅ্যাপে লাইভ ভিডিও সাইট রিপোর্টিং"
                    : "Dedicated NRB Remote Design & Live Video Site Reporting",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-pretty">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="tel:+8801622017355"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 tabular-nums"
                >
                  <PhoneCall className="size-4" />
                  <span>{settings.contact.phonePrimary}</span>
                </a>
                <Link
                  href={`/${locale}/about`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>{locale === "bn" ? "বিস্তারিত প্রোফাইল দেখুন" : "Read Firm Profile"}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* CHOWMUHANI HEAD OFFICE & CLIENT BLUEPRINT HANDOVER SHOWCASE */}
          <div className="rounded-2xl border border-border bg-muted/30 p-4 sm:rounded-3xl sm:p-10">
            <OfficeAndHandoverShowcase
              locale={locale}
              officeGallery={uiContent.officeGallery}
              handoverGallery={uiContent.handoverGallery}
            />
          </div>
        </div>
      </section>

      {/* 6-STAGE ENGINEERING WORKFLOW */}
      <section className="border-t border-border bg-slate-950 py-14 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-amber-400">
                {locale === "bn"
                  ? "স্থানীয় ও প্রবাসী (NRB) ক্লায়েন্টদের ৬-ধাপের প্রক্রিয়া"
                  : "6-Stage Engineering Process"}
              </p>
              <h2 className="mt-2 text-balance text-2xl font-bold sm:text-3xl">
                {locale === "bn"
                  ? "ডিজিটাল সার্ভে ও সয়েল টেস্ট থেকে শুরু করে অন-সাইট ঢালাই সুপারভিশন"
                  : "Structured Delivery From Soil Boring to Concrete Casting"}
              </h2>
            </div>
            <Link
              href={`/${locale}/packages`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-slate-500"
            >
              <span>{locale === "bn" ? "ডিজাইন প্যাকেজ দেখুন" : "Compare Design Packages"}</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workflow.map((wf) => (
              <div
                key={wf.step}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-6"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-amber-400 tabular-nums">
                    {wf.step}
                  </span>
                  <h3 className="mt-2 text-balance text-base font-bold text-white sm:text-lg">
                    {wf.title[locale]}
                  </h3>
                  <p className="mt-2 text-pretty text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {wf.description[locale]}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-800 pt-3 text-xs font-medium text-slate-300">
                  → {wf.output[locale]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN PACKAGES & PRICING */}
      <section className="border-t border-border py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold text-primary">
              {locale === "bn" ? "ডিজাইন ফি ও প্যাকেজসমূহ" : "Design Packages"}
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold text-foreground sm:text-3xl">
              {locale === "bn"
                ? "আপনার ভবনের জন্য উপযুক্ত ড্রয়িং ও সুপারভিশন প্যাকেজ"
                : "Transparent Per-Sq.Ft Architectural & Structural Suites"}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.slug}
                className={`flex flex-col justify-between rounded-2xl border bg-card p-6 sm:p-7 ${
                  pkg.highlighted
                    ? "border-2 border-primary shadow-md"
                    : "border-border"
                }`}
              >
                <div>
                  {pkg.badge[locale] && (
                    <span
                      className={`inline-block rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        pkg.highlighted
                          ? "bg-primary text-white"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {pkg.badge[locale]}
                    </span>
                  )}
                  <h3 className="mt-3 text-balance text-lg font-bold text-foreground sm:text-xl">
                    {pkg.name[locale]}
                  </h3>
                  <p className="mt-1.5 text-pretty text-xs leading-relaxed text-muted-foreground">
                    {pkg.idealFor[locale]}
                  </p>

                  <div className="my-5 rounded-xl border border-border bg-background p-4">
                    <p className="text-2xl font-extrabold text-foreground tabular-nums">
                      {pkg.rateLabel[locale]}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{pkg.unit[locale]}</p>
                  </div>

                  <ul className="space-y-2.5">
                    {pkg.features[locale].map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span className="text-pretty">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/${locale}/contact?service=${encodeURIComponent(pkg.name[locale])}`}
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
                    pkg.highlighted
                      ? "bg-primary text-white hover:bg-blue-800"
                      : "border border-border bg-background text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  <span>{locale === "bn" ? "কোটেশন রিকোয়েস্ট করুন" : "Request Package Quote"}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE CONSTRUCTION BUDGET CALCULATOR */}
      <section className="border-t border-border bg-muted/40 py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-semibold text-primary">
              {t.sections.calculatorKicker}
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold text-foreground sm:text-3xl">
              {t.sections.calculatorTitle}
            </h2>
            <p className="mt-2 text-pretty text-sm text-muted-foreground sm:text-base">
              {t.sections.calculatorSub}
            </p>
          </div>

          <CostEstimator locale={locale} rates={calculatorRates} settings={settings} />
        </div>
      </section>

      {/* REGIONAL SERVICE COVERAGE */}
      <section className="border-t border-border bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-amber-400">
                {t.sections.geoKicker}
              </p>
              <h2 className="mt-2 text-balance text-xl font-bold sm:text-2xl">
                {t.sections.geoTitle}
              </h2>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-slate-300">
                {t.sections.geoSub}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-6">
              {settings.serviceAreas[locale].map((city) => {
                const areaSlug = matchAreaLabelToSlug(city);
                return areaSlug ? (
                  <Link
                    key={city}
                    href={`/${locale}/areas/${areaSlug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/60 hover:text-white sm:text-[13px]"
                  >
                    <MapPin className="size-3.5 text-amber-400" aria-hidden="true" />
                    {city}
                  </Link>
                ) : (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 sm:text-[13px]"
                  >
                    <MapPin className="size-3.5 text-amber-400" aria-hidden="true" />
                    {city}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT & NRB TESTIMONIALS */}
      <section className="border-t border-border py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold text-primary">
              {locale === "bn" ? "ভবন মালিক ও প্রবাসীদের মতামত" : "Client Testimonials"}
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold text-foreground sm:text-3xl">
              {locale === "bn"
                ? "বৃহত্তর নোয়াখালী ও প্রবাসীদের আস্থার প্রতীক"
                : "Trusted by Landowners & NRB Families Worldwide"}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((tm) => (
              <div
                key={tm.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: tm.rating }).map((_, idx) => (
                        <Star key={idx} className="size-4 fill-amber-400" />
                      ))}
                    </div>
                    {tm.isNrb && (
                      <span className="rounded-md bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-foreground">
                        NRB Client
                      </span>
                    )}
                  </div>
                  <Quote className="mb-2 size-5 text-muted-foreground/40" />
                  <p className="text-pretty text-sm leading-relaxed text-foreground">
                    &ldquo;{tm.quote[locale]}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-bold text-foreground">{tm.clientName[locale]}</p>
                  <p className="text-xs text-muted-foreground">
                    {tm.role[locale]} • {tm.location[locale]}
                  </p>
                  <p className="mt-1 text-xs font-medium text-primary">
                    {tm.projectType[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGINEERING INSIGHTS & GUIDES PREVIEW */}
      <section className="border-t border-border bg-muted/30 py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-primary">
                {locale === "bn" ? "সিভিল ইঞ্জিনিয়ারিং গাইড" : "Engineering Guides"}
              </p>
              <h2 className="mt-2 text-balance text-2xl font-bold text-foreground sm:text-3xl">
                {locale === "bn"
                  ? "সয়েল টেস্ট, প্ল্যান অনুমোদন ও নিরাপদ নির্মাণের গাইডলাইন"
                  : "Practical Guides on Soil Testing, Approvals & Construction"}
              </h2>
            </div>
            <Link
              href={`/${locale}/insights`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <span>{locale === "bn" ? "সবগুলো গাইড পড়ুন" : "Browse All Guides"}</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {articles.slice(0, 4).map((art) => (
              <article
                key={art.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-150 hover:border-primary/40"
              >
                <div>
                  <Link
                    href={`/${locale}/insights/${art.slug}`}
                    className="relative block aspect-16/10 w-full overflow-hidden bg-muted"
                  >
                    <Image
                      src={art.image}
                      alt={art.title[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-primary">
                      {art.categoryLabel[locale]}
                    </span>
                    <h3 className="mt-1.5 line-clamp-2 text-balance text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                      <Link href={`/${locale}/insights/${art.slug}`}>{art.title[locale]}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-pretty text-xs leading-relaxed text-muted-foreground">
                      {art.excerpt[locale]}
                    </p>
                  </div>
                </div>
                <div className="border-t border-border/70 px-5 py-3">
                  <Link
                    href={`/${locale}/insights/${art.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>{locale === "bn" ? "বিস্তারিত পড়ুন" : "Read Guide"}</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" data-aeo-faq="true" className="border-t border-border py-14 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold text-primary">
              {t.sections.faqKicker}
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold text-foreground sm:text-3xl">
              {t.sections.faqTitle}
            </h2>
            <p className="mt-2 text-pretty text-sm text-muted-foreground sm:text-base">
              {t.sections.faqSub}
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.id}
                className="group rounded-2xl border border-border bg-card p-5 open:border-primary/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-foreground">
                  <span className="text-balance">{faq.question[locale]}</span>
                  <ChevronDown
                    className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 border-t border-border/70 pt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {faq.answer[locale]}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONSULTATION & OFFICE CONTACT */}
      <section id="contact" className="border-t border-border bg-muted/40 py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-primary">
                  {t.sections.contactKicker}
                </p>
                <h2 className="mt-2 text-balance text-2xl font-bold text-foreground sm:text-3xl">
                  {t.sections.contactTitle}
                </h2>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {t.sections.contactSub}
                </p>
              </div>

              <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
                <div>
                  <p className="text-xs font-semibold text-primary">
                    {locale === "bn" ? "প্রধান কার্যালয় (চৌমুহনী)" : "Head Office (Chowmuhani)"}
                  </p>
                  <p className="mt-1 text-pretty text-sm font-medium text-foreground">
                    {settings.contact.address[locale]}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 border-t border-border pt-4 tabular-nums sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {locale === "bn" ? "হোয়াটসঅ্যাপ ও হটলাইন" : "WhatsApp & Hotline"}
                    </p>
                    <a
                      href={`https://wa.me/${settings.contact.whatsappDigits}`}
                      className="text-sm font-bold text-emerald-600 dark:text-emerald-400"
                    >
                      {settings.contact.phoneWhatsapp}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {locale === "bn" ? "অফিস কল" : "Direct Office Call"}
                    </p>
                    <a href="tel:+8801622017355" className="text-sm font-bold text-foreground">
                      {settings.contact.phonePrimary}
                    </a>
                  </div>
                </div>

                <div className="border-t border-border pt-4 text-xs text-muted-foreground">
                  <p className="font-medium text-foreground">{settings.contact.hours[locale]}</p>
                  <p className="mt-1">{settings.contact.emailOfficial}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LeadConsultationForm locale={locale} services={services} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Globe2,
  MapPin,
  MessageCircle,
  PhoneCall,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { ENGINEERING_WORKFLOW } from "@/data/extendedData";
import { UI_DICTIONARY } from "@/data/siteData";
import { fetchSiteBootstrap } from "@/lib/api";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { buildUnifiedJsonLd, getSiteUrl } from "@/lib/seo";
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

  const title =
    locale === "bn"
      ? "হোম আর্ট আর্কিটেক্টস্ (Home Art Architects) | স্থাপত্য ও প্রকৌশল পরামর্শ — চৌমুহনী, নোয়াখালী"
      : "Home Art Architects | Architectural & BNBC Structural Engineering Consultancy — Chowmuhani, Noakhali";

  const description =
    locale === "bn"
      ? "ইঞ্জিঃ রেজাউল হকের (IDEB: 57239) তত্ত্বাবধানে নোয়াখালী, চৌমুহনী, ফেনী, লক্ষ্মীপুর ও চট্টগ্রামে বিল্ডিং প্ল্যান, আর্কিটেকচারাল ও স্ট্রাকচারাল ডিজাইন, ৩ডি ভিউ, সয়েল টেস্ট ও পৌরসভা/সিডিএ অনুমোদন সেবা।"
      : "Led by Engr. Rezaul Hoque (IDEB #57239) at Paura Bipani Bitan, Chowmuhani, Noakhali. Offering 3D architectural design, BNBC structural engineering, SPT soil testing, digital land survey, and Paurashava/CDA plan approvals.";

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        "bn-BD": `${baseUrl}/bn`,
        "en-US": `${baseUrl}/en`,
      },
    },
    openGraph: {
      title,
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
          alt: "Home Art Architects 3D Residential Building Design",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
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

  const jsonLd = buildUnifiedJsonLd({
    locale,
    settings,
    services,
    projects,
    faqs,
    pagePath: "",
    breadcrumbs: [{ name: t.nav.home, path: `/${locale}` }],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* DYNAMIC ANNOUNCEMENT BANNER (Managed from Admin) */}
      {uiContent.announcementBanner?.enabled && (
        <div className="border-b border-amber-500/20 bg-amber-500/10 px-4 py-2 text-center text-xs font-bold text-amber-800 dark:text-amber-300">
          {uiContent.announcementBanner[locale]}
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-blueprint border-b border-border pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{uiContent.heroBadge[locale] || t.hero.badge}</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.14]">
                {uiContent.heroTitleLine1[locale] || t.hero.titleLine1}{" "}
                <span className="bg-gradient-to-r from-primary via-blue-600 to-accent bg-clip-text text-transparent">
                  {uiContent.heroTitleHighlight[locale] || t.hero.titleHighlight}
                </span>
              </h1>

              <p
                data-aeo-summary="true"
                className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                {uiContent.heroSubtitle[locale] || t.hero.subtitle}
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium text-foreground/90">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 shadow-2xs">
                  <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                  {locale === "bn"
                    ? `নিবন্ধিত প্রকৌশলী (IDEB #${settings.founder.idebNo})`
                    : `IDEB Certified Engineer (#${settings.founder.idebNo})`}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 shadow-2xs">
                  <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                  {settings.contact.landmark[locale]}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:bg-orange-700"
                >
                  <span>{t.hero.primaryBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href={`/${locale}/projects`}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground shadow-xs transition-all duration-200 hover:border-primary hover:text-primary"
                >
                  <span>{t.hero.secondaryBtn}</span>
                </Link>

                <a
                  href={`https://wa.me/${settings.contact.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3.5 text-sm font-bold text-emerald-700 dark:text-emerald-400 transition-all duration-200 hover:bg-emerald-500/20"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.whatsappBtn}</span>
                </a>
              </div>
            </div>

            {/* Hero Showcase Visual */}
            <div className="relative lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border-2 border-border bg-card shadow-2xl">
                <div className="relative aspect-4/5 w-full">
                  <Image
                    src={uiContent.heroImage || "/images/projects/proj-duplex-1.jpg"}
                    alt="Home Art Architects 6-Storey Modern Residential Apartment 3D Render"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/15 bg-slate-950/80 p-4 text-white backdrop-blur-md">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                      &ldquo;{settings.motto.en}&rdquo;
                    </p>
                    <p className="mt-1 text-base font-bold">
                      {projects[0]?.title[locale]}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {projects[0]?.location[locale]} • {projects[0]?.floors[locale]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm sm:grid-cols-4 sm:p-8">
            {settings.stats.map((st, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center border-border text-center sm:border-r sm:last:border-r-0"
              >
                <span className="text-2xl font-extrabold text-primary sm:text-4xl">{st.value}</span>
                <span className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                  {st.label[locale]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14 SERVICES SECTION */}
      <section id="services" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              {t.sections.servicesKicker}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {t.sections.servicesTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t.sections.servicesSub}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((srv, idx) => (
              <div
                key={srv.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
              >
                <div>
                  {srv.image && (
                    <Link
                      href={`/${locale}/services/${srv.slug}`}
                      className="relative block aspect-16/10 w-full overflow-hidden bg-muted"
                    >
                      <Image
                        src={srv.image}
                        alt={srv.title[locale]}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                      <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
                          <ServiceIcon name={srv.icon} className="h-4 w-4" />
                        </div>
                        <span className="rounded-md bg-slate-950/75 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-400 backdrop-blur-xs">
                          #{String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </Link>
                  )}

                  <div className="p-5 pb-3">
                    {!srv.image && (
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                          <ServiceIcon name={srv.icon} className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-bold text-muted-foreground/60">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    )}
                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                      <Link href={`/${locale}/services/${srv.slug}`}>{srv.title[locale]}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {srv.shortDescription[locale]}
                    </p>
                  </div>
                </div>

                <div className="mx-5 mb-5 border-t border-border/70 pt-3">
                  <Link
                    href={`/${locale}/services/${srv.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-accent"
                  >
                    <span>{locale === "bn" ? "কাজের ধাপ ও ডেলিভারেবল" : "Workflow & Deliverables"}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href={`/${locale}/services`}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-bold text-foreground shadow-xs hover:border-primary hover:text-primary"
            >
              <span>{t.sections.viewAllServices}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="border-y border-border bg-muted/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                {t.sections.projectsKicker}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {t.sections.projectsTitle}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                {t.sections.projectsSub}
              </p>
            </div>
            <Link
              href={`/${locale}/projects`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors"
            >
              <span>{t.sections.viewAllProjects}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ProjectPortfolioGrid locale={locale} projects={projects} />
        </div>
      </section>

      {/* PRINCIPAL ENGINEER / LEADERSHIP AUTHORITY (E-E-A-T) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <div className="relative mx-auto aspect-4/5 max-w-xs overflow-hidden rounded-3xl border-2 border-primary/20 shadow-lg">
                <Image
                  src={settings.founder.image}
                  alt={settings.founder.name.en}
                  fill
                  sizes="(max-width: 768px) 280px, 340px"
                  className="object-cover"
                />
              </div>
              <div className="mx-auto flex max-w-xs items-center gap-3 rounded-2xl border border-border bg-background p-2.5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border">
                  <Image
                    src={settings.founder.siteImage || "/images/brand/founder-site.jpg"}
                    alt={`${settings.founder.name.en} on construction site`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs font-semibold leading-snug text-muted-foreground">
                  {locale === "bn"
                    ? "অফিস ডিজাইন ডেস্ক থেকে সরাসরি নির্মাণ সাইটে প্রকৌশল তদারকি"
                    : "Direct accountability from CAD workstation to active construction site"}
                </p>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3.5 py-1 text-xs font-bold text-accent">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>{t.sections.founderKicker}</span>
              </div>

              <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
                {settings.founder.name[locale]}
              </h2>
              <p className="text-sm font-semibold text-primary sm:text-base">
                {settings.founder.role[locale]} • {settings.founder.qualifications[locale]}
              </p>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {settings.founder.experienceNote[locale]}
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                {[
                  locale === "bn"
                    ? "BNBC-২০২০ বিল্ডিং কোড অনুযায়ী ভূমিকম্প সহনীয় ডিজাইন"
                    : "BNBC-2020 Earthquake & Wind Resistant Structural Design",
                  locale === "bn"
                    ? "৩৬,০০০+ বর্গফুট বাণিজ্যিক মার্কেটের সরাসরি রড বাইন্ডিং সুপারভিশন"
                    : "36,000+ Sq.Ft Commercial Rebar & Slab Casting Supervision",
                  locale === "bn"
                    ? "পৌরসভা, উপজেলা পরিষদ ও সিডিএ (CDA) অনুমোদন স্পেশালিস্ট"
                    : "Municipality (Paurashava), Upazila & CDA Plan Approval Specialist",
                  locale === "bn"
                    ? "প্রবাসীদের জন্য হোয়াটসঅ্যাপে লাইভ ভিডিও সাইট রিপোর্টিং"
                    : "Dedicated NRB Remote Design & Live Video Site Reporting",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href="tel:+8801622017355"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 transition-colors"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>{settings.contact.phonePrimary}</span>
                </a>
                <Link
                  href={`/${locale}/about`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent"
                >
                  <span>{locale === "bn" ? "বিস্তারিত প্রোফাইল দেখুন" : "Read Full Firm Profile"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* CHOWMUHANI HEAD OFFICE & CLIENT BLUEPRINT HANDOVER SHOWCASE */}
          <div className="mt-16 rounded-3xl border border-border bg-muted/30 p-6 sm:p-10">
            <OfficeAndHandoverShowcase
              locale={locale}
              officeGallery={uiContent.officeGallery}
              handoverGallery={uiContent.handoverGallery}
            />
          </div>
        </div>
      </section>

      {/* 6-STAGE ENGINEERING & NRB REMOTE WORKFLOW */}
      <section className="border-t border-border bg-slate-950 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-3.5 py-1 text-xs font-bold text-amber-300">
                <Globe2 className="h-4 w-4" />
                <span>
                  {locale === "bn"
                    ? "স্থানীয় ও প্রবাসী (NRB) ক্লায়েন্টদের ৬-ধাপের রোডম্যাপ"
                    : "6-Stage Local & NRB Remote Engineering Workflow"}
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">
                {locale === "bn"
                  ? "ডিজিটাল সার্ভে ও সয়েল টেস্ট থেকে শুরু করে অন-সাইট ঢালাই সুপারভিশন"
                  : "End-to-End Accountability From Soil Boring to Concrete Casting"}
              </h2>
            </div>
            <Link
              href={`/${locale}/packages`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-orange-700"
            >
              <span>{locale === "bn" ? "ডিজাইন প্যাকেজ ও ফি দেখুন" : "Compare Design Packages"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workflow.map((wf) => (
              <div
                key={wf.step}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/90 p-6 transition-colors hover:border-amber-400/50"
              >
                <div>
                  <span className="font-mono text-xl font-black text-amber-400">
                    STEP {wf.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-white">{wf.title[locale]}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {wf.description[locale]}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-800 pt-3 text-xs font-semibold text-emerald-400">
                  ✓ {wf.output[locale]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN PACKAGES & PRICING PREVIEW */}
      <section className="border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              {locale === "bn" ? "ডিজাইন ফি ও প্যাকেজসমূহ" : "Transparent Design Packages"}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {locale === "bn"
                ? "আপনার ভবনের জন্য উপযুক্ত ড্রয়িং ও সুপারভিশন প্যাকেজ"
                : "Clear Per-Sq.Ft Architectural & Structural Packages"}
            </h2>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.slug}
                className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-7 ${
                  pkg.highlighted
                    ? "border-2 border-primary bg-card shadow-xl"
                    : "border-border bg-card shadow-xs"
                }`}
              >
                <div>
                  {pkg.badge[locale] && (
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                        pkg.highlighted ? "bg-accent text-white" : "bg-primary/10 text-primary"
                      }`}
                    >
                      {pkg.badge[locale]}
                    </span>
                  )}
                  <h3 className="mt-3 text-xl font-extrabold text-foreground">{pkg.name[locale]}</h3>
                  <p className="mt-1.5 text-xs text-muted-foreground">{pkg.idealFor[locale]}</p>

                  <div className="my-5 rounded-2xl border border-border bg-background p-4">
                    <p className="text-2xl font-extrabold text-primary sm:text-3xl">
                      {pkg.rateLabel[locale]}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{pkg.unit[locale]}</p>
                  </div>

                  <ul className="space-y-2.5">
                    {pkg.features[locale].map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/${locale}/contact?service=${encodeURIComponent(pkg.name[locale])}`}
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white ${
                    pkg.highlighted ? "bg-accent hover:bg-orange-700" : "bg-primary hover:bg-blue-800"
                  }`}
                >
                  <span>{locale === "bn" ? "কোটেশন রিকোয়েস্ট করুন" : "Get Exact Package Quote"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE CONSTRUCTION BUDGET CALCULATOR */}
      <section className="border-t border-border bg-blueprint py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              {t.sections.calculatorKicker}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {t.sections.calculatorTitle}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              {t.sections.calculatorSub}
            </p>
          </div>

          <CostEstimator locale={locale} rates={calculatorRates} settings={settings} />
        </div>
      </section>

      {/* GEO REGIONAL SERVICE COVERAGE */}
      <section className="border-t border-border bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
                {t.sections.geoKicker}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">{t.sections.geoTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{t.sections.geoSub}</p>
            </div>
            <div className="flex flex-wrap gap-2.5 lg:col-span-6">
              {settings.serviceAreas[locale].map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 sm:text-sm"
                >
                  <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT & NRB TESTIMONIALS */}
      <section className="border-t border-border bg-muted/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              {locale === "bn" ? "ভবন মালিক ও প্রবাসীদের মতামত" : "Landowner & NRB Client Stories"}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {locale === "bn"
                ? "বৃহত্তর নোয়াখালী ও প্রবাসীদের আস্থার প্রতীক"
                : "Trusted Across Greater Noakhali & By Expatriate Families Worldwide"}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((tm) => (
              <div
                key={tm.id}
                className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-xs"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: tm.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-amber-400" />
                      ))}
                    </div>
                    {tm.isNrb && (
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        NRB Client
                      </span>
                    )}
                  </div>
                  <Quote className="mb-2 h-6 w-6 text-primary/30" />
                  <p className="text-sm leading-relaxed text-foreground">
                    &ldquo;{tm.quote[locale]}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-extrabold text-foreground">{tm.clientName[locale]}</p>
                  <p className="text-xs text-muted-foreground">
                    {tm.role[locale]} • {tm.location[locale]}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-primary">
                    {tm.projectType[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGINEERING INSIGHTS & GUIDES PREVIEW */}
      <section className="border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent">
                <BookOpen className="h-4 w-4" />
                <span>
                  {locale === "bn" ? "সিভিল ইঞ্জিনিয়ারিং গাইড" : "Engineering Knowledge Hub"}
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {locale === "bn"
                  ? "সয়েল টেস্ট, প্ল্যান অনুমোদন ও নিরাপদ নির্মাণের বাস্তব গাইডলাইন"
                  : "Technical Guides on Soil Testing, Approvals & Rebar Quality"}
              </h2>
            </div>
            <Link
              href={`/${locale}/insights`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-bold text-foreground hover:border-primary hover:text-primary"
            >
              <span>{locale === "bn" ? "সবগুলো গাইড পড়ুন" : "Browse All Guides"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {articles.slice(0, 4).map((art) => (
              <article
                key={art.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-2xs transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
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
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-5">
                    <span className="text-[11px] font-bold text-accent">
                      {art.categoryLabel[locale]}
                    </span>
                    <h3 className="mt-1.5 line-clamp-2 text-sm font-extrabold leading-snug text-foreground group-hover:text-primary">
                      <Link href={`/${locale}/insights/${art.slug}`}>{art.title[locale]}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {art.excerpt[locale]}
                    </p>
                  </div>
                </div>
                <div className="border-t border-border/70 px-5 py-3">
                  <Link
                    href={`/${locale}/insights/${art.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-accent"
                  >
                    <span>{locale === "bn" ? "বিস্তারিত পড়ুন" : "Read Article"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AEO FAQ KNOWLEDGE BASE */}
      <section id="faq" data-aeo-faq="true" className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              {t.sections.faqKicker}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {t.sections.faqTitle}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">{t.sections.faqSub}</p>
          </div>

          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.id}
                className="group rounded-2xl border border-border bg-card p-5 shadow-2xs open:border-primary/50"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-foreground">
                  <span>{faq.question[locale]}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 border-t border-border/70 pt-3 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer[locale]}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD CONSULTATION & OFFICE LOCATION */}
      <section id="contact" className="border-t border-border bg-muted/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                {t.sections.contactKicker}
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {t.sections.contactTitle}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t.sections.contactSub}
              </p>

              <div className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-xs">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    {locale === "bn" ? "প্রধান কার্যালয় (চৌমুহনী)" : "Head Office (Chowmuhani)"}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {settings.contact.address[locale]}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 border-t border-border pt-4 sm:grid-cols-2">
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
                  <p className="font-semibold text-foreground">{settings.contact.hours[locale]}</p>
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

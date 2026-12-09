import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  FileText,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { SERVICES_DATA, type ServiceItem, type SiteSettings } from "@/data/siteData";
import { fetchServiceBySlug, fetchSiteBootstrap } from "@/lib/api";
import { i18nConfig, isValidLocale, type Locale } from "@/lib/i18n";
import {
  buildPageAlternates,
  buildSeoKeywords,
  formatSeoDescription,
  formatSeoTitle,
  getSiteUrl,
} from "@/lib/seo";
import { BreadcrumbNav } from "@/components/ui/BreadcrumbNav";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { LeadConsultationForm } from "@/components/sections/LeadConsultationForm";

function buildServiceDirectQas(
  service: ServiceItem,
  settings: SiteSettings,
  docs: string[],
  locale: Locale
): Array<{ question: string; answer: string }> {
  const timeline = service.estimatedTimeline[locale];
  const rateNote = service.startingRate?.[locale];
  const deliverablesList = service.deliverables[locale].slice(0, 4).join(", ");
  const docsList = docs.join(", ");

  if (locale === "bn") {
    return [
      {
        question: `চৌমুহনী ও নোয়াখালীতে “${service.title.bn}” সেবার খরচ ও ফি কীভাবে নির্ধারণ করা হয়?`,
        answer: rateNote
          ? `হোম আর্ট আর্কিটেক্টস্-এ এই সেবার ফি কাঠামো হলো: ${rateNote}। জমির অবস্থান, ভবনের তলা ও মোট বর্গফুটের ওপর ভিত্তি করে ইঞ্জিঃ রেজাউল হক (IDEB #${settings.founder.idebNo}) লিখিত কোটেশন প্রদান করেন। তাৎক্ষণিক জানতে কল করুন +880 1622-017355 অথবা WhatsApp +880 1835-172277।`
          : `এই সেবার ফি জমির অবস্থান (চৌমুহনী, মাইজদী, ফেনী বা লক্ষ্মীপুর), কাজের পরিধি ও ভবনের তলার সংখ্যার ওপর নির্ভর করে নির্ধারিত হয়। হোম আর্ট আর্কিটেক্টস্-এ ২ডি প্ল্যান ও পৌর অনুমোদন প্যাকেজ প্রতি বর্গফুট ১২–১৮ টাকা এবং পূর্ণাঙ্গ ৩ডি + BNBC স্ট্রাকচারাল প্যাকেজ ২৫–৩৫ টাকা; সাইট টেস্ট বা বিশেষায়িত কাজের সঠিক কোটেশনের জন্য +880 1622-017355 নম্বরে যোগাযোগ করুন।`,
      },
      {
        question: `“${service.title.bn}” সম্পন্ন হতে কত দিন সময় লাগে এবং কী কী ডেলিভারেবল পাওয়া যায়?`,
        answer: `সাধারণত ${timeline} সময়ের মধ্যে কাজটি সম্পন্ন ও হস্তান্তর করা হয়। এর আওতায় আপনি পাবেন: ${deliverablesList} — যা প্রিন্টেড বুকলেট এবং ডিজিটাল PDF/AutoCAD ফরম্যাটে প্রদান করা হয়।`,
      },
      {
        question: `এই সেবা শুরু করতে কী কী কাগজপত্র প্রয়োজন হয়?`,
        answer: `কাজ শুরু করার জন্য সাধারণত প্রয়োজন হয়: ${docsList}। আপনার কাছে ডিজিটাল সার্ভে ম্যাপ বা সয়েল রিপোর্ট না থাকলে আমাদের চৌমুহনী অফিসের প্রকৌশল টিম সরাসরি সরেজমিনে গিয়ে তা প্রস্তুত করে দেয়।`,
      },
    ];
  }

  return [
    {
      question: `How is the fee calculated for ${service.title.en} in Chowmuhani and Noakhali?`,
      answer: rateNote
        ? `At Home Art Architects, the fee structure for ${service.title.en} is ${rateNote}. Exact quotation is confirmed after reviewing your plot location, floor count, and scope with Engr. Rezaul Hoque (IDEB #${settings.founder.idebNo}). Call +880 1622-017355 or WhatsApp +880 1835-172277 for a written quote.`
        : `Fees for ${service.title.en} depend on site location (Chowmuhani, Maijdee, Feni, Lakshmipur, or Cumilla), technical scope, and building storeys. Standard 2D approval plans start at BDT 12–18/sq.ft and complete 3D + BNBC structural suites are BDT 25–35/sq.ft, while field testing and specialized works are quoted after plot review (+880 1622-017355).`,
    },
    {
      question: `How long does ${service.title.en} take and what deliverables are included?`,
      answer: `Typical turnaround time is ${timeline}. Deliverables include ${deliverablesList}, provided both as a bound printed engineering booklet from our Chowmuhani office and digital PDF/CAD files for local or NRB landowners.`,
    },
    {
      question: `What documents are required to start ${service.title.en}?`,
      answer: `To get started, bring or WhatsApp: ${docsList}. If you do not yet have a digital Total Station survey map or geotechnical soil report, our Chowmuhani field team conducts on-site measurements directly.`,
    },
  ];
}

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of i18nConfig.locales) {
    for (const srv of SERVICES_DATA) {
      params.push({ locale, slug: srv.slug });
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
  const service = await fetchServiceBySlug(slug);
  const baseUrl = getSiteUrl();

  if (!service) return { title: "Service Not Found" };

  const focus =
    service.category === "testing"
      ? "soil"
      : service.category === "approval"
        ? "approval"
        : "services";

  const titleObj = formatSeoTitle(
    locale === "bn"
      ? `${service.title.bn} — চৌমুহনী, নোয়াখালী`
      : `${service.title.en} in Chowmuhani, Noakhali`,
    locale
  );
  const description = formatSeoDescription(service.fullDescription[locale], locale);

  return {
    title: titleObj,
    description,
    keywords: buildSeoKeywords({
      locale,
      focus,
      extra: [service.title.en, service.title.bn, `${service.title.en} Noakhali`, `${service.title.en} Chowmuhani`],
    }),
    alternates: buildPageAlternates(locale, `/services/${service.slug}`),
    openGraph: {
      title: titleObj.absolute,
      description,
      url: `${baseUrl}/${locale}/services/${service.slug}`,
      images: service.image ? [{ url: `${baseUrl}${service.image}` }] : undefined,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const service = await fetchServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const { settings, services } = await fetchSiteBootstrap();
  const baseUrl = getSiteUrl();

  const defaultSteps =
    locale === "bn"
      ? [
          "১. সাইট ভিজিট ও জমির মাপ/কাগজপত্র যাচাই",
          "২. ক্লায়েন্ট ব্রিফিং ও কনসেপ্ট লেআউট প্রস্তুতি",
          "৩. BNBC-২০২০ কোড অনুযায়ী ইঞ্জিনিয়ারিং অ্যানালাইসিস ও ক্যাড ড্রাফটিং",
          "৪. চূড়ান্ত প্রিন্টেড ড্রয়িং বুকলেট, পিডিএফ ও অন-সাইট বুঝিয়ে দেওয়া",
        ]
      : [
          "1. Site inspection, plot boundary & document verification",
          "2. Client requirement briefing & preliminary concept layout",
          "3. BNBC-2020 engineering analysis, simulation & CAD detailing",
          "4. Final printed blueprint booklet, digital CAD/PDF handover & site briefing",
        ];

  const defaultDocs =
    locale === "bn"
      ? ["জমির দলিল বা পর্চার কপি", "ডিজিটাল সার্ভে ম্যাপ (না থাকলে আমরা করে দেই)", "মালিকের এনআইডি (NID) কপি"]
      : ["Land Deed / Khatiyan Copy", "Digital Survey Map (or we survey on-site)", "Landowner NID Copy"];

  const steps = service.processSteps?.[locale]?.length ? service.processSteps[locale] : defaultSteps;
  const docs = service.requiredDocs?.[locale]?.length ? service.requiredDocs[locale] : defaultDocs;
  const directQas = buildServiceDirectQas(service, settings, docs, locale);
  const pageUrl = `${baseUrl}/${locale}/services/${service.slug}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.title[locale],
        description: service.fullDescription[locale],
        url: pageUrl,
        image: service.image ? `${baseUrl}${service.image}` : undefined,
        provider: {
          "@type": "LocalBusiness",
          "@id": `${baseUrl}/#organization`,
          name: "Home Art Architects",
          telephone: "+880 1622-017355",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Paura Bipani Bitan, 3rd Floor, D.B. Road, Chowmuhani",
            addressLocality: "Begumganj",
            addressRegion: "Noakhali",
            postalCode: "3821",
            addressCountry: "BD",
          },
        },
        areaServed: settings.serviceAreas.en,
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
            name: locale === "bn" ? "সেবাসমূহ" : "Services",
            item: `${baseUrl}/${locale}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title[locale],
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: directQas.map((qa) => ({
          "@type": "Question",
          name: qa.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: qa.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="border-b border-border bg-blueprint py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <BreadcrumbNav
            items={[
              { label: locale === "bn" ? "হোম" : "Home", href: `/${locale}` },
              { label: locale === "bn" ? "সেবাসমূহ" : "Services", href: `/${locale}/services` },
              { label: service.title[locale] },
            ]}
          />
          <Link
            href={`/${locale}/services`}
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{locale === "bn" ? "সকল ১৪টি সেবায় ফিরে যান" : "Back to All 14 Services"}</span>
          </Link>

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2.5 rounded-2xl bg-primary/10 px-4 py-2 text-primary">
                <ServiceIcon name={service.icon} className="h-6 w-6" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  {locale === "bn" ? "বিশেষায়িত প্রকৌশল সেবা" : "Specialized Engineering Discipline"}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                {service.title[locale]}
              </h1>
              <p data-aeo-summary="true" className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {service.fullDescription[locale]}
              </p>
            </div>

            <div className="shrink-0 space-y-2.5 rounded-3xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" />
                <span>
                  {locale === "bn" ? "সময়কাল: " : "Timeline: "}
                  <strong className="text-foreground">{service.estimatedTimeline[locale]}</strong>
                </span>
              </div>
              {service.startingRate?.[locale] && (
                <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>
                    {locale === "bn" ? "ফি কাঠামো: " : "Fee Model: "}
                    <strong className="text-foreground">{service.startingRate[locale]}</strong>
                  </span>
                </div>
              )}
              <a
                href={`https://wa.me/${settings.contact.whatsappDigits}?text=${encodeURIComponent(
                  `${service.title[locale]} সম্পর্কে বিস্তারিত জানতে চাই।`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{locale === "bn" ? "হোয়াটসঅ্যাপে তাৎক্ষণিক কথা বলুন" : "Discuss on WhatsApp"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6">
          {/* Authentic Field / Blueprint Photo Banner */}
          {service.image && (
            <div className="relative aspect-21/9 min-h-[240px] w-full overflow-hidden rounded-3xl border border-border bg-muted shadow-md">
              <Image
                src={service.image}
                alt={`${service.title[locale]} — Home Art Architects`}
                fill
                priority
                fetchPriority="high"
                decoding="sync"
                sizes="(max-width: 640px) 94vw, (max-width: 1200px) 95vw, 1150px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-2 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    {locale === "bn"
                      ? "হোম আর্ট আর্কিটেক্টস্ — বাস্তব প্রজেক্ট ও অফিস কার্যক্রম"
                      : "Home Art Architects — Authentic Field & Blueprint Execution"}
                  </p>
                  <p className="text-base font-extrabold sm:text-lg">{service.title[locale]}</p>
                </div>
                <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold backdrop-blur-md">
                  IDEB Certified #57239
                </span>
              </div>
            </div>
          )}

          {/* Deliverables, Workflow Steps & Required Docs */}
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Deliverables */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-2xs sm:p-7">
              <div className="mb-4 flex items-center gap-2.5 text-primary">
                <ClipboardCheck className="h-6 w-6" />
                <h2 className="text-lg font-extrabold text-foreground">
                  {locale === "bn" ? "আপনি যা যা পাবেন (Deliverables)" : "What You Receive"}
                </h2>
              </div>
              <ul className="space-y-3">
                {service.deliverables[locale].map((d, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-Step Workflow */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-2xs sm:p-7">
              <div className="mb-4 flex items-center gap-2.5 text-accent">
                <ShieldCheck className="h-6 w-6" />
                <h2 className="text-lg font-extrabold text-foreground">
                  {locale === "bn" ? "কাজের ধাপসমূহ (Workflow)" : "Execution Workflow"}
                </h2>
              </div>
              <ol className="space-y-3">
                {steps.map((st, i) => (
                  <li
                    key={i}
                    className="rounded-xl border border-border/70 bg-background px-3.5 py-2.5 text-sm font-medium text-foreground"
                  >
                    {st}
                  </li>
                ))}
              </ol>
            </div>

            {/* Required Documents */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-2xs sm:p-7">
              <div className="mb-4 flex items-center gap-2.5 text-primary">
                <FileText className="h-6 w-6" />
                <h2 className="text-lg font-extrabold text-foreground">
                  {locale === "bn" ? "প্রয়োজনীয় কাগজপত্র" : "Required Documents"}
                </h2>
              </div>
              <ul className="space-y-3">
                {docs.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span className="text-foreground">{doc}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl bg-muted p-3 text-xs leading-relaxed text-muted-foreground">
                {locale === "bn"
                  ? "নোট: কোনো কাগজপত্র বা সার্ভে ম্যাপ না থাকলেও চিন্তার কারণ নেই—আমাদের চৌমুহনী অফিস টিম সরেজমিনে গিয়ে প্রস্তুত করে দেয়।"
                  : "Note: Missing a survey map or soil log? Our Chowmuhani field engineering crew handles on-site data collection directly."}
              </p>
            </div>
          </div>

          {/* Direct AI & Client Q&A Section */}
          <div data-aeo-faq="true" className="rounded-3xl border border-border bg-card p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2.5">
              <HelpCircle className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
                {locale === "bn"
                  ? `“${service.title.bn}” বিষয়ে সচরাচর জিজ্ঞাসিত প্রশ্ন ও উত্তর`
                  : `Common Questions About ${service.title.en}`}
              </h2>
            </div>
            <div className="space-y-3">
              {directQas.map((qa, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="group rounded-2xl border border-border bg-background p-4 open:border-primary/40 sm:p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-foreground sm:text-[15px]">
                    <span>{qa.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 border-t border-border/70 pt-3 text-sm leading-relaxed text-muted-foreground">
                    {qa.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Direct Booking Form for this Service */}
          <div className="grid gap-8 rounded-3xl border border-border bg-muted/40 p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                {locale === "bn" ? "সরাসরি প্রকৌশলী পরামর্শ" : "Direct Engineering Quote"}
              </p>
              <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
                {locale === "bn"
                  ? `“${service.title.bn}” সেবার জন্য ফ্রি পরামর্শ নিন`
                  : `Book a Consultation for ${service.title.en}`}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {locale === "bn"
                  ? "আপনার জমির অবস্থান ও আনুমানিক মাপ লিখে পাঠান। ইঞ্জিঃ রেজাউল হক (IDEB #57239) অথবা সিনিয়র প্রকৌশলী আপনার সাথে ফোনে বা হোয়াটসঅ্যাপে বিস্তারিত কথা বলবেন।"
                  : "Share your plot location and dimensions. Engr. Rezaul Hoque (IDEB #57239) or our senior engineer will review your scope and call you back."}
              </p>
            </div>
            <div className="lg:col-span-7">
              <LeadConsultationForm
                locale={locale}
                services={services}
                defaultService={service.title[locale]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

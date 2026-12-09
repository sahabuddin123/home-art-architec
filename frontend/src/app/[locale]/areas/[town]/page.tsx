import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  HelpCircle,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { LeadConsultationForm } from "@/components/sections/LeadConsultationForm";
import { BreadcrumbNav } from "@/components/ui/BreadcrumbNav";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import {
  getProjectsForTown,
  getServiceAreaBySlug,
  SERVICE_AREAS_DATA,
} from "@/data/serviceAreasData";
import { fetchSiteBootstrap } from "@/lib/api";
import { i18nConfig, isValidLocale, type Locale } from "@/lib/i18n";
import {
  buildPageAlternates,
  buildSeoKeywords,
  formatSeoDescription,
  formatSeoTitle,
  getSiteUrl,
} from "@/lib/seo";

export function generateStaticParams() {
  const params: Array<{ locale: string; town: string }> = [];
  for (const locale of i18nConfig.locales) {
    for (const area of SERVICE_AREAS_DATA) {
      params.push({ locale, town: area.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; town: string }>;
}): Promise<Metadata> {
  const { locale: raw, town } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const area = getServiceAreaBySlug(town);
  const baseUrl = getSiteUrl();

  if (!area) {
    return { title: "Area Not Found" };
  }

  const titleObj = formatSeoTitle(
    locale === "bn"
      ? `${area.name.bn} বিল্ডিং ডিজাইন, সয়েল টেস্ট ও ইঞ্জিনিয়ার`
      : `Civil Engineer & Building Design in ${area.name.en}`,
    locale
  );
  const description = formatSeoDescription(area.summary[locale], locale);

  return {
    title: titleObj,
    description,
    keywords: buildSeoKeywords({
      locale,
      focus: "services",
      extra: [
        `${area.name.en} engineer`,
        `civil engineer in ${area.name.en}`,
        `architect in ${area.name.en}`,
        `building design in ${area.name.en}`,
        `soil test in ${area.name.en}`,
        `${area.name.bn} ইঞ্জিনিয়ার`,
        `${area.name.bn} বিল্ডিং ডিজাইন`,
        ...area.alternateSpellings.map((s) => `${s} engineer`),
      ],
    }),
    alternates: buildPageAlternates(locale, `/areas/${area.slug}`),
    openGraph: {
      title: titleObj.absolute,
      description,
      url: `${baseUrl}/${locale}/areas/${area.slug}`,
      images: [{ url: `${baseUrl}/images/projects/proj-duplex-1.jpg` }],
    },
  };
}

export default async function ServiceAreaDetailPage({
  params,
}: {
  params: Promise<{ locale: string; town: string }>;
}) {
  const { locale: raw, town } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const area = getServiceAreaBySlug(town);

  if (!area) {
    notFound();
  }

  const { settings, services, projects } = await fetchSiteBootstrap();
  const baseUrl = getSiteUrl();
  const pageUrl = `${baseUrl}/${locale}/areas/${area.slug}`;
  const { directMatches, showcaseProjects } = getProjectsForTown(area, projects);

  const areaQas =
    locale === "bn"
      ? [
          {
            question: `${area.name.bn} এলাকায় বাড়ি নির্মাণের ডিজাইন ও সয়েল টেস্ট কীভাবে করাবো?`,
            answer: `হোম আর্ট আর্কিটেক্টস্-এর চৌমুহনী প্রধান কার্যালয় (পৌর বিপনী বিতান, ৩য় তলা, ডি.বি রোড) থেকে আমাদের সার্ভে ও সয়েল টেস্ট টিম সরাসরি ${area.name.bn} এলাকায় আপনার জমিতে গিয়ে ডিজিটাল ল্যান্ড সার্ভে ও SPT বোরহোল সয়েল টেস্ট সম্পন্ন করে। এরপর ইঞ্জিঃ রেজাউল হকের (IDEB #57239) তত্ত্বাবধানে ২ডি প্ল্যান, ৪কে ৩ডি ভিউ ও BNBC স্ট্রাকচারাল ড্রয়িং বুকলেট প্রস্তুত করা হয়।`,
          },
          {
            question: `${area.approvalAuthority.bn}-এর প্ল্যান অনুমোদন ও ব্যাংক লোন এস্টিমেট কি আপনারা প্রস্তুত করেন?`,
            answer: `হ্যাঁ। ${area.approvalAuthority.bn}-এর নির্ধারিত সেটব্যাক ও বিল্ডিং কোড মেনে অনুমোদন ড্রয়িং শিট এবং ব্যাংক হোম লোনের (BHBFC ও সকল তফসিলি ব্যাংক) জন্য বিস্তারিত BOQ ভ্যালুয়েশন এস্টিমেট IDEB নিবন্ধিত প্রকৌশলীর (#57239) সিল ও স্বাক্ষরসহ প্রস্তুত করে দেওয়া হয়।`,
          },
          {
            question: `${area.name.bn}-এ বিল্ডিং ডিজাইন ফি প্রতি বর্গফুট কত?`,
            answer: `আমাদের ২ডি ফ্লোর প্ল্যান ও পৌরসভা/উপজেলা অনুমোদন প্যাকেজ প্রতি বর্গফুট ১২–১৮ টাকা এবং পূর্ণাঙ্গ আর্কিটেকচারাল, BNBC স্ট্রাকচারাল, ৪কে ৩ডি ভিউ, MEP ও BOQ বুকলেট প্যাকেজ প্রতি বর্গফুট ২৫–৩৫ টাকা। কল করুন: +880 1622-017355 অথবা WhatsApp: +880 1835-172277।`,
          },
        ]
      : [
          {
            question: `Who provides building design, structural engineering, and soil testing in ${area.name.en}?`,
            answer: `Home Art Architects, led by Engr. Rezaul Hoque (B.Eng Civil, D.Arch, IDEB #57239) from Paura Bipani Bitan (3rd Floor, D.B. Road, Chowmuhani), mobilizes Total Station survey crews, SPT soil testing rigs, and site supervision engineers directly to plots across ${area.name.en}.`,
          },
          {
            question: `Do you prepare building plan approval drawings for ${area.approvalAuthority.en}?`,
            answer: `Yes. We prepare complete authority-compliant permit submission sheets for ${area.approvalAuthority.en} including mandatory road setbacks, FAR/MGC calculations, structural safety sign-offs (IDEB #57239), and bank home loan BOQ estimates.`,
          },
          {
            question: `What are your per-sq.ft building design fees for landowners in ${area.name.en}?`,
            answer: `Our 2D Floor Plan & Municipal/Upazila Approval package is BDT 12–18 per sq.ft, and our Complete Architectural + BNBC Structural + 4K 3D + MEP + BOQ Suite is BDT 25–35 per sq.ft. Call +880 1622-017355 or WhatsApp +880 1835-172277 for local or remote NRB consultation.`,
          },
        ];

  const areaSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#local-service`,
        name: area.headline[locale],
        description: area.summary[locale],
        url: pageUrl,
        areaServed: {
          "@type": "City",
          name: area.name.en,
          alternateName: [area.name.bn, ...area.alternateSpellings],
        },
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
            name: locale === "bn" ? "সেবা অঞ্চল" : "Service Areas",
            item: `${baseUrl}/${locale}/areas`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: area.name[locale],
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: areaQas.map((qa) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(areaSchema) }}
      />

      <section className="border-b border-border bg-blueprint py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <BreadcrumbNav
            items={[
              { label: locale === "bn" ? "হোম" : "Home", href: `/${locale}` },
              { label: locale === "bn" ? "সেবা অঞ্চল" : "Service Areas", href: `/${locale}/areas` },
              { label: area.name[locale] },
            ]}
          />

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-xl bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary">
                <MapPin className="size-4" />
                <span>
                  {area.name[locale]} • {area.district[locale]}
                </span>
              </div>

              <h1 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {area.headline[locale]}
              </h1>

              <p
                data-aeo-summary="true"
                className="text-pretty text-base leading-relaxed text-muted-foreground"
              >
                {area.summary[locale]}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`https://wa.me/${settings.contact.whatsappDigits}?text=${encodeURIComponent(
                    `${area.name[locale]} এলাকায় আমার জমির বিল্ডিং ডিজাইন/সয়েল টেস্ট বিষয়ে পরামর্শ চাই।`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white hover:bg-emerald-500 sm:text-sm"
                >
                  <MessageCircle className="size-4" />
                  <span>
                    {locale === "bn"
                      ? "হোয়াটসঅ্যাপে ইঞ্জিনিয়ারের সাথে কথা বলুন"
                      : "WhatsApp Senior Engineer"}
                  </span>
                </a>
                <a
                  href="tel:+8801622017355"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-xs font-bold text-foreground hover:border-primary sm:text-sm"
                >
                  <PhoneCall className="size-4 text-primary" />
                  <span>+880 1622-017355</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-border bg-card p-5 lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-bold text-primary">
                <ShieldCheck className="size-4" />
                <span>
                  {locale === "bn"
                    ? "প্রধান প্রকৌশলী ও অনুমোদন কর্তৃপক্ষ"
                    : "Lead Engineer & Local Authority"}
                </span>
              </div>
              <p className="text-sm font-bold text-foreground">
                {settings.founder.name[locale]} (IDEB #{settings.founder.idebNo})
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {locale === "bn"
                  ? "পৌর বিপনী বিতান (৩য় তলা), ডি.বি রোড, চৌমুহনী, বেগমগঞ্জ, নোয়াখালী-৩৮২১"
                  : "Paura Bipani Bitan, 3rd Floor, D.B. Road, Chowmuhani, Begumganj, Noakhali-3821"}
              </p>
              <div className="border-t border-border pt-3 text-xs">
                <span className="font-semibold text-foreground">
                  {locale === "bn" ? "প্ল্যান অনুমোদন: " : "Permit Authority: "}
                </span>
                <span className="text-muted-foreground">{area.approvalAuthority[locale]}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6">
          {/* Local Soil, Structural & Approval Engineering Guidance */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Building2 className="size-5" />
                <h2 className="text-lg font-bold text-foreground">
                  {locale === "bn"
                    ? `${area.name.bn}-এর মাটি ও ফাউন্ডেশন প্রকৌশল`
                    : `Soil & BNBC Structural Engineering in ${area.name.en}`}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {area.soilAndStructuralContext[locale]}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-3 flex items-center gap-2 text-accent">
                <FileCheck2 className="size-5" />
                <h2 className="text-lg font-bold text-foreground">
                  {locale === "bn"
                    ? `${area.approvalAuthority.bn} প্ল্যান অনুমোদন`
                    : `${area.approvalAuthority.en} Permits & Bank BOQ`}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {area.approvalGuidance[locale]}
              </p>
            </div>
          </div>

          {/* Local & Regional Project Case Studies */}
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {directMatches.length > 0
                    ? locale === "bn"
                      ? `${area.name.bn} ও সংলগ্ন এলাকার বাস্তব প্রজেক্ট`
                      : `Completed & Ongoing Projects in ${area.name.en}`
                    : locale === "bn"
                      ? "বৃহত্তর নোয়াখালী ও সংলগ্ন অঞ্চলের বাস্তব প্রজেক্ট"
                      : "Featured Regional Engineering Case Studies"}
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-foreground">
                  {locale === "bn"
                    ? `${area.name.bn} অঞ্চলের ভবন মালিকদের জন্য আমাদের কাজের উদাহরণ`
                    : `Real Architectural & Field Engineering Examples`}
                </h2>
              </div>
              <Link
                href={`/${locale}/projects`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline sm:text-sm"
              >
                <span>{locale === "bn" ? "সব প্রজেক্ট দেখুন" : "View Full Portfolio"}</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {showcaseProjects.map((prj) => (
                <Link
                  key={prj.slug}
                  href={`/${locale}/projects/${prj.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/50"
                >
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                    <Image
                      src={prj.image}
                      alt={`${prj.title[locale]} — ${prj.location[locale]}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-xs font-semibold text-primary">
                        {prj.categoryLabel[locale]} • {prj.floors[locale]}
                      </span>
                      <h3 className="mt-1.5 text-base font-bold leading-snug text-foreground group-hover:text-primary">
                        {prj.title[locale]}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {prj.summary[locale]}
                      </p>
                    </div>
                    <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <MapPin className="size-3.5 text-accent" />
                      <span>{prj.location[locale]}</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* All 14 Services Available in This Town */}
          <div>
            <h2 className="mb-5 text-2xl font-extrabold text-foreground">
              {locale === "bn"
                ? `${area.name.bn}-এ উপলব্ধ আমাদের ১৪টি স্থাপত্য ও প্রকৌশল সেবা`
                : `All 14 Engineering & Architectural Services Available in ${area.name.en}`}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/${locale}/services/${srv.slug}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <ServiceIcon name={srv.icon} className="size-4" />
                    </div>
                    <span className="text-sm font-semibold text-foreground">{srv.title[locale]}</span>
                  </div>
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                </Link>
              ))}
            </div>
          </div>

          {/* Direct Local Q&A */}
          <div data-aeo-faq="true" className="rounded-3xl border border-border bg-card p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2.5">
              <HelpCircle className="size-5 text-primary" />
              <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
                {locale === "bn"
                  ? `${area.name.bn}-এর ভবন মালিকদের সচরাচর জিজ্ঞাসিত প্রশ্ন`
                  : `Frequently Asked Questions — Building in ${area.name.en}`}
              </h2>
            </div>
            <div className="space-y-3">
              {areaQas.map((qa, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="group rounded-2xl border border-border bg-background p-4 open:border-primary/40 sm:p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-foreground sm:text-[15px]">
                    <span>{qa.question}</span>
                    <ChevronDown
                      className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-180"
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

          {/* Other Towns Nearby */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              {locale === "bn" ? "অন্যান্য সেবা অঞ্চলসমূহ" : "Other Service Areas Nearby"}
            </h3>
            <div className="flex flex-wrap gap-2">
              {SERVICE_AREAS_DATA.filter((a) => a.slug !== area.slug).map((other) => (
                <Link
                  key={other.slug}
                  href={`/${locale}/areas/${other.slug}`}
                  className="rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {other.name[locale]}
                </Link>
              ))}
            </div>
          </div>

          {/* Consultation Form */}
          <div className="grid gap-8 rounded-3xl border border-border bg-muted/40 p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                {locale === "bn" ? `${area.name.bn} সাইট ভিজিট ও কোটেশন` : `${area.name.en} Consultation`}
              </p>
              <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
                {locale === "bn"
                  ? `${area.name.bn}-এ আপনার জমির জন্য প্রকৌশলীর পরামর্শ নিন`
                  : `Discuss Your Plot in ${area.name.en} with Engr. Rezaul Hoque`}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {locale === "bn"
                  ? "আপনার জমির অবস্থান, আনুমানিক শতক/কাঠা ও কত তলা ভবন করতে চান তা লিখে পাঠান। আমাদের প্রকৌশল টিম দ্রুত যোগাযোগ করবে।"
                  : "Share your plot location, land area (Decimal/Katha/Sq.Ft), and desired storeys for a transparent engineering roadmap."}
              </p>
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

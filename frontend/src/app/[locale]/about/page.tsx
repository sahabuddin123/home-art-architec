import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Building2, CheckCircle2, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { OfficeAndHandoverShowcase } from "@/components/sections/OfficeAndHandoverShowcase";
import { UI_DICTIONARY } from "@/data/siteData";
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
      ? "ইঞ্জিঃ রেজাউল হক (IDEB #57239) — সিভিল ইঞ্জিনিয়ার ও আর্কিটেক্ট, চৌমুহনী"
      : "Engr. Rezaul Hoque (IDEB #57239) — Civil Engineer & Architect in Chowmuhani, Noakhali";

  const description =
    locale === "bn"
      ? "চৌমুহনী পৌর বিপনী বিতানের ৩য় তলায় অবস্থিত হোম আর্ট আর্কিটেক্টস্ এবং ব্যবস্থাপনা পরিচালক ইঞ্জিঃ রেজাউল হকের প্রকৌশল পরিচিতি।"
      : "Learn about Home Art Architects in Chowmuhani, Noakhali and Managing Director Engr. Rezaul Hoque (B.Eng Civil, D.Arch, IDEB #57239).";

  return {
    title,
    description,
    keywords: buildSeoKeywords({ locale, focus: "about" }),
    alternates: {
      canonical: `${baseUrl}/${locale}/about`,
      languages: {
        "bn-BD": `${baseUrl}/bn/about`,
        "en-US": `${baseUrl}/en/about`,
      },
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const { settings, services, uiContent } = await fetchSiteBootstrap();
  const t = UI_DICTIONARY[locale];

  const jsonLd = buildUnifiedJsonLd({
    locale,
    settings,
    services,
    pagePath: "/about",
    pageTitle: t.nav.about,
    breadcrumbs: [
      { name: t.nav.home, path: `/${locale}` },
      { name: t.nav.about, path: `/${locale}/about` },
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
            &ldquo;{settings.motto.en}&rdquo;
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {settings.brandName[locale]} — {settings.subBrand[locale]}
          </h1>
          <p data-aeo-summary="true" className="mt-4 text-base text-muted-foreground sm:text-lg">
            {settings.heroTagline[locale]}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6">
          {/* Founder Profile */}
          <div className="grid items-center gap-10 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative mx-auto aspect-4/5 max-w-xs overflow-hidden rounded-3xl border-2 border-primary/25 shadow-md">
                <Image
                  src={settings.founder.image}
                  alt={settings.founder.name.en}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
                <Award className="h-4 w-4" />
                <span>IDEB Registration No: {settings.founder.idebNo}</span>
              </div>
              <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
                {settings.founder.name[locale]}
              </h2>
              <p className="text-sm font-semibold text-accent">
                {settings.founder.role[locale]} • {settings.founder.qualifications[locale]}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {settings.founder.experienceNote[locale]}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={settings.contact.facebookPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-bold text-foreground hover:border-primary"
                >
                  <span>Official Facebook Page</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={settings.founder.facebookProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-bold text-foreground hover:border-accent"
                >
                  <span>Engr. Rezaul Hoque Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Official Visiting Card & Field Supervision Proof */}
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2.5">
                <ShieldCheck className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold text-foreground">
                  {locale === "bn" ? "কেন আমাদের ওপর আস্থা রাখবেন?" : "Why Landowners & Developers Trust Us"}
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-foreground">
                {[
                  locale === "bn"
                    ? "কাগজে-কলমে সীমাবদ্ধ নয়—সরাসরি নির্মাণ সাইটে উপস্থিত থেকে রড বাইন্ডিং ও ঢালাই সুপারভিশন।"
                    : "Hands-on site engineering: we inspect rebar binding, clear cover, and slab casting directly on site.",
                  locale === "bn"
                    ? "সয়েল টেস্ট থেকে শুরু করে স্ট্রাকচারাল ড্রয়িং, ৩ডি ভিউ এবং ব্যাংক লোন এস্টিমেট এক অফিসেই।"
                    : "Single-point accountability from SPT soil testing and 3D renders to municipal/CDA approval & bank estimates.",
                  locale === "bn"
                    ? "নোয়াখালী, ফেনী, লক্ষ্মীপুর, কুমিল্লা, চাঁদপুর ও চট্টগ্রামের স্থানীয় মাটির বৈশিষ্ট্য ও পৌর বিধিমালার বাস্তব অভিজ্ঞতা।"
                    : "Deep familiarity with Greater Noakhali & Chattogram coastal soil mechanics and local Paurashava regulations.",
                  locale === "bn"
                    ? "প্রবাসী বাংলাদেশিদের (NRB) জন্য শতভাগ স্বচ্ছ ডিজিটাল আপডেট ও বাজেট নিয়ন্ত্রণ।"
                    : "Dedicated transparent workflow and WhatsApp video inspection updates for NRB homeowners abroad.",
                ].map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl bg-muted p-4 text-xs text-muted-foreground">
                <p className="flex items-center gap-1.5 font-bold text-foreground">
                  <MapPin className="h-4 w-4 text-accent" />
                  {settings.contact.landmark[locale]}
                </p>
                <p className="mt-1">{settings.contact.address[locale]}</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
              <div className="relative aspect-4/3 w-full bg-muted">
                <Image
                  src="/images/projects/slab-rebar-mesh-wide.jpg"
                  alt="Home Art Architects On-Site Engineering Team Supervising 36,000 Sq.Ft Commercial Slab"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                  <Building2 className="h-4 w-4" />
                  <span>{locale === "bn" ? "অন-সাইট ইঞ্জিনিয়ারিং টিম" : "Active Field Supervision"}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {locale === "bn"
                    ? "৩৬,০০০ বর্গফুট সুপার মার্কেটের রড বাইন্ডিং ও স্ল্যাব প্লেসমেন্ট সুপারভিশনে হোম আর্ট আর্কিটেক্টস্ প্রকৌশলী ও নির্মাণ টিম।"
                    : "Home Art Architects engineering team conducting structural rebar placement inspection on a 36,000 sq.ft commercial super market slab."}
                </p>
                <Link
                  href={`/${locale}/contact`}
                  className="mt-4 inline-block text-sm font-bold text-primary hover:text-accent"
                >
                  {locale === "bn" ? "আপনার প্রজেক্ট নিয়ে কথা বলুন →" : "Schedule a Site Consultation →"}
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
              <div className="relative aspect-4/3 w-full bg-muted">
                <Image
                  src="/images/brand/visiting-card.jpg"
                  alt="Home Art Architects Official Business & Engineering Credentials Card"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-contain p-2"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <Award className="h-4 w-4" />
                  <span>{locale === "bn" ? "অফিসিয়াল ভিজিটিং কার্ড" : "Official Firm Credentials"}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {locale === "bn"
                    ? "ইঞ্জিঃ রেজাউল হক (B. Engineer Civil, D. Architects, IDEB NO: 57239) — পৌর বিপনী বিতান (৩য় তলা), চৌমুহনী, নোয়াখালী।"
                    : "Verified credentials of Engr. Rezaul Hoque (B.Eng Civil, D.Arch, IDEB #57239) at Paura Bipani Bitan, 3rd Floor, Chowmuhani."}
                </p>
              </div>
            </div>
          </div>

          {/* Office Interior & Authentic Client Blueprint Handover Gallery */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-10">
            <OfficeAndHandoverShowcase
              locale={locale}
              officeGallery={uiContent.officeGallery}
              handoverGallery={uiContent.handoverGallery}
              showAllByDefault
            />
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { BreadcrumbNav } from "@/components/ui/BreadcrumbNav";
import { SERVICE_AREAS_DATA } from "@/data/serviceAreasData";
import { fetchSiteBootstrap } from "@/lib/api";
import { isValidLocale, type Locale } from "@/lib/i18n";
import {
  buildPageAlternates,
  buildSeoKeywords,
  buildUnifiedJsonLd,
  formatSeoDescription,
} from "@/lib/seo";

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
        ? "নোয়াখালী, ফেনী, লক্ষ্মীপুর ও কুমিল্লায় সেবা অঞ্চল | হোম আর্ট"
        : "Service Areas Across Noakhali, Feni & Cumilla | Home Art",
  };

  const description = formatSeoDescription(
    locale === "bn"
      ? "চৌমুহনী, মাইজদী, বেগমগঞ্জ, সোনাইমুড়ী, চাটখিল, সেনবাগ, কোম্পানীগঞ্জ, ফেনী, লক্ষ্মীপুর ও কুমিল্লায় বিল্ডিং ডিজাইন, সয়েল টেস্ট ও প্ল্যান অনুমোদন সেবা।"
      : "Civil engineering, 3D house design, SPT soil testing & municipal plan approval across Chowmuhani, Maijdee, Begumganj, Sonaimuri, Chatkhil, Senbagh, Feni, Lakshmipur & Cumilla.",
    locale
  );

  return {
    title,
    description,
    keywords: buildSeoKeywords({ locale, focus: "services" }),
    alternates: buildPageAlternates(locale, "/areas"),
  };
}

export default async function ServiceAreasIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const { settings, services } = await fetchSiteBootstrap();

  const jsonLd = buildUnifiedJsonLd({
    locale,
    settings,
    services,
    pagePath: "/areas",
    pageTitle:
      locale === "bn"
        ? "বৃহত্তর নোয়াখালী, ফেনী, লক্ষ্মীপুর ও কুমিল্লায় সেবা অঞ্চল"
        : "Regional Engineering & Architectural Service Areas",
    breadcrumbs: [
      { name: locale === "bn" ? "হোম" : "Home", path: `/${locale}` },
      { name: locale === "bn" ? "সেবা অঞ্চল" : "Service Areas", path: `/${locale}/areas` },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-border bg-blueprint py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <BreadcrumbNav
            items={[
              { label: locale === "bn" ? "হোম" : "Home", href: `/${locale}` },
              { label: locale === "bn" ? "সেবা অঞ্চল" : "Service Areas" },
            ]}
          />
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              {locale === "bn"
                ? "আঞ্চলিক প্রকৌশল নেটওয়ার্ক • IDEB #57239"
                : "Regional Engineering Coverage • IDEB #57239"}
            </p>
            <h1 className="text-balance text-3xl font-extrabold text-foreground sm:text-4xl">
              {locale === "bn"
                ? "বৃহত্তর নোয়াখালী, ফেনী, লক্ষ্মীপুর ও কুমিল্লায় আমাদের সেবা অঞ্চল"
                : "Towns & Districts Served by Home Art Architects"}
            </h1>
            <p
              data-aeo-summary="true"
              className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              {locale === "bn"
                ? "চৌমুহনী পৌর বিপনী বিতান (৩য় তলা, ডি.বি রোড) প্রধান কার্যালয় থেকে ইঞ্জিঃ রেজাউল হকের নেতৃত্বে আমাদের সার্ভে, সয়েল টেস্ট ও সুপারভিশন টিম সরাসরি আপনার জমিতে পৌঁছে যায়।"
                : "Operating from our head office at Paura Bipani Bitan (3rd Floor, D.B. Road, Chowmuhani), Engr. Rezaul Hoque and our field crew mobilize directly to plots across 10+ major towns."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_AREAS_DATA.map((area) => (
              <Link
                key={area.slug}
                href={`/${locale}/areas/${area.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                      <MapPin className="size-3.5" />
                      {area.name[locale]}
                    </span>
                    <span className="text-[11px] font-medium text-muted-foreground">
                      {area.district[locale]}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                    {area.headline[locale]}
                  </h2>
                  <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                    {area.summary[locale]}
                  </p>
                  <div className="flex items-center gap-1.5 pt-1 text-[11.5px] font-medium text-foreground">
                    <Building2 className="size-3.5 shrink-0 text-accent" />
                    <span className="line-clamp-1">{area.approvalAuthority[locale]}</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5 text-xs font-bold text-primary">
                  <span>
                    {locale === "bn"
                      ? `${area.name.bn} পেজ ও প্রজেক্ট দেখুন`
                      : `Explore ${area.name.en} Services & Projects`}
                  </span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-muted/40 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-bold text-foreground">
                  {locale === "bn"
                    ? "প্রধান কার্যালয়: পৌর বিপনী বিতান (৩য় তলা), ডি.বি রোড, চৌমুহনী, বেগমগঞ্জ, নোয়াখালী-৩৮২১"
                    : "Head Office: Paura Bipani Bitan, 3rd Floor, D.B. Road, Chowmuhani, Begumganj, Noakhali-3821"}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {locale === "bn"
                    ? "সরাসরি কল: +880 1622-017355 • WhatsApp: +880 1835-172277 (প্রবাসী ও স্থানীয় কনসালটেশন)"
                    : "Direct Call: +880 1622-017355 • WhatsApp: +880 1835-172277 (Local & NRB Consultation)"}
                </p>
              </div>
            </div>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-5 py-3 text-xs font-bold text-white hover:bg-orange-700"
            >
              <CheckCircle2 className="size-4" />
              <span>{locale === "bn" ? "ফ্রি কনসালটেশন বুক করুন" : "Book Site Consultation"}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

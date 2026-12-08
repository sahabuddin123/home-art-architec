import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, Sparkles } from "lucide-react";
import { ENGINEERING_WORKFLOW } from "@/data/extendedData";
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
      ? "বিল্ডিং ডিজাইন ফি ও ড্রয়িং প্যাকেজ — চৌমুহনী, নোয়াখালী"
      : "Building Design Packages & Per-Sq.Ft Fees in Chowmuhani, Noakhali";

  const description =
    locale === "bn"
      ? "২ডি প্ল্যান ও পৌরসভা অনুমোদন থেকে শুরু করে পূর্ণাঙ্গ আর্কিটেকচারাল, BNBC স্ট্রাকচারাল, ৪কে ৩ডি ভিউ, MEP ও প্রবাসী সুপারভিশন প্যাকেজ।"
      : "Compare transparent per-sq.ft architectural, BNBC structural, 4K 3D visualization, municipal approval, and NRB turnkey supervision packages.";

  return {
    title,
    description,
    keywords: buildSeoKeywords({ locale, focus: "approval" }),
    alternates: {
      canonical: `${baseUrl}/${locale}/packages`,
      languages: {
        "bn-BD": `${baseUrl}/bn/packages`,
        "en-US": `${baseUrl}/en/packages`,
      },
    },
  };
}

export default async function PackagesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const { settings, services, packages, workflow } = await fetchSiteBootstrap();

  const jsonLd = buildUnifiedJsonLd({
    locale,
    settings,
    services,
    pagePath: "/packages",
    pageTitle: locale === "bn" ? "ডিজাইন প্যাকেজ ও ফি" : "Design Packages & Fees",
    breadcrumbs: [
      { name: locale === "bn" ? "হোম" : "Home", path: `/${locale}` },
      { name: locale === "bn" ? "ডিজাইন প্যাকেজ" : "Packages", path: `/${locale}/packages` },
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
            {locale === "bn" ? "স্বচ্ছ ডিজাইন ফি ও ডেলিভারেবল চার্ট" : "Transparent Engineering Packages"}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {locale === "bn"
              ? "আপনার বাজেট ও ভবনের ধরন অনুযায়ী সেরা ডিজাইন প্যাকেজ বেছে নিন"
              : "Architectural, Structural & Supervision Packages Built Around Your Plot"}
          </h1>
          <p data-aeo-summary="true" className="mt-4 text-base text-muted-foreground sm:text-lg">
            {locale === "bn"
              ? "কোনো লুকানো চার্জ নেই—প্রতিটি প্যাকেজে IDEB নিবন্ধিত প্রকৌশলীর (#57239) প্রত্যক্ষ যাচাইকৃত ড্রয়িং বুকলেট ও ডিজিটাল কপি অন্তর্ভুক্ত।"
              : "Zero hidden charges. Every blueprint booklet is reviewed and stamped under IDEB Registration #57239."}
          </p>
        </div>
      </section>

      {/* Packages Comparison Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.slug}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 shadow-sm transition-all ${
                  pkg.highlighted
                    ? "border-2 border-primary bg-card shadow-xl lg:-translate-y-2"
                    : "border-border bg-card"
                }`}
              >
                {pkg.badge[locale] && (
                  <div className="mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                        pkg.highlighted
                          ? "bg-accent text-white"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {pkg.badge[locale]}
                    </span>
                  </div>
                )}

                <div>
                  <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
                    {pkg.name[locale]}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {pkg.idealFor[locale]}
                  </p>

                  <div className="my-6 rounded-2xl border border-border bg-background p-4">
                    <p className="text-3xl font-extrabold text-primary">{pkg.rateLabel[locale]}</p>
                    <p className="mt-1 text-xs font-medium text-muted-foreground">{pkg.unit[locale]}</p>
                  </div>

                  <ul className="space-y-3">
                    {pkg.features[locale].map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/${locale}/contact?service=${encodeURIComponent(pkg.name[locale])}`}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all ${
                    pkg.highlighted
                      ? "bg-accent text-white shadow-md hover:bg-orange-700"
                      : "bg-primary text-white hover:bg-blue-800"
                  }`}
                >
                  <span>
                    {locale === "bn" ? "এই প্যাকেজটি বুক করুন" : "Select This Package"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          {/* Drawing Sheet Comparison Matrix */}
          <div className="mt-16 overflow-x-auto rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8">
            <h2 className="mb-6 text-xl font-extrabold text-foreground sm:text-2xl">
              {locale === "bn"
                ? "পূর্ণাঙ্গ ড্রয়িং বুকলেটে কোন কোন শিট অন্তর্ভুক্ত থাকে?"
                : "What Blueprint Sheets Are Inside Our Complete Working Booklet?"}
            </h2>
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="py-3 pr-4">{locale === "bn" ? "ড্রয়িং / ডকুমেন্ট শিট" : "Blueprint / Engineering Deliverable"}</th>
                  <th className="px-4 py-3 text-center">{locale === "bn" ? "স্টার্টার ২ডি" : "Starter 2D"}</th>
                  <th className="px-4 py-3 text-center text-primary">{locale === "bn" ? "কমপ্লিট ৩ডি স্যুট" : "Complete 3D Suite"}</th>
                  <th className="px-4 py-3 text-center text-accent">{locale === "bn" ? "কমার্শিয়াল / NRB VIP" : "Commercial / NRB VIP"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  {
                    bn: "ফার্নিচার জোনসহ ২ডি ফ্লোর প্ল্যান ও সাইট সেটব্যাক",
                    en: "2D Floor Plans with Furniture Zoning & Setbacks",
                    p1: true,
                    p2: true,
                    p3: true,
                  },
                  {
                    bn: "পৌরসভা / উপজেলা পরিষদ অনুমোদন শিট ও সিল-স্বাক্ষর",
                    en: "Paurashava / Upazila Permit Blueprints & Engineer Seal",
                    p1: true,
                    p2: true,
                    p3: true,
                  },
                  {
                    bn: "৪কে ডে ও নাইট ফটোরিয়ালিস্টিক ৩ডি এক্সটেরিয়র ভিউ",
                    en: "4K Day & Night Photorealistic 3D Exterior Renders",
                    p1: false,
                    p2: true,
                    p3: true,
                  },
                  {
                    bn: "BNBC-২০২০ ভূমিকম্প সহনীয় পূর্ণাঙ্গ স্ট্রাকচারাল রড ডিটেইলিং",
                    en: "BNBC-2020 Seismic RCC Structural & Rebar Detailing",
                    p1: false,
                    p2: true,
                    p3: true,
                  },
                  {
                    bn: "ইলেকট্রিক্যাল, প্লাম্বিং ও স্যানিটারি (MEP) ওয়ার্কিং ড্রয়িং",
                    en: "Complete Electrical, Plumbing & Sanitary (MEP) Layouts",
                    p1: false,
                    p2: true,
                    p3: true,
                  },
                  {
                    bn: "তলাভিত্তিক রড, সিমেন্ট, ইট ও খরচের বিস্তারিত BOQ",
                    en: "Itemized Floor-by-Floor Material & Cost BOQ",
                    p1: false,
                    p2: true,
                    p3: true,
                  },
                  {
                    bn: "টোটাল স্টেশন ডিজিটাল সার্ভে, সয়েল টেস্ট ও লাইভ সাইট সুপারভিশন",
                    en: "Digital Survey, SPT Soil Test & On-Site Rebar Supervision",
                    p1: false,
                    p2: false,
                    p3: true,
                  },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-muted/40">
                    <td className="py-3.5 pr-4 font-medium text-foreground">
                      {locale === "bn" ? row.bn : row.en}
                    </td>
                    <td className="px-4 py-3.5 text-center">{row.p1 ? "✓" : "—"}</td>
                    <td className="px-4 py-3.5 text-center font-bold text-emerald-600">
                      {row.p2 ? "✓" : "—"}
                    </td>
                    <td className="px-4 py-3.5 text-center font-bold text-accent">
                      {row.p3 ? "✓" : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 6-Step Engineering & NRB Remote Workflow */}
          <div className="mt-16 rounded-3xl bg-slate-950 p-8 text-white sm:p-12">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-3.5 py-1 text-xs font-bold text-amber-300">
                <Globe2 className="h-4 w-4" />
                <span>
                  {locale === "bn"
                    ? "স্থানীয় ও প্রবাসী (NRB) ক্লায়েন্টদের জন্য ৬-ধাপের রোডম্যাপ"
                    : "6-Stage Local & NRB Remote Delivery Roadmap"}
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">
                {locale === "bn"
                  ? "খালি জমি থেকে স্বপ্নের ভবন হস্তান্তর পর্যন্ত আমাদের কাজের প্রক্রিয়া"
                  : "From Raw Land to Supervised Concrete Casting"}
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {workflow.map((wf) => (
                <div
                  key={wf.step}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/90 p-6"
                >
                  <div>
                    <span className="font-mono text-2xl font-black text-amber-400">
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
        </div>
      </section>
    </>
  );
}

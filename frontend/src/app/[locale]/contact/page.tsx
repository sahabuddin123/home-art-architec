import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { UI_DICTIONARY } from "@/data/siteData";
import { fetchSiteBootstrap } from "@/lib/api";
import { isValidLocale, type Locale } from "@/lib/i18n";
import {
  buildPageAlternates,
  buildSeoKeywords,
  buildUnifiedJsonLd,
  formatSeoDescription,
} from "@/lib/seo";
import { LeadConsultationForm } from "@/components/sections/LeadConsultationForm";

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
        ? "যোগাযোগ ও চৌমুহনী অফিস ঠিকানা | হোম আর্ট আর্কিটেক্টস্"
        : "Contact Chowmuhani Engineer Office | Home Art Architects",
  };

  const description = formatSeoDescription(
    locale === "bn"
      ? "হোম আর্ট আর্কিটেক্টস্ — পৌর বিপনী বিতান (৩য় তলা), ডি.বি রোড, চৌমুহনী, বেগমগঞ্জ, নোয়াখালী। কল করুন: +880 1622-017355 অথবা WhatsApp: +880 1835-172277।"
      : "Visit Home Art Architects at Paura Bipani Bitan, 3rd Floor, D.B. Road, Chowmuhani, Begumganj, Noakhali-3821. Call +880 1622-017355 or WhatsApp +880 1835-172277.",
    locale
  );

  return {
    title,
    description,
    keywords: buildSeoKeywords({ locale, focus: "contact" }),
    alternates: buildPageAlternates(locale, "/contact"),
  };
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ service?: string; area?: string; floors?: string }>;
}) {
  const { locale: raw } = await params;
  const sp = await searchParams;
  const locale: Locale = isValidLocale(raw) ? raw : "bn";
  const { settings, services } = await fetchSiteBootstrap();
  const t = UI_DICTIONARY[locale];

  const jsonLd = buildUnifiedJsonLd({
    locale,
    settings,
    services,
    pagePath: "/contact",
    pageTitle: t.sections.contactTitle,
    breadcrumbs: [
      { name: t.nav.home, path: `/${locale}` },
      { name: t.nav.contact, path: `/${locale}/contact` },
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
            {t.sections.contactKicker}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {t.sections.contactTitle}
          </h1>
          <p data-aeo-summary="true" className="mt-4 text-base text-muted-foreground sm:text-lg">
            {t.sections.contactSub}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Cards & Embedded Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-foreground">
                      {locale === "bn" ? "অফিসের ঠিকানা" : "Head Office Address"}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {settings.contact.address[locale]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-foreground">WhatsApp Consultation</h2>
                    <a
                      href={`https://wa.me/${settings.contact.whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-base font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      +880 1835-172277
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-foreground">
                      {locale === "bn" ? "সরাসরি ফোন কল" : "Direct Telephone"}
                    </h2>
                    <a
                      href="tel:+8801622017355"
                      className="mt-0.5 block text-base font-extrabold text-foreground hover:text-primary"
                    >
                      +880 1622-017355
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="text-sm">
                    <h2 className="text-base font-bold text-foreground">Email</h2>
                    <a
                      href={`mailto:${settings.contact.emailOfficial}`}
                      className="mt-0.5 block font-medium text-primary hover:underline"
                    >
                      {settings.contact.emailOfficial}
                    </a>
                    <a
                      href={`mailto:${settings.contact.emailPersonal}`}
                      className="block text-muted-foreground hover:underline"
                    >
                      {settings.contact.emailPersonal}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-border pt-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {settings.contact.hours[locale]}
                  </p>
                </div>
              </div>

              {/* Real Chowmuhani Head Office Cabin Photos */}
              <div className="grid grid-cols-2 gap-3">
                <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border bg-muted shadow-xs">
                  <Image
                    src="/images/office/office-desk-logo.jpg"
                    alt="Home Art Architects Chowmuhani Office Desk & Branding"
                    fill
                    sizes="(max-width: 1024px) 50vw, 240px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-slate-950/75 px-2.5 py-1.5 text-[11px] font-bold text-white">
                    {locale === "bn" ? "চৌমুহনী অফিস ডেস্ক (৩য় তলা)" : "Chowmuhani Office (3rd Floor)"}
                  </div>
                </div>
                <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border bg-muted shadow-xs">
                  <Image
                    src="/images/office/office-lounge.jpg"
                    alt="Home Art Architects Client Consultation Lounge"
                    fill
                    sizes="(max-width: 1024px) 50vw, 240px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-slate-950/75 px-2.5 py-1.5 text-[11px] font-bold text-white">
                    {locale === "bn" ? "ক্লায়েন্ট কনসালটেশন জোন" : "Client Consultation Lounge"}
                  </div>
                </div>
              </div>

              {/* Google Map Embed pinned on the verified Google Business location (lat/lng from Admin settings) */}
              <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
                <iframe
                  title="Home Art Architects Chowmuhani Office Map"
                  src={`https://www.google.com/maps?q=${settings.contact.geo.latitude},${settings.contact.geo.longitude}&hl=${locale}&z=17&output=embed`}
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href="https://maps.app.goo.gl/KFe6DdDL1AYh8c7z9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border-t border-border px-4 py-3 text-xs font-bold text-primary transition-colors hover:bg-muted"
                >
                  <MapPin className="size-4" aria-hidden="true" />
                  <span>
                    {locale === "bn" ? "গুগল ম্যাপে অফিস খুলুন ও রুট দেখুন" : "Open in Google Maps & Get Directions"}
                  </span>
                </a>
              </div>
            </div>

            {/* Lead Capture Form */}
            <div className="lg:col-span-7">
              <LeadConsultationForm
                locale={locale}
                services={services}
                defaultService={sp.service || ""}
                defaultArea={sp.area ? `${sp.area} Sq.Ft` : ""}
                defaultFloors={sp.floors || ""}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

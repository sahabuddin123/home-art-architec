"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import type { SiteSettings } from "@/data/siteData";
import type { Locale } from "@/lib/i18n";
import { trackMarketingEvent } from "@/lib/tracking";

export function FloatingWhatsapp({
  locale,
  settings,
}: {
  locale: Locale;
  settings: SiteSettings;
}) {
  const message =
    locale === "bn"
      ? "আসসালামু আলাইকুম, Home Art Architects ওয়েবসাইট থেকে বাড়ির ডিজাইন / ইঞ্জিনিয়ারিং পরামর্শের জন্য যোগাযোগ করছি।"
      : "Hello Home Art Architects, I am reaching out from your website regarding a building design / engineering consultation.";

  const waHref = `https://wa.me/${settings.contact.whatsappDigits}?text=${encodeURIComponent(message)}`;
  const telHref = `tel:${settings.contact.phonePrimary.replace(/[^0-9+]/g, "")}`;

  return (
    <>
      {/* Native Thumb-Friendly Sticky Bottom Dock on Mobile (<640px) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/90 bg-background/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] backdrop-blur-md sm:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href={telHref}
            onClick={() => trackMarketingEvent("Contact", { channel: "mobile_dock_call" }, { locale })}
            className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-2.5 text-xs font-semibold text-foreground transition-transform duration-100 active:scale-[0.97]"
          >
            <Phone className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span>{locale === "bn" ? "কল করুন" : "Call"}</span>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackMarketingEvent(
                "Contact",
                { channel: "mobile_dock_whatsapp", phone: settings.contact.phoneWhatsapp },
                { locale }
              )
            }
            className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-2.5 text-xs font-semibold text-white transition-transform duration-100 active:scale-[0.97]"
          >
            <MessageCircle className="size-3.5 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <Link
            href={`/${locale}/contact`}
            onClick={() => trackMarketingEvent("Schedule", { source: "mobile_dock_quote" }, { locale })}
            className="flex min-h-11 items-center justify-center gap-1 rounded-xl bg-primary px-2.5 text-xs font-semibold text-white transition-transform duration-100 active:scale-[0.97]"
          >
            <span>{locale === "bn" ? "পরামর্শ" : "Quote"}</span>
            <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Clean Floating Pill on Tablet & Desktop (>=640px) */}
      <div className="fixed right-6 bottom-6 z-40 hidden sm:flex">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackMarketingEvent(
              "Contact",
              {
                channel: "floating_whatsapp",
                phone: settings.contact.phoneWhatsapp,
              },
              { locale }
            )
          }
          aria-label="WhatsApp Consultation"
          className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-150 hover:bg-emerald-500 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          <MessageCircle className="size-4.5 shrink-0" aria-hidden="true" />
          <span>{locale === "bn" ? "WhatsApp পরামর্শ" : "WhatsApp Engineer"}</span>
        </a>
      </div>
    </>
  );
}

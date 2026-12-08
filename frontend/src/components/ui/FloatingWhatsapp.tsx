"use client";

import { MessageCircle, Phone } from "lucide-react";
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

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      <a
        href="tel:+8801622017355"
        onClick={() => trackMarketingEvent("Contact", { channel: "floating_call" }, { locale })}
        aria-label={locale === "bn" ? "সরাসরি কল করুন" : "Call Home Art Architects"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-lg transition-transform duration-200 hover:scale-105 sm:hidden"
      >
        <Phone className="h-5 w-5" />
      </a>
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
        className="group inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-200 hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">
          {locale === "bn" ? "WhatsApp পরামর্শ" : "WhatsApp Engineer"}
        </span>
      </a>
    </div>
  );
}

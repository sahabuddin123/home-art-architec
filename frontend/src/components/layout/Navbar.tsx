"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronRight, MapPin, Menu, MessageCircle, PhoneCall, X } from "lucide-react";
import { useState } from "react";
import { UI_DICTIONARY, type SiteSettings } from "@/data/siteData";
import type { Locale } from "@/lib/i18n";
import { trackMarketingEvent } from "@/lib/tracking";
import { BrandLogoSvg } from "@/components/ui/BrandLogoSvg";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar({ locale, settings }: { locale: Locale; settings: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = UI_DICTIONARY[locale].nav;

  const links = [
    { href: `/${locale}`, label: t.home },
    { href: `/${locale}/services`, label: t.services },
    { href: `/${locale}/packages`, label: locale === "bn" ? "প্যাকেজ" : "Packages" },
    { href: `/${locale}/projects`, label: t.projects },
    { href: `/${locale}/calculator`, label: locale === "bn" ? "বাজেট হিসাব" : "Estimator" },
    { href: `/${locale}/insights`, label: locale === "bn" ? "গাইড" : "Insights" },
    { href: `/${locale}/about`, label: locale === "bn" ? "পরিচিতি" : "About" },
    { href: `/${locale}/contact`, label: t.contact },
  ];

  const compactSubBrand =
    locale === "bn" ? settings.subBrand.bn : "Architecture & Engineering";

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/95 pt-[env(safe-area-inset-top,0px)] backdrop-blur-md">
        {/* Slim Top Contact Strip (Desktop) */}
        <div className="hidden border-b border-slate-800/80 bg-slate-950 text-slate-300 lg:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-medium text-amber-400">
                {settings.founder.name[locale]} ({locale === "bn" ? "আইডিইবি #৫৭২৩৯" : "IDEB #57239"})
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">{settings.contact.landmark[locale]}</span>
            </div>
            <div className="flex items-center gap-5 tabular-nums">
              <a
                href={`tel:${settings.contact.phonePrimary.replace(/[^0-9+]/g, "")}`}
                onClick={() => trackMarketingEvent("Contact", { method: "phone_topbar" }, { locale })}
                className="transition-colors hover:text-white"
              >
                {settings.contact.phonePrimary}
              </a>
              <a
                href={`https://wa.me/${settings.contact.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMarketingEvent("Contact", { method: "whatsapp_topbar" }, { locale })}
                className="font-medium text-emerald-400 transition-colors hover:text-emerald-300"
              >
                WhatsApp: {settings.contact.phoneWhatsapp}
              </a>
            </div>
          </div>
        </div>

        {/* Main Single-Row Navigation */}
        <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-18 sm:gap-4 sm:px-6">
          <Link
            href={`/${locale}`}
            onClick={() => setOpen(false)}
            className="group flex min-w-0 items-center gap-2 sm:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <BrandLogoSvg className="size-9 shrink-0 sm:size-10" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-[15px] font-bold leading-tight text-foreground sm:text-[17px]">
                {settings.brandName[locale]}
              </span>
              <span className="hidden truncate text-[11px] font-medium text-muted-foreground min-[380px]:block">
                {compactSubBrand}
              </span>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 xl:flex">
            {links.map((item) => {
              const isActive =
                item.href === `/${locale}`
                  ? pathname === `/${locale}`
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-primary/10 font-semibold text-primary"
                      : "text-foreground/80 hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher currentLocale={locale} />
            <ThemeToggle />

            <Link
              href={`/${locale}/contact`}
              onClick={() => trackMarketingEvent("Schedule", { source: "navbar_cta" }, { locale })}
              className="hidden shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all duration-150 hover:bg-blue-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex sm:text-[13px]"
            >
              <span>{locale === "bn" ? "ফ্রি পরামর্শ" : "Get a Quote"}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-foreground transition-transform duration-100 active:scale-95 sm:size-10 xl:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* App-Native Mobile / Tablet Navigation Sheet */}
        {open && (
          <div className="max-h-[calc(100dvh-3.75rem)] overflow-y-auto overscroll-contain border-t border-border bg-card px-4 pt-3 pb-6 shadow-2xl xl:hidden">
            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 gap-1">
              {links.map((item) => {
                const isActive =
                  item.href === `/${locale}`
                    ? pathname === `/${locale}`
                    : pathname?.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors active:scale-[0.99] ${
                      isActive
                        ? "bg-primary/10 font-semibold text-primary"
                        : "text-foreground active:bg-muted"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      className={`size-4 ${isActive ? "text-primary" : "text-muted-foreground/50"}`}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Quick Studio Location & Direct Actions inside Drawer */}
            <div className="mt-4 space-y-3 rounded-2xl border border-border bg-muted/50 p-3.5">
              <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span className="text-pretty leading-relaxed">
                  {settings.contact.landmark[locale]} • IDEB #{settings.founder.idebNo}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${settings.contact.phonePrimary.replace(/[^0-9+]/g, "")}`}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground tabular-nums active:scale-[0.98]"
                >
                  <PhoneCall className="size-3.5 text-primary" />
                  <span>{settings.contact.phonePrimary}</span>
                </a>
                <a
                  href={`https://wa.me/${settings.contact.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-xs font-semibold text-white active:scale-[0.98]"
                >
                  <MessageCircle className="size-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Tap-Outside Scrim Backdrop for Mobile Drawer */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-[2px] xl:hidden"
        />
      )}
    </>
  );
}

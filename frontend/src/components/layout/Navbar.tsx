"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, PhoneCall, X } from "lucide-react";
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
    { href: `/${locale}/packages`, label: locale === "bn" ? "প্যাকেজ ও ফি" : "Packages" },
    { href: `/${locale}/projects`, label: t.projects },
    { href: `/${locale}/calculator`, label: t.calculator },
    { href: `/${locale}/insights`, label: locale === "bn" ? "প্রকৌশল গাইড" : "Insights" },
    { href: `/${locale}/about`, label: t.about },
    { href: `/${locale}/contact`, label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/90 backdrop-blur-md">
      {/* Top Authority Bar */}
      <div className="hidden border-b border-border/60 bg-slate-950 text-slate-200 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <div className="flex items-center gap-4">
            <span className="font-medium text-amber-400">
              {settings.founder.name[locale]} — {locale === "bn" ? "আইডিইবি নং: ৫৭২৩৯" : "IDEB Reg #57239"}
            </span>
            <span className="text-slate-500">|</span>
            <span>{settings.contact.landmark[locale]}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${settings.contact.phonePrimary.replace(/[^0-9+]/g, "")}`}
              onClick={() => trackMarketingEvent("Contact", { method: "phone_topbar" }, { locale })}
              className="hover:text-amber-400 transition-colors"
            >
              {settings.contact.phonePrimary}
            </a>
            <a
              href={`https://wa.me/${settings.contact.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackMarketingEvent("Contact", { method: "whatsapp_topbar" }, { locale })}
              className="text-emerald-400 font-medium hover:text-emerald-300 transition-colors"
            >
              WhatsApp: {settings.contact.phoneWhatsapp}
            </a>
            <Link href="/admin" className="text-slate-400 hover:text-white transition-colors">
              {t.admin}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <BrandLogoSvg className="h-11 w-11 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-foreground sm:text-lg leading-tight">
              {settings.brandName[locale]}
            </span>
            <span className="text-[11px] font-medium text-accent sm:text-xs">
              {settings.subBrand[locale]}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {links.map((item) => {
            const isActive =
              item.href === `/${locale}`
                ? pathname === `/${locale}`
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-foreground/80 hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher currentLocale={locale} />
          <ThemeToggle />

          <Link
            href={`/${locale}/contact`}
            onClick={() => trackMarketingEvent("Schedule", { source: "navbar_cta" }, { locale })}
            className="hidden cursor-pointer items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>{t.cta}</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-border bg-card px-4 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted"
            >
              {t.admin} Portal
            </Link>
            <div className="mt-2 grid grid-cols-2 gap-2 pt-2 border-t border-border">
              <a
                href={`tel:${settings.contact.phonePrimary.replace(/[^0-9+]/g, "")}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background py-2.5 text-xs font-semibold text-foreground"
              >
                <PhoneCall className="h-3.5 w-3.5 text-primary" />
                {settings.contact.phonePrimary}
              </a>
              <Link
                href={`/${locale}/contact`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center rounded-xl bg-accent py-2.5 text-xs font-semibold text-white"
              >
                {t.cta}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

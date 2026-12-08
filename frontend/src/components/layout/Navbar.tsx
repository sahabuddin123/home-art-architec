"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, PhoneCall, X } from "lucide-react";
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
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/95 backdrop-blur-md">
      {/* Slim Top Contact Strip */}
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
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={`/${locale}`}
          className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <BrandLogoSvg className="size-10 shrink-0" />
          <div className="flex flex-col">
            <span className="whitespace-nowrap text-base font-bold leading-tight text-foreground sm:text-[17px]">
              {settings.brandName[locale]}
            </span>
            <span className="whitespace-nowrap text-[11px] font-medium text-muted-foreground">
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

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher currentLocale={locale} />
          <ThemeToggle />

          <Link
            href={`/${locale}/contact`}
            onClick={() => trackMarketingEvent("Schedule", { source: "navbar_cta" }, { locale })}
            className="hidden shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex sm:text-[13px]"
          >
            <span>{locale === "bn" ? "ফ্রি পরামর্শ" : "Get a Quote"}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-foreground xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Tablet / Mobile Drawer */}
      {open && (
        <div className="border-t border-border bg-card px-4 py-4 shadow-lg xl:hidden">
          <nav className="flex flex-col gap-1">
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
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-3">
              <a
                href={`tel:${settings.contact.phonePrimary.replace(/[^0-9+]/g, "")}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background py-2.5 text-xs font-semibold text-foreground tabular-nums"
              >
                <PhoneCall className="size-3.5 text-primary" />
                {settings.contact.phonePrimary}
              </a>
              <Link
                href={`/${locale}/contact`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center rounded-xl bg-primary py-2.5 text-xs font-semibold text-white"
              >
                {locale === "bn" ? "ফ্রি পরামর্শ নিন" : "Get a Quote"}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

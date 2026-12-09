import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { UI_DICTIONARY, type ServiceItem, type SiteSettings } from "@/data/siteData";
import type { Locale } from "@/lib/i18n";
import { BrandLogoSvg } from "@/components/ui/BrandLogoSvg";

export function Footer({
  locale,
  settings,
  services,
}: {
  locale: Locale;
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  const t = UI_DICTIONARY[locale];

  return (
    <footer className="border-t border-border bg-slate-950 pb-20 text-slate-300 sm:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogoSvg className="size-10 shrink-0" />
              <div>
                <p className="text-lg font-bold text-white">{settings.brandName[locale]}</p>
                <p className="text-xs font-medium text-amber-400">{settings.subBrand[locale]}</p>
              </div>
            </div>
            <p className="text-pretty text-sm leading-relaxed text-slate-400">
              &ldquo;{settings.motto.en}&rdquo; — {settings.heroTagline[locale]}
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-amber-300">
              <ShieldCheck className="size-4 text-amber-400" aria-hidden="true" />
              <span>
                {settings.founder.name[locale]} (IDEB #{settings.founder.idebNo})
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href={`/${locale}`} className="transition-colors hover:text-white">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services`} className="transition-colors hover:text-white">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/packages`} className="transition-colors hover:text-white">
                  {locale === "bn" ? "ডিজাইন প্যাকেজ" : "Design Packages"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/projects`} className="transition-colors hover:text-white">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculator`} className="transition-colors hover:text-white">
                  {t.nav.calculator}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/areas`} className="transition-colors hover:text-white">
                  {locale === "bn" ? "সেবা অঞ্চল (১০+ শহর)" : "Service Areas (10+ Towns)"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="transition-colors hover:text-white">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="transition-colors hover:text-white">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">
              {t.footer.coreServices}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {services.slice(0, 7).map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/${locale}/services/${srv.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {srv.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Head Office */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">
              {t.footer.officeTitle}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 size-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span className="text-pretty text-slate-400">{settings.contact.address[locale]}</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="size-4 shrink-0 text-amber-400" aria-hidden="true" />
                <div className="flex flex-col">
                  <a href="tel:+8801622017355" className="hover:text-white">
                    {settings.contact.phonePrimary}
                  </a>
                  <a
                    href={`https://wa.me/${settings.contact.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300"
                  >
                    {settings.contact.phoneWhatsapp} (WhatsApp)
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-amber-400" aria-hidden="true" />
                <div className="flex flex-col text-xs text-slate-400">
                  <a href={`mailto:${settings.contact.emailOfficial}`} className="hover:text-white">
                    {settings.contact.emailOfficial}
                  </a>
                  <a href={`mailto:${settings.contact.emailPersonal}`} className="hover:text-white">
                    {settings.contact.emailPersonal}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={settings.contact.facebookPage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
              >
                <span>Facebook Page</span>
                <ExternalLink className="size-3" />
              </a>
              <a
                href={settings.founder.facebookProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
              >
                <span>Engr. Rezaul</span>
                <ExternalLink className="size-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800/80 pt-6 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

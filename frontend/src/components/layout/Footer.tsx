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
    <footer className="border-t border-border bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogoSvg className="h-11 w-11" />
              <div>
                <p className="text-lg font-bold text-white">{settings.brandName[locale]}</p>
                <p className="text-xs font-medium text-amber-400">{settings.subBrand[locale]}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              &ldquo;{settings.motto.en}&rdquo; — {settings.heroTagline[locale]}
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-amber-300">
              <ShieldCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>
                {settings.founder.name[locale]} (IDEB #{settings.founder.idebNo})
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={`/${locale}`} className="hover:text-amber-400 transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services`} className="hover:text-amber-400 transition-colors">
                  {t.nav.services} (14)
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/projects`} className="hover:text-amber-400 transition-colors">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculator`} className="hover:text-amber-400 transition-colors">
                  {t.nav.calculator}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-amber-400 transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-amber-400 transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-amber-400"
                >
                  <span>AI / GEO Context (llms.txt)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.coreServices}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 7).map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/${locale}/services#${srv.slug}`}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {srv.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Head Office */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.officeTitle}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{settings.contact.address[locale]}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <div className="flex flex-col">
                  <a href="tel:+8801622017355" className="hover:text-amber-400">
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
                <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <div className="flex flex-col text-xs">
                  <a href={`mailto:${settings.contact.emailOfficial}`} className="hover:text-amber-400">
                    {settings.contact.emailOfficial}
                  </a>
                  <a href={`mailto:${settings.contact.emailPersonal}`} className="text-slate-400 hover:text-amber-400">
                    {settings.contact.emailPersonal}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-3">
              <a
                href={settings.contact.facebookPage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:border-blue-500 hover:text-blue-400 transition-colors"
              >
                <span>Facebook Page</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={settings.founder.facebookProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-amber-500 hover:text-amber-300 transition-colors"
              >
                <span>Engr. Rezaul</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <p className="text-slate-500">{t.footer.aiReady}</p>
        </div>
      </div>
    </footer>
  );
}

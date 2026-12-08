import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsapp } from "@/components/ui/FloatingWhatsapp";
import { fetchSiteBootstrap } from "@/lib/api";
import { i18nConfig, isValidLocale, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return i18nConfig.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) {
    notFound();
  }
  const locale: Locale = rawLocale;
  const { settings, services } = await fetchSiteBootstrap();

  return (
    <div lang={locale} className="flex min-h-screen flex-col">
      <Navbar locale={locale} settings={settings} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} settings={settings} services={services} />
      <FloatingWhatsapp locale={locale} settings={settings} />
    </div>
  );
}

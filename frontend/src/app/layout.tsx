/* eslint-disable @next/next/next-script-for-ga */
import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import { fetchSiteBootstrap } from "@/lib/api";
import { buildSeoKeywords, getSiteUrl } from "@/lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#070d19" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Home Art Architects | Civil Engineer in Chowmuhani, Noakhali",
    template: "%s | Home Art Architects",
  },
  description:
    "Home Art Architects (Engr. Rezaul Hoque, IDEB #57239) — Civil Engineer & Architect in Chowmuhani, Noakhali for 3D design, soil test & plan approval.",
  keywords: buildSeoKeywords({ focus: "home" }),
  applicationName: "Home Art Architects",
  authors: [{ name: "Engr. Rezaul Hoque", url: "https://www.facebook.com/kazi.reza.1690" }],
  creator: "Home Art Architects",
  publisher: "Home Art Architects",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  other: {
    "geo.region": "BD-B",
    "geo.placename": "Chowmuhani, Begumganj, Noakhali",
    "geo.position": "22.9458299;91.1221931",
    ICBM: "22.9458299, 91.1221931",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [{ settings }, reqHeaders] = await Promise.all([fetchSiteBootstrap(), headers()]);
  const headerLocale = reqHeaders.get("x-locale");
  const htmlLang = headerLocale === "en" ? "en" : "bn";

  const cleanGtm = settings.tracking.gtmId?.trim();
  const cleanGa4 = settings.tracking.ga4Id?.trim();
  const cleanGsc = settings.tracking.googleSiteVerification?.trim();

  return (
    <html
      lang={htmlLang}
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${hindSiliguri.variable} h-full antialiased`}
    >
      <head>
        {cleanGtm && (
          <script
            id="gtm-head"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${cleanGtm}');`,
            }}
          />
        )}
        {cleanGsc && <meta name="google-site-verification" content={cleanGsc} />}
        {!cleanGtm && cleanGa4 && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${cleanGa4}`}
            />
            <script
              id="ga4-head"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${cleanGa4}',{send_page_view:true});`,
              }}
            />
          </>
        )}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="AI & LLM Summary" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="AI Full Knowledge Dossier" />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground selection:bg-primary selection:text-white">
        {cleanGtm && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${cleanGtm}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="GTM"
            />
          </noscript>
        )}
        <ThemeProvider>
          <AnalyticsScripts
            gtmId={cleanGtm}
            ga4Id={cleanGa4}
            fbPixelId={settings.tracking.fbPixelId}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

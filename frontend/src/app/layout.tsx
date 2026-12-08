import type { Metadata, Viewport } from "next";
import { Cinzel, Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import { fetchSiteBootstrap } from "@/lib/api";
import { getSiteUrl } from "@/lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-bengali",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const cinzel = Cinzel({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700"],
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
    default: "Home Art Architects | হোম আর্ট আর্কিটেক্টস্ — স্থাপত্য ও প্রকৌশল পরামর্শ",
    template: "%s | Home Art Architects",
  },
  description:
    "Home Art Architects (Engr. Rezaul Hoque, IDEB #57239) — Premier Architectural Design, BNBC Structural Engineering, 3D Exterior/Interior, Soil Test, Digital Survey & Municipality/CDA Plan Approval in Chowmuhani, Noakhali.",
  applicationName: "Home Art Architects",
  authors: [{ name: "Engr. Rezaul Hoque", url: "https://www.facebook.com/kazi.reza.1690" }],
  creator: "Home Art Architects",
  publisher: "Home Art Architects",
  icons: {
    icon: "/images/brand/logo-fb.jpg",
    apple: "/images/brand/logo-fb.jpg",
  },
  other: {
    "geo.region": "BD-B",
    "geo.placename": "Chowmuhani, Begumganj, Noakhali",
    "geo.position": "22.9438;91.1219",
    ICBM: "22.9438, 91.1219",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { settings } = await fetchSiteBootstrap();

  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${hindSiliguri.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground selection:bg-primary selection:text-white">
        {settings.tracking.gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${settings.tracking.gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="GTM"
            />
          </noscript>
        )}
        <ThemeProvider>
          <AnalyticsScripts
            gtmId={settings.tracking.gtmId}
            ga4Id={settings.tracking.ga4Id}
            fbPixelId={settings.tracking.fbPixelId}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

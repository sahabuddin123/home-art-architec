"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

interface TrackingProps {
  gtmId?: string;
  ga4Id?: string;
  fbPixelId?: string;
}

function RouteChangeTracker({ ga4Id, fbPixelId }: TrackingProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!pathname || typeof window === "undefined") return;
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "page_view",
      page_path: url,
      page_location: window.location.href,
    });

    if (ga4Id && typeof window.gtag === "function") {
      window.gtag("config", ga4Id, { page_path: url });
    }

    if (fbPixelId && typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
  }, [pathname, searchParams, ga4Id, fbPixelId]);

  return null;
}

export function AnalyticsScripts({ gtmId, ga4Id, fbPixelId }: TrackingProps) {
  const cleanGtm = gtmId?.trim();
  const cleanGa4 = ga4Id?.trim();
  const cleanFb = fbPixelId?.trim();

  return (
    <>
      {cleanGtm && (
        <Script
          id="gtm-base"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${cleanGtm}');
            `,
          }}
        />
      )}

      {cleanGa4 && (
        <>
          <Script
            id="ga4-src"
            src={`https://www.googletagmanager.com/gtag/js?id=${cleanGa4}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga4-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${cleanGa4}', { send_page_view: true });
              `,
            }}
          />
        </>
      )}

      {cleanFb && (
        <Script
          id="fb-pixel-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${cleanFb}');
              fbq('track', 'PageView');
            `,
          }}
        />
      )}

      <Suspense fallback={null}>
        <RouteChangeTracker ga4Id={cleanGa4} fbPixelId={cleanFb} />
      </Suspense>
    </>
  );
}

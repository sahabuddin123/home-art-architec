"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";

interface TrackingProps {
  gtmId?: string;
  ga4Id?: string;
  fbPixelId?: string;
}

function RouteChangeTracker({ ga4Id, fbPixelId }: TrackingProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isInitialLoad = useRef(true);

  useEffect(() => {
    if (!pathname || typeof window === "undefined") return;
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }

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

export function AnalyticsScripts({ ga4Id, fbPixelId }: TrackingProps) {
  const cleanGa4 = ga4Id?.trim();
  const cleanFb = fbPixelId?.trim();

  useEffect(() => {
    if (!cleanFb || typeof window === "undefined") return;
    let loaded = false;

    const loadFbPixel = () => {
      if (loaded) return;
      loaded = true;
      cleanup();

      const w = window as unknown as Record<string, unknown>;
      if (w.fbq) return;

      const script = document.createElement("script");
      script.async = true;
      script.innerHTML = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${cleanFb}');fbq('track','PageView');`;
      document.head.appendChild(script);
    };

    const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, loadFbPixel));
    };

    events.forEach((ev) => window.addEventListener(ev, loadFbPixel, { once: true, passive: true }));
    const timer = window.setTimeout(loadFbPixel, 3000);

    return () => {
      cleanup();
      window.clearTimeout(timer);
    };
  }, [cleanFb]);

  return (
    <>
      {cleanGa4 && (
        <>
          <Script
            id="ga4-src"
            src={`https://www.googletagmanager.com/gtag/js?id=${cleanGa4}`}
            strategy="lazyOnload"
          />
          <Script
            id="ga4-init"
            strategy="lazyOnload"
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

      <Suspense fallback={null}>
        <RouteChangeTracker ga4Id={cleanGa4} fbPixelId={cleanFb} />
      </Suspense>
    </>
  );
}

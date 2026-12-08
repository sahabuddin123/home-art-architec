"use client";

import { getApiBaseUrl } from "@/lib/api";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : undefined;
}

export function generateEventId(prefix = "evt"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getMetaCookies(): { fbp?: string; fbc?: string } {
  return {
    fbp: getCookie("_fbp"),
    fbc: getCookie("_fbc"),
  };
}

export async function trackMarketingEvent(
  eventName: string,
  params: Record<string, unknown> = {},
  options: { sendServerCapi?: boolean; locale?: string; explicitEventId?: string } = {}
): Promise<string> {
  const eventId = options.explicitEventId || generateEventId(eventName.toLowerCase());

  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      event_id: eventId,
      ...params,
    });

    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, {
        ...params,
        event_id: eventId,
      });
    }

    if (typeof window.fbq === "function") {
      const standardFbEvents = new Set([
        "PageView",
        "Lead",
        "Contact",
        "Schedule",
        "ViewContent",
        "CustomizeProduct",
      ]);
      if (standardFbEvents.has(eventName)) {
        window.fbq("track", eventName, params, { eventID: eventId });
      } else {
        window.fbq("trackCustom", eventName, params, { eventID: eventId });
      }
    }

    if (options.sendServerCapi !== false) {
      const { fbp, fbc } = getMetaCookies();
      fetch(`${getApiBaseUrl()}/tracking/event`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          event_name: eventName,
          event_id: eventId,
          source_url: window.location.href,
          locale: options.locale || "bn",
          fbp,
          fbc,
          custom_data: params,
        }),
        keepalive: true,
      }).catch(() => {});
    }
  }

  return eventId;
}

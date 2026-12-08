"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { UI_DICTIONARY, type ServiceItem } from "@/data/siteData";
import { getApiBaseUrl } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { generateEventId, getMetaCookies, trackMarketingEvent } from "@/lib/tracking";

export function LeadConsultationForm({
  locale,
  services,
  defaultService = "",
  defaultArea = "",
  defaultFloors = "",
}: {
  locale: Locale;
  services: ServiceItem[];
  defaultService?: string;
  defaultArea?: string;
  defaultFloors?: string;
}) {
  const t = UI_DICTIONARY[locale].form;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [serviceRequested, setServiceRequested] = useState(
    defaultService || services[0]?.title[locale] || "Architectural & Structural Design"
  );
  const [landSize, setLandSize] = useState(defaultArea);
  const [floors, setFloors] = useState(defaultFloors);
  const [message, setMessage] = useState("");
  const [websiteHp, setWebsiteHp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const eventId = generateEventId("lead");
    const { fbp, fbc } = getMetaCookies();
    const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;

    try {
      const res = await fetch(`${getApiBaseUrl()}/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          email: email || null,
          location,
          service_requested: serviceRequested,
          land_size: landSize || null,
          floors: floors || null,
          message: message || null,
          locale,
          source: "website_consultation_form",
          utm_source: params?.get("utm_source") || null,
          utm_medium: params?.get("utm_medium") || null,
          utm_campaign: params?.get("utm_campaign") || null,
          fbp,
          fbc,
          event_id: eventId,
          website_hp: websiteHp,
          source_url: typeof window !== "undefined" ? window.location.href : undefined,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed submission");
      }

      // Fire browser GA4 + GTM + Meta Pixel using identical eventId for CAPI deduplication
      await trackMarketingEvent(
        "Lead",
        {
          content_name: serviceRequested,
          city: location,
          currency: "BDT",
          value: 0,
        },
        {
          sendServerCapi: false,
          locale,
          explicitEventId: eventId,
        }
      );

      setSubmitted(true);
    } catch {
      setError(t.errorBody);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-bold text-foreground">{t.successTitle}</h3>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
          {t.successBody}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhone("");
            setMessage("");
          }}
          className="mt-6 cursor-pointer rounded-xl border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground hover:border-primary"
        >
          {locale === "bn" ? "নতুন রিকোয়েস্ট পাঠান" : "Submit Another Request"}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-xs sm:space-y-5 sm:rounded-3xl sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <label htmlFor="lead-name" className="mb-1.5 block text-sm font-semibold text-foreground">
            {t.name}
          </label>
          <input
            id="lead-name"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="lead-phone" className="mb-1.5 block text-sm font-semibold text-foreground">
            {t.phone}
          </label>
          <input
            id="lead-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={25}
            pattern="^[0-9+\-\s()]{7,25}$"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.phonePlaceholder}
            className="min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground tabular-nums placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <label htmlFor="lead-location" className="mb-1.5 block text-sm font-semibold text-foreground">
            {t.location}
          </label>
          <input
            id="lead-location"
            type="text"
            required
            autoComplete="address-level2"
            maxLength={180}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={t.locationPlaceholder}
            className="min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="lead-service" className="mb-1.5 block text-sm font-semibold text-foreground">
            {t.service}
          </label>
          <select
            id="lead-service"
            required
            value={serviceRequested}
            onChange={(e) => setServiceRequested(e.target.value)}
            className="min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground focus:border-primary focus:outline-none sm:text-sm"
          >
            {services.map((srv) => (
              <option key={srv.slug} value={srv.title[locale]}>
                {srv.title[locale]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
        <div>
          <label htmlFor="lead-land" className="mb-1.5 block text-sm font-semibold text-foreground">
            {t.landSize}
          </label>
          <input
            id="lead-land"
            type="text"
            maxLength={100}
            value={landSize}
            onChange={(e) => setLandSize(e.target.value)}
            placeholder={t.landSizePlaceholder}
            className="min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="lead-floors" className="mb-1.5 block text-sm font-semibold text-foreground">
            {t.floors}
          </label>
          <input
            id="lead-floors"
            type="text"
            maxLength={80}
            value={floors}
            onChange={(e) => setFloors(e.target.value)}
            placeholder={t.floorsPlaceholder}
            className="min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="lead-email" className="mb-1.5 block text-sm font-semibold text-foreground">
            {t.email}
          </label>
          <input
            id="lead-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={150}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.emailPlaceholder}
            className="min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="lead-message" className="mb-1.5 block text-sm font-semibold text-foreground">
          {t.message}
        </label>
        <textarea
          id="lead-message"
          rows={3}
          maxLength={2000}
          enterKeyHint="send"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.messagePlaceholder}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm"
        />
      </div>

      {/* Anti-bot Honeypot field (hidden from real users & screen readers) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="lead-website-hp">Website</label>
        <input
          id="lead-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHp}
          onChange={(e) => setWebsiteHp(e.target.value)}
        />
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold text-white shadow-xs transition-all duration-150 hover:bg-orange-700 active:scale-[0.98] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>{t.submitting}</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{t.submit}</span>
          </>
        )}
      </button>
    </form>
  );
}

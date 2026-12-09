"use client";

import Image from "next/image";
import { Building2, ChevronLeft, ChevronRight, Expand, FileCheck2, MapPin, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { LocalizedText } from "@/data/siteData";
import type { Locale } from "@/lib/i18n";

export interface GalleryPhotoItem {
  src: string;
  caption: LocalizedText;
}

export const DEFAULT_OFFICE_GALLERY: GalleryPhotoItem[] = [
  {
    src: "/images/office/office-desk-logo.jpg",
    caption: {
      bn: "চৌমুহনী প্রধান কার্যালয় — পৌর বিপনী বিতান (৩য় তলা), ডি.বি রোড",
      en: "Chowmuhani Head Office — Paura Bipani Bitan (3rd Floor)",
    },
  },
  {
    src: "/images/office/office-lounge.jpg",
    caption: {
      bn: "ক্লায়েন্ট কনসালটেশন ও ব্লুপ্রিন্ট ব্রিফিং লাউঞ্জ",
      en: "Client Architectural Consultation & Briefing Lounge",
    },
  },
  {
    src: "/images/brand/founder-rezaul.jpg",
    caption: {
      bn: "ইঞ্জিঃ রেজাউল হক (B.Eng Civil, D.Arch, IDEB #57239)",
      en: "Engr. Rezaul Hoque at CAD & Structural Workstation",
    },
  },
  {
    src: "/images/brand/founder-site.jpg",
    caption: {
      bn: "নির্মাণ সাইটে কলাম ও ছাদ ঢালাই মান নিয়ন্ত্রণে ইঞ্জিঃ রেজাউল হক",
      en: "Engr. Rezaul Hoque Leading On-Site Structural Inspection",
    },
  },
];

export const DEFAULT_HANDOVER_GALLERY: GalleryPhotoItem[] = [
  {
    src: "/images/handover/handover-render-site.jpg",
    caption: {
      bn: "ছাদের রড বাইন্ডিং সাইটে দাঁড়িয়ে ৩ডি রেন্ডার ও নকশা মিলিয়ে দেখা",
      en: "On-Site 3D Render & Slab Rebar Verification with Landowner",
    },
  },
  {
    src: "/images/handover/handover-1.jpg",
    caption: {
      bn: "চৌমুহনী অফিসে ভবন মালিকের হাতে পূর্ণাঙ্গ ড্রয়িং বুকলেট হস্তান্তর",
      en: "Bound Architectural & Structural Blueprint Booklet Handover",
    },
  },
  {
    src: "/images/handover/handover-2.jpg",
    caption: {
      bn: "পৌরসভা অনুমোদন ও ওয়ার্কিং ড্রয়িং ফাইল হস্তান্তর মুহূর্ত",
      en: "Working Blueprint & Municipal Approval Dossier Handover",
    },
  },
  {
    src: "/images/handover/handover-3.jpg",
    caption: {
      bn: "আবাসিক ভবনের পূর্ণাঙ্গ আর্কিটেকচারাল ও স্ট্রাকচারাল শিট হস্তান্তর",
      en: "Residential Architectural & BNBC Structural Booklet Delivery",
    },
  },
  {
    src: "/images/handover/handover-4.jpg",
    caption: {
      bn: "বহুতল ভবনের ডিজাইন অ্যালবাম ও ড্রয়িং বুকলেট হস্তান্তর",
      en: "Multi-Storey Building Design Album & Blueprint Handover",
    },
  },
  {
    src: "/images/handover/handover-5.jpg",
    caption: {
      bn: "ক্লায়েন্টের হাতে চূড়ান্ত ৩ডি ও স্ট্রাকচারাল ড্রয়িং সেট তুলে দিচ্ছেন ইঞ্জিঃ রেজাউল হক",
      en: "Final 3D Exterior & Structural Engineering Set Handover",
    },
  },
  {
    src: "/images/handover/handover-6.jpg",
    caption: {
      bn: "বিস্তারিত মালামাল হিসাব (BOQ) ও ওয়ার্কিং ড্রয়িং হস্তান্তর",
      en: "Itemized BOQ Estimate & Working Blueprint Handover",
    },
  },
  {
    src: "/images/handover/handover-7.jpg",
    caption: {
      bn: "ব্যাংক লোন এস্টিমেট ও অনুমোদিত প্ল্যান ডকুমেন্টেশন হস্তান্তর",
      en: "Bank Valuation Estimate & Plan Dossier Delivery",
    },
  },
  {
    src: "/images/handover/handover-8.jpg",
    caption: {
      bn: "ডুপ্লেক্স বাড়ির পূর্ণাঙ্গ নকশা বুকলেট হস্তান্তর",
      en: "Duplex Residence Blueprint Booklet Handover at Head Office",
    },
  },
  {
    src: "/images/handover/handover-agreement.jpg",
    caption: {
      bn: "নতুন প্রজেক্টের কনসালটেন্সি চুক্তি ও ইঞ্জিনিয়ারিং ব্রিফিং",
      en: "Project Engineering Consultancy Signing & Briefing",
    },
  },
];

export function OfficeAndHandoverShowcase({
  locale,
  officeGallery,
  handoverGallery,
  showAllByDefault = false,
}: {
  locale: Locale;
  officeGallery?: GalleryPhotoItem[];
  handoverGallery?: GalleryPhotoItem[];
  showAllByDefault?: boolean;
}) {
  const officeItems =
    Array.isArray(officeGallery) && officeGallery.length > 0
      ? officeGallery
      : DEFAULT_OFFICE_GALLERY;
  const handoverItems =
    Array.isArray(handoverGallery) && handoverGallery.length > 0
      ? handoverGallery
      : DEFAULT_HANDOVER_GALLERY;

  const combined = [...officeItems, ...handoverItems];
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [showAllHandovers, setShowAllHandovers] = useState(showAllByDefault);

  const visibleHandovers = showAllHandovers ? handoverItems : handoverItems.slice(0, 5);

  useEffect(() => {
    if (lightboxIdx === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % combined.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + combined.length) % combined.length
        );
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, combined.length]);

  return (
    <div className="space-y-10">
      {/* Chowmuhani Head Office & On-Site Leadership */}
      <div>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <Building2 className="size-4" />
              <span>{locale === "bn" ? "আমাদের কার্যালয় ও মাঠ পর্যায়ের নেতৃত্ব" : "Studio & Field Presence"}</span>
            </div>
            <h3 className="mt-1 text-balance text-xl font-bold text-foreground sm:text-2xl">
              {locale === "bn"
                ? "চৌমুহনী প্রধান কার্যালয় ও অন-সাইট ইঞ্জিনিয়ারিং"
                : "Chowmuhani Head Office & On-Site Supervision"}
            </h3>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3.5 text-primary" />
            <span>
              {locale === "bn"
                ? "পৌর বিপনী বিতান (৩য় তলা), ডি.বি রোড, চৌমুহনী"
                : "Paura Bipani Bitan (3rd Floor), D.B. Road, Chowmuhani"}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {officeItems.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card text-left transition-all duration-150 hover:border-primary/40 active:scale-[0.99]"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
                <Image
                  src={item.src}
                  alt={`${item.caption[locale]} — Home Art Architects`}
                  fill
                  sizes="(max-width: 768px) 46vw, 23vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-lg bg-slate-950/70 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                  <Expand className="size-3.5" />
                </div>
              </div>
              <div className="p-2.5 sm:p-3.5">
                <p className="line-clamp-2 text-pretty text-[11.5px] font-medium leading-snug text-foreground sm:text-[13px] sm:leading-relaxed">
                  {item.caption[locale]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Client Blueprint Booklet Handover Moments */}
      <div className="border-t border-border pt-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <FileCheck2 className="size-4" />
              <span>{locale === "bn" ? "ড্রয়িং বুকলেট হস্তান্তর" : "Client Deliveries"}</span>
            </div>
            <h3 className="mt-1 text-balance text-xl font-bold text-foreground sm:text-2xl">
              {locale === "bn"
                ? "ভবন মালিকদের হাতে পূর্ণাঙ্গ ড্রয়িং বুকলেট হস্তান্তর"
                : "Recent Blueprint Booklet Handovers"}
            </h3>
          </div>

          {handoverItems.length > 5 && (
            <button
              type="button"
              onClick={() => setShowAllHandovers(!showAllHandovers)}
              className="cursor-pointer rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {showAllHandovers
                ? locale === "bn"
                  ? "সংক্ষিপ্ত ভিউ"
                  : "Show Fewer"
                : locale === "bn"
                  ? `সবগুলো ছবি দেখুন (${handoverItems.length})`
                  : `View All ${handoverItems.length} Photos`}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {visibleHandovers.map((item, idx) => {
            const globalIndex = officeItems.length + idx;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIdx(globalIndex)}
                className="group relative aspect-4/5 cursor-pointer overflow-hidden rounded-2xl border border-border bg-muted text-left transition-colors duration-150 hover:border-primary/50"
              >
                <Image
                  src={item.src}
                  alt={`${item.caption[locale]} — Home Art Architects`}
                  fill
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 19vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-3 pt-10">
                  <p className="line-clamp-2 text-pretty text-xs font-medium leading-snug text-white">
                    {item.caption[locale]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && combined[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-red-600"
          >
            <X className="size-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + combined.length) % combined.length);
            }}
            aria-label="Previous photo"
            className="absolute left-4 z-10 flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary"
          >
            <ChevronLeft className="size-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % combined.length);
            }}
            aria-label="Next photo"
            className="absolute right-4 z-10 flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary"
          >
            <ChevronRight className="size-6" />
          </button>

          <div
            className="relative h-[82dvh] w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={combined[lightboxIdx].src}
              alt={combined[lightboxIdx].caption[locale]}
              fill
              sizes="95vw"
              className="object-contain"
            />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-xl bg-slate-900/90 px-4 py-3 text-xs font-medium text-white backdrop-blur-md sm:text-sm">
              <span>{combined[lightboxIdx].caption[locale]}</span>
              <span className="shrink-0 font-mono text-amber-400 tabular-nums">
                {lightboxIdx + 1} / {combined.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

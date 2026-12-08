"use client";

import Image from "next/image";
import { Award, Building2, ChevronLeft, ChevronRight, Expand, FileCheck2, MapPin, X } from "lucide-react";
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
      en: "Chowmuhani Head Office — Paura Bipani Bitan (3rd Floor), D.B. Road",
    },
  },
  {
    src: "/images/office/office-lounge.jpg",
    caption: {
      bn: "ক্লায়েন্ট কনসালটেশন ও ব্লুপ্রিন্ট ব্রিফিং লাউঞ্জ",
      en: "Client Architectural Consultation & Blueprint Briefing Lounge",
    },
  },
  {
    src: "/images/brand/founder-rezaul.jpg",
    caption: {
      bn: "ইঞ্জিঃ রেজাউল হক (B.Eng Civil, D.Arch, IDEB #57239) — প্রধান প্রকৌশলী",
      en: "Engr. Rezaul Hoque (B.Eng Civil, D.Arch, IDEB #57239) at Design Workstation",
    },
  },
  {
    src: "/images/brand/founder-site.jpg",
    caption: {
      bn: "সরাসরি নির্মাণ সাইটে কলাম ও ছাদ ঢালাই মান নিয়ন্ত্রণে ইঞ্জিঃ রেজাউল হক",
      en: "Engr. Rezaul Hoque Leading On-Site Column & Slab Quality Inspection",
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
}: {
  locale: Locale;
  officeGallery?: GalleryPhotoItem[];
  handoverGallery?: GalleryPhotoItem[];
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
    <div className="space-y-12">
      {/* Chowmuhani Head Office & On-Site Leadership */}
      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-foreground sm:text-xl">
                {locale === "bn"
                  ? "আমাদের চৌমুহনী প্রধান কার্যালয় ও অন-সাইট নেতৃত্ব"
                  : "Chowmuhani Head Office & Field Engineering Leadership"}
              </h3>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                <span>
                  {locale === "bn"
                    ? "পৌর বিপনী বিতান (পশ্চিম পাশের সিঁড়ি দিয়ে ৩য় তলায়), ডি.বি রোড, চৌমুহনী, নোয়াখালী"
                    : "Paura Bipani Bitan (3rd Floor via West Staircase), D.B. Road, Chowmuhani, Noakhali"}
                </span>
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
            <Award className="h-3.5 w-3.5 text-accent" />
            <span>IDEB Reg #57239</span>
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {officeItems.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg cursor-pointer"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
                <Image
                  src={item.src}
                  alt={item.caption[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/70 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs font-bold leading-snug text-foreground sm:text-sm">
                  {item.caption[locale]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Client Blueprint Booklet Handover Moments */}
      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-foreground sm:text-xl">
                {locale === "bn"
                  ? "সম্মানিত ভবন মালিকদের হাতে পূর্ণাঙ্গ ড্রয়িং বুকলেট হস্তান্তর"
                  : "Authentic Client Blueprint Handover & Site Verification Moments"}
              </h3>
              <p className="text-xs text-muted-foreground">
                {locale === "bn"
                  ? "বাঁধাইকৃত আর্কিটেকচারাল, BNBC স্ট্রাকচারাল, ৩ডি ভিউ, পৌর অনুমোদন শিট ও ব্যাংক BOQ হস্তান্তরের বাস্তব চিত্র"
                  : "Real handovers of bound A3 architectural, BNBC structural, 3D exterior, and municipal approval blueprint booklets"}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {handoverItems.map((item, idx) => {
            const globalIndex = officeItems.length + idx;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIdx(globalIndex)}
                className="group relative aspect-4/5 cursor-pointer overflow-hidden rounded-2xl border border-border bg-muted text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl"
              >
                <Image
                  src={item.src}
                  alt={item.caption[locale]}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-slate-950/70 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </div>
                <div className="absolute inset-x-3 bottom-3">
                  <p className="line-clamp-2 text-[11px] font-bold leading-snug text-white sm:text-xs">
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
            className="absolute top-5 right-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-red-600"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + combined.length) % combined.length);
            }}
            aria-label="Previous photo"
            className="absolute left-4 z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % combined.length);
            }}
            aria-label="Next photo"
            className="absolute right-4 z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div
            className="relative h-[82vh] w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={combined[lightboxIdx].src}
              alt={combined[lightboxIdx].caption[locale]}
              fill
              sizes="95vw"
              className="object-contain"
            />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-xl bg-slate-900/90 px-4 py-3 text-xs font-semibold text-white backdrop-blur-md sm:text-sm">
              <span>{combined[lightboxIdx].caption[locale]}</span>
              <span className="shrink-0 font-mono text-amber-400">
                {lightboxIdx + 1} / {combined.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

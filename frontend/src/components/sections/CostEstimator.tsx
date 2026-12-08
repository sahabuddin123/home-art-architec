"use client";

import Link from "next/link";
import { ArrowRight, Calculator, Layers3, MessageCircle, PackageCheck, Printer, Ruler } from "lucide-react";
import { useMemo, useState } from "react";
import { DEFAULT_SITE_SETTINGS, UI_DICTIONARY, type SiteSettings } from "@/data/siteData";
import { DEFAULT_CALCULATOR_RATES, type DynamicCalculatorRates } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { trackMarketingEvent } from "@/lib/tracking";

export function CostEstimator({
  locale,
  rates = DEFAULT_CALCULATOR_RATES,
  settings = DEFAULT_SITE_SETTINGS,
}: {
  locale: Locale;
  rates?: DynamicCalculatorRates;
  settings?: SiteSettings;
}) {
  const t = UI_DICTIONARY[locale].calculator;

  const [inputMode, setInputMode] = useState<"sqft" | "decimal" | "katha">("sqft");
  const [landUnits, setLandUnits] = useState<number>(5);
  const [buildingType, setBuildingType] = useState<"residential" | "duplex" | "commercial">("residential");
  const [areaPerFloor, setAreaPerFloor] = useState<number>(2200);
  const [floors, setFloors] = useState<number>(5);
  const [finish, setFinish] = useState<"standard" | "premium" | "luxury">("premium");
  const [foundation, setFoundation] = useState<"footing" | "pile">("pile");

  function handleLandUnitChange(val: number, mode: "decimal" | "katha") {
    setLandUnits(val);
    // 1 Decimal (শতক) = 435.6 sq.ft, 1 Katha = 720 sq.ft; ~78% typical municipal buildable footprint
    const grossSqft = mode === "decimal" ? val * 435.6 : val * 720;
    const buildableSqft = Math.max(600, Math.round((grossSqft * 0.78) / 50) * 50);
    setAreaPerFloor(Math.min(12000, buildableSqft));
  }

  const calculation = useMemo(() => {
    const safeArea = Math.max(600, Math.min(25000, areaPerFloor || 1500));
    const safeFloors = Math.max(1, Math.min(15, floors || 1));
    const totalArea = safeArea * safeFloors;

    const baseRateByFinish = {
      standard: rates.standardRateSqft || 2350,
      premium: rates.premiumRateSqft || 2850,
      luxury: rates.luxuryRateSqft || 3550,
    }[finish];

    const typeMultiplier = {
      residential: 1.0,
      duplex: rates.duplexMultiplier || 1.08,
      commercial: rates.commercialMultiplier || 1.12,
    }[buildingType];

    const foundationAdder =
      foundation === "pile" ? rates.pileAdderSqft || 320 : rates.footingAdderSqft || 110;
    const storeyFactor = safeFloors > 6 ? 1.07 : 1.0;

    const ratePerSqft = Math.round((baseRateByFinish * typeMultiplier + foundationAdder) * storeyFactor);
    const totalBudgetBdt = totalArea * ratePerSqft;

    // Phase-wise budget split
    const subStructurePct = foundation === "pile" ? 0.22 : 0.15;
    const rccFramePct = 0.34;
    const finishingPct = 0.30;
    const mepPct = 1 - (subStructurePct + rccFramePct + finishingPct);

    const phases = [
      {
        label:
          locale === "bn"
            ? "ফাউন্ডেশন ও গ্রেড বিম পর্যন্ত"
            : "Substructure & Foundation",
        pct: Math.round(subStructurePct * 100),
        lakh: Math.round((totalBudgetBdt * subStructurePct) / 100000).toLocaleString("en-IN"),
      },
      {
        label:
          locale === "bn"
            ? "কলাম, বিম ও ছাদ আরসিসি কাঠামো"
            : "RCC Columns, Beams & Slabs",
        pct: Math.round(rccFramePct * 100),
        lakh: Math.round((totalBudgetBdt * rccFramePct) / 100000).toLocaleString("en-IN"),
      },
      {
        label:
          locale === "bn"
            ? "ইট, প্লাস্টার, টাইলস, দরজা-জানালা ও রঙ"
            : "Brickwork, Plaster, Tiles & Finishes",
        pct: Math.round(finishingPct * 100),
        lakh: Math.round((totalBudgetBdt * finishingPct) / 100000).toLocaleString("en-IN"),
      },
      {
        label:
          locale === "bn"
            ? "ইলেকট্রিক্যাল, প্লাম্বিং ও স্যানিটারি (MEP)"
            : "Electrical, Plumbing & Sanitary (MEP)",
        pct: Math.round(mepPct * 100),
        lakh: Math.round((totalBudgetBdt * mepPct) / 100000).toLocaleString("en-IN"),
      },
    ];

    // Approximate engineering material thumb-rules dynamically controlled from Admin
    const rodKgPerSqft =
      foundation === "pile" ? rates.rodKgPerSqftPile || 4.8 : rates.rodKgPerSqftFooting || 3.9;
    const rodTons = ((totalArea * rodKgPerSqft) / 1000).toFixed(1);
    const cementBags = Math.round(
      totalArea *
        (foundation === "pile"
          ? rates.cementBagsPerSqftPile || 0.48
          : rates.cementBagsPerSqftFooting || 0.42)
    );
    const bricksCount = Math.round(
      totalArea *
        (buildingType === "commercial"
          ? rates.bricksPerSqftCommercial || 19
          : rates.bricksPerSqftResidential || 26)
    );
    const stoneChipsCft = Math.round(totalArea * (foundation === "pile" ? 0.92 : 0.78));
    const sandCft = Math.round(totalArea * 1.35);

    return {
      safeArea,
      safeFloors,
      totalArea,
      ratePerSqft,
      totalBudgetBdt,
      croreFormatted: (totalBudgetBdt / 10000000).toFixed(2),
      lakhFormatted: Math.round(totalBudgetBdt / 100000).toLocaleString("en-IN"),
      rodTons,
      cementBags: cementBags.toLocaleString("en-IN"),
      bricksCount: bricksCount.toLocaleString("en-IN"),
      stoneChipsCft: stoneChipsCft.toLocaleString("en-IN"),
      sandCft: sandCft.toLocaleString("en-IN"),
      phases,
    };
  }, [areaPerFloor, buildingType, finish, floors, foundation, locale, rates]);

  const waEstimateSummary = encodeURIComponent(
    locale === "bn"
      ? `আসসালামু আলাইকুম ইঞ্জিঃ রেজাউল হক ভাই, ওয়েবসাইট BOQ ক্যালকুলেটর থেকে হিসাব করলাম:\n• ভবন: ${t.types[buildingType]}\n• প্রতি তলা: ${calculation.safeArea} Sq.Ft × ${calculation.safeFloors} তলা (মোট ${calculation.totalArea} Sq.Ft)\n• ফাউন্ডেশন: ${t.foundations[foundation]}\n• আনুমানিক বাজেট: ~৳ ${calculation.lakhFormatted} লক্ষ\nআমি আমার জমির জন্য নিখুঁত ডিজাইন ও BOQ কোটেশন জানতে চাই।`
      : `Hello Engr. Rezaul Hoque, I calculated a preliminary BOQ on your website:\n• Type: ${t.types[buildingType]}\n• Footprint: ${calculation.safeArea} Sq.Ft × ${calculation.safeFloors} Floors (${calculation.totalArea} Sq.Ft)\n• Foundation: ${t.foundations[foundation]}\n• Estimated Budget: ~BDT ${calculation.lakhFormatted} Lakh\nI would like to discuss an exact design & BOQ package.`
  );

  return (
    <div className="grid gap-6 rounded-2xl border border-border bg-card p-4 shadow-xs sm:gap-8 sm:rounded-3xl sm:p-8 lg:grid-cols-12">
      {/* Controls */}
      <div className="space-y-5 sm:space-y-6 lg:col-span-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Calculator className="size-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground sm:text-lg">
                {locale === "bn" ? "প্রজেক্ট প্যারামিটার ও জমির মাপ" : "Plot Size & Building Parameters"}
              </h3>
              <p className="text-xs text-muted-foreground">
                {locale === "bn"
                  ? "শতক, কাঠা অথবা সরাসরি বর্গফুটে হিসাব করুন"
                  : "Calculate in Sq.Ft, Decimal (Shatak), or Katha"}
              </p>
            </div>
          </div>

          {/* Native Segmented Control on Mobile / Pill Switch on Desktop */}
          <div className="grid w-full grid-cols-3 rounded-xl border border-border bg-background p-1 text-xs font-semibold sm:inline-flex sm:w-auto">
            {(
              [
                { k: "sqft", bn: "বর্গফুট", en: "Sq.Ft" },
                { k: "decimal", bn: "শতক", en: "Decimal" },
                { k: "katha", bn: "কাঠা", en: "Katha" },
              ] as const
            ).map((u) => (
              <button
                key={u.k}
                type="button"
                onClick={() => {
                  setInputMode(u.k);
                  if (u.k !== "sqft") handleLandUnitChange(landUnits, u.k);
                }}
                className={`min-h-9 cursor-pointer rounded-lg px-2.5 py-1.5 text-center transition-colors active:scale-[0.98] ${
                  inputMode === u.k ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {locale === "bn" ? u.bn : u.en}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Land Converter Helper */}
        {inputMode !== "sqft" && (
          <div className="rounded-2xl border border-primary/25 bg-primary/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="land-unit-slider" className="flex items-center gap-1.5 text-sm font-bold text-primary">
                <Ruler className="h-4 w-4" />
                <span>
                  {inputMode === "decimal"
                    ? locale === "bn"
                      ? "জমির পরিমাণ (শতক / শতাংশ)"
                      : "Total Land Size (Decimal / Shatak)"
                    : locale === "bn"
                      ? "জমির পরিমাণ (কাঠা)"
                      : "Total Land Size (Katha)"}
                </span>
              </label>
              <span className="rounded-lg bg-primary px-3 py-1 text-xs font-bold text-white">
                {landUnits}{" "}
                {inputMode === "decimal"
                  ? locale === "bn"
                    ? "শতক"
                    : "Decimal"
                  : locale === "bn"
                    ? "কাঠা"
                    : "Katha"}{" "}
                → ~{areaPerFloor.toLocaleString()} Sq.Ft ({locale === "bn" ? "সেটব্যাক বাদে" : "78% Buildable"})
              </span>
            </div>
            <input
              id="land-unit-slider"
              type="range"
              min={2}
              max={30}
              step={0.5}
              value={landUnits}
              onChange={(e) => handleLandUnitChange(Number(e.target.value), inputMode)}
              className="mt-3 w-full cursor-pointer accent-primary"
            />
            <p className="mt-1 text-[11px] text-muted-foreground">
              {locale === "bn"
                ? "১ শতক = ৪৩৫.৬ বর্গফুট | ১ কাঠা = ৭২০ বর্গফুট (পৌর বিধির সেটব্যাক বাদ দিয়ে আনুমানিক ৭৮% ফ্লোর এরিয়া ধরা হয়েছে)"
                : "1 Decimal = 435.6 Sq.Ft | 1 Katha = 720 Sq.Ft (Calculated at ~78% net buildable floor footprint after setbacks)"}
            </p>
          </div>
        )}

        {/* Building Type */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">{t.buildingType}</label>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {(["residential", "duplex", "commercial"] as const).map((typeKey) => (
              <button
                key={typeKey}
                type="button"
                onClick={() => {
                  setBuildingType(typeKey);
                  trackMarketingEvent(
                    "CustomizeProduct",
                    { calculator_field: "buildingType", value: typeKey },
                    { sendServerCapi: false, locale }
                  );
                }}
                className={`min-h-11 cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all active:scale-[0.98] ${
                  buildingType === typeKey
                    ? "border-primary bg-primary text-white shadow-2xs"
                    : "border-border bg-background text-foreground hover:border-primary/50"
                }`}
              >
                {t.types[typeKey]}
              </button>
            ))}
          </div>
        </div>

        {/* Sliders: Area & Floors */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background p-4">
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor="calc-area" className="text-sm font-semibold text-foreground">
                {t.areaPerFloor}
              </label>
              <span className="rounded-lg bg-primary/10 px-2.5 py-0.5 text-sm font-bold text-primary">
                {areaPerFloor.toLocaleString()} sq.ft
              </span>
            </div>
            <input
              id="calc-area"
              type="range"
              min={600}
              max={12000}
              step={50}
              value={areaPerFloor}
              onChange={(e) => setAreaPerFloor(Number(e.target.value))}
              className="h-7 w-full cursor-pointer accent-primary"
            />
            <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
              <span>600 sq.ft</span>
              <span>6,000 sq.ft</span>
              <span>12,000 sq.ft</span>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-background p-4">
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor="calc-floors" className="text-sm font-semibold text-foreground">
                {t.numberOfFloors}
              </label>
              <span className="rounded-lg bg-accent/15 px-2.5 py-0.5 text-sm font-bold text-accent">
                {floors} {locale === "bn" ? "তলা" : "Floors"}
              </span>
            </div>
            <input
              id="calc-floors"
              type="range"
              min={1}
              max={12}
              step={1}
              value={floors}
              onChange={(e) => setFloors(Number(e.target.value))}
              className="h-7 w-full cursor-pointer accent-accent"
            />
            <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
              <span>1</span>
              <span>6 (G+5)</span>
              <span>12</span>
            </div>
          </div>
        </div>

        {/* Foundation & Finish */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">{t.foundationType}</label>
            <div className="flex flex-col gap-2">
              {(["footing", "pile"] as const).map((fKey) => (
                <button
                  key={fKey}
                  type="button"
                  onClick={() => setFoundation(fKey)}
                  className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                    foundation === fKey
                      ? "border-primary bg-primary/10 font-semibold text-primary"
                      : "border-border bg-background text-foreground hover:border-primary/40"
                  }`}
                >
                  {t.foundations[fKey]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">{t.finishQuality}</label>
            <div className="flex flex-col gap-2">
              {(["standard", "premium", "luxury"] as const).map((qKey) => (
                <button
                  key={qKey}
                  type="button"
                  onClick={() => setFinish(qKey)}
                  className={`cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-all ${
                    finish === qKey
                      ? "border-accent bg-accent/10 font-semibold text-accent"
                      : "border-border bg-background text-foreground hover:border-accent/40"
                  }`}
                >
                  {t.finishes[qKey]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Phase-by-Phase Cost Breakdown Bar */}
        <div className="rounded-2xl border border-border bg-background p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground">
            {locale === "bn"
              ? "ধাপভিত্তিক আনুমানিক বাজেট বিভাজন (Cashflow Milestones)"
              : "Phase-Wise Construction Budget Split"}
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {calculation.phases.map((ph, idx) => (
              <div key={idx} className="rounded-xl border border-border/80 bg-card p-3">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span>{ph.label}</span>
                  <span className="text-primary">{ph.pct}%</span>
                </div>
                <p className="mt-1 text-sm font-extrabold text-accent">
                  ~৳ {ph.lakh} {locale === "bn" ? "লক্ষ" : "Lakh"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Results Output */}
      <div className="flex flex-col justify-between rounded-2xl bg-slate-950 p-6 text-white lg:col-span-5">
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-amber-400">
                {t.estimatedTotal}
              </p>
              <p className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                ৳ {calculation.lakhFormatted}{" "}
                <span className="text-lg font-semibold text-amber-400">
                  {locale === "bn" ? "লক্ষ" : "Lakh"}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                (~৳ {calculation.croreFormatted} {locale === "bn" ? "কোটি" : "Crore BDT"} • ৳{" "}
                {calculation.ratePerSqft}/sq.ft)
              </p>
            </div>
            <Layers3 className="h-9 w-9 text-amber-400/80" aria-hidden="true" />
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-sm">
            <span className="text-slate-400">{t.totalBuiltArea}</span>
            <span className="font-bold text-white">
              {calculation.totalArea.toLocaleString()} Sq.Ft
            </span>
          </div>

          <div>
            <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <PackageCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>{t.approxMaterials}</span>
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-center">
                <p className="text-base font-bold text-amber-400">{calculation.rodTons}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{t.rodTons}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-center">
                <p className="text-base font-bold text-blue-400">{calculation.cementBags}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{t.cementBags}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-center">
                <p className="text-base font-bold text-emerald-400">{calculation.bricksCount}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{t.bricksCount}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-center">
                <p className="text-base font-bold text-purple-300">{calculation.stoneChipsCft}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {locale === "bn" ? "পাথর/খোয়া (CFT)" : "Stone Chips (CFT)"}
                </p>
              </div>
              <div className="col-span-2 rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-center">
                <p className="text-base font-bold text-cyan-300 tabular-nums">{calculation.sandCft}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {locale === "bn" ? "সিলেট ও লোকাল বালি (CFT)" : "Sylhet & Local Sand (CFT)"}
                </p>
              </div>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-slate-400">{t.disclaimer}</p>
        </div>

        <div className="mt-6 space-y-2.5">
          <Link
            href={`/${locale}/contact?service=cost-estimating-boq&area=${areaPerFloor}&floors=${floors}`}
            onClick={() =>
              trackMarketingEvent(
                "Schedule",
                {
                  source: "cost_estimator",
                  estimated_bdt: calculation.totalBudgetBdt,
                  total_sqft: calculation.totalArea,
                },
                { locale }
              )
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:bg-orange-600"
          >
            <span>{t.getExactBoq}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={`https://wa.me/${settings.contact.whatsappDigits}?text=${waEstimateSummary}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackMarketingEvent("Contact", { source: "boq_whatsapp_share" }, { locale })}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-600/20 px-3 py-2.5 text-xs font-bold text-emerald-300 hover:bg-emerald-600/30"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{locale === "bn" ? "WhatsApp এ পাঠান" : "Send to WhatsApp"}</span>
            </a>
            <button
              type="button"
              onClick={() => typeof window !== "undefined" && window.print()}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs font-bold text-slate-200 hover:border-slate-500"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{locale === "bn" ? "প্রিন্ট / PDF সেভ" : "Print / Save PDF"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

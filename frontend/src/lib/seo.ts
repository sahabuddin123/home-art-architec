import type { TestimonialItem } from "@/data/extendedData";
import type { FaqItem, ProjectItem, ServiceItem, SiteSettings } from "@/data/siteData";
import type { Locale } from "@/lib/i18n";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://homeartarchitects.com";

export function getSiteUrl(): string {
  return SITE_URL.replace(/\/$/, "");
}

/**
 * Formats page <title> to stay within the optimal 50–60 character SERP window
 * in the page's own language (/bn Bengali, /en English) without duplicate suffixes.
 */
export function formatSeoTitle(primary: string, locale: Locale): { absolute: string } {
  const clean = primary.replace(/\s+/g, " ").trim();
  const brandFull = locale === "bn" ? "হোম আর্ট আর্কিটেক্টস্" : "Home Art Architects";
  const brandShort = locale === "bn" ? "হোম আর্ট" : "Home Art";
  const hasBrand = /home art|হোম আর্ট/i.test(clean);

  const trimWords = (str: string, maxLen: number): string => {
    if (str.length <= maxLen) return str;
    const sliced = str.slice(0, maxLen);
    const lastSpace = sliced.lastIndexOf(" ");
    return (lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[\s,—–\-|:]+$/, "");
  };

  if (hasBrand) {
    return { absolute: trimWords(clean, 60) };
  }
  if (clean.length + 3 + brandFull.length <= 60) {
    return { absolute: `${clean} | ${brandFull}` };
  }
  if (clean.length + 3 + brandShort.length <= 60) {
    return { absolute: `${clean} | ${brandShort}` };
  }
  const maxPrimary = 60 - 3 - brandShort.length;
  return { absolute: `${trimWords(clean, maxPrimary)} | ${brandShort}` };
}

/**
 * Formats <meta name="description"> to hit the 140–160 character SEO sweet spot
 * in the page's own language using only verified firm credentials.
 */
export function formatSeoDescription(raw: string, locale: Locale): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  const suffix =
    locale === "bn"
      ? " চৌমুহনী, নোয়াখালী — হোম আর্ট আর্কিটেক্টস্ (ইঞ্জিঃ রেজাউল হক, IDEB #57239, কল: 01622-017355)।"
      : " Consult Home Art Architects (Engr. Rezaul Hoque, IDEB #57239) in Chowmuhani, Noakhali — +880 1622-017355.";

  const combined = clean.length < 140 ? `${clean.replace(/[।.]+$/, "")}.${suffix}` : clean;

  if (combined.length <= 160) {
    return combined;
  }

  const sliced = combined.slice(0, 158);
  const lastSpace = sliced.lastIndexOf(" ");
  const trimmed = (lastSpace > 115 ? sliced.slice(0, lastSpace) : sliced).replace(/[\s,;—–\-|:]+$/, "");
  const endPunct = locale === "bn" ? "।" : ".";
  return /[।.!?]$/.test(trimmed) ? trimmed : `${trimmed}${endPunct}`;
}

/**
 * Builds canonical + hreflang alternates (bn-BD, en-US, x-default) for any route.
 */
export function buildPageAlternates(locale: Locale, routePath = "") {
  const baseUrl = getSiteUrl();
  return {
    canonical: `${baseUrl}/${locale}${routePath}`,
    languages: {
      "bn-BD": `${baseUrl}/bn${routePath}`,
      "en-US": `${baseUrl}/en${routePath}`,
      "x-default": `${baseUrl}/bn${routePath}`,
    },
  };
}

/**
 * High-intent search keyword clusters (Google Keyword Planner + ChatGPT/Gemini AEO/GEO queries)
 * Includes common phonetic & regional transliteration variants used across Greater Noakhali & Bangladesh:
 * Chowmuhani / Chowmuhuni / Choumuhani / Chaumuhani / Begumganj / Begumgonj / Maijdee / Maijdi / Laxmipur / Comilla.
 */
export const SEO_KEYWORD_CLUSTERS = {
  coreLocalEn: [
    "chowmuhani engineer",
    "chowmuhuni engineer",
    "choumuhani engineer",
    "chaumuhani civil engineer",
    "civil engineer in chowmuhani",
    "best civil engineer in chowmuhani",
    "best civil engineer in noakhali",
    "noakhali engineer",
    "architect in chowmuhani",
    "architect in chowmuhuni",
    "architect in noakhali",
    "architecture firm in noakhali",
    "building design in chowmuhani",
    "building design in noakhali",
    "structural engineer in noakhali",
    "begumganj civil engineer",
    "begumgonj engineer",
    "maijdee civil engineer",
    "maijdi building design",
    "Home Art Architects",
    "Home Art Architects Chowmuhani",
    "Engr Rezaul Hoque",
    "Engineer Rezaul Hoque Chowmuhani",
    "IDEB 57239",
  ],
  coreLocalBn: [
    "চৌমুহনী ইঞ্জিনিয়ার",
    "চৌমুহনি ইঞ্জিনিয়ার",
    "চৌমুহনী সিভিল ইঞ্জিনিয়ার",
    "নোয়াখালী সিভিল ইঞ্জিনিয়ার",
    "নোয়াখালীর সেরা ইঞ্জিনিয়ার",
    "চৌমুহনী আর্কিটেক্ট",
    "নোয়াখালী আর্কিটেক্ট অফিস",
    "হোম আর্ট আর্কিটেক্টস্",
    "ইঞ্জিঃ রেজাউল হক",
    "চৌমুহনী বিল্ডিং ডিজাইন",
    "নোয়াখালী বাড়ির ডিজাইন",
    "বেগমগঞ্জ ইঞ্জিনিয়ার",
    "মাইজদী বিল্ডিং প্ল্যান",
  ],
  servicesEn: [
    "duplex house design in noakhali",
    "duplex building design bangladesh",
    "3d building design chowmuhani",
    "modern house plan noakhali",
    "2d floor plan design bangladesh",
    "BNBC structural design engineer",
    "building retrofitting bangladesh",
    "construction supervision noakhali",
    "interior design chowmuhani noakhali",
  ],
  servicesBn: [
    "ডুপ্লেক্স বাড়ির ডিজাইন নোয়াখালী",
    "বাড়ির নকশা ও প্ল্যান",
    "৩ডি বাড়ির ডিজাইন",
    "স্ট্রাকচারাল ডিজাইন ইঞ্জিনিয়ার",
    "বিল্ডিং কনস্ট্রাকশন সুপারভিশন",
    "কম খরচে আধুনিক বাড়ির ডিজাইন",
  ],
  soilAndSurveyEn: [
    "soil test in noakhali",
    "soil test in chowmuhani",
    "soil test in chowmuhuni",
    "soil test company in feni",
    "soil test in lakshmipur",
    "laxmipur soil test",
    "SPT soil test bangladesh",
    "digital land survey chowmuhani",
    "total station survey noakhali",
  ],
  soilAndSurveyBn: [
    "সয়েল টেস্ট নোয়াখালী",
    "মাটি পরীক্ষা চৌমুহনী",
    "ফেনী সয়েল টেস্ট",
    "লক্ষ্মীপুর সয়েল টেস্ট",
    "ডিজিটাল ল্যান্ড সার্ভে নোয়াখালী",
    "টোটাল স্টেশন জমি মাপ",
  ],
  approvalAndCostEn: [
    "chowmuhani paurashava plan approval",
    "chowmuhuni pourashava building plan",
    "noakhali municipality building plan pass",
    "upazila parishad building plan approval",
    "CDA plan approval engineer chattogram",
    "bank loan building estimate noakhali",
    "house building cost calculator bangladesh",
    "building BOQ estimate engineer",
  ],
  approvalAndCostBn: [
    "চৌমুহনী পৌরসভা প্ল্যান অনুমোদন",
    "নোয়াখালী পৌরসভা বিল্ডিং প্ল্যান পাশ",
    "উপজেলা পরিষদ প্ল্যান অনুমোদন",
    "সিডিএ প্ল্যান অনুমোদন",
    "ব্যাংক লোন এস্টিমেট ইঞ্জিনিয়ার",
    "বাড়ি তৈরির খরচ ক্যালকুলেটর",
  ],
  regionalDistrictsEn: [
    "sonaimuri building engineer",
    "chatkhil civil engineer",
    "senbagh building design",
    "companiganj basurhat architect",
    "kabirhat building plan",
    "feni building design firm",
    "daganbhuiyan civil engineer",
    "lakshmipur building design",
    "laxmipur architect",
    "cumilla building engineer",
    "comilla architect firm",
    "chandpur building design",
    "chattogram structural engineer",
    "NRB home building consultant bangladesh",
  ],
} as const;

export function buildSeoKeywords(
  options: {
    locale?: Locale;
    focus?: "home" | "services" | "projects" | "soil" | "approval" | "calculator" | "about" | "contact";
    extra?: string[];
    dynamicKeywords?: string[];
  } = {}
): string[] {
  const { focus = "home", extra = [], dynamicKeywords = [] } = options;

  const base = [
    ...dynamicKeywords,
    ...extra,
    ...SEO_KEYWORD_CLUSTERS.coreLocalEn,
    ...SEO_KEYWORD_CLUSTERS.coreLocalBn,
  ];

  if (focus === "home" || focus === "services") {
    base.push(
      ...SEO_KEYWORD_CLUSTERS.servicesEn,
      ...SEO_KEYWORD_CLUSTERS.servicesBn,
      ...SEO_KEYWORD_CLUSTERS.soilAndSurveyEn,
      ...SEO_KEYWORD_CLUSTERS.approvalAndCostEn,
      ...SEO_KEYWORD_CLUSTERS.regionalDistrictsEn
    );
  } else if (focus === "soil") {
    base.push(
      ...SEO_KEYWORD_CLUSTERS.soilAndSurveyEn,
      ...SEO_KEYWORD_CLUSTERS.soilAndSurveyBn,
      ...SEO_KEYWORD_CLUSTERS.regionalDistrictsEn
    );
  } else if (focus === "approval" || focus === "calculator") {
    base.push(
      ...SEO_KEYWORD_CLUSTERS.approvalAndCostEn,
      ...SEO_KEYWORD_CLUSTERS.approvalAndCostBn
    );
  } else {
    base.push(
      ...SEO_KEYWORD_CLUSTERS.servicesEn,
      ...SEO_KEYWORD_CLUSTERS.regionalDistrictsEn
    );
  }

  return Array.from(new Set(base.map((k) => k.trim()).filter(Boolean)));
}

const REGIONAL_AREAS_WITH_VARIANTS = [
  { name: "Chowmuhani", alternateName: ["Chowmuhuni", "Choumuhani", "Chaumuhani", "চৌমুহনী", "চৌমুহনি"] },
  { name: "Begumganj", alternateName: ["Begumgonj", "বেগমগঞ্জ"] },
  { name: "Noakhali", alternateName: ["Maijdee", "Maijdi", "Maijdee Court", "নোয়াখালী", "মাইজদী"] },
  { name: "Sonaimuri", alternateName: ["সোনাইমুড়ী", "Amishapara", "আমিশাপাড়া"] },
  { name: "Chatkhil", alternateName: ["চাটখিল"] },
  { name: "Senbagh", alternateName: ["Senbag", "সেনবাগ"] },
  { name: "Companiganj", alternateName: ["Basurhat", "কোম্পানীগঞ্জ", "বসুরহাট"] },
  { name: "Kabirhat", alternateName: ["কবিরহাট"] },
  { name: "Feni", alternateName: ["Feni Sadar", "Daganbhuiyan", "ফেনী"] },
  { name: "Lakshmipur", alternateName: ["Laxmipur", "Raipur", "Ramganj", "লক্ষ্মীপুর"] },
  { name: "Cumilla", alternateName: ["Comilla", "কুমিল্লা"] },
  { name: "Chandpur", alternateName: ["চাঁদপুর"] },
  { name: "Chattogram", alternateName: ["Chittagong", "CDA Area", "চট্টগ্রাম"] },
];

export function buildUnifiedJsonLd(params: {
  locale: Locale;
  settings: SiteSettings;
  services: ServiceItem[];
  projects?: ProjectItem[];
  faqs?: FaqItem[];
  testimonials?: TestimonialItem[];
  pagePath?: string;
  pageTitle?: string;
  breadcrumbs?: Array<{ name: string; path: string }>;
}) {
  const { locale, settings, services, projects, faqs, testimonials, pagePath = "", breadcrumbs } = params;
  const baseUrl = getSiteUrl();
  const pageUrl = `${baseUrl}/${locale}${pagePath}`;
  const keywordString = buildSeoKeywords({
    locale,
    dynamicKeywords: settings.seoKeywords,
  })
    .slice(0, 45)
    .join(", ");

  const localBusinessNode: Record<string, unknown> = {
    "@type": ["LocalBusiness", "ProfessionalService", "GeneralContractor"],
    "@id": `${baseUrl}/#organization`,
    name: "Home Art Architects",
    alternateName: [
      "হোম আর্ট আর্কিটেক্টস্",
      "Home Art Architect's & Engineering",
      "Home Art Architects Chowmuhani",
      "Home Art Architects Chowmuhuni",
      "Chowmuhani Civil Engineer & Architect Office",
    ],
    additionalType: [
      "https://schema.org/Architect",
      "https://www.wikidata.org/wiki/Q13582652",
    ],
    slogan: "Today's work, Tomorrow's Heritage",
    description:
      locale === "bn"
        ? "ইঞ্জিঃ রেজাউল হকের (IDEB #57239) নেতৃত্বে চৌমুহনী ও নোয়াখালীর শীর্ষস্থানীয় বিল্ডিং ডিজাইন, আর্কিটেকচারাল ও BNBC স্ট্রাকচারাল ইঞ্জিনিয়ারিং, ৩ডি ডিজাইন, সয়েল টেস্ট, ডিজিটাল সার্ভে এবং পৌরসভা/সিডিএ প্ল্যান অনুমোদন প্রতিষ্ঠান।"
        : "Premier Civil Engineering & Architectural Consultancy in Chowmuhani (Chowmuhuni), Begumganj, Noakhali led by Engr. Rezaul Hoque (B.Eng Civil, D.Arch, IDEB #57239). Specializing in BNBC structural design, 3D duplex & apartment plans, SPT soil testing, digital land survey, and Paurashava/CDA approvals.",
    keywords: keywordString,
    url: baseUrl,
    logo: `${baseUrl}/images/brand/logo-fb.jpg`,
    image: [
      `${baseUrl}/images/office/office-desk-logo.jpg`,
      `${baseUrl}/images/projects/proj-duplex-1.jpg`,
      `${baseUrl}/images/projects/completed-villa-front.jpg`,
      `${baseUrl}/images/brand/founder-rezaul.jpg`,
    ],
    telephone: "+880 1622-017355",
    email: settings.contact.emailOfficial,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Paura Bipani Bitan, 3rd Floor, D.B. Road, Chowmuhani",
      addressLocality: "Begumganj",
      addressRegion: "Noakhali",
      postalCode: settings.contact.geo.postalCode || "3821",
      addressCountry: "BD",
    },
      geo: {
        "@type": "GeoCoordinates",
        latitude: settings.contact.geo.latitude,
        longitude: settings.contact.geo.longitude,
      },
      hasMap: "https://maps.app.goo.gl/KFe6DdDL1AYh8c7z9",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "09:00",
          closes: "21:00",
        },
      ],
      areaServed: REGIONAL_AREAS_WITH_VARIANTS.map((area) => ({
        "@type": "City",
        name: area.name,
        alternateName: area.alternateName,
      })),
      knowsAbout: [
        "Civil Engineering in Chowmuhani & Noakhali",
        "Architectural Building Plan & 3D Duplex Design",
        "BNBC-2020 Earthquake-Resistant Structural Engineering",
        "Geotechnical SPT Soil Testing & Borehole Investigation",
        "Total Station Digital Land Survey",
        "Chowmuhani & Noakhali Paurashava Building Plan Approval",
        "CDA (Chattogram Development Authority) Plan Approval",
        "Bank Home Loan BOQ & Construction Cost Estimation",
        "Building Retrofitting & On-Site Rebar Supervision",
      ],
      founder: {
        "@id": `${baseUrl}/#founder`,
      },
      sameAs: [
        settings.contact.facebookPage,
        settings.founder.facebookProfile,
        `https://wa.me/${settings.contact.whatsappDigits}`,
        "https://maps.app.goo.gl/KFe6DdDL1AYh8c7z9",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+8801835172277",
          contactType: "customer service",
          availableLanguage: ["Bengali", "English"],
          areaServed: "BD",
        },
        {
          "@type": "ContactPoint",
          telephone: "+8801622017355",
          contactType: "technical support",
          availableLanguage: ["Bengali", "English"],
          areaServed: "BD",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: locale === "bn" ? "স্থাপত্য ও প্রকৌশল সেবাসমূহ" : "Architectural & Civil Engineering Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title[locale],
            description: s.shortDescription[locale],
            url: `${baseUrl}/${locale}/services/${s.slug}`,
          },
        })),
      },
  };

  if (testimonials && testimonials.length > 0) {
    const validRatings = testimonials.map((tm) => Math.min(5, Math.max(1, Number(tm.rating) || 5)));
    const avgRating = Number(
      (validRatings.reduce((sum, r) => sum + r, 0) / validRatings.length).toFixed(1)
    );
    localBusinessNode.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: avgRating,
      bestRating: 5,
      worstRating: 1,
      reviewCount: testimonials.length,
    };
    localBusinessNode.review = testimonials.map((tm) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: tm.clientName[locale] || tm.clientName.en,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: Math.min(5, Math.max(1, Number(tm.rating) || 5)),
        bestRating: 5,
      },
      name: tm.projectType?.[locale] || tm.projectType?.en || "Engineering & Architectural Review",
      reviewBody: tm.quote[locale] || tm.quote.en,
    }));
  }

  const graph: Array<Record<string, unknown>> = [
    localBusinessNode,
    {
      "@type": "Person",
      "@id": `${baseUrl}/#founder`,
      name: "Engr. Rezaul Hoque",
      alternateName: [
        "ইঞ্জিঃ রেজাউল হক",
        "Engineer Rezaul Hoque",
        "Rezaul Hoque Civil Engineer Chowmuhani",
        "Kazi Reza",
      ],
      jobTitle: "Managing Director & Principal Civil Engineer",
      identifier: "IDEB-57239",
      image: `${baseUrl}${settings.founder.image}`,
      worksFor: {
        "@id": `${baseUrl}/#organization`,
      },
      workLocation: {
        "@type": "Place",
        name: "Paura Bipani Bitan (3rd Floor), D.B. Road, Chowmuhani, Begumganj, Noakhali",
      },
      knowsAbout: [
        "Civil Engineering",
        "Architectural Design",
        "BNBC Structural Engineering",
        "Geotechnical Soil Testing (SPT)",
        "Building Retrofitting",
        "Municipality & CDA Building Plan Approval",
        "3D Architectural Visualization",
        "Commercial Construction Supervision",
      ],
      sameAs: [settings.founder.facebookProfile],
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Home Art Architects",
      alternateName: "হোম আর্ট আর্কিটেক্টস্ — Chowmuhani & Noakhali Civil Engineer & Architect",
      keywords: keywordString,
      inLanguage: ["bn-BD", "en-US"],
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: params.pageTitle || `${settings.brandName[locale]} — ${settings.subBrand[locale]}`,
      keywords: keywordString,
      isPartOf: { "@id": `${baseUrl}/#website` },
      about: { "@id": `${baseUrl}/#organization` },
      inLanguage: locale === "bn" ? "bn-BD" : "en-US",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["[data-aeo-summary]", "h1", "[data-aeo-faq]"],
      },
    },
  ];

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question[locale],
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer[locale],
        },
      })),
    });
  }

  if (projects && projects.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#portfolio`,
      name: locale === "bn" ? "হোম আর্ট আর্কিটেক্টস্ প্রজেক্ট পোর্টফোলিও" : "Home Art Architects Project Portfolio",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${baseUrl}/${locale}/projects/${p.slug}`,
        name: p.title[locale],
      })),
    });
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumbs`,
      itemListElement: breadcrumbs.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.name,
        item: `${baseUrl}${b.path}`,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

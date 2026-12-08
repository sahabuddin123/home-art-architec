import type { FaqItem, ProjectItem, ServiceItem, SiteSettings } from "@/data/siteData";
import type { Locale } from "@/lib/i18n";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://homeartarchitects.com";

export function getSiteUrl(): string {
  return SITE_URL.replace(/\/$/, "");
}

export function buildUnifiedJsonLd(params: {
  locale: Locale;
  settings: SiteSettings;
  services: ServiceItem[];
  projects?: ProjectItem[];
  faqs?: FaqItem[];
  pagePath?: string;
  pageTitle?: string;
  breadcrumbs?: Array<{ name: string; path: string }>;
}) {
  const { locale, settings, services, projects, faqs, pagePath = "", breadcrumbs } = params;
  const baseUrl = getSiteUrl();
  const pageUrl = `${baseUrl}/${locale}${pagePath}`;

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": ["LocalBusiness", "ProfessionalService", "GeneralContractor"],
      "@id": `${baseUrl}/#organization`,
      name: "Home Art Architects",
      alternateName: ["হোম আর্ট আর্কিটেক্টস্", "Home Art Architect's & Engineering"],
      slogan: "Today's work, Tomorrow's Heritage",
      description: settings.heroTagline[locale],
      url: baseUrl,
      logo: `${baseUrl}/images/brand/logo-fb.jpg`,
      image: [
        `${baseUrl}/images/brand/cover-fb.jpg`,
        `${baseUrl}/images/projects/proj-duplex-1.jpg`,
        `${baseUrl}/images/projects/proj-residential-1.jpg`,
      ],
      telephone: "+8801622017355",
      email: settings.contact.emailOfficial,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Paura Bipani Bitan (3rd Floor, West Staircase), D.B. Road, Chowmuhani",
        addressLocality: "Begumganj",
        addressRegion: "Noakhali",
        postalCode: settings.contact.geo.postalCode,
        addressCountry: "BD",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: settings.contact.geo.latitude,
        longitude: settings.contact.geo.longitude,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "09:00",
          closes: "21:00",
        },
      ],
      areaServed: settings.serviceAreas.en.map((area) => ({
        "@type": "City",
        name: area,
      })),
      founder: {
        "@id": `${baseUrl}/#founder`,
      },
      sameAs: [
        settings.contact.facebookPage,
        settings.founder.facebookProfile,
        `https://wa.me/${settings.contact.whatsappDigits}`,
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
            url: `${baseUrl}/${locale}/services#${s.slug}`,
          },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": `${baseUrl}/#founder`,
      name: "Engr. Rezaul Hoque",
      alternateName: "ইঞ্জিঃ রেজাউল হক",
      jobTitle: "Managing Director & Principal Civil Engineer",
      identifier: "IDEB-57239",
      image: `${baseUrl}${settings.founder.image}`,
      worksFor: {
        "@id": `${baseUrl}/#organization`,
      },
      knowsAbout: [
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
      inLanguage: [locale === "bn" ? "bn-BD" : "en-US"],
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: params.pageTitle || `${settings.brandName[locale]} — ${settings.subBrand[locale]}`,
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

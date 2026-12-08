import {
  DEFAULT_SITE_SETTINGS,
  FAQS_DATA,
  PROJECTS_DATA,
  SERVICES_DATA,
  type FaqItem,
  type LocalizedText,
  type ProjectItem,
  type ServiceItem,
  type SiteSettings,
} from "@/data/siteData";
import {
  ARTICLES_FALLBACK,
  ENGINEERING_WORKFLOW,
  PACKAGES_FALLBACK,
  TESTIMONIALS_FALLBACK,
  type ArticleItem,
  type DesignPackageItem,
  type TestimonialItem,
  type WorkflowStage,
} from "@/data/extendedData";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

export interface DynamicUiContent {
  heroBadge: LocalizedText;
  heroTitleLine1: LocalizedText;
  heroTitleHighlight: LocalizedText;
  heroSubtitle: LocalizedText;
  heroImage: string;
  announcementBanner?: {
    enabled: boolean;
    bn: string;
    en: string;
  };
  officeGallery?: Array<{
    src: string;
    caption: LocalizedText;
  }>;
  handoverGallery?: Array<{
    src: string;
    caption: LocalizedText;
  }>;
}

export interface DynamicCalculatorRates {
  standardRateSqft: number;
  premiumRateSqft: number;
  luxuryRateSqft: number;
  pileAdderSqft: number;
  footingAdderSqft: number;
  duplexMultiplier: number;
  commercialMultiplier: number;
  rodKgPerSqftPile: number;
  rodKgPerSqftFooting: number;
  cementBagsPerSqftPile: number;
  cementBagsPerSqftFooting: number;
  bricksPerSqftResidential: number;
  bricksPerSqftCommercial: number;
}

export const DEFAULT_UI_CONTENT: DynamicUiContent = {
  heroBadge: {
    bn: "স্থাপত্য ও প্রকৌশল পরামর্শ প্রতিষ্ঠান • নোয়াখালী",
    en: "Architectural & Civil Engineering Consultancy • Noakhali",
  },
  heroTitleLine1: {
    bn: "স্বপ্ন আপনার, নিরাপদ ও নান্দনিক",
    en: "Today's Engineering Excellence,",
  },
  heroTitleHighlight: {
    bn: "বাস্তবায়নের দায়িত্ব আমাদের",
    en: "Tomorrow's Architectural Heritage",
  },
  heroSubtitle: {
    bn: "ইঞ্জিঃ রেজাউল হকের (IDEB: 57239) তত্ত্বাবধানে বৃহত্তর নোয়াখালী, ফেনী, লক্ষ্মীপুর, কুমিল্লা ও চট্টগ্রামে আধুনিক ডুপ্লেক্স, আবাসিক ও বাণিজ্যিক ভবনের আর্কিটেকচারাল, স্ট্রাকচারাল ও ৩ডি ডিজাইন, সয়েল টেস্ট এবং প্ল্যান অনুমোদন সেবা।",
    en: "Led by Engr. Rezaul Hoque (B.Eng Civil, D.Arch, IDEB #57239). Delivering BNBC-compliant structural engineering, 3D exterior & interior design, soil testing, municipality/CDA plan approvals, and construction supervision across Greater Noakhali, Feni, Lakshmipur, Cumilla & Chattogram.",
  },
  heroImage: "/images/projects/proj-duplex-1.jpg",
  announcementBanner: {
    enabled: true,
    bn: "প্রবাসী ও স্থানীয় ভবন মালিকদের জন্য ফ্রি প্রাথমিক প্লট কনসালটেশন চলছে! WhatsApp: 01835-172277",
    en: "Free initial plot & blueprint consultation open for Local & NRB landowners! WhatsApp: +880 1835-172277",
  },
};

export const DEFAULT_CALCULATOR_RATES: DynamicCalculatorRates = {
  standardRateSqft: 2350,
  premiumRateSqft: 2850,
  luxuryRateSqft: 3550,
  pileAdderSqft: 320,
  footingAdderSqft: 110,
  duplexMultiplier: 1.08,
  commercialMultiplier: 1.12,
  rodKgPerSqftPile: 4.8,
  rodKgPerSqftFooting: 3.9,
  cementBagsPerSqftPile: 0.48,
  cementBagsPerSqftFooting: 0.42,
  bricksPerSqftResidential: 26,
  bricksPerSqftCommercial: 19,
};

export interface BootstrapPayload {
  settings: SiteSettings;
  uiContent: DynamicUiContent;
  workflow: WorkflowStage[];
  calculatorRates: DynamicCalculatorRates;
  services: ServiceItem[];
  projects: ProjectItem[];
  faqs: FaqItem[];
  articles: ArticleItem[];
  testimonials: TestimonialItem[];
  packages: DesignPackageItem[];
}

export async function fetchSiteBootstrap(): Promise<BootstrapPayload> {
  try {
    // Use no-store so Redis-cached Laravel API changes made in Admin reflect immediately on public pages
    const res = await fetch(`${API_BASE}/bootstrap`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`API status ${res.status}`);
    }

    const json = await res.json();
    const general = json.settings || {};

    const mergedSettings: SiteSettings = {
      ...DEFAULT_SITE_SETTINGS,
      brandName: general.brandName || DEFAULT_SITE_SETTINGS.brandName,
      subBrand: general.subBrand || DEFAULT_SITE_SETTINGS.subBrand,
      motto: general.motto || DEFAULT_SITE_SETTINGS.motto,
      heroTagline: general.heroTagline || DEFAULT_SITE_SETTINGS.heroTagline,
      founder: {
        ...DEFAULT_SITE_SETTINGS.founder,
        ...(general.founder || {}),
      },
      contact: {
        ...DEFAULT_SITE_SETTINGS.contact,
        ...(general.contact || {}),
        geo: {
          ...DEFAULT_SITE_SETTINGS.contact.geo,
          ...(general.contact?.geo || {}),
        },
      },
      serviceAreas: general.serviceAreas || DEFAULT_SITE_SETTINGS.serviceAreas,
      stats: Array.isArray(general.stats) && general.stats.length > 0 ? general.stats : DEFAULT_SITE_SETTINGS.stats,
      tracking: {
        ...DEFAULT_SITE_SETTINGS.tracking,
        ...(json.tracking || {}),
      },
    };

    const mergedUiContent: DynamicUiContent = {
      ...DEFAULT_UI_CONTENT,
      ...(json.ui_content || {}),
    };

    const mergedRates: DynamicCalculatorRates = {
      ...DEFAULT_CALCULATOR_RATES,
      ...(json.calculator_rates || {}),
    };

    return {
      settings: mergedSettings,
      uiContent: mergedUiContent,
      workflow:
        Array.isArray(json.workflow) && json.workflow.length > 0 ? json.workflow : ENGINEERING_WORKFLOW,
      calculatorRates: mergedRates,
      services: Array.isArray(json.services) ? json.services : SERVICES_DATA,
      projects: Array.isArray(json.projects) ? json.projects : PROJECTS_DATA,
      faqs: Array.isArray(json.faqs) ? json.faqs : FAQS_DATA,
      articles: Array.isArray(json.articles) ? json.articles : ARTICLES_FALLBACK,
      testimonials: Array.isArray(json.testimonials) ? json.testimonials : TESTIMONIALS_FALLBACK,
      packages: Array.isArray(json.packages) ? json.packages : PACKAGES_FALLBACK,
    };
  } catch {
    return {
      settings: DEFAULT_SITE_SETTINGS,
      uiContent: DEFAULT_UI_CONTENT,
      workflow: ENGINEERING_WORKFLOW,
      calculatorRates: DEFAULT_CALCULATOR_RATES,
      services: SERVICES_DATA,
      projects: PROJECTS_DATA,
      faqs: FAQS_DATA,
      articles: ARTICLES_FALLBACK,
      testimonials: TESTIMONIALS_FALLBACK,
      packages: PACKAGES_FALLBACK,
    };
  }
}

export async function fetchServiceBySlug(slug: string): Promise<ServiceItem | null> {
  try {
    const res = await fetch(`${API_BASE}/services/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.data) return json.data as ServiceItem;
    }
  } catch {
    // fallback
  }
  return SERVICES_DATA.find((s) => s.slug === slug) || null;
}

export async function fetchProjectBySlug(slug: string): Promise<ProjectItem | null> {
  try {
    const res = await fetch(`${API_BASE}/projects/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.data) return json.data as ProjectItem;
    }
  } catch {
    // fallback
  }
  return PROJECTS_DATA.find((p) => p.slug === slug) || null;
}

export async function fetchArticleBySlug(slug: string): Promise<ArticleItem | null> {
  try {
    const res = await fetch(`${API_BASE}/articles/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.data) return json.data as ArticleItem;
    }
  } catch {
    // fallback
  }
  return ARTICLES_FALLBACK.find((a) => a.slug === slug) || null;
}

export function getApiBaseUrl(): string {
  return API_BASE;
}

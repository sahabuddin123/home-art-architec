import type { Locale } from "@/lib/i18n";

export interface LocalizedText {
  bn: string;
  en: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  icon: string;
  image?: string;
  category: "design" | "engineering" | "testing" | "approval";
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  deliverables: {
    bn: string[];
    en: string[];
  };
  processSteps?: {
    bn: string[];
    en: string[];
  };
  requiredDocs?: {
    bn: string[];
    en: string[];
  };
  estimatedTimeline: LocalizedText;
  startingRate?: LocalizedText;
  featured: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: LocalizedText;
  client?: LocalizedText;
  category: "duplex" | "residential" | "commercial" | "supervision" | "geotechnical";
  categoryLabel: LocalizedText;
  location: LocalizedText;
  district: string;
  areaSqft: string;
  floors: LocalizedText;
  foundation?: LocalizedText;
  structuralSystem?: LocalizedText;
  status: "completed" | "ongoing";
  year: string;
  image: string;
  gallery: string[];
  summary: LocalizedText;
  challenge?: LocalizedText;
  solution?: LocalizedText;
  engineeringHighlights: {
    bn: string[];
    en: string[];
  };
  featured: boolean;
}

export interface FaqItem {
  id: string;
  category: "general" | "approval" | "cost" | "engineering";
  question: LocalizedText;
  answer: LocalizedText;
}

export interface SiteSettings {
  brandName: LocalizedText;
  subBrand: LocalizedText;
  motto: LocalizedText;
  heroTagline: LocalizedText;
  founder: {
    name: LocalizedText;
    role: LocalizedText;
    qualifications: LocalizedText;
    idebNo: string;
    experienceNote: LocalizedText;
    image: string;
    siteImage?: string;
    facebookProfile: string;
  };
  contact: {
    phonePrimary: string;
    phoneWhatsapp: string;
    whatsappDigits: string;
    emailOfficial: string;
    emailPersonal: string;
    website: string;
    facebookPage: string;
    address: LocalizedText;
    landmark: LocalizedText;
    hours: LocalizedText;
    geo: {
      latitude: number;
      longitude: number;
      postalCode: string;
      locality: string;
      region: string;
      country: string;
    };
  };
  serviceAreas: {
    bn: string[];
    en: string[];
  };
  seoKeywords?: string[];
  tracking: {
    gtmId: string;
    ga4Id: string;
    fbPixelId: string;
    googleSiteVerification?: string;
    capiEnabled: boolean;
  };
  stats: Array<{
    value: string;
    label: LocalizedText;
  }>;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: {
    bn: "হোম আর্ট আর্কিটেক্টস্",
    en: "Home Art Architects",
  },
  subBrand: {
    bn: "স্থাপত্য ও প্রকৌশল পরামর্শ",
    en: "Architect's & Engineering Consultancy",
  },
  motto: {
    bn: "আজকের নির্মাণ, আগামী দিনের ঐতিহ্য",
    en: "Today's work, Tomorrow's Heritage",
  },
  heroTagline: {
    bn: "আপনার স্বপ্নের বাড়ির যাত্রা শুরু হোক আমাদের সঙ্গে। আমরা দিচ্ছি নিরাপদ স্ট্রাকচার ও অনন্য আধুনিক ডিজাইন!",
    en: "Begin your dream building journey with us. Delivering BNBC-compliant structural safety and timeless architectural design.",
  },
  founder: {
    name: {
      bn: "ইঞ্জিঃ রেজাউল হক",
      en: "Engr. Rezaul Hoque",
    },
    role: {
      bn: "ব্যবস্থাপনা পরিচালক ও প্রধান প্রকৌশলী",
      en: "Managing Director & Principal Engineer",
    },
    qualifications: {
      bn: "বি. ইঞ্জিনিয়ার (সিভিল), ডি. আর্কিটেক্টস | আইডিইবি নং: ৫৭২৩৯",
      en: "B. Engineer (Civil), D. Architects | IDEB NO: 57239",
    },
    idebNo: "57239",
    experienceNote: {
      bn: "প্রজেক্ট ইঞ্জিনিয়ার, মুকুট ডেভেলপমেন্ট অ্যান্ড কনস্ট্রাকশন লিমিটেড। বৃহত্তর নোয়াখালী, ফেনী, লক্ষ্মীপুর, কুমিল্লা ও চট্টগ্রামে আবাসিক ও বাণিজ্যিক ভবনের সফল ডিজাইন ও সুপারভিশনের অভিজ্ঞতা।",
      en: "Project Engineer at Mukut Development & Construction Ltd. Extensive track record leading residential, duplex, and large commercial construction across Greater Noakhali, Feni, Lakshmipur, Cumilla & Chattogram.",
    },
    image: "/images/brand/founder-rezaul.jpg",
    siteImage: "/images/brand/founder-site.jpg",
    facebookProfile: "https://www.facebook.com/kazi.reza.1690",
  },
  contact: {
    phonePrimary: "01622-017355",
    phoneWhatsapp: "01835-172277",
    whatsappDigits: "8801835172277",
    emailOfficial: "rezaul@homeartarchitects.com",
    emailPersonal: "engr.rezaulhoque007@gmail.com",
    website: "https://homeartarchitects.com",
    facebookPage: "https://www.facebook.com/homeartarchitects",
    address: {
      bn: "পৌর বিপনী বিতান (পশ্চিম পাশের সিঁড়ি দিয়ে ৩য় তলায়), ডি.বি রোড, চৌমুহনী, বেগমগঞ্জ, নোয়াখালী।",
      en: "Paura Bipani Bitan (3rd Floor via West Staircase), D.B. Road, Chowmuhani, Begumganj, Noakhali, Bangladesh.",
    },
    landmark: {
      bn: "চৌমুহনী পৌর বিপনী বিতান, ৩য় তলা, ডি.বি রোড",
      en: "Chowmuhani Municipal Market (Paura Bipani Bitan), 3rd Floor, D.B. Road",
    },
    hours: {
      bn: "শনিবার – বৃহস্পতিবার: সকাল ৯:০০ – রাত ৯:০০ (শুক্রবার অ্যাপয়েন্টমেন্ট ভিত্তিক)",
      en: "Saturday – Thursday: 9:00 AM – 9:00 PM (Friday by Appointment)",
    },
    geo: {
      latitude: 22.9458299,
      longitude: 91.1221931,
      postalCode: "3821",
      locality: "Chowmuhani, Begumganj",
      region: "Noakhali, Chattogram Division",
      country: "BD",
    },
  },
  serviceAreas: {
    bn: [
      "চৌমুহনী",
      "নোয়াখালী (মাইজদী)",
      "বেগমগঞ্জ",
      "সোনাইমুড়ী",
      "আমিশাপাড়া",
      "সোনাপুর",
      "ফেনী",
      "লক্ষ্মীপুর",
      "কুমিল্লা",
      "চট্টগ্রাম",
      "চাঁদপুর",
    ],
    en: [
      "Chowmuhani",
      "Noakhali (Maijdee)",
      "Begumganj",
      "Sonaimuri",
      "Amishapara",
      "Sonapur",
      "Feni",
      "Lakshmipur",
      "Cumilla",
      "Chattogram",
      "Chandpur",
    ],
  },
  seoKeywords: [
    "chowmuhani engineer",
    "chowmuhuni engineer",
    "choumuhani engineer",
    "civil engineer in chowmuhani",
    "best civil engineer in noakhali",
    "architect in chowmuhani",
    "architect in noakhali",
    "building design in noakhali",
    "duplex house design noakhali",
    "soil test in noakhali",
    "soil test in chowmuhani",
    "digital land survey noakhali",
    "chowmuhani paurashava plan approval",
    "bank loan building estimate noakhali",
    "চৌমুহনী ইঞ্জিনিয়ার",
    "নোয়াখালী সিভিল ইঞ্জিনিয়ার",
    "চৌমুহনী বিল্ডিং ডিজাইন",
    "সয়েল টেস্ট নোয়াখালী",
  ],
  tracking: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-KSSGCTRD",
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "G-7EYX6ENTQP",
    fbPixelId: process.env.NEXT_PUBLIC_FB_PIXEL_ID || "1144574681718720",
    googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
    capiEnabled: true,
  },
  stats: [
    {
      value: "180+",
      label: { bn: "সম্পন্ন ড্রয়িং ও ডিজাইন", en: "Completed Designs" },
    },
    {
      value: "14+",
      label: { bn: "বিশেষায়িত প্রকৌশল সেবা", en: "Engineering Services" },
    },
    {
      value: "36,000+",
      label: { bn: "বর্গফুট বাণিজ্যিক সুপারভিশন", en: "Sq.Ft Commercial Supervision" },
    },
    {
      value: "100%",
      label: { bn: "BNBC কোড ও প্ল্যান অনুমোদন সহায়তা", en: "BNBC & Approval Compliance" },
    },
  ],
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "srv-1",
    slug: "building-plan-layout",
    icon: "Compass",
    image: "/images/handover/handover-2.jpg",
    category: "design",
    title: { bn: "বিল্ডিং-এর প্ল্যান ও ফ্লোর লেআউট", en: "Building Plan & Floor Layout" },
    shortDescription: {
      bn: "জমির মাপ, আলো-বাতাস এবং বাস্তু/আধুনিক চাহিদা অনুযায়ী নিখুঁত ২ডি ফ্লোর প্ল্যান ও মাস্টার লেআউট।",
      en: "Precision 2D architectural floor plans optimized for land geometry, natural ventilation, daylight, and family functionality.",
    },
    fullDescription: {
      bn: "আপনার জমির প্রতিটি বর্গফুটের সর্বোচ্চ ব্যবহার নিশ্চিত করে আধুনিক ও আরামদায়ক ফ্লোর প্ল্যান প্রস্তুত করা হয়। পার্কিং, সিঁড়ি, লিফট কোর ও রুমের সঠিক বিন্যাস নিশ্চিত করা হয়।",
      en: "We maximize every square foot of your plot with code-compliant setbacks, cross-ventilation, parking circulation, and ergonomic room proportions.",
    },
    deliverables: {
      bn: ["মাস্টার সাইট লেআউট", "ফার্নিচার লেআউট প্ল্যান", "কলাম পজিশন গ্রিড", "ওয়ার্কিং ড্রয়িং শিট"],
      en: ["Master Site Layout", "Furniture Layout Plan", "Column Grid Sheet", "Detailed Working Drawings"],
    },
    estimatedTimeline: { bn: "৫–১০ কার্যদিবস", en: "5–10 Business Days" },
    featured: true,
  },
  {
    id: "srv-2",
    slug: "architectural-design",
    icon: "Building2",
    image: "/images/projects/proj-duplex-1.jpg",
    category: "design",
    title: { bn: "আর্কিটেকচারাল ডিজাইন", en: "Architectural Design" },
    shortDescription: {
      bn: "ডুপ্লেক্স, আবাসিক অ্যাপার্টমেন্ট, মসজিদ ও বাণিজ্যিক ভবনের পূর্ণাঙ্গ স্থাপত্য নকশা।",
      en: "End-to-end architectural design for luxury duplexes, multi-storey residential apartments, mosques, and commercial complexes.",
    },
    fullDescription: {
      bn: "নান্দনিকতা ও স্থায়িত্বের সমন্বয়ে প্রতিটি ভবনের এলিভেশন, সেকশন, রুফটপ গার্ডেন ও ক্লাইমেট-রেসপনসিভ ফ্যাসাদ ডিজাইন করা হয়।",
      en: "Climate-responsive tropical modern architecture featuring detailed elevations, cross-sections, green terraces, and timeless facade aesthetics.",
    },
    deliverables: {
      bn: ["এলিভেশন ও সেকশন ড্রয়িং", "ডোর-উইন্ডো শিডিউল", "রুফটপ ও ল্যান্ডস্কেপ প্ল্যান", "ইলেকট্রিক্যাল ও প্লাম্বিং (MEP) লেআউট"],
      en: ["Elevations & Cross Sections", "Door-Window Schedules", "Rooftop & Landscape Layout", "Electrical & Plumbing (MEP) Drawings"],
    },
    estimatedTimeline: { bn: "১০–১৫ কার্যদিবস", en: "10–15 Business Days" },
    featured: true,
  },
  {
    id: "srv-3",
    slug: "structural-design",
    icon: "Layers",
    image: "/images/projects/foundation-column-cage.jpg",
    category: "engineering",
    title: { bn: "স্ট্রাকচারাল ডিজাইন (BNBC কোড)", en: "Structural Design (BNBC Compliant)" },
    shortDescription: {
      bn: "ভূমিকম্প ও ঘূর্ণিঝড় সহনীয় নিরাপদ আরসিসি ও স্টিল স্ট্রাকচারাল অ্যানালাইসিস ও রড বাইন্ডিং ডিটেইলিং।",
      en: "Earthquake and wind-resistant RCC & steel structural engineering strictly adhering to Bangladesh National Building Code (BNBC).",
    },
    fullDescription: {
      bn: "সয়েল টেস্ট রিপোর্টের ভিত্তিতে ফাউন্ডেশন (পাইল/ম্যাট/আইসোলেটেড ফুটিং), কলাম, বিম ও স্ল্যাবের সাশ্রয়ী ও শতভাগ নিরাপদ স্ট্রাকচারাল ডিজাইন।",
      en: "Geotechnical-data-driven foundation design (pile, mat, or isolated footing), beam-column detailing, and rebar schedules optimized for safety and material efficiency.",
    },
    deliverables: {
      bn: ["ফাউন্ডেশন ও পাইল লেআউট", "কলাম ও বিম রিইনফোর্সমেন্ট শিট", "স্ল্যাব ও সিঁড়ি ডিটেইলিং", "স্ট্রাকচারাল স্ট্যাবিলিটি ক্যালকুলেশন"],
      en: ["Foundation & Pile Layout", "Column & Beam Rebar Detailing", "Slab & Staircase Schedules", "Structural Stability Report"],
    },
    estimatedTimeline: { bn: "৭–১৪ কার্যদিবস", en: "7–14 Business Days" },
    featured: true,
  },
  {
    id: "srv-4",
    slug: "interior-exterior-3d-design",
    icon: "Sparkles",
    image: "/images/projects/luxury-stair-interior.jpg",
    category: "design",
    title: { bn: "ইন্টেরিয়র ও এক্সটেরিয়র (3D) ডিজাইন", en: "Interior & Exterior 3D Visualization" },
    shortDescription: {
      bn: "নির্মাণের আগেই ভবনের ফটোরিয়ালিস্টিক ডে/নাইট ৩ডি ভিউ, অ্যানিমেশন ও লাক্সারি ইন্টেরিয়র ডিজাইন।",
      en: "Photorealistic day & night 3D architectural renders, walkthrough views, and bespoke residential/commercial interior design.",
    },
    fullDescription: {
      bn: "বাড়ি বা শোরুম তৈরির আগেই বাস্তবসম্মত ৩ডি রেন্ডারের মাধ্যমে কালার, লাইটিং ও ম্যাটেরিয়াল ফিনিশিং দেখে সিদ্ধান্ত নেওয়ার সুবিধা।",
      en: "Visualize material textures, facade lighting, false ceilings, cabinetry, and spatial flow in high-definition 3D before laying a single brick.",
    },
    deliverables: {
      bn: ["৪কে ডে ও নাইট ৩ডি এক্সটেরিয়র ভিউ", "ইন্টেরিয়র রুম রেন্ডার", "ম্যাটেরিয়াল ও কালার প্যালেট গাইড", "লাইটিং ও সিলিং ডিজাইন"],
      en: ["4K Day & Night 3D Exterior Renders", "3D Interior Room Perspectives", "Material & Color Specification", "Ceiling & Ambient Lighting Plan"],
    },
    estimatedTimeline: { bn: "৭–১২ কার্যদিবস", en: "7–12 Business Days" },
    featured: true,
  },
  {
    id: "srv-5",
    slug: "building-retrofitting-work",
    icon: "ShieldCheck",
    image: "/images/projects/multistorey-commercial-frame.jpg",
    category: "engineering",
    title: { bn: "বিল্ডিং রেট্রোফিটিং ওয়ার্ক", en: "Building Retrofitting & Strengthening" },
    shortDescription: {
      bn: "পুরাতন বা ঝুঁকিপূর্ণ ভবনের লোড ক্যাপাসিটি বৃদ্ধি, কলাম জ্যাকেটিং ও স্ট্রাকচারাল মজবুতকরণ।",
      en: "Structural assessment, column jacketing, and seismic retrofitting to restore and upgrade load capacity of existing buildings.",
    },
    fullDescription: {
      bn: "পুরাতন ভবনে ফাটল দেখা দিলে বা তলা বাড়াতে চাইলে ডিইএ (DEA) মূল্যায়নের মাধ্যমে আধুনিক প্রকৌশল পদ্ধতিতে রেট্রোফিটিং করা হয়।",
      en: "Comprehensive structural health diagnostics, concrete/steel jacketing, and load-transfer strengthening for aging residential, industrial, and commercial structures.",
    },
    deliverables: {
      bn: ["স্ট্রাকচারাল হেলথ অ্যাসেসমেন্ট", "কলাম ও বিম জ্যাকেটিং ডিজাইন", "রেট্রোফিটিং সাইট এক্সিকিউশন"],
      en: ["Structural Health Assessment", "Column & Beam Jacketing Design", "Supervised Retrofitting Execution"],
    },
    estimatedTimeline: { bn: "প্রজেক্টের আকার অনুযায়ী", en: "Project Scope Dependent" },
    featured: false,
  },
  {
    id: "srv-6",
    slug: "consultancy-and-construction",
    icon: "HardHat",
    image: "/images/projects/slab-rebar-client-visit.jpg",
    category: "engineering",
    title: { bn: "কনসালটেন্ট ও কনস্ট্রাকশন সুপারভিশন", en: "Engineering Consultancy & Construction" },
    shortDescription: {
      bn: "অভিজ্ঞ সিভিল ইঞ্জিনিয়ার দ্বারা রড বাইন্ডিং, ঢালাই ও টার্নকি কনস্ট্রাকশন সুপারভিশন।",
      en: "Direct site supervision, rebar binding inspection, concrete quality control, and turnkey construction management.",
    },
    fullDescription: {
      bn: "ড্রয়িং অনুযায়ী শতভাগ নিখুঁত নির্মাণ নিশ্চিত করতে আমাদের প্রকৌশলী টিম সরাসরি সাইট ভিজিট ও রড প্লেসমেন্ট চেক করে থাকেন (যেমন ৩৬,০০০ বর্গফুট সুপার মার্কেট প্রজেক্ট)।",
      en: "From foundation layout to roof casting, our IDEB-certified engineers oversee rebar placement, concrete mix ratios, and workmanship on site.",
    },
    deliverables: {
      bn: ["পর্বভিত্তিক ইঞ্জিনিয়ারিং সাইট ভিজিট", "রড বাইন্ডিং ও শাটারিং চেকলিস্ট", "টার্নকি প্রজেক্ট ম্যানেজমেন্ট"],
      en: ["Stage-wise Engineering Site Audits", "Rebar & Shuttering Quality Checklists", "Turnkey Project Execution"],
    },
    estimatedTimeline: { bn: "চলমান প্রজেক্ট ভিত্তিক", en: "Continuous Throughout Construction" },
    featured: true,
  },
  {
    id: "srv-7",
    slug: "anchoring-epoxy-core-cutting",
    icon: "Wrench",
    image: "/images/projects/foundation-footing-grid-1.jpg",
    category: "engineering",
    title: { bn: "বিল্ডিং অ্যাঙ্করিং, ইপোক্সি ও কোর কাটিং", en: "Rebar Anchoring, Epoxy & Core Cutting" },
    shortDescription: {
      bn: "কেমিক্যাল অ্যাঙ্করিং, আরসিসি কোর কাটিং এবং ক্র্যাক রিপেয়ার ইপোক্সি গ্রাউটিং সেবা।",
      en: "Precision chemical rebar anchoring, diamond RCC core cutting, and structural epoxy crack injection.",
    },
    fullDescription: {
      bn: "ভবনের এক্সটেনশন বা ইউটিলিটি লাইনের জন্য স্ট্রাকচারের ক্ষতি না করে আধুনিক মেশিনে কোর কাটিং ও কেমিক্যাল ইপোক্সি অ্যাঙ্করিং করা হয়।",
      en: "Non-destructive RCC slab/beam core cutting for MEP ducts and high-strength chemical epoxy rebar anchoring for structural extensions.",
    },
    deliverables: {
      bn: ["হিলটি/কেমিক্যাল রড অ্যাঙ্করিং", "ডায়মন্ড আরসিসি কোর কাটিং", "ইপোক্সি ক্র্যাক সিলিং"],
      en: ["Chemical Rebar Anchoring", "Diamond RCC Core Cutting", "Structural Epoxy Grouting"],
    },
    estimatedTimeline: { bn: "২–৫ কার্যদিবস", en: "2–5 Business Days" },
    featured: false,
  },
  {
    id: "srv-8",
    slug: "waterproofing-and-heatproofing",
    icon: "Droplets",
    image: "/images/projects/completed-villa-front.jpg",
    category: "engineering",
    title: { bn: "ওয়াটার প্রুফিং ও হিট প্রুফিং", en: "Waterproofing & Thermal Heatproofing" },
    shortDescription: {
      bn: "ছাদের ড্যাম্প, লিকেজ ও অতিরিক্ত গরম রোধে আধুনিক ওয়াটারপ্রুফিং ও হিট ইনসুলেশন ট্রিটমেন্ট।",
      en: "Advanced rooftop, basement, and bathroom waterproofing paired with solar-reflective thermal heatproofing.",
    },
    fullDescription: {
      bn: "বর্ষায় ছাদ চুইয়ে পানি পড়া এবং গ্রীষ্মে টপ ফ্লোরের তীব্র গরম কমাতে দীর্ঘস্থায়ী কেমিক্যাল কোটিং ও মেমব্রেন ট্রিটমেন্ট।",
      en: "Eliminate roof seepage, damp walls, and top-floor heat buildup using multi-layer elastomeric membranes and thermal insulation.",
    },
    deliverables: {
      bn: ["ছাদ ও বেসমেন্ট ওয়াটারপ্রুফিং", "থার্মাল হিট রিফ্লেক্টিভ কোটিং", "ড্যাম্প ওয়াল ট্রিটমেন্ট"],
      en: ["Rooftop & Basement Waterproofing", "Thermal Reflective Roof Coating", "Dampness & Seepage Protection"],
    },
    estimatedTimeline: { bn: "৩–৭ কার্যদিবস", en: "3–7 Business Days" },
    featured: false,
  },
  {
    id: "srv-9",
    slug: "soil-test-geotechnical",
    icon: "Activity",
    image: "/images/projects/soil-test-rig-tripod.jpg",
    category: "testing",
    title: { bn: "সয়েল টেস্ট (মাটি পরীক্ষা)", en: "Geotechnical Soil Testing (SPT)" },
    shortDescription: {
      bn: "বহুতল ভবনের নিরাপদ ফাউন্ডেশন নির্ধারণে বোরিং, এসপিটি (SPT) ও ল্যাবরেটরি সয়েল টেস্ট রিপোর্ট।",
      en: "On-site borehole drilling, Standard Penetration Testing (SPT), and certified geotechnical soil investigation reports.",
    },
    fullDescription: {
      bn: "মাটির ভারবহন ক্ষমতা (Bearing Capacity) না জেনে ভবন নির্মাণ ঝুঁকিপূর্ণ ও ব্যয়বহুল। আমরা আধুনিক যন্ত্রপাতি ও ল্যাব টেস্টের মাধ্যমে নির্ভুল সয়েল রিপোর্ট প্রদান করি।",
      en: "Accurate bearing capacity analysis and pile/footing depth recommendations through field boring and laboratory soil mechanics testing across Noakhali and neighboring districts.",
    },
    deliverables: {
      bn: ["ফিল্ড বোরিং ও এসপিটি লগ", "ল্যাবরেটরি গ্রেইন ও ময়েশ্চার টেস্ট", "ফাউন্ডেশন রেকমেন্ডেশন রিপোর্ট"],
      en: ["Field Borehole & SPT Logs", "Laboratory Soil Classification", "Bearing Capacity & Foundation Report"],
    },
    estimatedTimeline: { bn: "৫–৭ কার্যদিবস", en: "5–7 Business Days" },
    featured: true,
  },
  {
    id: "srv-10",
    slug: "digital-land-survey",
    icon: "MapPin",
    image: "/images/projects/digital-survey-total-station.jpg",
    category: "testing",
    title: { bn: "ডিজিটাল ল্যান্ড সার্ভে", en: "Digital Land & Topographic Survey" },
    shortDescription: {
      bn: "টোটাল স্টেশন ও আধুনিক ডিজিটাল যন্ত্রের সাহায্যে জমির নির্ভুল সীমানা, লেভেল ও কন্টুর সার্ভে।",
      en: "High-precision Total Station & GPS digital land surveying for exact plot boundaries, area calculation, and elevation contours.",
    },
    fullDescription: {
      bn: "ডিজাইনের পূর্বে জমির প্রকৃত কোণ, ডায়াগোনাল মাপ ও রাস্তার লেভেল মিলিয়ে নির্ভুল ক্যাড (AutoCAD) সার্ভে ম্যাপ তৈরি করা হয়।",
      en: "Eliminate boundary disputes and architectural alignment errors with millimeter-accurate AutoCAD digital land survey maps.",
    },
    deliverables: {
      bn: ["ডিজিটাল টোটাল স্টেশন ম্যাপ", "জমির সঠিক ক্ষেত্রফল ও সীমানা", "রোড লেভেল ও এলিভেশন ডাটা"],
      en: ["AutoCAD Digital Survey Map", "Exact Area & Diagonal Verification", "Spot Levels & Road Datum"],
    },
    estimatedTimeline: { bn: "১–৩ কার্যদিবস", en: "1–3 Business Days" },
    featured: false,
  },
  {
    id: "srv-11",
    slug: "cost-estimating-boq",
    icon: "Calculator",
    image: "/images/handover/handover-6.jpg",
    category: "approval",
    title: { bn: "বিল্ডিং এস্টিমেটিং ও BOQ", en: "Construction Cost Estimating & BOQ" },
    shortDescription: {
      bn: "রড, সিমেন্ট, বালি, ইট ও লেবার খরচের নিখুঁত হিসাব (BOQ) যাতে বাজেট নিয়ন্ত্রণে থাকে।",
      en: "Detailed Bill of Quantities (BOQ) breaking down rod, cement, sand, brick, finishing, and labor costs floor by floor.",
    },
    fullDescription: {
      bn: "বর্তমান বাজারদর অনুযায়ী ফাউন্ডেশন থেকে ফিনিশিং পর্যন্ত প্রতিটি ধাপে কী পরিমাণ মালামাল ও কত খরচ লাগবে তার বিস্তারিত তালিকা।",
      en: "Transparent stage-by-stage material and cost breakdowns tailored to current Bangladesh construction market rates.",
    },
    deliverables: {
      bn: ["তলাভিত্তিক মালামালের হিসাব", "রড ও সিমেন্টের বিস্তারিত তালিকা", "টোটাল প্রজেক্ট বাজেট শিডিউল"],
      en: ["Floor-wise Material Breakdown", "Rebar & Cement Tonnage Sheet", "Phase-wise Cashflow Budget"],
    },
    estimatedTimeline: { bn: "৩–৫ কার্যদিবস", en: "3–5 Business Days" },
    featured: false,
  },
  {
    id: "srv-12",
    slug: "cda-plan-approval",
    icon: "FileCheck2",
    image: "/images/projects/multistorey-7f-front.jpg",
    category: "approval",
    title: { bn: "সি.ডি.এ (CDA) প্ল্যান অনুমোদন", en: "CDA Building Plan Approval" },
    shortDescription: {
      bn: "চট্টগ্রাম উন্নয়ন কর্তৃপক্ষ (CDA) এলাকায় ভবন নির্মাণের রাজউক/সিডিএ বিধি মোতাবেক শিট প্রস্তুত ও অনুমোদন প্রসেসিং।",
      en: "Complete architectural & structural submission drawings and regulatory processing for Chattogram Development Authority (CDA) approval.",
    },
    fullDescription: {
      bn: "সিডিএ ইমারত নির্মাণ বিধিমালা অনুযায়ী FAR, সেটব্যাক ও পার্কিং হিসাবসহ অনুমোদন শিট প্রস্তুত ও কারিগরি সহায়তা।",
      en: "FAR calculation, setback compliance, blueprint sheet preparation, and end-to-end technical consultancy for CDA permits.",
    },
    deliverables: {
      bn: ["CDA স্ট্যান্ডার্ড সাবমিশন শিট", "FAR ও সেটব্যাক ক্যালকুলেশন", "স্ট্রাকচারাল ভেটিং ডকুমেন্টেশন"],
      en: ["CDA Submission Blueprints", "FAR & Setback Compliance Sheets", "Authorized Engineer Sign-offs"],
    },
    estimatedTimeline: { bn: "কর্তৃপক্ষের সময়সূচি অনুযায়ী", en: "Per Authority Schedule" },
    featured: false,
  },
  {
    id: "srv-13",
    slug: "paurashava-upazila-plan-approval",
    icon: "Landmark",
    image: "/images/handover/handover-1.jpg",
    category: "approval",
    title: { bn: "পৌরসভা ও উপজেলা পরিষদ প্ল্যান অনুমোদন", en: "Municipality (Paurashava) & Upazila Plan Approval" },
    shortDescription: {
      bn: "চৌমুহনী পৌরসভা, নোয়াখালী পৌরসভা ও সকল উপজেলা পরিষদের বিল্ডিং প্ল্যান অনুমোদন শিট প্রস্তুত ও প্রসেসিং।",
      en: "Fast-track municipal and Upazila Parishad building approval sheets for Chowmuhani, Noakhali, Feni, Lakshmipur & surrounding municipalities.",
    },
    fullDescription: {
      bn: "স্থানীয় পৌরসভা ও উপজেলা পরিষদের নির্ধারিত ফরমেটে ড্রয়িং শিট, স্বাক্ষর ও কাগজপত্র প্রস্তুত করে দ্রুত অনুমোদনে সার্বিক সহযোগিতা।",
      en: "Authorized submission drawings, IDEB engineer certification, and complete documentation support for Paurashava and Upazila Parishad permits.",
    },
    deliverables: {
      bn: ["পৌরসভা/উপজেলা অনুমোদন শিট", "প্রকৌশলী প্রত্যয়ন ও স্বাক্ষর", "ডকুমেন্ট চেকলিস্ট গাইডেন্স"],
      en: ["Paurashava/Upazila Approval Sheets", "Certified Engineer Seal & Sign-off", "Submission Dossier Assistance"],
    },
    estimatedTimeline: { bn: "৫–১০ কার্যদিবস (ড্রয়িং প্রস্তুতি)", en: "5–10 Business Days (Sheet Prep)" },
    featured: true,
  },
  {
    id: "srv-14",
    slug: "bank-loan-estimate-preparation",
    icon: "Banknote",
    image: "/images/handover/handover-7.jpg",
    category: "approval",
    title: { bn: "ব্যাংক লোনের জন্য এস্টিমেট প্রস্তুত", en: "Bank Home Loan Valuation & Estimate" },
    shortDescription: {
      bn: "সরকারি ও বেসরকারি ব্যাংক থেকে হাউজ বিল্ডিং লোন প্রাপ্তির জন্য অনুমোদিত ফরমেটে ইঞ্জিনিয়ারিং এস্টিমেট।",
      en: "Bank-compliant civil engineering cost estimates and certified BOQ documentation for HBFC, state, and private commercial bank home loans.",
    },
    fullDescription: {
      bn: "ব্যাংক ও হাউজ বিল্ডিং ফাইন্যান্স কর্পোরেশনের রিকোয়ারমেন্ট অনুযায়ী নিখুঁত ব্যয় প্রাক্কলন ও প্রকৌশলী সিল-স্বাক্ষরসহ এস্টিমেট ফাইল প্রস্তুত।",
      en: "Formatted strictly to commercial bank and BHBFC appraisal standards with official engineering seal, stage-wise disbursement costings, and plan verification.",
    },
    deliverables: {
      bn: ["ব্যাংক স্ট্যান্ডার্ড এস্টিমেট বুকলেট", "ধাপভিত্তিক নির্মাণ ব্যয় বিবরণী", "অনুমোদিত ইঞ্জিনিয়ার সিল ও স্বাক্ষর"],
      en: ["Bank-Standard Estimate Dossier", "Stage-wise Disbursement Schedule", "Certified Engineer Attestation"],
    },
    estimatedTimeline: { bn: "২–৪ কার্যদিবস", en: "2–4 Business Days" },
    featured: false,
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "prj-1",
    slug: "modern-green-terrace-apartment-chowmuhani",
    title: {
      bn: "মডার্ন গ্রিন-টেরাস ৬-তলা আবাসিক ভবন",
      en: "Modern Green-Terrace 6-Storey Residential Apartment",
    },
    category: "residential",
    categoryLabel: { bn: "আবাসিক ভবন", en: "Residential Apartment" },
    location: { bn: "চৌমুহনী, বেগমগঞ্জ, নোয়াখালী", en: "Chowmuhani, Begumganj, Noakhali" },
    district: "Noakhali",
    areaSqft: "3,200 Sq.Ft / Floor",
    floors: { bn: "জি+৫ (৬ তলা)", en: "G+5 (6 Storeys)" },
    status: "completed",
    year: "2026",
    image: "/images/projects/proj-duplex-1.jpg",
    gallery: [
      "/images/projects/proj-duplex-1.jpg",
      "/images/projects/multistorey-6f-corner.jpg",
      "/images/projects/slab-rebar-urban.jpg",
      "/images/handover/handover-render-site.jpg",
    ],
    summary: {
      bn: "ইট-টেক্সচার ফ্যাসাদ, পারগোলা রুফটপ এবং প্রতিটি বারান্দায় ট্রপিক্যাল প্ল্যান্টার বক্স সমৃদ্ধ আধুনিক আবাসিক অ্যাপার্টমেন্ট ডিজাইন।",
      en: "Contemporary G+5 residential apartment featuring exposed brick-textured facade panels, cantilevered glass balconies with lush planter boxes, and a signature geometric pergola canopy.",
    },
    engineeringHighlights: {
      bn: [
        "পৌরসভা অনুমোদিত সেটব্যাক ও গ্রাউন্ড ফ্লোর গার্ডেন এন্ট্রি",
        "BNBC ভূমিকম্প সহনীয় আরসিসি ফ্রেম স্ট্রাকচার",
        "প্রাকৃতিক আলো ও ক্রস-ভেন্টিলেশন নিশ্চিতকারী ফ্লোর লেআউট",
      ],
      en: [
        "Paurashava-compliant setback with landscaped pedestrian & vehicular entry",
        "BNBC seismic-zone compliant RCC moment-resisting frame",
        "Cross-ventilated apartment units with low-heat double-height pergola roof",
      ],
    },
    featured: true,
  },
  {
    id: "prj-2",
    slug: "sky-oculus-luxury-residence-maijdee",
    title: {
      bn: "স্কাই-অকুলাস লাক্সারি ৬-তলা রেসিডেন্স",
      en: "Sky-Oculus Luxury 6-Storey Residence",
    },
    category: "residential",
    categoryLabel: { bn: "আবাসিক ও ফ্যামিলি ভবন", en: "Luxury Residential" },
    location: { bn: "মাইজদী, নোয়াখালী", en: "Maijdee, Noakhali" },
    district: "Noakhali",
    areaSqft: "2,850 Sq.Ft / Floor",
    floors: { bn: "জি+৫ (৬ তলা)", en: "G+5 (6 Storeys)" },
    status: "ongoing",
    year: "2026",
    image: "/images/projects/proj-residential-1.jpg",
    gallery: [
      "/images/projects/proj-residential-1.jpg",
      "/images/projects/proj-residential-2.jpg",
      "/images/projects/foundation-plinth-columns.jpg",
      "/images/handover/handover-4.jpg",
    ],
    summary: {
      bn: "সার্কুলার রুফ কাট-আউট (Oculus), নেভি-ব্লু ও টেরাকোটা প্যাস্টেল ফ্যাসাদ এবং সবুজ ঝুলন্ত বাগানবিশিষ্ট নান্দনিক ৬-তলা ভবন।",
      en: "Distinctive 6-storey architectural statement defined by circular sky-cutout roof canopies, deep architectural blue grooved cladding, and cascading balcony greenery.",
    },
    engineeringHighlights: {
      bn: [
        "সয়েল টেস্ট ভিত্তিক ডিপ পাইল ফাউন্ডেশন",
        "রুফটপ কমিউনিটি গার্ডেন ও হিট-প্রুফ স্ল্যাব ডিজাইন",
        "গ্রাউন্ড ফ্লোর প্রশস্ত কার পার্কিং ও গার্ড রুম",
      ],
      en: [
        "SPT soil-test engineered deep pile foundation system",
        "Circular oculus rooftop pavilion with thermal slab treatment",
        "Column-free ground floor parking circulation",
      ],
    },
    featured: true,
  },
  {
    id: "prj-3",
    slug: "arched-heritage-institutional-villa-feni",
    title: {
      bn: "হেরিটেজ আর্চ ৩-তলা ভবন ও ইনস্টিটিউশনাল কমপ্লেক্স",
      en: "Heritage Arch 3-Storey Villa & Institutional Complex",
    },
    category: "duplex",
    categoryLabel: { bn: "ডুপ্লেক্স ও ইনস্টিটিউশনাল", en: "Duplex & Institutional" },
    location: { bn: "ফেনী সদর, ফেনী", en: "Feni Sadar, Feni" },
    district: "Feni",
    areaSqft: "4,400 Sq.Ft / Floor",
    floors: { bn: "জি+২ (৩ তলা)", en: "G+2 (3 Storeys)" },
    status: "completed",
    year: "2026",
    image: "/images/projects/proj-villa-1.jpg",
    gallery: [
      "/images/projects/proj-villa-1.jpg",
      "/images/projects/proj-site-1.jpg",
      "/images/handover/handover-5.jpg",
    ],
    summary: {
      bn: "নীল-সাদা পয়েন্টেড আর্চ বারান্দা, প্রশস্ত পেভড প্রাঙ্গণ এবং রুফটপ ল্যান্ডস্কেপিং সমৃদ্ধ ঐতিহ্যবাহী ও আধুনিক স্থাপত্যের অপূর্ব সমন্বয়।",
      en: "Harmonious blend of pointed heritage arches in signature royal blue & white, expansive paved courtyard, and shaded green verandas.",
    },
    engineeringHighlights: {
      bn: [
        "দীর্ঘ স্প্যান আর্চ করিডোর ও প্রশস্ত বারান্দা",
        "প্রাকৃতিক তাপমাত্রা নিয়ন্ত্রণে ডিপ বারান্দা শেডিং",
        "রেইনওয়াটার ড্রেনেজ ও পেভমেন্ট ল্যান্ডস্কেপিং",
      ],
      en: [
        "Long-span arched veranda colonnade for passive solar shading",
        "Integrated courtyard stormwater drainage & brick-paved plaza",
        "Optimized structural grid for wide multi-purpose halls",
      ],
    },
    featured: true,
  },
  {
    id: "prj-4",
    slug: "36000-sqft-super-market-supervision-chowmuhani",
    title: {
      bn: "৩৬,০০০ বর্গফুট সুপার মার্কেট স্ট্রাকচারাল সুপারভিশন",
      en: "36,000 Sq.Ft Commercial Super Market Construction Supervision",
    },
    category: "supervision",
    categoryLabel: { bn: "বাণিজ্যিক সুপারভিশন", en: "Commercial & Supervision" },
    location: { bn: "চৌমুহনী বাণিজ্যিক এলাকা, নোয়াখালী", en: "Chowmuhani Commercial Zone, Noakhali" },
    district: "Noakhali",
    areaSqft: "36,000 Sq.Ft",
    floors: { bn: "বহুতল বাণিজ্যিক মার্কেট", en: "Multi-Storey Commercial Market" },
    status: "ongoing",
    year: "2026",
    image: "/images/projects/slab-rebar-mesh-wide.jpg",
    gallery: [
      "/images/projects/slab-rebar-mesh-wide.jpg",
      "/images/projects/proj-supermarket-1.jpg",
      "/images/projects/slab-rebar-client-visit.jpg",
      "/images/projects/slab-rebar-conduit-1.jpg",
      "/images/projects/slab-rebar-night-audit.jpg",
      "/images/projects/multistorey-commercial-frame.jpg",
    ],
    summary: {
      bn: "৩৬ হাজার বর্গফুট বিশাল আয়তনের সুপার মার্কেটের রড বাইন্ডিং, প্লেসমেন্ট ও কলাম-স্ল্যাব ঢালাই কাজের প্রত্যক্ষ প্রকৌশল সুপারভিশন।",
      en: "Direct structural engineering supervision of rebar binding, heavy-load slab mat placement, electrical conduit routing, and column casting for a 36,000 sq.ft commercial super market.",
    },
    engineeringHighlights: {
      bn: [
        "হেভি কমার্শিয়াল লাইভ-লোড অনুযায়ী ডাবল জালি রড বাইন্ডিং চেক",
        "কংক্রিট কভারিং, ল্যাপিং জোন ও কলাম টাই স্পেসিং যাচাই",
        "ইঞ্জিঃ রেজাউল হকের নেতৃত্বে অন-সাইট কোয়ালিটি অডিট",
      ],
      en: [
        "Heavy commercial live-load double-mesh slab reinforcement inspection",
        "Strict verification of concrete clear cover, lapping zones & seismic ties",
        "Hands-on quality assurance led on-site by Engr. Rezaul Hoque",
      ],
    },
    featured: true,
  },
  {
    id: "prj-5",
    slug: "residential-6-storey-soil-test-sonaimuri",
    title: {
      bn: "৫/৬ তলা আবাসিক ভবনের সয়েল টেস্ট ও জিওটেকনিক্যাল ইনভেস্টিগেশন",
      en: "5/6-Storey Residential Geotechnical Soil Test Project",
    },
    category: "geotechnical",
    categoryLabel: { bn: "সয়েল টেস্ট ও সার্ভে", en: "Soil Test & Geotechnical" },
    location: { bn: "সোনাইমুড়ী / আমিশাপাড়া, নোয়াখালী", en: "Sonaimuri / Amishapara, Noakhali" },
    district: "Noakhali",
    areaSqft: "Multiple Boreholes (SPT)",
    floors: { bn: "৬ তলা ফাউন্ডেশন অ্যাসেসমেন্ট", en: "6-Storey Foundation Investigation" },
    status: "completed",
    year: "2026",
    image: "/images/projects/soil-test-rig-tripod.jpg",
    gallery: [
      "/images/projects/soil-test-rig-tripod.jpg",
      "/images/projects/soil-test-urban-1.jpg",
      "/images/projects/soil-test-urban-2.jpg",
      "/images/projects/soil-test-rig-field.jpg",
      "/images/projects/soil-test-wetland.jpg",
      "/images/projects/piling-casing-site.jpg",
    ],
    summary: {
      bn: "বহুতল আবাসিক ভবনের নিরাপদ ও সাশ্রয়ী ফাউন্ডেশন ডিজাইনের লক্ষ্যে ফিল্ড বোরিং, এসপিটি স্যাম্পল সংগ্রহ ও ল্যাবরেটরি মাটি পরীক্ষা।",
      en: "Comprehensive sub-surface borehole drilling and Standard Penetration Test (SPT) soil sampling to engineer safe, cost-effective foundations in coastal alluvial soil.",
    },
    engineeringHighlights: {
      bn: [
        "প্রতি ৫ ফুট অন্তর SPT N-ভ্যালু ও মাটির স্তর নির্ণয়",
        "পাইল বনাম শ্যালো ফাউন্ডেশন খরচ ও নিরাপত্তা বিশ্লেষণ",
        "নোয়াখালী অঞ্চলের নরম মাটির উপযোগী ফাউন্ডেশন গাইডলাইন",
      ],
      en: [
        "Continuous SPT N-value logging and strata profiling",
        "Cost-vs-safety optimization comparing pile vs. mat/isolated footings",
        "Tailored for Greater Noakhali alluvial & coastal soil profiles",
      ],
    },
    featured: true,
  },
  {
    id: "prj-6",
    slug: "contemporary-family-duplex-lakshmipur",
    title: {
      bn: "কনটেম্পোরারি ফ্যামিলি রেসিডেন্স ও রুফটপ প্যাভিলিয়ন",
      en: "Contemporary Family Residence & Rooftop Pavilion",
    },
    category: "duplex",
    categoryLabel: { bn: "ডুপ্লেক্স ও আবাসিক", en: "Duplex & Residence" },
    location: { bn: "লক্ষ্মীপুর / কুমিল্লা জোন", en: "Lakshmipur / Cumilla Zone" },
    district: "Lakshmipur",
    areaSqft: "2,600 Sq.Ft / Floor",
    floors: { bn: "জি+৪ (৫ তলা)", en: "G+4 (5 Storeys)" },
    status: "completed",
    year: "2026",
    image: "/images/projects/proj-duplex-2.jpg",
    gallery: [
      "/images/projects/proj-duplex-2.jpg",
      "/images/projects/luxury-stair-interior.jpg",
      "/images/handover/handover-8.jpg",
      "/images/handover/handover-1.jpg",
    ],
    summary: {
      bn: "প্রবাসীদের স্বপ্নের বাড়ির আদলে আধুনিক ফ্যাসাদ লাইটিং, প্রশস্ত লিভিং স্পেস ও ব্যাংক লোন এস্টিমেট সুবিধাসহ পূর্ণাঙ্গ ডিজাইন প্যাকেজ।",
      en: "Designed for NRB and local families seeking modern facade lighting, spacious living-dining separation, and complete municipality approval support.",
    },
    engineeringHighlights: {
      bn: [
        "থ্রি-ডি এক্সটেরিয়র ও ফার্নিচার লেআউট ইন্টিগ্রেশন",
        "পৌরসভা অনুমোদন ও ব্যাংক লোন BOQ ডকুমেন্টেশন সম্পন্ন",
        "লো-মেইনটেন্যান্স ওয়েদার-প্রুফ এক্সটেরিয়র ফিনিশ",
      ],
      en: [
        "Integrated 3D exterior visualization and interior furniture zoning",
        "Complete municipality plan approval & bank estimate documentation",
        "Weather-resistant exterior cladding suited for monsoon humidity",
      ],
    },
    featured: true,
  },
  {
    id: "prj-7",
    slug: "sloped-roof-luxury-triplex-duplex-noakhali",
    title: {
      bn: "স্লোপড-রুফ মডার্ন ৩-তলা লাক্সারি ডুপ্লেক্স/ট্রিপ্লেক্স নির্মাণ",
      en: "Sloped-Roof 3-Storey Luxury Duplex & Triplex Villa Construction",
    },
    category: "duplex",
    categoryLabel: { bn: "লাক্সারি ডুপ্লেক্স ও ট্রিপ্লেক্স", en: "Luxury Duplex & Triplex" },
    location: { bn: "বেগমগঞ্জ / সোনাইমুড়ী, নোয়াখালী", en: "Begumganj / Sonaimuri, Noakhali" },
    district: "Noakhali",
    areaSqft: "2,950 Sq.Ft / Floor",
    floors: { bn: "জি+২ (৩ তলা ডুপ্লেক্স)", en: "G+2 (3-Storey Triplex Villa)" },
    status: "ongoing",
    year: "2026",
    image: "/images/projects/duplex-triplex-facade-1.jpg",
    gallery: [
      "/images/projects/duplex-triplex-facade-1.jpg",
      "/images/projects/duplex-triplex-facade-2.jpg",
      "/images/projects/duplex-frame-shuttering.jpg",
      "/images/projects/duplex-frame-side.jpg",
      "/images/projects/staircase-shuttering-1.jpg",
    ],
    summary: {
      bn: "ঢালু ছাদ (Sloped Roof), গ্র্যান্ড পোর্চ ও কার্ভড ডুপ্লেক্স সিঁড়িসহ নির্মীয়মাণ ৩-তলা রাজকীয় পারিবারিক ভিলা—ডিজাইন থেকে অন-সাইট সুপারভিশন।",
      en: "Real on-site architectural & structural execution of a 3-storey sloped-roof luxury family villa featuring a grand double-column portico and custom curved RCC duplex staircase.",
    },
    engineeringHighlights: {
      bn: ["বৃষ্টি-বান্ধব ঢালু আরসিসি রুফ স্ল্যাব ডিজাইন", "কাস্টম কার্ভড ডুপ্লেক্স সিঁড়ি শাটারিং সুপারভিশন"],
      en: ["Monsoon-ready pitched RCC gable roof engineering", "Custom curved RCC staircase formwork supervision"],
    },
    featured: true,
  },
  {
    id: "prj-8",
    slug: "completed-modern-family-villa-begumganj",
    title: {
      bn: "নির্মিত মডার্ন ফ্যামিলি ভিলা ও লাক্সারি ফ্লোটিং সিঁড়ি ইন্টেরিয়র",
      en: "Completed Classical-Modern Villa & Luxury Floating Stair Interior",
    },
    category: "duplex",
    categoryLabel: { bn: "নির্মিত ডুপ্লেক্স ও ইন্টেরিয়র", en: "Completed Villa & Interior" },
    location: { bn: "বেগমগঞ্জ, নোয়াখালী", en: "Begumganj, Noakhali" },
    district: "Noakhali",
    areaSqft: "2,450 Sq.Ft / Floor",
    floors: { bn: "নান্দনিক ফ্যামিলি ভিলা", en: "Completed Family Duplex Villa" },
    status: "completed",
    year: "2026",
    image: "/images/projects/completed-villa-front.jpg",
    gallery: [
      "/images/projects/completed-villa-front.jpg",
      "/images/projects/luxury-stair-interior.jpg",
      "/images/projects/staircase-shuttering-2.jpg",
      "/images/handover/handover-3.jpg",
    ],
    summary: {
      bn: "সম্পূর্ণ নির্মিত সাদা ও প্যাস্টেল টুইন-কলাম পোর্চ সমৃদ্ধ পারিবারিক ভিলা এবং ভেতরে ওয়ার্ম এলইডি লাইটিং ও টেম্পারড গ্লাসের লাক্সারি ডুপ্লেক্স সিঁড়ি।",
      en: "Completed residential villa showcasing clean classical-modern symmetry outside and a warm-lit marble & tempered-glass luxury duplex staircase inside.",
    },
    engineeringHighlights: {
      bn: ["সম্পূর্ণ নির্মিত ও হস্তান্তরিত বাস্তব প্রজেক্ট", "ওয়ার্ম এলইডি ও গ্লাস রেলিং ডুপ্লেক্স সিঁড়ি ইন্টেরিয়র"],
      en: ["100% completed & handed-over residential villa", "Bespoke warm-lit marble & glass duplex staircase"],
    },
    featured: true,
  },
  {
    id: "prj-9",
    slug: "7-storey-urban-residential-tower-chowmuhani",
    title: {
      bn: "৭-তলা ও ৬-তলা আরবান আবাসিক অ্যাপার্টমেন্ট ভবন নির্মাণ",
      en: "7-Storey & 6-Storey Urban Multi-Family Apartment Construction",
    },
    category: "residential",
    categoryLabel: { bn: "বহুতল আবাসিক ভবন", en: "Multi-Storey Tower" },
    location: { bn: "চৌমুহনী ও মাইজদী পৌর এলাকা, নোয়াখালী", en: "Chowmuhani & Maijdee Municipal Area, Noakhali" },
    district: "Noakhali",
    areaSqft: "3,400 Sq.Ft / Floor",
    floors: { bn: "জি+৬ (৭ তলা)", en: "G+6 (7 Storeys)" },
    status: "ongoing",
    year: "2026",
    image: "/images/projects/multistorey-7f-front.jpg",
    gallery: [
      "/images/projects/multistorey-7f-front.jpg",
      "/images/projects/multistorey-6f-street.jpg",
      "/images/projects/multistorey-6f-corner.jpg",
      "/images/projects/slab-rebar-team-visit.jpg",
    ],
    summary: {
      bn: "পৌর শহরের ব্যস্ত সড়কের পাশে নির্মীয়মাণ ও নির্মিত ৭-তলা ও ৬-তলা বহুতল আবাসিক ভবনের স্ট্রাকচারাল ডিজাইন, পৌর অনুমোদন ও সাইট সুপারভিশন।",
      en: "Structural engineering, municipal plan approval, and multi-floor construction supervision for 6 and 7-storey urban residential apartment buildings.",
    },
    engineeringHighlights: {
      bn: ["৭-তলা BNBC সাইসমিক স্ট্রাকচারাল ফ্রেম", "লিফট ও প্রশস্ত গ্রাউন্ড ফ্লোর পার্কিং সুবিধা"],
      en: ["7-storey BNBC seismic-compliant RCC frame", "Integrated passenger lift core & ground parking"],
    },
    featured: true,
  },
  {
    id: "prj-10",
    slug: "heavy-rcc-footing-foundation-engineering-feni",
    title: {
      bn: "হেভি আরসিসি ফুটিং গ্রিড, কলাম কেজ ও প্লিন্থ ফাউন্ডেশন সুপারভিশন",
      en: "Heavy RCC Footing Grid, Column Cage & Plinth Engineering Supervision",
    },
    category: "supervision",
    categoryLabel: { bn: "ফাউন্ডেশন ও স্ট্রাকচারাল সাইট", en: "Foundation & RCC Supervision" },
    location: { bn: "চৌমুহনী, ফেনী ও লক্ষ্মীপুর জোন", en: "Chowmuhani, Feni & Lakshmipur Zone" },
    district: "Feni",
    areaSqft: "4,200 Sq.Ft Footprint",
    floors: { bn: "৫–৬ তলা ফাউন্ডেশন বেস", en: "5–6 Storey Substructure Base" },
    status: "completed",
    year: "2026",
    image: "/images/projects/foundation-footing-grid-1.jpg",
    gallery: [
      "/images/projects/foundation-footing-grid-1.jpg",
      "/images/projects/foundation-footing-grid-2.jpg",
      "/images/projects/foundation-column-cage.jpg",
      "/images/projects/foundation-plinth-columns.jpg",
      "/images/projects/excavation-audit.jpg",
    ],
    summary: {
      bn: "ভবনের সবচেয়ে গুরুত্বপূর্ণ অংশ মাটির নিচের ফাউন্ডেশন—এক্সকাভেশন লেভেল, সিসি ঢালাই, ফুটিং জালি ও শর্ট কলাম রড বাইন্ডিংয়ের নিখুঁত অন-সাইট তদারকি।",
      en: "Ground-zero substructure quality control covering pit excavation depth verification, lean concrete bedding, footing rebar mats, and column starter cages.",
    },
    engineeringHighlights: {
      bn: ["৭৫ মিমি কংক্রিট কভার ও নিখুঁত ফুটিং জালি চেক", "১৩৫-ডিগ্রি ভূমিকম্প সহনীয় কলাম রিং যাচাই"],
      en: ["Strict 75mm foundation clear-cover enforcement", "135-degree seismic column tie confinement checks"],
    },
    featured: false,
  },
  {
    id: "prj-11",
    slug: "total-station-digital-land-survey-greater-noakhali",
    title: {
      bn: "টোটাল স্টেশন ডিজিটাল ল্যান্ড সার্ভে ও AutoCAD প্লট ম্যাপিং",
      en: "Total Station Digital Topographic Survey & AutoCAD Boundary Mapping",
    },
    category: "geotechnical",
    categoryLabel: { bn: "ডিজিটাল ল্যান্ড সার্ভে", en: "Digital Land Survey" },
    location: { bn: "চৌমুহনী, মাইজদী, ফেনী ও লক্ষ্মীপুর", en: "Chowmuhani, Maijdee, Feni & Lakshmipur" },
    district: "Noakhali",
    areaSqft: "5 – 45 Decimal Plots",
    floors: { bn: "প্রি-ডিজাইন ডিজিটাল সার্ভে", en: "Pre-Design Topographic Mapping" },
    status: "completed",
    year: "2026",
    image: "/images/projects/digital-survey-total-station.jpg",
    gallery: [
      "/images/projects/digital-survey-total-station.jpg",
      "/images/projects/excavation-audit.jpg",
      "/images/handover/handover-2.jpg",
    ],
    summary: {
      bn: "ফিতা মাপের ভুল এড়িয়ে আধুনিক টোটাল স্টেশন মেশিনে জমির প্রকৃত কোণ, শতক/কাঠা এরিয়া ও সামনের রাস্তার উঁচু-নিচু লেভেল নির্ণয়।",
      en: "Field deployment of digital Total Station instruments capturing exact irregular plot angles, decimal/katha area, and road crown levels.",
    },
    engineeringHighlights: {
      bn: ["টোটাল স্টেশনে মিলিমিটার নিখুঁত কোণ ও বাহু পরিমাপ", "দলিল বনাম বাস্তব দখলকৃত জমির শতক/বর্গফুট যাচাই"],
      en: ["Millimeter-accurate boundary & skew-angle coordinates", "Deed vs. physical possession area reconciliation"],
    },
    featured: false,
  },
  {
    id: "prj-12",
    slug: "double-mesh-slab-mep-conduit-supervision-maijdee",
    title: {
      bn: "ডাবল-মেশ ছাদের রড বাইন্ডিং, MEP কনডুইট ও প্রি-কাস্টিং নাইট অডিট",
      en: "Double-Mesh Roof Slab Rebar, MEP Conduit & Pre-Pour Night Audit",
    },
    category: "supervision",
    categoryLabel: { bn: "ছাদ ঢালাই ও রড চেকিং", en: "Slab Rebar & MEP Audit" },
    location: { bn: "মাইজদী ও চৌমুহনী, নোয়াখালী", en: "Maijdee & Chowmuhani, Noakhali" },
    district: "Noakhali",
    areaSqft: "3,600 – 8,500 Sq.Ft Slabs",
    floors: { bn: "বহুতল আরসিসি ফ্লোর স্ল্যাব", en: "Multi-Storey RCC Floor Slabs" },
    status: "ongoing",
    year: "2026",
    image: "/images/projects/slab-rebar-conduit-2.jpg",
    gallery: [
      "/images/projects/slab-rebar-conduit-2.jpg",
      "/images/projects/slab-rebar-conduit-3.jpg",
      "/images/projects/slab-rebar-team-visit.jpg",
      "/images/projects/slab-rebar-night-audit.jpg",
      "/images/brand/founder-site.jpg",
    ],
    summary: {
      bn: "প্রতিটি ছাদ ঢালাইয়ের আগে দিন ও রাতে সরাসরি সাইটে উপস্থিত থেকে রডের স্পেসিং, চেয়ার বার, বিম-কলাম জয়েন্ট ও ইলেকট্রিক পাইপলাইন চেকিং।",
      en: "Day and night pre-pour structural inspections verifying slab rebar spacing, chair-bar rigidity, beam stirrups, and concealed electrical PVC conduits.",
    },
    engineeringHighlights: {
      bn: ["দিন ও রাতের প্রি-কাস্টিং ইঞ্জিনিয়ারিং সাইট অডিট", "ইলেকট্রিক্যাল ফ্যান বক্স ও পিভিসি পাইপ সেফ রাউটিং"],
      en: ["Day & night pre-casting structural engineering audits", "Non-destructive MEP conduit & junction box routing"],
    },
    featured: true,
  },
];

export const FAQS_DATA: FaqItem[] = [
  {
    id: "faq-1",
    category: "general",
    question: {
      bn: "হোম আর্ট আর্কিটেক্টস্ (Home Art Architects) কোথায় অবস্থিত এবং কোন কোন এলাকায় সেবা দেয়?",
      en: "Where is Home Art Architects located and which areas do you serve?",
    },
    answer: {
      bn: "আমাদের প্রধান কার্যালয় পৌর বিপনী বিতান (পশ্চিম পাশের সিঁড়ি দিয়ে ৩য় তলায়), ডি.বি রোড, চৌমুহনী, বেগমগঞ্জ, নোয়াখালীতে অবস্থিত। আমরা চৌমুহনী, মাইজদী, বেগমগঞ্জ, সোনাইমুড়ী, ফেনী, লক্ষ্মীপুর, কুমিল্লা, চাঁদপুর ও চট্টগ্রামসহ সারাদেশে বিল্ডিং ডিজাইন, সয়েল টেস্ট ও কনস্ট্রাকশন কনসালটেন্সি সেবা দিয়ে থাকি।",
      en: "Our head office is at Paura Bipani Bitan (3rd Floor, West Staircase), D.B. Road, Chowmuhani, Begumganj, Noakhali. Led by Engr. Rezaul Hoque (IDEB No: 57239), we serve Greater Noakhali, Maijdee, Sonaimuri, Feni, Lakshmipur, Cumilla, Chandpur, Chattogram, and clients nationwide.",
    },
  },
  {
    id: "faq-2",
    category: "engineering",
    question: {
      bn: "বাড়ি নির্মাণের আগে সয়েল টেস্ট (মাটি পরীক্ষা) করা কেন জরুরি?",
      en: "Why is Geotechnical Soil Testing mandatory before designing a multi-storey building?",
    },
    answer: {
      bn: "নোয়াখালী, ফেনী ও উপকূলীয় অঞ্চলের মাটির স্তর স্থানভেদে ভিন্ন হয়। সয়েল টেস্ট ছাড়া আন্দাজে ফাউন্ডেশন দিলে ভবন দেবে যাওয়া বা ফাটল ধরার ঝুঁকি থাকে, অথবা অতিরিক্ত রড-সিমেন্ট লেগে খরচ বেড়ে যায়। সয়েল টেস্ট করে BNBC কোড অনুযায়ী ডিজাইন করলে ভবন শতভাগ নিরাপদ হয় এবং ফাউন্ডেশন খরচ ১৫%–২৫% পর্যন্ত সাশ্রয় হতে পারে।",
      en: "Alluvial and coastal soils in Noakhali, Lakshmipur, and Feni vary significantly in bearing capacity. Standard Penetration Test (SPT) soil testing prevents differential settlement cracks and avoids over-designing foundations—often saving 15%–25% in unnecessary piling or steel costs while ensuring 100% BNBC seismic safety.",
    },
  },
  {
    id: "faq-3",
    category: "approval",
    question: {
      bn: "চৌমুহনী পৌরসভা, উপজেলা পরিষদ বা সিডিএ (CDA) প্ল্যান অনুমোদনে কী কী কাগজপত্র লাগে?",
      en: "What documents are required for Paurashava, Upazila Parishad, or CDA building plan approval?",
    },
    answer: {
      bn: "প্ল্যান অনুমোদনের জন্য সাধারণত জমির মূল দলিলের ফটোকপি, নামজারি খতিয়ান, হালনাগাদ খাজনার রশিদ, জাতীয় পরিচয়পত্র (NID), ডিজিটাল ল্যান্ড সার্ভে ম্যাপ এবং অনুমোদিত প্রকৌশলী স্বাক্ষরিত ড্রয়িং শিট প্রয়োজন হয়। হোম আর্ট আর্কিটেক্টস্ ড্রয়িং প্রস্তুতি থেকে অনুমোদন প্রসেসিং পর্যন্ত সম্পূর্ণ কারিগরি সহায়তা প্রদান করে।",
      en: "Typically required documents include land deed copy, mutated khatiyan, up-to-date land tax receipt, owner's NID, digital survey map, soil test report (for multi-storey buildings), and certified engineering blueprints. Home Art Architects prepares the complete submission package and assists throughout approval.",
    },
  },
  {
    id: "faq-4",
    category: "cost",
    question: {
      bn: "একটি পূর্ণাঙ্গ বাড়ির ড্রয়িং প্যাকেজে আপনারা কী কী প্রদান করেন?",
      en: "What is included in a complete Home Art Architects building design package?",
    },
    answer: {
      bn: "আমাদের পূর্ণাঙ্গ ডিজাইন প্যাকেজে থাকে: (১) আর্কিটেকচারাল ২ডি ফ্লোর প্ল্যান ও ফার্নিচার লেআউট, (২) ফটোরিয়ালিস্টিক ৩ডি এক্সটেরিয়র ভিউ, (৩) BNBC অনুযায়ী পূর্ণাঙ্গ স্ট্রাকচারাল ওয়ার্কিং ড্রয়িং, (৪) ইলেকট্রিক্যাল ও প্লাম্বিং ড্রয়িং, (৫) পৌরসভা/উপজেলা অনুমোদন শিট এবং (৬) মালামাল ও খরচের বিস্তারিত এস্টিমেট (BOQ)।",
      en: "Our full package includes: (1) 2D Architectural Floor & Furniture Plans, (2) Photorealistic 3D Exterior Views, (3) BNBC Structural Working & Rebar Detailing Drawings, (4) Electrical & Plumbing (MEP) Layouts, (5) Municipality/Upazila Approval Blueprints, and (6) Detailed Material & Cost Estimate (BOQ).",
    },
  },
  {
    id: "faq-5",
    category: "cost",
    question: {
      bn: "প্রবাসীরা কি বিদেশে থেকে অনলাইনে বাড়ির ডিজাইন ও সুপারভিশন করাতে পারবেন?",
      en: "Can Non-Resident Bangladeshis (NRBs) commission designs and site supervision remotely?",
    },
    answer: {
      bn: "হ্যাঁ! আমাদের অনেক ক্লায়েন্ট মধ্যপ্রাচ্য, ইউরোপ ও আমেরিকায় অবস্থানরত প্রবাসী। হোয়াটসঅ্যাপ (+880 1835-172277) ও ভিডিও মিটিংয়ের মাধ্যমে আমরা জমির ডিজিটাল সার্ভে ও সয়েল টেস্ট থেকে শুরু করে ৩ডি ডিজাইন চূড়ান্তকরণ এবং সাইটে রড বাইন্ডিং/ঢালাই সুপারভিশনের লাইভ আপডেট প্রদান করি।",
      en: "Absolutely. Many of our clients live in the Middle East, UK, Europe, and North America. Via WhatsApp (+880 1835-172277) and video consultations, our team visits your plot for digital survey & soil testing, shares iterative 3D renders, handles municipality approvals, and provides photo/video-verified on-site supervision reports.",
    },
  },
  {
    id: "faq-6",
    category: "approval",
    question: {
      bn: "ব্যাংক হাউজ বিল্ডিং লোনের জন্য কি আপনারা ইঞ্জিনিয়ারিং এস্টিমেট তৈরি করেন?",
      en: "Do you prepare certified engineering estimates for Bank Home Loans?",
    },
    answer: {
      bn: "জি, সরকারি-বেসরকারি সকল তফসিলি ব্যাংক এবং বাংলাদেশ হাউজ বিল্ডিং ফাইন্যান্স কর্পোরেশনের (BHBFC) নির্ধারিত ফরমেটে প্রকৌশলী সিল ও স্বাক্ষরসহ নিখুঁত ব্যাংক লোন এস্টিমেট প্রস্তুত করা হয়।",
      en: "Yes. We prepare bank-standard construction valuation and stage-wise BOQ estimate dossiers certified by Engr. Rezaul Hoque (IDEB No: 57239), accepted by commercial banks and BHBFC.",
    },
  },
];

export const UI_DICTIONARY: Record<
  Locale,
  {
    nav: {
      home: string;
      services: string;
      projects: string;
      calculator: string;
      about: string;
      faq: string;
      contact: string;
      cta: string;
      admin: string;
    };
    hero: {
      badge: string;
      titleLine1: string;
      titleHighlight: string;
      subtitle: string;
      primaryBtn: string;
      secondaryBtn: string;
      whatsappBtn: string;
      idebBadge: string;
      locationBadge: string;
    };
    sections: {
      servicesKicker: string;
      servicesTitle: string;
      servicesSub: string;
      viewAllServices: string;
      projectsKicker: string;
      projectsTitle: string;
      projectsSub: string;
      viewAllProjects: string;
      founderKicker: string;
      founderTitle: string;
      calculatorKicker: string;
      calculatorTitle: string;
      calculatorSub: string;
      geoKicker: string;
      geoTitle: string;
      geoSub: string;
      faqKicker: string;
      faqTitle: string;
      faqSub: string;
      contactKicker: string;
      contactTitle: string;
      contactSub: string;
    };
    form: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      location: string;
      locationPlaceholder: string;
      service: string;
      selectService: string;
      landSize: string;
      landSizePlaceholder: string;
      floors: string;
      floorsPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      errorBody: string;
    };
    calculator: {
      buildingType: string;
      areaPerFloor: string;
      numberOfFloors: string;
      finishQuality: string;
      foundationType: string;
      types: {
        residential: string;
        duplex: string;
        commercial: string;
      };
      finishes: {
        standard: string;
        premium: string;
        luxury: string;
      };
      foundations: {
        footing: string;
        pile: string;
      };
      estimatedTotal: string;
      totalBuiltArea: string;
      approxMaterials: string;
      rodTons: string;
      cementBags: string;
      bricksCount: string;
      disclaimer: string;
      getExactBoq: string;
    };
    footer: {
      rights: string;
      quickLinks: string;
      coreServices: string;
      officeTitle: string;
      aiReady: string;
    };
  }
> = {
  bn: {
    nav: {
      home: "হোম",
      services: "সেবাসমূহ",
      projects: "প্রজেক্টস",
      calculator: "খরচ ক্যালকুলেটর",
      about: "আমাদের সম্পর্কে",
      faq: "প্রশ্নোত্তর",
      contact: "যোগাযোগ",
      cta: "ফ্রি পরামর্শ নিন",
      admin: "অ্যাডমিন",
    },
    hero: {
      badge: "স্থাপত্য ও প্রকৌশল পরামর্শ",
      titleLine1: "স্বপ্ন আপনার, নিরাপদ ও নান্দনিক",
      titleHighlight: "বাস্তবায়নের দায়িত্ব আমাদের",
      subtitle:
        "ইঞ্জিঃ রেজাউল হকের তত্ত্বাবধানে আধুনিক ডুপ্লেক্স, আবাসিক ও বাণিজ্যিক ভবনের আর্কিটেকচারাল, BNBC স্ট্রাকচারাল ও ৩ডি ডিজাইন, সয়েল টেস্ট এবং প্ল্যান অনুমোদন।",
      primaryBtn: "প্রজেক্ট কোটেশন নিন",
      secondaryBtn: "আমাদের প্রজেক্ট দেখুন",
      whatsappBtn: "হোয়াটসঅ্যাপে কথা বলুন",
      idebBadge: "নিবন্ধিত প্রকৌশলী (IDEB #57239)",
      locationBadge: "পৌর বিপনী বিতান (৩য় তলা), চৌমুহনী, নোয়াখালী",
    },
    sections: {
      servicesKicker: "আমাদের ১৪টি বিশেষায়িত সেবা",
      servicesTitle: "এক ছাদের নিচে সম্পূর্ণ আর্কিটেকচার ও সিভিল ইঞ্জিনিয়ারিং সমাধান",
      servicesSub:
        "মাটি পরীক্ষা ও ডিজিটাল সার্ভে থেকে শুরু করে ৩ডি ডিজাইন, পৌরসভা/সিডিএ প্ল্যান অনুমোদন, রেট্রোফিটিং এবং সরাসরি সাইট সুপারভিশন।",
      viewAllServices: "সকল ১৪টি সেবা বিস্তারিত দেখুন",
      projectsKicker: "নির্বাচিত পোর্টফোলিও",
      projectsTitle: "আমাদের সাম্প্রতিক ৩ডি ডিজাইন ও অন-সাইট ইঞ্জিনিয়ারিং প্রজেক্ট",
      projectsSub:
        "নোয়াখালী, চৌমুহনী, ফেনী ও লক্ষ্মীপুরে আমাদের ডিজাইনকৃত আধুনিক আবাসিক ভবন, ডুপ্লেক্স ও ৩৬,০০০ বর্গফুট সুপার মার্কেট সুপারভিশনের বাস্তব চিত্র।",
      viewAllProjects: "সব প্রজেক্ট দেখুন",
      founderKicker: "নেতৃত্ব ও কারিগরি দক্ষতা",
      founderTitle: "অভিজ্ঞ প্রকৌশলীর প্রত্যক্ষ তত্ত্বাবধানে প্রতিটি প্রজেক্ট",
      calculatorKicker: "স্মার্ট নির্মাণ বাজেট প্ল্যানার",
      calculatorTitle: "বাড়ি নির্মাণের আনুমানিক খরচ ও মালামাল হিসাব করুন",
      calculatorSub:
        "আপনার জমির প্রতি তলার মাপ ও তলার সংখ্যা নির্বাচন করে রড, সিমেন্ট, ইট ও আনুমানিক বাজেটের তাৎক্ষণিক ধারণা নিন।",
      geoKicker: "আঞ্চলিক সেবা নেটওয়ার্ক",
      geoTitle: "বৃহত্তর নোয়াখালী, ফেনী, লক্ষ্মীপুর, কুমিল্লা ও চট্টগ্রাম জুড়ে বিশ্বস্ত নাম",
      geoSub:
        "আমাদের ইঞ্জিনিয়ার ও সার্ভে টিম সরাসরি আপনার জমিতে গিয়ে ডিজিটাল সার্ভে, সয়েল টেস্ট ও নির্মাণ সুপারভিশন পরিচালনা করে।",
      faqKicker: "সচরাচর জিজ্ঞাসিত প্রশ্ন",
      faqTitle: "বাড়ি নির্মাণ, প্ল্যান অনুমোদন ও সয়েল টেস্ট নিয়ে আপনার প্রশ্নের উত্তর",
      faqSub: "সিদ্ধান্ত নেওয়ার আগে ভবন মালিক ও প্রবাসীদের সবচেয়ে গুরুত্বপূর্ণ প্রশ্নগুলোর স্পষ্ট প্রকৌশল সমাধান।",
      contactKicker: "পরামর্শ ও অ্যাপয়েন্টমেন্ট",
      contactTitle: "আপনার স্বপ্নের ভবনের পরিকল্পনা আজই শুরু করুন",
      contactSub:
        "সরাসরি আমাদের চৌমুহনী অফিসে আসুন অথবা নিচের ফর্মে আপনার জমির তথ্য দিন—আমাদের প্রকৌশলী টিম দ্রুত যোগাযোগ করবে।",
    },
    form: {
      name: "আপনার নাম *",
      namePlaceholder: "যেমন: মোঃ আব্দুল করিম",
      phone: "মোবাইল / হোয়াটসঅ্যাপ নম্বর *",
      phonePlaceholder: "যেমন: 018XXXXXXXX",
      email: "ইমেইল (ঐচ্ছিক)",
      emailPlaceholder: "you@example.com",
      location: "প্রজেক্টের এলাকা / জেলা *",
      locationPlaceholder: "যেমন: চৌমুহনী / মাইজদী / ফেনী / সোনাইমুড়ী",
      service: "কোন সেবাটি প্রয়োজন? *",
      selectService: "সেবা নির্বাচন করুন",
      landSize: "জমির পরিমাণ / প্রতি তলার বর্গফুট",
      landSizePlaceholder: "যেমন: ৫ শতাংশ বা ২২০০ স্কয়ার ফুট",
      floors: "কত তলা করতে চান?",
      floorsPlaceholder: "যেমন: ডুপ্লেক্স / ৫ তলা / ৬ তলা",
      message: "প্রজেক্ট সম্পর্কে বিস্তারিত লিখুন",
      messagePlaceholder: "রুমের চাহিদা, সয়েল টেস্ট বা ব্যাংক লোন এস্টিমেট সম্পর্কে জানান...",
      submit: "ফ্রি কনসালটেশন রিকোয়েস্ট পাঠান",
      submitting: "পাঠানো হচ্ছে...",
      successTitle: "আলহামদুলিল্লাহ! আপনার রিকোয়েস্ট সফলভাবে জমা হয়েছে।",
      successBody:
        "ইঞ্জিঃ রেজাউল হক অথবা আমাদের প্রকৌশলী টিম খুব শীঘ্রই আপনার নম্বরে যোগাযোগ করবেন। জরুরি প্রয়োজনে সরাসরি WhatsApp করুন: 01835-172277।",
      errorBody: "দুঃখিত, ফর্ম জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন অথবা সরাসরি কল করুন।",
    },
    calculator: {
      buildingType: "ভবনের ধরন",
      areaPerFloor: "প্রতি তলার আয়তন (বর্গফুট)",
      numberOfFloors: "মোট তলার সংখ্যা",
      finishQuality: "ফিনিশিং মান",
      foundationType: "ফাউন্ডেশনের ধরন",
      types: {
        residential: "আবাসিক অ্যাপার্টমেন্ট",
        duplex: "লাক্সারি ডুপ্লেক্স বাড়ি",
        commercial: "বাণিজ্যিক / মার্কেট ভবন",
      },
      finishes: {
        standard: "স্ট্যান্ডার্ড ফিনিশ",
        premium: "প্রিমিয়াম মডার্ন",
        luxury: "লাক্সারি আর্কিটেকচারাল",
      },
      foundations: {
        footing: "আইসোলেটেড / ম্যাট ফুটিং",
        pile: "পাইল ফাউন্ডেশন (নরম মাটির জন্য)",
      },
      estimatedTotal: "আনুমানিক মোট নির্মাণ বাজেট",
      totalBuiltArea: "মোট নির্মিতব্য আয়তন",
      approxMaterials: "আনুমানিক মূল মালামালের হিসাব",
      rodTons: "রড (আনুমানিক টন)",
      cementBags: "সিমেন্ট (ব্যাগ)",
      bricksCount: "ইট / ব্লক (সংখ্যা)",
      disclaimer:
        "* এটি বর্তমান বাজারদরের উপর ভিত্তি করে একটি প্রাথমিক প্রকৌশল ধারণা। সয়েল টেস্ট ও পূর্ণাঙ্গ ড্রয়িংয়ের পর নিখুঁত BOQ প্রস্তুত করা হয়।",
      getExactBoq: "নিখুঁত BOQ ও ডিজাইন কোটেশন নিন",
    },
    footer: {
      rights: "সর্বস্বত্ব সংরক্ষিত • হোম আর্ট আর্কিটেক্টস্ (স্থাপত্য ও প্রকৌশল পরামর্শ)",
      quickLinks: "দ্রুত লিংক",
      coreServices: "প্রধান সেবাসমূহ",
      officeTitle: "অফিস ও যোগাযোগ",
      aiReady: "",
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      projects: "Projects",
      calculator: "Estimator",
      about: "About",
      faq: "FAQ",
      contact: "Contact",
      cta: "Get a Quote",
      admin: "Admin",
    },
    hero: {
      badge: "Architecture & Structural Engineering",
      titleLine1: "Today's Engineering Excellence,",
      titleHighlight: "Tomorrow's Architectural Heritage",
      subtitle:
        "BNBC-compliant structural engineering, 3D architectural design, geotechnical soil testing, and municipal plan approvals—led by Engr. Rezaul Hoque.",
      primaryBtn: "Request Project Quote",
      secondaryBtn: "Explore Portfolio",
      whatsappBtn: "Chat on WhatsApp",
      idebBadge: "IDEB Certified Engineer (#57239)",
      locationBadge: "Paura Bipani Bitan (3rd Floor), Chowmuhani, Noakhali",
    },
    sections: {
      servicesKicker: "14 Specialized Disciplines",
      servicesTitle: "Complete Architectural & Structural Engineering Under One Roof",
      servicesSub:
        "From digital land surveys and SPT soil testing to photorealistic 3D renders, Paurashava/CDA approvals, retrofitting, and hands-on site supervision.",
      viewAllServices: "Explore All 14 Services",
      projectsKicker: "Featured Portfolio",
      projectsTitle: "Authentic 3D Architectural Designs & Active Site Supervision",
      projectsSub:
        "Real residential apartments, duplexes, geotechnical soil tests, and 36,000 sq.ft commercial market supervision across Greater Noakhali and Feni.",
      viewAllProjects: "View Full Portfolio",
      founderKicker: "Leadership & Credentials",
      founderTitle: "Principal Engineering Oversight on Every Blueprint & Casting",
      calculatorKicker: "Interactive Construction Estimator",
      calculatorTitle: "Estimate Your Building Budget & Core Materials Instantly",
      calculatorSub:
        "Adjust your floor area, storey count, foundation type, and finishing tier for a preliminary Bangladesh-market BOQ estimate.",
      geoKicker: "Regional Coverage Network",
      geoTitle: "Serving Greater Noakhali, Feni, Lakshmipur, Cumilla, Chandpur & Chattogram",
      geoSub:
        "Our survey, soil-testing, and structural supervision engineers travel directly to your plot—trusted equally by local landowners and NRB families abroad.",
      faqKicker: "Frequently Asked Questions",
      faqTitle: "Clear Answers on Building Design, Soil Testing & Plan Approvals",
      faqSub: "Direct engineering guidance for landowners, commercial developers, and NRB homeowners.",
      contactKicker: "Consultation & Site Visit",
      contactTitle: "Start Planning Your Building With Certified Engineers",
      contactSub:
        "Visit our Chowmuhani office at Paura Bipani Bitan (3rd Floor) or submit your plot details below for a prompt consultation.",
    },
    form: {
      name: "Full Name *",
      namePlaceholder: "e.g., Mohammad Abdul Karim",
      phone: "Mobile / WhatsApp Number *",
      phonePlaceholder: "e.g., +880 18XX-XXXXXX",
      email: "Email Address (Optional)",
      emailPlaceholder: "you@example.com",
      location: "Project Location / District *",
      locationPlaceholder: "e.g., Chowmuhani, Maijdee, Feni, Sonaimuri",
      service: "Required Service *",
      selectService: "Select a service",
      landSize: "Land Area / Floor Sq.Ft",
      landSizePlaceholder: "e.g., 5 Decimal or 2,400 Sq.Ft",
      floors: "Planned Number of Floors",
      floorsPlaceholder: "e.g., Duplex / G+5 (6 Storeys)",
      message: "Project Requirements",
      messagePlaceholder: "Tell us about room count, soil test needs, municipality approval, or bank loan estimate...",
      submit: "Request Free Consultation",
      submitting: "Submitting...",
      successTitle: "Thank you! Your consultation request has been received.",
      successBody:
        "Engr. Rezaul Hoque or a senior engineer from our Chowmuhani office will contact you shortly. For immediate assistance, WhatsApp +880 1835-172277.",
      errorBody: "Unable to submit right now. Please try again or call 01622-017355 directly.",
    },
    calculator: {
      buildingType: "Building Type",
      areaPerFloor: "Area Per Floor (Sq.Ft)",
      numberOfFloors: "Number of Storeys",
      finishQuality: "Finishing Specification",
      foundationType: "Foundation System",
      types: {
        residential: "Residential Apartment",
        duplex: "Luxury Family Duplex",
        commercial: "Commercial / Market Complex",
      },
      finishes: {
        standard: "Standard Finish",
        premium: "Premium Modern",
        luxury: "Luxury Architectural",
      },
      foundations: {
        footing: "Isolated / Mat Footing",
        pile: "Deep Pile Foundation (Coastal/Soft Soil)",
      },
      estimatedTotal: "Estimated Construction Budget",
      totalBuiltArea: "Total Built-Up Area",
      approxMaterials: "Preliminary Core Material Estimate",
      rodTons: "Rebar / Steel (Tons)",
      cementBags: "Cement (50kg Bags)",
      bricksCount: "Bricks / Blocks (Nos.)",
      disclaimer:
        "* Preliminary engineering estimate based on regional Bangladesh rates. Exact BOQ is finalized after SPT soil testing and structural detailing.",
      getExactBoq: "Request Exact Certified BOQ",
    },
    footer: {
      rights: "All rights reserved • Home Art Architects (Architect's & Engineering)",
      quickLinks: "Quick Links",
      coreServices: "Core Engineering Services",
      officeTitle: "Head Office & Contact",
      aiReady: "",
    },
  },
};

import type { LocalizedText } from "@/data/siteData";

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  category: "engineering" | "approval" | "soil" | "cost" | "nrb";
  categoryLabel: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  sections: {
    bn: ArticleSection[];
    en: ArticleSection[];
  };
  keyTakeaways: {
    bn: string[];
    en: string[];
  };
  image: string;
  author: LocalizedText;
  readTime: LocalizedText;
  publishedDate: string;
}

export interface TestimonialItem {
  id: string;
  clientName: LocalizedText;
  role: LocalizedText;
  location: LocalizedText;
  projectType: LocalizedText;
  quote: LocalizedText;
  rating: number;
  isNrb: boolean;
}

export interface DesignPackageItem {
  id: string;
  slug: string;
  badge: LocalizedText;
  name: LocalizedText;
  idealFor: LocalizedText;
  rateLabel: LocalizedText;
  unit: LocalizedText;
  features: {
    bn: string[];
    en: string[];
  };
  highlighted: boolean;
}

export interface WorkflowStage {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
  output: LocalizedText;
}

export const ENGINEERING_WORKFLOW: WorkflowStage[] = [
  {
    step: "01",
    title: {
      bn: "জমি পরিদর্শন ও ডিজিটাল সার্ভে",
      en: "Site Visit & Digital Land Survey",
    },
    description: {
      bn: "টোটাল স্টেশন মেশিনে জমির প্রকৃত কোণ, ডায়াগোনাল, শতক/কাঠা মাপ এবং সামনের রাস্তার লেভেল নির্ণয়।",
      en: "Total Station boundary measurement capturing exact plot angles, road datum levels, and surrounding setbacks.",
    },
    output: {
      bn: "AutoCAD ডিজিটাল সার্ভে ম্যাপ",
      en: "AutoCAD Digital Survey Map",
    },
  },
  {
    step: "02",
    title: {
      bn: "SPT সয়েল টেস্ট ও মাটি পরীক্ষা",
      en: "SPT Borehole & Soil Investigation",
    },
    description: {
      bn: "৫০–১০০+ ফুট বোরিং ও ল্যাব পরীক্ষার মাধ্যমে মাটির ভারবহন ক্ষমতা এবং পাইল/ফুটিং গভীরতা নির্ধারণ।",
      en: "Sub-surface borehole drilling and laboratory mechanics analysis to engineer the safest, most economical foundation.",
    },
    output: {
      bn: "সার্টিফায়েড জিওটেকনিক্যাল রিপোর্ট",
      en: "Certified Geotechnical Report",
    },
  },
  {
    step: "03",
    title: {
      bn: "২ডি প্ল্যান ও ৪কে ৩ডি ভিজ্যুয়ালাইজেশন",
      en: "2D Floor Zoning & 4K 3D Renders",
    },
    description: {
      bn: "পরিবারের চাহিদা, আলো-বাতাস ও প্রাইভেসি অনুযায়ী ফার্নিচার লেআউট এবং ডে/নাইট ৩ডি এক্সটেরিয়র ভিউ চূড়ান্তকরণ।",
      en: "Iterative 2D room/furniture layouts followed by photorealistic day & night 3D architectural exterior renders.",
    },
    output: {
      bn: "চূড়ান্ত ২ডি প্ল্যান ও ৩ডি অ্যালবাম",
      en: "Approved 2D Layouts & 4K 3D Views",
    },
  },
  {
    step: "04",
    title: {
      bn: "BNBC স্ট্রাকচারাল ও MEP ডিটেইলিং",
      en: "BNBC Structural & MEP Engineering",
    },
    description: {
      bn: "ভূমিকম্প ও বাতাসের চাপ সহনীয় কলাম-বিম-স্ল্যাব রড বাইন্ডিং শিট এবং ইলেকট্রিক্যাল/প্লাম্বিং ড্রয়িং প্রস্তুতি।",
      en: "ETABS structural seismic analysis, rebar schedules, and coordinated electrical, plumbing & sanitary blueprints.",
    },
    output: {
      bn: "পূর্ণাঙ্গ ওয়ার্কিং ড্রয়িং বুকলেট",
      en: "Bound Working Blueprint Booklet",
    },
  },
  {
    step: "05",
    title: {
      bn: "পৌরসভা/CDA অনুমোদন ও ব্যাংক BOQ",
      en: "Municipal/CDA Permit & Bank BOQ",
    },
    description: {
      bn: "পৌরসভা, উপজেলা বা সিডিএ অনুমোদন শিট প্রসেসিং এবং ধাপভিত্তিক মালামাল ও ব্যাংক লোন এস্টিমেট হস্তান্তর।",
      en: "Authority permit submission sheets signed by IDEB #57239 alongside itemized Bill of Quantities & bank valuation.",
    },
    output: {
      bn: "অনুমোদন ডসিয়ার ও নিখুঁত BOQ",
      en: "Permit Sheets & Certified BOQ",
    },
  },
  {
    step: "06",
    title: {
      bn: "অন-সাইট রড চেক ও ঢালাই সুপারভিশন",
      en: "On-Site Rebar & Casting Supervision",
    },
    description: {
      bn: "প্রতিটি ঢালাইয়ের আগে সরাসরি সাইটে উপস্থিত থেকে রড বাইন্ডিং যাচাই এবং প্রবাসী মালিকদের লাইভ ভিডিও রিপোর্ট প্রদান।",
      en: "Pre-pour engineering inspections on site with photo/video verification reports sent directly to local & NRB owners.",
    },
    output: {
      bn: "কোয়ালিটি অ্যাসুরেন্স সাইন-অফ",
      en: "Stage-Wise Engineering Sign-Off",
    },
  },
];

export const PACKAGES_FALLBACK: DesignPackageItem[] = [
  {
    id: "pkg-1",
    slug: "essential-plan-approval",
    badge: { bn: "সাশ্রয়ী শুরু", en: "Starter Package" },
    name: { bn: "২ডি প্ল্যান ও পৌরসভা অনুমোদন প্যাকেজ", en: "2D Plan & Municipality Approval" },
    idealFor: {
      bn: "১–৩ তলা আবাসিক বাড়ি বা দ্রুত পৌর/উপজেলা অনুমোদনের জন্য উপযুক্ত",
      en: "Ideal for 1–3 storey homes needing fast floor plans & municipal approval sheets",
    },
    rateLabel: { bn: "৳ ১২ – ১৮", en: "৳ 12 – 18" },
    unit: { bn: "প্রতি বর্গফুট (মোট ফ্লোর এরিয়া)", en: "Per Sq.Ft (Total Built Area)" },
    features: {
      bn: [
        "জমির মাপ অনুযায়ী ২ডি ফার্নিচার ফ্লোর প্ল্যান",
        "কলাম পজিশন ও ফাউন্ডেশন লেআউট",
        "পৌরসভা / উপজেলা পরিষদ অনুমোদন শিট",
        "IDEB নিবন্ধিত প্রকৌশলী সিল ও স্বাক্ষর (#57239)",
        "প্রাথমিক মালামাল ও বাজেট ধারণা",
      ],
      en: [
        "Custom 2D Architectural & Furniture Floor Plans",
        "Column Grid & Basic Structural Layout",
        "Paurashava / Upazila Approval Submission Sheets",
        "IDEB Registered Engineer Sign-Off (#57239)",
        "Preliminary Construction Cost Summary",
      ],
    },
    highlighted: false,
  },
  {
    id: "pkg-2",
    slug: "complete-3d-engineering-suite",
    badge: { bn: "সবচেয়ে জনপ্রিয়", en: "Most Popular" },
    name: {
      bn: "পূর্ণাঙ্গ আর্কিটেকচারাল, স্ট্রাকচারাল ও ৩ডি প্যাকেজ",
      en: "Complete Architectural, BNBC Structural & 3D Suite",
    },
    idealFor: {
      bn: "আধুনিক ডুপ্লেক্স, ৪–৭ তলা আবাসিক ভবন ও প্রবাসীদের স্বপ্নের বাড়ির জন্য",
      en: "Best for luxury duplexes, 4–7 storey apartments & NRB dream homes",
    },
    rateLabel: { bn: "৳ ২৫ – ৩৫", en: "৳ 25 – 35" },
    unit: { bn: "প্রতি বর্গফুট (সকল ড্রয়িংসহ)", en: "Per Sq.Ft (All-Inclusive Working Drawings)" },
    features: {
      bn: [
        "পূর্ণাঙ্গ আর্কিটেকচারাল ২ডি ওয়ার্কিং ড্রয়িং বুকলেট",
        "৪কে ফটোরিয়ালিস্টিক ডে ও নাইট ৩ডি এক্সটেরিয়র ভিউ",
        "BNBC-২০২০ ভূমিকম্প সহনীয় পূর্ণাঙ্গ স্ট্রাকচারাল ডিজাইন",
        "ইলেকট্রিক্যাল, প্লাম্বিং ও স্যানিটারি (MEP) ড্রয়িং",
        "পৌরসভা / উপজেলা প্ল্যান অনুমোদন শিট প্রস্তুত",
        "ধাপভিত্তিক নিখুঁত মালামাল ও খরচের হিসাব (BOQ)",
      ],
      en: [
        "Full Architectural 2D Working Drawing Booklet",
        "4K Photorealistic Day & Night 3D Exterior Views",
        "BNBC-2020 Seismic Structural & Rebar Detailing",
        "Complete Electrical, Plumbing & Sanitary (MEP) Plans",
        "Municipality / Upazila Approval Blueprints Included",
        "Detailed Floor-by-Floor Material & Cost BOQ",
      ],
    },
    highlighted: true,
  },
  {
    id: "pkg-3",
    slug: "commercial-turnkey-supervision",
    badge: { bn: "কমার্শিয়াল ও NRB প্রিমিয়াম", en: "Commercial & NRB VIP" },
    name: {
      bn: "কমার্শিয়াল / বহুতল ডিজাইন + অন-সাইট সুপারভিশন",
      en: "Commercial / High-Rise Design + Site Supervision",
    },
    idealFor: {
      bn: "মার্কেট, হাসপাতাল, স্কুল, ৮+ তলা ভবন ও প্রবাসীদের টার্নকি প্রজেক্টের জন্য",
      en: "For commercial markets, hospitals, 8+ storey complexes & remote NRB turnkey builds",
    },
    rateLabel: { bn: "কাস্টম কোটেশন", en: "Custom Quote" },
    unit: {
      bn: "প্রজেক্টের আয়তন ও সুপারভিশন শিডিউল অনুযায়ী",
      en: "Tailored to Scope & Site Visit Frequency",
    },
    features: {
      bn: [
        "ডিজিটাল ল্যান্ড সার্ভে ও মাল্টি-বোরহোল SPT সয়েল টেস্ট",
        "আর্কিটেকচারাল, হেভি-লোড স্ট্রাকচারাল, MEP ও ফায়ার সেফটি ডিজাইন",
        "এক্সটেরিয়র ও মূল ফ্লোরের ৩ডি ইন্টেরিয়র ভিজ্যুয়ালাইজেশন",
        "সিডিএ (CDA) / পৌরসভা অনুমোদন ও ব্যাংক লোন ভ্যালুয়েশন ডসিয়ার",
        "ইঞ্জিঃ রেজাউল হকের টিমের সরাসরি রড বাইন্ডিং ও ঢালাই সুপারভিশন",
        "হোয়াটসঅ্যাপে লাইভ ভিডিও অডিট ও কোয়ালিটি কন্ট্রোল রিপোর্ট",
      ],
      en: [
        "Total Station Digital Survey & Multi-Borehole SPT Soil Test",
        "Architectural, Heavy-Load Structural, MEP & Fire Safety Plans",
        "4K Exterior + Key Interior Space 3D Visualizations",
        "CDA / Paurashava Approval & Bank Loan Valuation Dossier",
        "Direct Rebar Binding & Casting Supervision by Senior Engineers",
        "Live WhatsApp Video Site Audits for NRB / Busy Stakeholders",
      ],
    },
    highlighted: false,
  },
];

export const TESTIMONIALS_FALLBACK: TestimonialItem[] = [
  {
    id: "tm-1",
    clientName: { bn: "আলহাজ্ব মোঃ নুরুল আমিন", en: "Alhaj Md. Nurul Amin" },
    role: { bn: "ব্যবসায়ী ও ভবন মালিক", en: "Businessman & Property Owner" },
    location: { bn: "চৌমুহনী, নোয়াখালী", en: "Chowmuhani, Noakhali" },
    projectType: {
      bn: "৬-তলা আবাসিক ভবন ডিজাইন ও পৌর অনুমোদন",
      en: "6-Storey Apartment Design & Municipal Approval",
    },
    quote: {
      bn: "ইঞ্জিঃ রেজাউল হক ভাই ও হোম আর্ট আর্কিটেক্টস্ টিম আমাদের জমির সয়েল টেস্ট থেকে শুরু করে ৩ডি ডিজাইন ও চৌমুহনী পৌরসভা প্ল্যান অনুমোদন অত্যন্ত আন্তরিকতা ও দক্ষতার সাথে সম্পন্ন করেছেন। ঢালাইয়ের আগে উনাদের সাইট সুপারভিশন আমাদের নিশ্চিন্ত রেখেছে।",
      en: "Engr. Rezaul Hoque and the Home Art Architects team handled everything from SPT soil testing to 3D facade design and Chowmuhani Paurashava approval seamlessly. Their pre-casting rebar checks gave our family complete peace of mind.",
    },
    rating: 5,
    isNrb: false,
  },
  {
    id: "tm-2",
    clientName: { bn: "মোঃ সাইফুল ইসলাম (প্রবাসী)", en: "Md. Saiful Islam (NRB - UAE)" },
    role: { bn: "দুবাই প্রবাসী উদ্যোক্তা", en: "Expatriate Entrepreneur (Dubai, UAE)" },
    location: { bn: "সোনাইমুড়ী, নোয়াখালী", en: "Sonaimuri, Noakhali" },
    projectType: {
      bn: "লাক্সারি ডুপ্লেক্স ও অনলাইন সুপারভিশন",
      en: "Luxury Family Duplex & Remote Supervision",
    },
    quote: {
      bn: "বিদেশে থেকে দেশে বাড়ি করার সবচেয়ে বড় চিন্তা ছিল সঠিক ড্রয়িং ও মালামালের হিসাব। হোয়াটসঅ্যাপে ৩ডি ভিউ দেখে ডিজাইন ফাইনাল করেছি এবং উনাদের নিখুঁত BOQ এস্টিমেটের কারণে বাজেটের মধ্যেই স্বপ্নের ডুপ্লেক্সের কাজ এগিয়ে যাচ্ছে।",
      en: "Building a home in Noakhali while living in Dubai felt daunting until we partnered with Home Art Architects. Every 3D revision, BOQ sheet, and site rebar inspection video arrived right on WhatsApp.",
    },
    rating: 5,
    isNrb: true,
  },
  {
    id: "tm-3",
    clientName: { bn: "মোঃ টিপু সুলতান", en: "Md. Tipu Sultan" },
    role: { bn: "বাণিজ্যিক প্রজেক্ট ইনভেস্টর", en: "Commercial Project Investor" },
    location: { bn: "মাইজদী / ফেনী জোন", en: "Maijdee / Feni Zone" },
    projectType: {
      bn: "বাণিজ্যিক ভবন স্ট্রাকচারাল ডিজাইন ও ব্যাংক এস্টিমেট",
      en: "Commercial Structural Design & Bank Valuation",
    },
    quote: {
      bn: "ব্যাংক লোনের এস্টিমেট এবং স্ট্রাকচারাল ড্রয়িং এত গোছানো ছিল যে ব্যাংক ভেরিফিকেশনে কোনো ঝামেলাই হয়নি। নোয়াখালী অঞ্চলে প্রফেশনাল ইঞ্জিনিয়ারিং পরামর্শের জন্য হোম আর্ট আর্কিটেক্টস্ নিঃসন্দেহে সেরা।",
      en: "Their structural detailing and bank-formatted valuation dossier passed commercial bank technical appraisal on the first submission. Easily the most dependable engineering consultancy in the region.",
    },
    rating: 5,
    isNrb: false,
  },
];

export const ARTICLES_FALLBACK: ArticleItem[] = [
  {
    id: "art-1",
    slug: "soil-test-guide-noakhali-pile-vs-footing",
    category: "soil",
    categoryLabel: { bn: "সয়েল টেস্ট ও ফাউন্ডেশন", en: "Soil Test & Foundation" },
    title: {
      bn: "নোয়াখালী ও উপকূলীয় অঞ্চলে বাড়ি নির্মাণে সয়েল টেস্ট: পাইল নাকি সাধারণ ফুটিং কখন প্রয়োজন?",
      en: "Soil Testing in Greater Noakhali: When Do You Need Pile vs. Shallow Footing?",
    },
    excerpt: {
      bn: "অনেকে পাশের বাড়ির দেখাদেখি আন্দাজে পাইল বা ফুটিং দিয়ে লাখ লাখ টাকা অপচয় করেন অথবা ভবনকে ঝুঁকিতে ফেলেন। জানুন SPT সয়েল টেস্ট কীভাবে ফাউন্ডেশন খরচ ১৫%–২৫% সাশ্রয় করে।",
      en: "Copying a neighbor’s foundation blindly either wastes lakhs on unnecessary piling or risks differential settlement cracks. Learn how SPT borehole testing optimizes foundation safety and cost.",
    },
    image: "/images/projects/soil-test-rig-tripod.jpg",
    author: { bn: "ইঞ্জিঃ রেজাউল হক (IDEB #57239)", en: "Engr. Rezaul Hoque (IDEB #57239)" },
    readTime: { bn: "৬ মিনিট পড়া", en: "6 min read" },
    publishedDate: "2026-12-05",
    sections: {
      bn: [
        {
          heading: "পাশের বাড়ির ফাউন্ডেশন দেখে সিদ্ধান্ত নেওয়া কেন বড় ভুল?",
          body: "চৌমুহনী, মাইজদী, সোনাইমুড়ী, ফেনী ও লক্ষ্মীপুর অঞ্চলের মাটি মূলত পলিমাটি ও ডেল্টাইক স্তরে গঠিত। মাত্র ৫০ ফুট দূরত্বেও পুরাতন পুকুর ভরাট বা কাদামাটির পকেটের গভীরতা বদলে যেতে পারে।",
        },
        {
          heading: "SPT (Standard Penetration Test) যেভাবে কাজ করে",
          body: "বোরিং মেশিন দিয়ে মাটির নিচে প্রতি ৫ ফুট অন্তর SPT N-Value রেকর্ড করা হয় এবং মাটির নমুনা ল্যাবে পরীক্ষা করে Bearing Capacity বের করা হয়—যার ভিত্তিতে পাইল নাকি ফুটিং লাগবে তা নিশ্চিত করা হয়।",
        },
      ],
      en: [
        {
          heading: "Why Copying Your Neighbor’s Foundation Is Dangerous in Alluvial Soil",
          body: "Greater Noakhali, Chowmuhani, Sonaimuri, Feni, and Lakshmipur sit on alluvial deltaic deposits where reclaimed ponds and silty clay pockets shift within 30–50 feet.",
        },
        {
          heading: "How Standard Penetration Testing (SPT) Determines Pile vs. Footing",
          body: "During an SPT investigation, we record hammer blow counts (N-values) every 1.5m alongside laboratory shear tests to calculate exact bearing capacity and save 15%–25% in over-designed steel.",
        },
      ],
    },
    keyTakeaways: {
      bn: [
        "৩ তলা বা তদূর্ধ্ব ভবনের আগে ন্যূনতম ২–৩টি বোরহোল সয়েল টেস্ট করুন।",
        "সয়েল রিপোর্টের ভিত্তিতে BNBC কোড অনুযায়ী স্ট্রাকচারাল ডিজাইন করান।",
      ],
      en: [
        "Commission 2–3 SPT boreholes before designing any 3+ storey building.",
        "Pair soil data with BNBC-2020 ETABS modeling for structural economy.",
      ],
    },
  },
  {
    id: "art-2",
    slug: "paurashava-cda-plan-approval-checklist-bangladesh",
    category: "approval",
    categoryLabel: { bn: "প্ল্যান অনুমোদন গাইড", en: "Plan Approval Guide" },
    title: {
      bn: "চৌমুহনী পৌরসভা, উপজেলা পরিষদ ও সিডিএ (CDA) বিল্ডিং প্ল্যান অনুমোদনের সম্পূর্ণ গাইডলাইন",
      en: "Complete Checklist for Paurashava, Upazila & CDA Building Plan Approval",
    },
    excerpt: {
      bn: "প্ল্যান অনুমোদন ছাড়া ভবন নির্মাণ করলে জরিমানা ও ব্যাংক লোন আটকে যাওয়ার ঝুঁকি থাকে। জেনে নিন প্রয়োজনীয় কাগজপত্র, সেটব্যাক নিয়ম ও অনুমোদন ধাপসমূহ।",
      en: "Building without municipal approval blocks bank home loans and risks regulatory penalties. Review the exact document checklist, setback rules, and submission workflow.",
    },
    image: "/images/handover/handover-1.jpg",
    author: { bn: "ইঞ্জিঃ রেজাউল হক (IDEB #57239)", en: "Engr. Rezaul Hoque (IDEB #57239)" },
    readTime: { bn: "৫ মিনিট পড়া", en: "5 min read" },
    publishedDate: "2026-12-03",
    sections: {
      bn: [
        {
          heading: "প্ল্যান অনুমোদনের জন্য আবশ্যকীয় জমির কাগজপত্র",
          body: "জমির মূল দলিলের ফটোকপি, নামজারি খতিয়ান ও ডিসিআর, হালনাগাদ খাজনার রশিদ, মালিকের NID এবং ডিজিটাল ল্যান্ড সার্ভে ম্যাপ প্রয়োজন হয়।",
        },
      ],
      en: [
        {
          heading: "Mandatory Ownership & Revenue Documents",
          body: "Prepare registered title deed copy, mutated khatiyan & DCR, current fiscal-year land tax receipt, applicant NID, and an AutoCAD digital survey site map.",
        },
      ],
    },
    keyTakeaways: {
      bn: ["নির্মাণ শুরুর কমপক্ষে ১ মাস আগে প্ল্যান অনুমোদনের ফাইল জমা দিন।"],
      en: ["Initiate municipal plan approval at least 4–6 weeks before ground breaking."],
    },
  },
  {
    id: "art-3",
    slug: "rebar-binding-slab-casting-supervision-checklist",
    category: "engineering",
    categoryLabel: { bn: "স্ট্রাকচারাল ইঞ্জিনিয়ারিং", en: "Structural Engineering" },
    title: {
      bn: "ছাদ ও বিম ঢালাইয়ের আগে ১০টি বাধ্যতামূলক রড বাইন্ডিং চেকলিস্ট (৩৬,০০০ বর্গফুট সাইট অভিজ্ঞতা)",
      en: "10 Mandatory Rebar & Pre-Pour Checks Before Slab Casting (Lessons from a 36,000 Sq.Ft Site)",
    },
    excerpt: {
      bn: "ভালো ড্রয়িং থাকলেও শুধু সাইটে ভুল রড বাঁধা ও ক্লিয়ার কভারের অভাবে ভবন দুর্বল হয়ে পড়ে। ঢালাইয়ের আগে ইঞ্জিনিয়ার দিয়ে কোন বিষয়গুলো চেক করাবেন জানুন।",
      en: "Even a flawless structural drawing fails if stirrup hooks, lapping zones, chair bars, or concrete cover blocks are compromised on site.",
    },
    image: "/images/projects/slab-rebar-conduit-2.jpg",
    author: { bn: "ইঞ্জিঃ রেজাউল হক (IDEB #57239)", en: "Engr. Rezaul Hoque (IDEB #57239)" },
    readTime: { bn: "৭ মিনিট পড়া", en: "7 min read" },
    publishedDate: "2026-12-07",
    sections: {
      bn: [
        {
          heading: "বিম-কলাম জয়েন্ট, ১৩৫° রিং হুক ও চেয়ার বার",
          body: "ভূমিকম্প সহনীয়তার জন্য ১৩৫ ডিগ্রি স্টিরাপ হুক, ডাবল জালির ছাদে শক্ত চেয়ার বার এবং সঠিক কংক্রিট কভার ব্লক নিশ্চিত করা অপরিহার্য।",
        },
      ],
      en: [
        {
          heading: "135° Seismic Hooks, Chair Bars & Concrete Cover Blocks",
          body: "Verify 135-degree seismic stirrup hooks, heavy-duty slab chair bars, staggered lapping zones, and cement-mortar cover blocks 24 hours prior to pouring.",
        },
      ],
    },
    keyTakeaways: {
      bn: ["প্রতিটি ছাদ ঢালাইয়ের ২৪ ঘণ্টা আগে স্ট্রাকচারাল ইঞ্জিনিয়ার দিয়ে রড চেক করান।"],
      en: ["Schedule a certified engineer pre-pour inspection 24 hours before every slab casting."],
    },
  },
  {
    id: "art-4",
    slug: "nrb-remote-home-building-guide-bangladesh",
    category: "nrb",
    categoryLabel: { bn: "প্রবাসী বাড়ি নির্মাণ", en: "NRB Home Building" },
    title: {
      bn: "প্রবাসীরা বিদেশে বসে কীভাবে দেশে নিরাপদ ও বাজেট-নিয়ন্ত্রিত স্বপ্নের বাড়ি নির্মাণ করবেন?",
      en: "How NRBs Can Design & Build Their Dream Home in Bangladesh Without Cost Overruns",
    },
    excerpt: {
      bn: "প্রবাসীদের কষ্টার্জিত অর্থে দেশের বাড়ি নির্মাণে নকশা পরিবর্তন ও ভুল হিসাব বড় সমস্যা। জেনে নিন ৬-ধাপের নিরাপদ রিমোট ইঞ্জিনিয়ারিং পদ্ধতি।",
      en: "Avoid mid-construction demolition, contractor guesswork, and budget leaks while living abroad with our 6-stage remote engineering workflow.",
    },
    image: "/images/handover/handover-render-site.jpg",
    author: { bn: "ইঞ্জিঃ রেজাউল হক (IDEB #57239)", en: "Engr. Rezaul Hoque (IDEB #57239)" },
    readTime: { bn: "৫ মিনিট পড়া", en: "5 min read" },
    publishedDate: "2026-12-08",
    sections: {
      bn: [
        {
          heading: "হোয়াটসঅ্যাপে ৪কে ৩ডি রিভিউ ও ধাপভিত্তিক BOQ",
          body: "কাজ শুরুর আগেই ৩ডি মডেল ও ধাপভিত্তিক BOQ চূড়ান্ত করলে বিদেশে বসেই প্রতিটি তলার রড-সিমেন্টের হিসাব ও লাইভ ভিডিও সুপারভিশন পাওয়া যায়।",
        },
      ],
      en: [
        {
          heading: "Remote 4K 3D Walkthroughs & Live Video Site Audits",
          body: "Finalize 3D renders and itemized BOQ schedules over WhatsApp video calls, followed by engineer-verified casting inspection videos at every milestone.",
        },
      ],
    },
    keyTakeaways: {
      bn: ["সরাসরি WhatsApp (+880 1835-172277)-এ রিমোট প্রজেক্ট শিডিউল করুন।"],
      en: ["Connect directly via WhatsApp (+880 1835-172277) for remote NRB project onboarding."],
    },
  },
];

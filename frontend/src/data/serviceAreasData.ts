import type { LocalizedText, ProjectItem } from "@/data/siteData";

export interface ServiceAreaTown {
  slug: string;
  name: LocalizedText;
  district: LocalizedText;
  alternateSpellings: string[];
  matchTokens: string[];
  approvalAuthority: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  soilAndStructuralContext: LocalizedText;
  approvalGuidance: LocalizedText;
}

export const SERVICE_AREAS_DATA: ServiceAreaTown[] = [
  {
    slug: "chowmuhani",
    name: { bn: "চৌমুহনী", en: "Chowmuhani" },
    district: { bn: "বেগমগঞ্জ, নোয়াখালী", en: "Begumganj, Noakhali" },
    alternateSpellings: ["Chowmuhuni", "Choumuhani", "Chaumuhani", "চৌমুহনি"],
    matchTokens: ["chowmuhani", "চৌমুহনী"],
    approvalAuthority: {
      bn: "চৌমুহনী পৌরসভা (Class-A Municipality)",
      en: "Chowmuhani Paurashava (Class-A Municipality)",
    },
    headline: {
      bn: "চৌমুহনীতে সিভিল ইঞ্জিনিয়ার, বিল্ডিং ডিজাইন ও পৌরসভা প্ল্যান অনুমোদন",
      en: "Civil Engineer, 3D Building Design & Plan Approval in Chowmuhani",
    },
    summary: {
      bn: "চৌমুহনী পৌর বিপনী বিতানের ৩য় তলায় (ডি.বি রোড) আমাদের প্রধান কার্যালয়। ইঞ্জিঃ রেজাউল হকের (IDEB #57239) তত্ত্বাবধানে চৌমুহনীতে ডুপ্লেক্স, আবাসিক অ্যাপার্টমেন্ট, ৩৬,০০০+ বর্গফুট সুপার মার্কেট সুপারভিশন, সয়েল টেস্ট ও চৌমুহনী পৌরসভা প্ল্যান অনুমোদন সেবা প্রদান করা হয়।",
      en: "Headquartered right at Paura Bipani Bitan (3rd Floor, D.B. Road), Chowmuhani, Home Art Architects led by Engr. Rezaul Hoque (IDEB #57239) delivers 3D building design, BNBC structural engineering, SPT soil testing, and Chowmuhani Paurashava plan approvals.",
    },
    soilAndStructuralContext: {
      bn: "চৌমুহনীর বাণিজ্যিক ও আবাসিক জোনে উপরের স্তরে পলি ও নরম কাদামাটি থাকায় ৫–১০ তলা ভবনের জন্য SPT সয়েল টেস্ট করে পাইল বা ম্যাট/কম্বাইন্ড ফুটিং নির্ধারণ করা অপরিহার্য।",
      en: "Plots across Chowmuhani's commercial and residential zones often feature soft silty-clay upper strata, making borehole SPT soil investigation essential before choosing shallow footing vs. cast-in-situ piling for 5–10 storey structures.",
    },
    approvalGuidance: {
      bn: "চৌমুহনী পৌরসভায় প্ল্যান অনুমোদনের জন্য রাস্তার প্রশস্ততা অনুযায়ী সেটব্যাক, FAR/MGC হিসাব ও IDEB নিবন্ধিত প্রকৌশলীর (#57239) স্বাক্ষরিত নকশা শিট আমরা সম্পূর্ণ প্রস্তুত করে দেই।",
      en: "We prepare complete Chowmuhani Paurashava submission blueprints including road-width setbacks, FAR/MGC sheets, and IDEB #57239 structural stability sign-off.",
    },
  },
  {
    slug: "maijdee",
    name: { bn: "মাইজদী (নোয়াখালী সদর)", en: "Maijdee (Noakhali Sadar)" },
    district: { bn: "নোয়াখালী সদর", en: "Noakhali Sadar" },
    alternateSpellings: ["Maijdi", "Maijdee Court", "Noakhali Municipality", "মাইজদী কোর্ট"],
    matchTokens: ["maijdee", "মাইজদী", "noakhali"],
    approvalAuthority: {
      bn: "নোয়াখালী পৌরসভা ও সদর উপজেলা পরিষদ",
      en: "Noakhali Paurashava & Sadar Upazila Parishad",
    },
    headline: {
      bn: "মাইজদী ও নোয়াখালী সদরে আর্কিটেকচারাল, স্ট্রাকচারাল ও সয়েল টেস্ট সেবা",
      en: "Architect, Structural Engineer & Soil Testing in Maijdee, Noakhali",
    },
    summary: {
      bn: "মাইজদী কোর্ট, হাউজিং এস্টেট ও সোনাপুরসহ নোয়াখালী পৌর এলাকায় আধুনিক আবাসিক অ্যাপার্টমেন্ট, ডুপ্লেক্স ভিলা, ছাদের রড ও MEP সুপারভিশন এবং নোয়াখালী পৌরসভা প্ল্যান অনুমোদন সেবা।",
      en: "Serving landowners across Maijdee Court, Housing Estate, and Sonapur with 4K 3D residential & commercial design, BNBC-2020 seismic structural plans, SPT soil tests, and Noakhali Paurashava permit blueprints.",
    },
    soilAndStructuralContext: {
      bn: "মাইজদী ও সোনাপুর অঞ্চলে ভূগর্ভস্থ পানির স্তর ও উপকূলীয় বাতাসের গতিবেগ বিবেচনায় নিয়ে BNBC-2020 কোড অনুযায়ী ভূমিকম্প ও উইন্ড-লোড সহনীয় আরসিসি ফ্রেম ডিজাইন করা হয়।",
      en: "Designs in Maijdee account for high seasonal water tables and BNBC-2020 coastal wind-speed & seismic coefficients, backed by pre-pour slab rebar and MEP conduit inspections.",
    },
    approvalGuidance: {
      bn: "নোয়াখালী পৌরসভার নির্ধারিত ফরম্যাট, জমির ডিজিটাল সার্ভে ম্যাপ ও ব্যাংক লোন BOQ এস্টিমেট আমাদের চৌমুহনী অফিস থেকে দ্রুত প্রস্তুত করা হয়।",
      en: "Full Noakhali Paurashava permit drawing sets, Total Station plot maps, and BHBFC/commercial bank home loan BOQ valuations prepared under IDEB #57239.",
    },
  },
  {
    slug: "begumganj",
    name: { bn: "বেগমগঞ্জ", en: "Begumganj" },
    district: { bn: "নোয়াখালী", en: "Noakhali" },
    alternateSpellings: ["Begumgonj", "বেগমগঞ্জ উপজেলা"],
    matchTokens: ["begumganj", "বেগমগঞ্জ", "chowmuhani"],
    approvalAuthority: {
      bn: "বেগমগঞ্জ উপজেলা পরিষদ ও চৌমুহনী পৌরসভা",
      en: "Begumganj Upazila Parishad & Chowmuhani Paurashava",
    },
    headline: {
      bn: "বেগমগঞ্জে ডুপ্লেক্স বাড়ির ডিজাইন, ডিজিটাল ল্যান্ড সার্ভে ও সয়েল টেস্ট",
      en: "Civil Engineer, Duplex House Design & Soil Test in Begumganj",
    },
    summary: {
      bn: "বেগমগঞ্জ উপজেলার স্থানীয় ও প্রবাসী (NRB) পরিবারগুলোর জন্য নান্দনিক ডুপ্লেক্স ও ফ্যামিলি ভিলা ডিজাইন, টোটাল স্টেশন জমি মাপ, সয়েল টেস্ট ও অন-সাইট নির্মাণ সুপারভিশন।",
      en: "Trusted by local and expatriate (NRB) families across Begumganj Upazila for custom duplex villas, multi-storey family residences, Total Station digital land surveys, and direct site supervision.",
    },
    soilAndStructuralContext: {
      bn: "বেগমগঞ্জের পুকুরপাড় বা নিচু ভরাট জমিতে বাড়ি নির্মাণের আগে বোরহোল সয়েল টেস্ট ও রিটেইনিং/প্লিন্থ বিম প্রোটেকশন নিশ্চিত করে দীর্ঘস্থায়ী ফাউন্ডেশন ডিজাইন করা হয়।",
      en: "Many family plots in Begumganj border ponds or reclaimed land; we perform SPT borehole testing and engineer reinforced plinth and footing/pile foundations to prevent differential settlement.",
    },
    approvalGuidance: {
      bn: "বেগমগঞ্জ উপজেলা পরিষদ প্ল্যান অনুমোদন এবং ব্যাংক লোন এস্টিমেটের জন্য পূর্ণাঙ্গ ইঞ্জিনিয়ারিং ডসিয়ার প্রদান করা হয়।",
      en: "Complete Begumganj Upazila Parishad building approval drawings and bank loan valuation BOQ sheets delivered rapidly from our D.B. Road head office.",
    },
  },
  {
    slug: "sonaimuri",
    name: { bn: "সোনাইমুড়ী", en: "Sonaimuri" },
    district: { bn: "নোয়াখালী", en: "Noakhali" },
    alternateSpellings: ["Amishapara", "সোনাইমুড়ি", "আমিশাপাড়া"],
    matchTokens: ["sonaimuri", "সোনাইমুড়ী", "noakhali"],
    approvalAuthority: {
      bn: "সোনাইমুড়ী পৌরসভা ও উপজেলা পরিষদ",
      en: "Sonaimuri Paurashava & Upazila Parishad",
    },
    headline: {
      bn: "সোনাইমুড়ীতে বিল্ডিং প্ল্যান, সয়েল টেস্ট ও প্রবাসী বাড়ি নির্মাণ সুপারভিশন",
      en: "Building Design, SPT Soil Test & NRB Supervision in Sonaimuri",
    },
    summary: {
      bn: "সোনাইমুড়ী ও আমিশাপাড়ায় ৫/৬ তলা আবাসিক ভবন ও প্রবাসী ডুপ্লেক্সের জন্য SPT সয়েল টেস্ট, ৪কে ৩ডি ডিজাইন, BNBC স্ট্রাকচারাল ড্রয়িং ও সোনাইমুড়ী পৌরসভা প্ল্যান অনুমোদন।",
      en: "Delivering SPT geotechnical soil investigations, 4K 3D duplex & 5–6 storey residential designs, and pre-casting site inspections across Sonaimuri and Amishapara.",
    },
    soilAndStructuralContext: {
      bn: "সোনাইমুড়ীতে আমাদের সম্পন্ন সয়েল টেস্ট প্রজেক্টগুলোর অভিজ্ঞতায় দেখা যায়, সঠিক গভীরতায় মাটির বেয়ারিং ক্যাপাসিটি যাচাই করলে অপ্রয়োজনীয় ফাউন্ডেশন খরচ উল্লেখযোগ্যভাবে সাশ্রয় হয়।",
      en: "Our field SPT borehole testing across Sonaimuri accurately identifies load-bearing sand layers so landowners avoid over-spending on guesswork foundations.",
    },
    approvalGuidance: {
      bn: "সোনাইমুড়ী পৌরসভা ও ইউনিয়ন/উপজেলা অনুমোদন শিট এবং প্রবাসীদের জন্য হোয়াটসঅ্যাপ ভিডিও ব্রিফিং সুবিধা।",
      en: "Sonaimuri Paurashava & Upazila approval blueprints plus live WhatsApp video briefings for NRB landowners abroad.",
    },
  },
  {
    slug: "chatkhil",
    name: { bn: "চাটখিল", en: "Chatkhil" },
    district: { bn: "নোয়াখালী", en: "Noakhali" },
    alternateSpellings: ["Chatkhil Paurashava", "চাটখিল পৌরসভা"],
    matchTokens: ["chatkhil", "চাটখিল", "sonaimuri", "noakhali"],
    approvalAuthority: {
      bn: "চাটখিল পৌরসভা ও উপজেলা পরিষদ",
      en: "Chatkhil Paurashava & Upazila Parishad",
    },
    headline: {
      bn: "চাটখিলে প্রবাসী ডুপ্লেক্স ডিজাইন, স্ট্রাকচারাল নকশা ও প্ল্যান অনুমোদন",
      en: "Duplex Architect, Structural Engineer & Plan Approval in Chatkhil",
    },
    summary: {
      bn: "চাটখিল পৌর এলাকা ও আশেপাশের প্রবাসী অধ্যুষিত অঞ্চলে আধুনিক ডুপ্লেক্স/ট্রিপ্লেক্স ভিলা, ৪কে ইন্টেরিয়র-এক্সটেরিয়র ৩ডি রেন্ডার, সয়েল টেস্ট ও রড ঢালাই সুপারভিশন সেবা।",
      en: "Specialized 3D duplex & triplex villa architecture, BNBC structural detailing, Total Station land survey, and NRB construction supervision throughout Chatkhil.",
    },
    soilAndStructuralContext: {
      bn: "চাটখিলে আধুনিক বহুতল ও রুফটপ গার্ডেনযুক্ত ভবনের জন্য সঠিক কলাম গ্রিড, বিম-কলাম জয়েন্ট ডিটেইলিং এবং ওয়াটারপ্রুফিং/হিটপ্রুফিং স্পেসিফিকেশন প্রদান করা হয়।",
      en: "Every Chatkhil blueprint booklet includes seismic beam-column joint detailing, MEP conduit routing, and rooftop waterproofing/heatproofing specifications.",
    },
    approvalGuidance: {
      bn: "চাটখিল পৌরসভা প্ল্যান পাশ ও ব্যাংক হোম লোনের জন্য সার্টিফায়েড BOQ এস্টিমেট প্রস্তুত করা হয়।",
      en: "Complete Chatkhil Paurashava approval sheets and itemized BOQ material schedules signed by Engr. Rezaul Hoque (IDEB #57239).",
    },
  },
  {
    slug: "senbagh",
    name: { bn: "সেনবাগ", en: "Senbagh" },
    district: { bn: "নোয়াখালী", en: "Noakhali" },
    alternateSpellings: ["Senbag", "সেনবাগ পৌরসভা"],
    matchTokens: ["senbagh", "senbag", "সেনবাগ", "chowmuhani", "noakhali"],
    approvalAuthority: {
      bn: "সেনবাগ পৌরসভা ও উপজেলা পরিষদ",
      en: "Senbagh Paurashava & Upazila Parishad",
    },
    headline: {
      bn: "সেনবাগে সিভিল ইঞ্জিনিয়ার, ৩ডি বাড়ির নকশা ও সয়েল টেস্ট সেবা",
      en: "Civil Engineer, 3D House Design & Soil Testing in Senbagh",
    },
    summary: {
      bn: "চৌমুহনী প্রধান কার্যালয়ের একদম সন্নিকটে সেনবাগ পৌরসভা ও উপজেলায় দ্রুত সাইট ভিজিট, টোটাল স্টেশন জমি জরিপ, সয়েল টেস্ট ও আধুনিক আবাসিক/বাণিজ্যিক ভবনের নকশা সেবা।",
      en: "Located minutes from our Chowmuhani D.B. Road head office, Senbagh landowners benefit from rapid same-day site visits, digital plot surveys, SPT soil tests, and full 3D architectural design.",
    },
    soilAndStructuralContext: {
      bn: "সেনবাগের আবাসিক ও বাজার সংলগ্ন বাণিজ্যিক প্লটে নিখুঁত ডিজিটাল সার্ভে ও BNBC-2020 স্ট্রাকচারাল অ্যানালাইসিসের মাধ্যমে জায়গার সর্বোচ্চ ব্যবহার নিশ্চিত করা হয়।",
      en: "We maximize usable floor area on irregular residential and bazaar-side commercial plots in Senbagh using millimeter-accurate Total Station surveys and ETABS structural framing.",
    },
    approvalGuidance: {
      bn: "সেনবাগ পৌরসভা ও উপজেলা পরিষদ প্ল্যান অনুমোদন শিট এবং ধাপভিত্তিক রড-সিমেন্ট মালামালের হিসাব (BOQ) প্রদান।",
      en: "Authority-ready Senbagh Paurashava & Upazila building permit drawings paired with phase-wise rebar, cement, and brick BOQ estimates.",
    },
  },
  {
    slug: "companiganj",
    name: { bn: "কোম্পানীগঞ্জ (বসুরহাট)", en: "Companiganj (Basurhat)" },
    district: { bn: "নোয়াখালী", en: "Noakhali" },
    alternateSpellings: ["Basurhat", "বসুরহাট পৌরসভা", "কোম্পানীগঞ্জ"],
    matchTokens: ["companiganj", "basurhat", "কোম্পানীগঞ্জ", "বসুরহাট", "noakhali"],
    approvalAuthority: {
      bn: "বসুরহাট পৌরসভা ও কোম্পানীগঞ্জ উপজেলা পরিষদ",
      en: "Basurhat Paurashava & Companiganj Upazila Parishad",
    },
    headline: {
      bn: "কোম্পানীগঞ্জ ও বসুরহাটে বিল্ডিং ডিজাইন, সয়েল টেস্ট ও পৌর অনুমোদন",
      en: "Building Design, Soil Test & Basurhat Paurashava Approval in Companiganj",
    },
    summary: {
      bn: "বসুরহাট পৌর এলাকা ও কোম্পানীগঞ্জের প্রবাসী ও স্থানীয় ভবন মালিকদের জন্য উপকূলীয় আবহাওয়া-সহনীয় ৩ডি ভবন ডিজাইন, সয়েল টেস্ট, স্ট্রাকচারাল ড্রয়িং ও বসুরহাট পৌরসভা প্ল্যান অনুমোদন।",
      en: "Serving Basurhat Municipality and Companiganj Upazila with coastal-resilient BNBC structural engineering, 4K 3D residential & market designs, SPT soil testing, and municipal approvals.",
    },
    soilAndStructuralContext: {
      bn: "উপকূলীয় লবণাক্ততা ও বাতাসের চাপ মোকাবিলায় কোম্পানীগঞ্জের ভবনগুলোতে সঠিক কংক্রিট কভারিং, ড্যাম্প-প্রুফিং ও BNBC উইন্ড-লোড স্ট্রাকচারাল ডিটেইলিং অনুসরণ করা হয়।",
      en: "For Companiganj's coastal climate, our structural specifications enforce proper concrete clear cover, anti-salinity damp-proofing, and full BNBC coastal wind-load framing.",
    },
    approvalGuidance: {
      bn: "বসুরহাট পৌরসভার বিল্ডিং প্ল্যান অনুমোদন ও ব্যাংক লোন এস্টিমেট ডকুমেন্টেশন প্রস্তুত করা হয়।",
      en: "Complete Basurhat Paurashava building permit blueprints and certified bank home loan estimates signed under IDEB #57239.",
    },
  },
  {
    slug: "feni",
    name: { bn: "ফেনী", en: "Feni" },
    district: { bn: "ফেনী সদর ও দাগনভূঞা", en: "Feni Sadar & Daganbhuiyan" },
    alternateSpellings: ["Feni Sadar", "Daganbhuiyan", "ফেনী পৌরসভা", "দাগনভূঞা"],
    matchTokens: ["feni", "ফেনী"],
    approvalAuthority: {
      bn: "ফেনী পৌরসভা, দাগনভূঞা পৌরসভা ও উপজেলা পরিষদ",
      en: "Feni Paurashava, Daganbhuiyan Paurashava & Upazila Parishad",
    },
    headline: {
      bn: "ফেনী ও দাগনভূঞায় আর্কিটেকচারাল ডিজাইন, ফাউন্ডেশন ইঞ্জিনিয়ারিং ও সয়েল টেস্ট",
      en: "Architectural Design, Structural Engineering & Soil Test in Feni",
    },
    summary: {
      bn: "ফেনী সদর ও দাগনভূঞায় আমাদের বাস্তব প্রজেক্টগুলোর মধ্যে রয়েছে হেরিটেজ আর্চ ৩-তলা ভিলা ও ইনস্টিটিউশনাল কমপ্লেক্স এবং হেভি আরসিসি ফুটিং ফাউন্ডেশন সুপারভিশন। সয়েল টেস্ট থেকে ৪কে ৩ডি ডিজাইন পর্যন্ত পূর্ণাঙ্গ সেবা।",
      en: "With completed residential, institutional, and heavy RCC foundation engineering projects in Feni Sadar and Daganbhuiyan, Home Art Architects provides full 3D design, SPT soil testing, and site supervision across Feni.",
    },
    soilAndStructuralContext: {
      bn: "ফেনী অঞ্চলের মাটির স্তরভেদে হেভি আইসোলেটেড/কম্বাইন্ড আরসিসি ফুটিং কিংবা কাস্ট-ইন-সিটু পাইলিং — উভয় ক্ষেত্রেই আমাদের মাঠ পর্যায়ের সরাসরি ফাউন্ডেশন সুপারভিশন অভিজ্ঞতা রয়েছে।",
      en: "From heavy isolated/combined RCC footing grids with pedestals to deep cast-in-situ piles, our engineers inspect excavation levels, starter bars, and concrete casting directly on Feni sites.",
    },
    approvalGuidance: {
      bn: "ফেনী ও দাগনভূঞা পৌরসভার নিয়ম অনুযায়ী সেটব্যাক ও অনুমোদন ড্রয়িং শিট এবং ব্যাংক লোন BOQ প্রস্তুত করা হয়।",
      en: "Feni and Daganbhuiyan Paurashava building approval blueprints, structural certificates, and itemized BOQ estimates delivered on schedule.",
    },
  },
  {
    slug: "lakshmipur",
    name: { bn: "লক্ষ্মীপুর", en: "Lakshmipur" },
    district: { bn: "লক্ষ্মীপুর সদর, রায়পুর ও রামগঞ্জ", en: "Lakshmipur Sadar, Raipur & Ramganj" },
    alternateSpellings: ["Laxmipur", "Raipur", "Ramganj", "লক্ষ্মীপুর পৌরসভা"],
    matchTokens: ["lakshmipur", "laxmipur", "লক্ষ্মীপুর"],
    approvalAuthority: {
      bn: "লক্ষ্মীপুর, রায়পুর ও রামগঞ্জ পৌরসভা এবং উপজেলা পরিষদ",
      en: "Lakshmipur, Raipur & Ramganj Paurashava and Upazila Parishad",
    },
    headline: {
      bn: "লক্ষ্মীপুর, রায়পুর ও রামগঞ্জে ডুপ্লেক্স ডিজাইন, সয়েল টেস্ট ও প্ল্যান অনুমোদন",
      en: "Duplex Building Design, Soil Test & Plan Approval in Lakshmipur",
    },
    summary: {
      bn: "লক্ষ্মীপুর সদর, চন্দ্রগঞ্জ, রায়পুর ও রামগঞ্জে আধুনিক ফ্যামিলি ডুপ্লেক্স, বহুতল আবাসিক ভবন, SPT সয়েল টেস্ট, ডিজিটাল ল্যান্ড সার্ভে এবং পৌরসভা প্ল্যান অনুমোদন সেবা।",
      en: "Serving Lakshmipur (Laxmipur), Chandraganj, Raipur, and Ramganj with contemporary family duplex & apartment blueprints, borehole SPT soil testing, Total Station survey, and municipal plan approvals.",
    },
    soilAndStructuralContext: {
      bn: "মেঘনা উপকূলীয় পলল মাটির কারণে লক্ষ্মীপুরে বহুতল ভবনের আগে সয়েল টেস্ট ও BNBC-2020 উইন্ড/সিসমিক স্ট্রাকচারাল ডিজাইন ভবনের নিরাপত্তার জন্য অত্যন্ত জরুরি।",
      en: "Alluvial riverine soils across Lakshmipur require thorough SPT borehole logs and BNBC-2020 lateral load detailing to ensure crack-free, long-lasting residential and commercial buildings.",
    },
    approvalGuidance: {
      bn: "লক্ষ্মীপুর, রায়পুর ও রামগঞ্জ পৌরসভার প্ল্যান অনুমোদন ড্রয়িং ও প্রবাসী মালিকদের জন্য রিমোট সুপারভিশন সুবিধা।",
      en: "Complete Paurashava & Upazila permit sheets for Lakshmipur, Raipur, and Ramganj alongside remote WhatsApp video supervision for NRB clients.",
    },
  },
  {
    slug: "cumilla",
    name: { bn: "কুমিল্লা", en: "Cumilla" },
    district: { bn: "কুমিল্লা জেলা ও লাকসাম/মনোহরগঞ্জ", en: "Cumilla District & Laksam" },
    alternateSpellings: ["Comilla", "Laksam", "কুমিল্লা"],
    matchTokens: ["cumilla", "comilla", "কুমিল্লা"],
    approvalAuthority: {
      bn: "কুমিল্লা সিটি কর্পোরেশন, লাকসাম পৌরসভা ও উপজেলা পরিষদ",
      en: "Cumilla City Corporation, Laksam Paurashava & Upazila Authorities",
    },
    headline: {
      bn: "কুমিল্লায় আর্কিটেকচারাল ৩ডি ডিজাইন, BNBC স্ট্রাকচারাল নকশা ও BOQ এস্টিমেট",
      en: "3D Architectural Design, BNBC Structural Plans & BOQ in Cumilla",
    },
    summary: {
      bn: "কুমিল্লা সদর, লাকসাম ও মনোহরগঞ্জসহ সমগ্র কুমিল্লা অঞ্চলে আধুনিক আবাসিক অ্যাপার্টমেন্ট, ডুপ্লেক্স ভিলা, ৪কে ৩ডি এক্সটেরিয়র-ইন্টেরিয়র ডিজাইন, সয়েল টেস্ট ও ব্যাংক লোন BOQ সেবা।",
      en: "Providing landowners across Cumilla (Comilla), Laksam, and Monoharganj with 4K 3D architectural visualization, BNBC-2020 structural rebar detailing, SPT soil testing, and bank loan BOQ estimates.",
    },
    soilAndStructuralContext: {
      bn: "কুমিল্লার আবাসিক ও বাণিজ্যিক প্লটে স্ট্রাকচারাল ইকোনমি ও ভূমিকম্প সহনীয়তা বজায় রেখে ETABS অ্যানালাইসিস ও পূর্ণাঙ্গ ওয়ার্কিং ড্রয়িং বুকলেট প্রস্তুত করা হয়।",
      en: "Our structural engineering team delivers ETABS-verified column-beam-slab rebar schedules and itemized material BOQs that prevent steel and cement wastage during construction in Cumilla.",
    },
    approvalGuidance: {
      bn: "স্থানীয় কর্তৃপক্ষের নিয়ম অনুযায়ী প্ল্যান অনুমোদন শিট ও ব্যাংক হোম লোন ভ্যালুয়েশন এস্টিমেট প্রদান করা হয়।",
      en: "Authority-compliant permit blueprints and bank home loan valuation estimates signed by IDEB Registered Engineer #57239.",
    },
  },
];

export function getServiceAreaBySlug(slug: string): ServiceAreaTown | undefined {
  return SERVICE_AREAS_DATA.find((area) => area.slug === slug);
}

/**
 * Matches a service-area display label (e.g. "Chowmuhani", "Noakhali (Maijdee)", "Companiganj (Basurhat)", "চৌমুহনী")
 * to one of the 10 dedicated town slugs if applicable.
 */
export function matchAreaLabelToSlug(label: string): string | null {
  const lower = label.toLowerCase();
  for (const area of SERVICE_AREAS_DATA) {
    if (
      lower.includes(area.slug) ||
      lower.includes(area.name.bn) ||
      area.alternateSpellings.some((alt) => lower.includes(alt.toLowerCase())) ||
      (area.slug === "maijdee" && (lower.includes("মাইজদী") || lower.includes("maijdee"))) ||
      (area.slug === "companiganj" && (lower.includes("কোম্পানীগঞ্জ") || lower.includes("বসুরহাট")))
    ) {
      return area.slug;
    }
  }
  return null;
}

/**
 * Filters authentic projects from the portfolio matching the town first,
 * supplemented by nearby flagship Greater Noakhali projects so the showcase is always grounded in real work.
 */
export function getProjectsForTown(
  area: ServiceAreaTown,
  allProjects: ProjectItem[]
): { directMatches: ProjectItem[]; showcaseProjects: ProjectItem[] } {
  const directMatches = allProjects.filter((p) => {
    const haystack = `${p.location.en} ${p.location.bn} ${p.district} ${p.slug}`.toLowerCase();
    return area.matchTokens.some((tok) => haystack.includes(tok.toLowerCase()));
  });

  if (directMatches.length >= 3) {
    return { directMatches, showcaseProjects: directMatches.slice(0, 6) };
  }

  const remaining = allProjects.filter((p) => !directMatches.some((d) => d.slug === p.slug));
  return {
    directMatches,
    showcaseProjects: [...directMatches, ...remaining].slice(0, 3),
  };
}

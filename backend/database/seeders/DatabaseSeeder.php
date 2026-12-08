<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\DesignPackage;
use App\Models\Faq;
use App\Models\Project;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => 'rezaul@homeartarchitects.com'],
            [
                'name' => 'Engr. Rezaul Hoque',
                'password' => Hash::make(env('ADMIN_INITIAL_PASSWORD', 'HomeArt@57239!')),
            ]
        );

        SiteSetting::query()->updateOrCreate(
            ['key' => 'tracking'],
            [
                'value' => [
                    'gtmId' => env('GTM_ID', 'GTM-HOMEART'),
                    'ga4Id' => env('GA4_ID', 'G-HOMEARTBD1'),
                    'fbPixelId' => env('META_PIXEL_ID', '1221323978544869'),
                    'capiEnabled' => true,
                    'metaCapiToken' => env('META_CAPI_ACCESS_TOKEN', null),
                ],
            ]
        );

        SiteSetting::query()->updateOrCreate(
            ['key' => 'general'],
            [
                'value' => [
                    'brandName' => ['bn' => 'হোম আর্ট আর্কিটেক্টস্', 'en' => 'Home Art Architects'],
                    'subBrand' => ['bn' => 'স্থাপত্য ও প্রকৌশল পরামর্শ', 'en' => "Architect's & Engineering Consultancy"],
                    'motto' => ['bn' => 'আজকের নির্মাণ, আগামী দিনের ঐতিহ্য', 'en' => "Today's work, Tomorrow's Heritage"],
                    'heroTagline' => [
                        'bn' => 'আপনার স্বপ্নের বাড়ির যাত্রা শুরু হোক আমাদের সঙ্গে। আমরা দিচ্ছি নিরাপদ স্ট্রাকচার ও অনন্য আধুনিক ডিজাইন!',
                        'en' => 'Begin your dream building journey with us. Delivering BNBC-compliant structural safety and timeless architectural design.',
                    ],
                    'founder' => [
                        'name' => ['bn' => 'ইঞ্জিঃ রেজাউল হক', 'en' => 'Engr. Rezaul Hoque'],
                        'role' => ['bn' => 'ব্যবস্থাপনা পরিচালক ও প্রধান প্রকৌশলী', 'en' => 'Managing Director & Principal Engineer'],
                        'qualifications' => [
                            'bn' => 'বি. ইঞ্জিনিয়ার (সিভিল), ডি. আর্কিটেক্টস | আইডিইবি নং: ৫৭২৩৯',
                            'en' => 'B. Engineer (Civil), D. Architects | IDEB NO: 57239',
                        ],
                        'idebNo' => '57239',
                        'experienceNote' => [
                            'bn' => 'প্রজেক্ট ইঞ্জিনিয়ার, মুকুট ডেভেলপমেন্ট অ্যান্ড কনস্ট্রাকশন লিমিটেড। বৃহত্তর নোয়াখালী, ফেনী, লক্ষ্মীপুর, কুমিল্লা ও চট্টগ্রামে আবাসিক ও বাণিজ্যিক ভবনের সফল ডিজাইন ও সুপারভিশনের অভিজ্ঞতা।',
                            'en' => 'Project Engineer at Mukut Development & Construction Ltd. Extensive track record leading residential, duplex, and large commercial construction across Greater Noakhali, Feni, Lakshmipur, Cumilla & Chattogram.',
                        ],
                        'image' => '/images/brand/founder-rezaul.jpg',
                        'facebookProfile' => 'https://www.facebook.com/kazi.reza.1690',
                    ],
                    'contact' => [
                        'phonePrimary' => '01622-017355',
                        'phoneWhatsapp' => '01835-172277',
                        'whatsappDigits' => '8801835172277',
                        'emailOfficial' => 'rezaul@homeartarchitects.com',
                        'emailPersonal' => 'engr.rezaulhoque007@gmail.com',
                        'website' => 'https://homeartarchitects.com',
                        'facebookPage' => 'https://www.facebook.com/homeartarchitects',
                        'address' => [
                            'bn' => 'পৌর বিপনী বিতান (পশ্চিম পাশের সিঁড়ি দিয়ে ৩য় তলায়), ডি.বি রোড, চৌমুহনী, বেগমগঞ্জ, নোয়াখালী।',
                            'en' => 'Paura Bipani Bitan (3rd Floor via West Staircase), D.B. Road, Chowmuhani, Begumganj, Noakhali, Bangladesh.',
                        ],
                        'landmark' => [
                            'bn' => 'চৌমুহনী পৌর বিপনী বিতান, ৩য় তলা, ডি.বি রোড',
                            'en' => 'Chowmuhani Municipal Market (Paura Bipani Bitan), 3rd Floor, D.B. Road',
                        ],
                        'hours' => [
                            'bn' => 'শনিবার – বৃহস্পতিবার: সকাল ৯:০০ – রাত ৯:০০ (শুক্রবার অ্যাপয়েন্টমেন্ট ভিত্তিক)',
                            'en' => 'Saturday – Thursday: 9:00 AM – 9:00 PM (Friday by Appointment)',
                        ],
                        'geo' => [
                            'latitude' => 22.9438,
                            'longitude' => 91.1219,
                            'postalCode' => '3821',
                            'locality' => 'Chowmuhani, Begumganj',
                            'region' => 'Noakhali, Chattogram Division',
                            'country' => 'BD',
                        ],
                    ],
                    'serviceAreas' => [
                        'bn' => ['চৌমুহনী', 'নোয়াখালী (মাইজদী)', 'বেগমগঞ্জ', 'সোনাইমুড়ী', 'আমিশাপাড়া', 'সোনাপুর', 'ফেনী', 'লক্ষ্মীপুর', 'কুমিল্লা', 'চট্টগ্রাম', 'চাঁদপুর'],
                        'en' => ['Chowmuhani', 'Noakhali (Maijdee)', 'Begumganj', 'Sonaimuri', 'Amishapara', 'Sonapur', 'Feni', 'Lakshmipur', 'Cumilla', 'Chattogram', 'Chandpur'],
                    ],
                    'stats' => [
                        ['value' => '180+', 'label' => ['bn' => 'সম্পন্ন ড্রয়িং ও ডিজাইন', 'en' => 'Completed Designs']],
                        ['value' => '14+', 'label' => ['bn' => 'বিশেষায়িত প্রকৌশল সেবা', 'en' => 'Engineering Services']],
                        ['value' => '36,000+', 'label' => ['bn' => 'বর্গফুট বাণিজ্যিক সুপারভিশন', 'en' => 'Sq.Ft Commercial Supervision']],
                        ['value' => '100%', 'label' => ['bn' => 'BNBC কোড ও প্ল্যান অনুমোদন সহায়তা', 'en' => 'BNBC & Approval Compliance']],
                    ],
                ],
            ]
        );

        SiteSetting::query()->updateOrCreate(
            ['key' => 'ui_content'],
            [
                'value' => [
                    'heroBadge' => [
                        'bn' => 'স্থাপত্য ও প্রকৌশল পরামর্শ প্রতিষ্ঠান • নোয়াখালী',
                        'en' => 'Architectural & Civil Engineering Consultancy • Noakhali',
                    ],
                    'heroTitleLine1' => [
                        'bn' => 'স্বপ্ন আপনার, নিরাপদ ও নান্দনিক',
                        'en' => "Today's Engineering Excellence,",
                    ],
                    'heroTitleHighlight' => [
                        'bn' => 'বাস্তবায়নের দায়িত্ব আমাদের',
                        'en' => "Tomorrow's Architectural Heritage",
                    ],
                    'heroSubtitle' => [
                        'bn' => 'ইঞ্জিঃ রেজাউল হকের (IDEB: 57239) তত্ত্বাবধানে বৃহত্তর নোয়াখালী, ফেনী, লক্ষ্মীপুর, কুমিল্লা ও চট্টগ্রামে আধুনিক ডুপ্লেক্স, আবাসিক ও বাণিজ্যিক ভবনের আর্কিটেকচারাল, স্ট্রাকচারাল ও ৩ডি ডিজাইন, সয়েল টেস্ট এবং প্ল্যান অনুমোদন সেবা।',
                        'en' => 'Led by Engr. Rezaul Hoque (B.Eng Civil, D.Arch, IDEB #57239). Delivering BNBC-compliant structural engineering, 3D exterior & interior design, soil testing, municipality/CDA plan approvals, and construction supervision across Greater Noakhali, Feni, Lakshmipur, Cumilla & Chattogram.',
                    ],
                    'heroImage' => '/images/projects/proj-duplex-1.jpg',
                    'announcementBanner' => [
                        'enabled' => true,
                        'bn' => 'প্রবাসী ও স্থানীয় ভবন মালিকদের জন্য ফ্রি প্রাথমিক প্লট কনসালটেশন চলছে! WhatsApp: 01835-172277',
                        'en' => 'Free initial plot & blueprint consultation open for Local & NRB landowners! WhatsApp: +880 1835-172277',
                    ],
                ],
            ]
        );

        SiteSetting::query()->updateOrCreate(
            ['key' => 'calculator_rates'],
            [
                'value' => [
                    'standardRateSqft' => 2350,
                    'premiumRateSqft' => 2850,
                    'luxuryRateSqft' => 3550,
                    'pileAdderSqft' => 320,
                    'footingAdderSqft' => 110,
                    'duplexMultiplier' => 1.08,
                    'commercialMultiplier' => 1.12,
                    'rodKgPerSqftPile' => 4.8,
                    'rodKgPerSqftFooting' => 3.9,
                    'cementBagsPerSqftPile' => 0.48,
                    'cementBagsPerSqftFooting' => 0.42,
                    'bricksPerSqftResidential' => 26,
                    'bricksPerSqftCommercial' => 19,
                ],
            ]
        );

        SiteSetting::query()->updateOrCreate(
            ['key' => 'workflow'],
            [
                'value' => [
                    [
                        'step' => '01',
                        'title' => ['bn' => 'জমি পরিদর্শন ও ডিজিটাল সার্ভে', 'en' => 'Site Visit & Digital Land Survey'],
                        'description' => [
                            'bn' => 'টোটাল স্টেশন মেশিনে জমির প্রকৃত কোণ, ডায়াগোনাল, শতক/কাঠা মাপ এবং সামনের রাস্তার লেভেল নির্ণয়।',
                            'en' => 'Total Station boundary measurement capturing exact plot angles, road datum levels, and surrounding setbacks.',
                        ],
                        'output' => ['bn' => 'AutoCAD ডিজিটাল সার্ভে ম্যাপ', 'en' => 'AutoCAD Digital Survey Map'],
                    ],
                    [
                        'step' => '02',
                        'title' => ['bn' => 'SPT সয়েল টেস্ট ও মাটি পরীক্ষা', 'en' => 'SPT Borehole & Soil Investigation'],
                        'description' => [
                            'bn' => '৫০–১০০+ ফুট বোরিং ও ল্যাব পরীক্ষার মাধ্যমে মাটির ভারবহন ক্ষমতা এবং পাইল/ফুটিং গভীরতা নির্ধারণ।',
                            'en' => 'Sub-surface borehole drilling and laboratory mechanics analysis to engineer the safest, most economical foundation.',
                        ],
                        'output' => ['bn' => 'সার্টিফায়েড জিওটেকনিক্যাল রিপোর্ট', 'en' => 'Certified Geotechnical Report'],
                    ],
                    [
                        'step' => '03',
                        'title' => ['bn' => '২ডি প্ল্যান ও ৪কে ৩ডি ভিজ্যুয়ালাইজেশন', 'en' => '2D Floor Zoning & 4K 3D Renders'],
                        'description' => [
                            'bn' => 'পরিবারের চাহিদা, আলো-বাতাস ও প্রাইভেসি অনুযায়ী ফার্নিচার লেআউট এবং ডে/নাইট ৩ডি এক্সটেরিয়র ভিউ চূড়ান্তকরণ।',
                            'en' => 'Iterative 2D room/furniture layouts followed by photorealistic day & night 3D architectural exterior renders.',
                        ],
                        'output' => ['bn' => 'চূড়ান্ত ২ডি প্ল্যান ও ৩ডি অ্যালবাম', 'en' => 'Approved 2D Layouts & 4K 3D Views'],
                    ],
                    [
                        'step' => '04',
                        'title' => ['bn' => 'BNBC স্ট্রাকচারাল ও MEP ডিটেইলিং', 'en' => 'BNBC Structural & MEP Engineering'],
                        'description' => [
                            'bn' => 'ভূমিকম্প ও বাতাসের চাপ সহনীয় কলাম-বিম-স্ল্যাব রড বাইন্ডিং শিট এবং ইলেকট্রিক্যাল/প্লাম্বিং ড্রয়িং প্রস্তুতি।',
                            'en' => 'ETABS structural seismic analysis, rebar schedules, and coordinated electrical, plumbing & sanitary blueprints.',
                        ],
                        'output' => ['bn' => 'পূর্ণাঙ্গ ওয়ার্কিং ড্রয়িং বুকলেট', 'en' => 'Bound Working Blueprint Booklet'],
                    ],
                    [
                        'step' => '05',
                        'title' => ['bn' => 'পৌরসভা/CDA অনুমোদন ও ব্যাংক BOQ', 'en' => 'Municipal/CDA Permit & Bank BOQ'],
                        'description' => [
                            'bn' => 'পৌরসভা, উপজেলা বা সিডিএ অনুমোদন শিট প্রসেসিং এবং ধাপভিত্তিক মালামাল ও ব্যাংক লোন এস্টিমেট হস্তান্তর।',
                            'en' => 'Authority permit submission sheets signed by IDEB #57239 alongside itemized Bill of Quantities & bank valuation.',
                        ],
                        'output' => ['bn' => 'অনুমোদন ডসিয়ার ও নিখুঁত BOQ', 'en' => 'Permit Sheets & Certified BOQ'],
                    ],
                    [
                        'step' => '06',
                        'title' => ['bn' => 'অন-সাইট রড চেক ও ঢালাই সুপারভিশন', 'en' => 'On-Site Rebar & Casting Supervision'],
                        'description' => [
                            'bn' => 'প্রতিটি ঢালাইয়ের আগে সরাসরি সাইটে উপস্থিত থেকে রড বাইন্ডিং যাচাই এবং প্রবাসী মালিকদের লাইভ ভিডিও রিপোর্ট প্রদান।',
                            'en' => 'Pre-pour engineering inspections on site with photo/video verification reports sent directly to local & NRB owners.',
                        ],
                        'output' => ['bn' => 'কোয়ালিটি অ্যাসুরেন্স সাইন-অফ', 'en' => 'Stage-Wise Engineering Sign-Off'],
                    ],
                ],
            ]
        );

        $defaultStepsBn = [
            '১. সাইট ভিজিট ও জমির মাপ/কাগজপত্র যাচাই',
            '২. ক্লায়েন্ট ব্রিফিং ও কনসেপ্ট লেআউট প্রস্তুতি',
            '৩. BNBC-২০২০ কোড অনুযায়ী ইঞ্জিনিয়ারিং অ্যানালাইসিস ও ক্যাড ড্রাফটিং',
            '৪. চূড়ান্ত প্রিন্টেড ড্রয়িং বুকলেট, পিডিএফ ও অন-সাইট বুঝিয়ে দেওয়া',
        ];
        $defaultStepsEn = [
            '1. Site inspection, plot boundary & document verification',
            '2. Client requirement briefing & preliminary concept layout',
            '3. BNBC-2020 engineering analysis, simulation & CAD detailing',
            '4. Final printed blueprint booklet, digital CAD/PDF handover & site briefing',
        ];
        $defaultDocsBn = ['জমির দলিল বা পর্চার কপি', 'ডিজিটাল সার্ভে ম্যাপ (না থাকলে আমরা করে দেই)', 'মালিকের এনআইডি (NID) কপি'];
        $defaultDocsEn = ['Land Deed / Khatiyan Copy', 'Digital Survey Map (or we survey on-site)', 'Landowner NID Copy'];

        $services = [
            [
                'slug' => 'building-plan-layout',
                'icon' => 'Compass',
                'category' => 'design',
                'title_bn' => 'বিল্ডিং-এর প্ল্যান ও ফ্লোর লেআউট',
                'title_en' => 'Building Plan & Floor Layout',
                'short_description_bn' => 'জমির মাপ, আলো-বাতাস এবং আধুনিক চাহিদা অনুযায়ী নিখুঁত ২ডি ফ্লোর প্ল্যান ও মাস্টার লেআউট।',
                'short_description_en' => 'Precision 2D architectural floor plans optimized for land geometry, natural ventilation, daylight, and family functionality.',
                'full_description_bn' => 'আপনার জমির প্রতিটি ইঞ্চির সর্বোচ্চ ব্যবহার নিশ্চিত করে আধুনিক, আলো-বাতাসপূর্ণ ও বাস্তু/ক্লাইমেট বান্ধব ফ্লোর প্ল্যান প্রস্তুত করা হয়। রুমের মাপ, ফার্নিচার বসানোর জায়গা, পার্কিং টার্নিং রেডিয়াস এবং সিঁড়ি ও লিফট কোরের নিখুঁত সমন্বয় করা হয়।',
                'full_description_en' => 'We engineer ergonomic 2D architectural floor plans tailored to irregular or standard plots, optimizing natural cross-ventilation, privacy zoning between guest and family areas, car parking circulation, and municipal setback rules.',
                'deliverables_bn' => ['মাস্টার সাইট ও সেটব্যাক লেআউট', 'ফার্নিচার জোনসহ প্রতিটি তলার ফ্লোর প্ল্যান', 'কলাম পজিশন ও গ্রিড লাইন শিট', 'পার্কিং ও সিঁড়ি সার্কুলেশন প্ল্যান'],
                'deliverables_en' => ['Master Site & Setback Layout', 'Floor-by-Floor Furniture Zoning Plans', 'Structural Column Grid Coordinates', 'Parking & Vertical Circulation Layout'],
                'estimated_timeline_bn' => '৫–১০ কার্যদিবস',
                'estimated_timeline_en' => '5–10 Business Days',
                'starting_rate_bn' => 'আলোচনা সাপেক্ষে (স্কয়ার ফুট ভিত্তিক)',
                'starting_rate_en' => 'Per Sq.Ft Competitive Package',
                'featured' => true,
            ],
            [
                'slug' => 'architectural-design',
                'icon' => 'Building2',
                'category' => 'design',
                'title_bn' => 'আর্কিটেকচারাল ডিজাইন',
                'title_en' => 'Architectural Design',
                'short_description_bn' => 'ডুপ্লেক্স, আবাসিক অ্যাপার্টমেন্ট, মসজিদ ও বাণিজ্যিক ভবনের পূর্ণাঙ্গ স্থাপত্য নকশা।',
                'short_description_en' => 'End-to-end architectural design for luxury duplexes, multi-storey residential apartments, mosques, and commercial complexes.',
                'full_description_bn' => 'বাংলাদেশের আবহাওয়া, বৃষ্টির পানি নিষ্কাশন ও সূর্যের তাপের দিক বিবেচনা করে ট্রপিক্যাল মডার্ন আর্কিটেকচারাল ওয়ার্কিং ড্রয়িং প্রস্তুত করা হয়—যাতে মিস্ত্রি ও কন্ট্রাক্টর সাইটে কোনো ভুল ছাড়াই কাজ করতে পারেন।',
                'full_description_en' => 'Comprehensive tropical-modern architectural working drawings accounting for monsoon rain protection, passive solar shading, green terrace planters, and complete MEP coordination.',
                'deliverables_bn' => ['৪ দিকের এলিভেশন ও ক্রস-সেকশন ড্রয়িং', 'দরজা-জানালা ও গ্রিল শিডিউল', 'কিচেন ও বাথরুম ডিটেইল ড্রয়িং', 'রুফটপ গার্ডেন ও প্যারাপেট ডিজাইন'],
                'deliverables_en' => ['4-Side Elevations & Longitudinal Sections', 'Door, Window & Grille Schedules', 'Kitchen & Washroom Working Details', 'Rooftop Pergola & Drainage Plan'],
                'estimated_timeline_bn' => '১০–১৫ কার্যদিবস',
                'estimated_timeline_en' => '10–15 Business Days',
                'starting_rate_bn' => 'পূর্ণাঙ্গ প্যাকেজে সাশ্রয়ী রেট',
                'starting_rate_en' => 'Bundled Full-Design Rate',
                'featured' => true,
            ],
            [
                'slug' => 'structural-design',
                'icon' => 'Layers',
                'category' => 'engineering',
                'title_bn' => 'স্ট্রাকচারাল ডিজাইন (BNBC কোড)',
                'title_en' => 'Structural Design (BNBC Compliant)',
                'short_description_bn' => 'ভূমিকম্প ও ঘূর্ণিঝড় সহনীয় নিরাপদ আরসিসি ও স্টিল স্ট্রাকচারাল অ্যানালাইসিস ও রড বাইন্ডিং ডিটেইলিং।',
                'short_description_en' => 'Earthquake and wind-resistant RCC & steel structural engineering strictly adhering to Bangladesh National Building Code (BNBC).',
                'full_description_bn' => 'সয়েল টেস্ট রিপোর্টের SPT ডাটা এবং ETABS/STAAD অ্যানালাইসিসের মাধ্যমে ভূমিকম্প (Seismic Zone) ও উপকূলীয় বাতাসের চাপ সহনীয় স্ট্রাকচারাল ডিজাইন করা হয়। অতিরিক্ত রডের অপচয় রোধ করে শতভাগ নিরাপদ ফাউন্ডেশন ও বিম-কলাম ডিটেইলিং দেওয়া হয়।',
                'full_description_en' => 'ETABS finite-element structural modeling calibrated with SPT soil test bearing capacity and BNBC-2020 seismic/wind load combinations—eliminating wasteful over-reinforcement while guaranteeing structural safety.',
                'deliverables_bn' => ['পাইল/ম্যাট/ফুটিং ফাউন্ডেশন ডিটেইল শিট', 'কলাম শিডিউল ও ল্যাপিং জোন ডায়াগ্রাম', 'গ্রেড বিম, ফ্লোর বিম ও স্ল্যাব রড বাইন্ডিং ড্রয়িং', 'সিঁড়ি, লিফট কোর ও ওয়াটার ট্যাংক আরসিসি ডিটেইল'],
                'deliverables_en' => ['Pile / Mat / Isolated Footing Layout & Schedules', 'Column Reinforcement & Seismic Tie Spacing', 'Grade Beam, Floor Beam & Slab Rebar Detailing', 'Staircase, Shear Wall & Overhead Water Tank RCC'],
                'estimated_timeline_bn' => '৭–১৪ কার্যদিবস',
                'estimated_timeline_en' => '7–14 Business Days',
                'starting_rate_bn' => 'তলা ও আয়তন অনুযায়ী',
                'starting_rate_en' => 'Storey & Area Based',
                'featured' => true,
            ],
            [
                'slug' => 'interior-exterior-3d-design',
                'icon' => 'Sparkles',
                'category' => 'design',
                'title_bn' => 'ইন্টেরিয়র ও এক্সটেরিয়র (3D) ডিজাইন',
                'title_en' => 'Interior & Exterior 3D Visualization',
                'short_description_bn' => 'নির্মাণের আগেই ভবনের ফটোরিয়ালিস্টিক ডে/নাইট ৩ডি ভিউ, অ্যানিমেশন ও লাক্সারি ইন্টেরিয়র ডিজাইন।',
                'short_description_en' => 'Photorealistic day & night 3D architectural renders, walkthrough views, and bespoke residential/commercial interior design.',
                'full_description_bn' => 'নির্মাণ শুরু করার আগেই আপনার বাড়িটি দিনের আলোতে ও রাতের আর্কিটেকচারাল লাইটিংয়ে কেমন দেখাবে তা ফটোরিয়ালিস্টিক ৩ডি রেন্ডারের মাধ্যমে দেখানো হয়। পাশাপাশি ড্রয়িং রুম, মাস্টার বেড, মডার্ন কিচেন ও কমার্শিয়াল শোরুমের ইন্টেরিয়র ডিজাইন ও এক্সিকিউশন করা হয়।',
                'full_description_en' => 'Experience photorealistic 4K daylight and warm night-time architectural facade renders before construction starts, paired with custom cabinetry, false ceiling, and lighting interior design packages.',
                'deliverables_bn' => ['৪কে ডে ও নাইট ৩ডি এক্সটেরিয়র ভিউ', 'ইন্টেরিয়র রুম-বাই-রুম ৩ডি ভিউ', 'টাইলস, পেইন্ট কোড ও ক্ল্যাডিং ম্যাটেরিয়াল গাইড', 'ফলস সিলিং ও ওয়ার্ম লাইটিং লেআউট'],
                'deliverables_en' => ['4K Day & Evening 3D Exterior Perspectives', 'Room-by-Room 3D Interior Visualizations', 'Exterior Cladding, Louver & Paint Code Spec', 'False Ceiling & Warm Ambient Lighting Drawings'],
                'estimated_timeline_bn' => '৭–১২ কার্যদিবস',
                'estimated_timeline_en' => '7–12 Business Days',
                'starting_rate_bn' => 'ভিউ ও রুম সংখ্যা অনুযায়ী',
                'starting_rate_en' => 'Per Elevation / Per Sq.Ft Interior',
                'featured' => true,
            ],
            [
                'slug' => 'building-retrofitting-work',
                'icon' => 'ShieldCheck',
                'category' => 'engineering',
                'title_bn' => 'বিল্ডিং রেট্রোফিটিং ওয়ার্ক',
                'title_en' => 'Building Retrofitting & Strengthening',
                'short_description_bn' => 'পুরাতন বা ঝুঁকিপূর্ণ ভবনের লোড ক্যাপাসিটি বৃদ্ধি, কলাম জ্যাকেটিং ও স্ট্রাকচারাল মজবুতকরণ।',
                'short_description_en' => 'Structural assessment, column jacketing, and seismic retrofitting to restore and upgrade load capacity of existing buildings.',
                'full_description_bn' => 'পুরাতন ভবনের কলাম বা বিমে ফাটল ধরলে, প্লাস্টার খসে রডে মরিচা পড়লে কিংবা বিদ্যমান ভবনের উপর নতুন তলা বাড়াতে চাইলে আমরা স্ট্রাকচারাল অ্যাসেসমেন্ট ও মাইক্রো-কংক্রিট/স্টিল কলাম জ্যাকেটিং রেট্রোফিটিং করে থাকি।',
                'full_description_en' => 'Extend the safe lifespan of aging or under-designed RCC buildings through non-destructive testing, load-path analysis, micro-concrete column jacketing, and steel plate strengthening.',
                'deliverables_bn' => ['স্ট্রাকচারাল ডিইএ (DEA) অ্যাসেসমেন্ট রিপোর্ট', 'কলাম ও ফুটিং জ্যাকেটিং ওয়ার্কিং ড্রয়িং', 'কেমিক্যাল অ্যাঙ্করিং ও মাইক্রো-কংক্রিট এক্সিকিউশন'],
                'deliverables_en' => ['Detailed Engineering Assessment (DEA) Report', 'Column & Footing Jacketing Detailing', 'On-Site Retrofitting Supervision'],
                'estimated_timeline_bn' => 'প্রজেক্টের আকার অনুযায়ী',
                'estimated_timeline_en' => 'Project Scope Dependent',
                'starting_rate_bn' => 'ইঞ্জিনিয়ারিং অ্যাসেসমেন্ট পর নির্ধারিত',
                'starting_rate_en' => 'Quoted Post Site Inspection',
                'featured' => false,
            ],
            [
                'slug' => 'consultancy-and-construction',
                'icon' => 'HardHat',
                'category' => 'engineering',
                'title_bn' => 'কনসালটেন্ট ও কনস্ট্রাকশন সুপারভিশন',
                'title_en' => 'Engineering Consultancy & Construction',
                'short_description_bn' => 'অভিজ্ঞ সিভিল ইঞ্জিনিয়ার দ্বারা রড বাইন্ডিং, ঢালাই ও টার্নকি কনস্ট্রাকশন সুপারভিশন।',
                'short_description_en' => 'Direct site supervision, rebar binding inspection, concrete quality control, and turnkey construction management.',
                'full_description_bn' => 'ভালো ডিজাইন করার পর সবচেয়ে বড় চ্যালেঞ্জ হলো সাইটে ড্রয়িং অনুযায়ী নিখুঁত রড বাঁধা ও সঠিক অনুপাতে কংক্রিট ঢালাই নিশ্চিত করা। ৩৬,০০০ বর্গফুট সুপার মার্কেটসহ অসংখ্য আবাসিক ভবনে ইঞ্জিঃ রেজাউল হকের টিম সরাসরি সাইটে দাঁড়িয়ে রড বাইন্ডিং চেক ও সুপারভিশন করে থাকে।',
                'full_description_en' => 'Even the best structural blueprint fails without disciplined site execution. Our engineers inspect rebar diameter, stirrup hooks, clear cover blocks, shuttering alignment, and slump/curing quality before every concrete pour.',
                'deliverables_bn' => ['প্রতিটি ঢালাইয়ের পূর্বে অন-সাইট রড চেকিং', 'কংক্রিট মিক্স রেশিও ও কিউরিং মনিটরিং', 'প্রবাসী মালিকদের জন্য লাইভ ভিডিও ও ছবি রিপোর্ট', 'টার্নকি প্রজেক্ট ও কন্ট্রাক্টর ম্যানেজমেন্ট'],
                'deliverables_en' => ['Pre-Casting Rebar & Shuttering Sign-Offs', 'Concrete Mix, Vibration & Curing Audits', 'Photo & Video Progress Reports for NRB Owners', 'Turnkey Construction Management'],
                'estimated_timeline_bn' => 'চলমান প্রজেক্ট ভিত্তিক',
                'estimated_timeline_en' => 'Continuous Throughout Construction',
                'starting_rate_bn' => 'ভিজিট ভিত্তিক বা মাসিক রিটেইনার',
                'starting_rate_en' => 'Per-Visit or Monthly Supervision',
                'featured' => true,
            ],
            [
                'slug' => 'anchoring-epoxy-core-cutting',
                'icon' => 'Wrench',
                'category' => 'engineering',
                'title_bn' => 'বিল্ডিং অ্যাঙ্করিং, ইপোক্সি ও কোর কাটিং',
                'title_en' => 'Rebar Anchoring, Epoxy & Core Cutting',
                'short_description_bn' => 'কেমিক্যাল অ্যাঙ্করিং, আরসিসি কোর কাটিং এবং ক্র্যাক রিপেয়ার ইপোক্সি গ্রাউটিং সেবা।',
                'short_description_en' => 'Precision chemical rebar anchoring, diamond RCC core cutting, and structural epoxy crack injection.',
                'full_description_bn' => 'বিদ্যমান কলাম বা স্ল্যাব থেকে নতুন বিম/বারান্দা বের করতে আন্তর্জাতিক মানের কেমিক্যাল ইপোক্সি রড অ্যাঙ্করিং এবং এসি/প্লাম্বিং পাইপের জন্য কম্পনমুক্ত ডায়মন্ড আরসিসি কোর কাটিং সেবা।',
                'full_description_en' => 'Vibration-free diamond core drilling through reinforced concrete beams/slabs and high-bond chemical epoxy rebar anchoring for structural extensions and MEP retrofits.',
                'deliverables_bn' => ['হাই-স্ট্রেন্থ কেমিক্যাল রড অ্যাঙ্করিং', 'ভাইব্রেশন-মুক্ত ডায়মন্ড কোর কাটিং', 'ইপোক্সি স্ট্রাকচারাল ক্র্যাক ইনজেকশন'],
                'deliverables_en' => ['High-Bond Chemical Rebar Anchoring', 'Vibration-Free Diamond Core Drilling', 'Structural Epoxy Crack Injection'],
                'estimated_timeline_bn' => '২–৫ কার্যদিবস',
                'estimated_timeline_en' => '2–5 Business Days',
                'starting_rate_bn' => 'পয়েন্ট ও ডায়ামিটার অনুযায়ী',
                'starting_rate_en' => 'Per Point / Core Diameter',
                'featured' => false,
            ],
            [
                'slug' => 'waterproofing-and-heatproofing',
                'icon' => 'Droplets',
                'category' => 'engineering',
                'title_bn' => 'ওয়াটার প্রুফিং ও হিট প্রুফিং',
                'title_en' => 'Waterproofing & Thermal Heatproofing',
                'short_description_bn' => 'ছাদের ড্যাম্প, লিকেজ ও অতিরিক্ত গরম রোধে আধুনিক ওয়াটারপ্রুফিং ও হিট ইনসুলেশন ট্রিটমেন্ট।',
                'short_description_en' => 'Advanced rooftop, basement, and bathroom waterproofing paired with solar-reflective thermal heatproofing.',
                'full_description_bn' => 'পুরাতন বা নতুন ছাদে বৃষ্টির পানি জমে সিলিং ড্যাম্প হওয়া এবং গ্রীষ্মকালে টপ ফ্লোর অতিরিক্ত গরম হওয়া রোধে মাল্টি-লেয়ার পলিমার/ইলাস্টোমেরিক ওয়াটারপ্রুফিং ও সোলার হিট-রিফ্লেক্টিভ কোটিং।',
                'full_description_en' => 'Protect roof slabs, underground water reservoirs, basements, and washrooms from seepage while reducing top-floor indoor temperatures by 4°C–7°C during peak summer.',
                'deliverables_bn' => ['ছাদ ও পানির ট্যাংক ওয়াটারপ্রুফিং মেমব্রেন', 'সোলার হিট-রিফ্লেক্টিভ থার্মাল কোটিং', 'বাথরুম ও বেসমেন্ট লিকেজ সিলিং'],
                'deliverables_en' => ['Rooftop & Reservoir Elastomeric Waterproofing', 'Solar-Reflective Thermal Roof Insulation', 'Basement & Wet-Zone Seepage Treatment'],
                'estimated_timeline_bn' => '৩–৭ কার্যদিবস',
                'estimated_timeline_en' => '3–7 Business Days',
                'starting_rate_bn' => 'প্রতি বর্গফুট হিসেবে',
                'starting_rate_en' => 'Per Sq.Ft Treatment Area',
                'featured' => false,
            ],
            [
                'slug' => 'soil-test-geotechnical',
                'icon' => 'Activity',
                'category' => 'testing',
                'title_bn' => 'সয়েল টেস্ট (মাটি পরীক্ষা)',
                'title_en' => 'Geotechnical Soil Testing (SPT)',
                'short_description_bn' => 'বহুতল ভবনের নিরাপদ ফাউন্ডেশন নির্ধারণে বোরিং, এসপিটি (SPT) ও ল্যাবরেটরি সয়েল টেস্ট রিপোর্ট।',
                'short_description_en' => 'On-site borehole drilling, Standard Penetration Testing (SPT), and certified geotechnical soil investigation reports.',
                'full_description_bn' => 'নোয়াখালী, ফেনী, লক্ষ্মীপুর ও উপকূলীয় অঞ্চলে মাটির উপরের স্তর দেখে নিচের ভারবহন ক্ষমতা বোঝা অসম্ভব। আমাদের নিজস্ব বোরিং টিম আপনার জমিতে ৫০–১০০+ ফুট গভীর পর্যন্ত SPT পরীক্ষা ও ল্যাব টেস্ট করে পাইল লাগবে নাকি সাধারণ ফুটিংয়েই নিরাপদ ভবন হবে তার নির্ভুল রিপোর্ট প্রদান করে।',
                'full_description_en' => 'Sub-surface soil strata in Greater Noakhali and Feni vary dramatically. We mobilize borehole rigs directly to your plot, log SPT N-values every 1.5m, conduct laboratory grain/moisture analysis, and deliver certified foundation bearing capacity reports.',
                'deliverables_bn' => ['অন-সাইট বোরহোল ড্রিলিং ও SPT N-Value লগ', 'ওয়াটার টেবিল ও মাটির স্তরবিন্যাস চার্ট', 'ল্যাবরেটরি সয়েল ক্লাসিফিকেশন টেস্ট', 'জিওটেকনিক্যাল ইঞ্জিনিয়ার স্বাক্ষরিত ফাউন্ডেশন সুপারিশ'],
                'deliverables_en' => ['On-Site Borehole Drilling & SPT N-Value Logs', 'Groundwater Table & Lithological Borehole Profiles', 'Laboratory Sieve, Atterberg & Shear Analysis', 'Certified Geotechnical Foundation Recommendation'],
                'estimated_timeline_bn' => '৫–৭ কার্যদিবস',
                'estimated_timeline_en' => '5–7 Business Days',
                'starting_rate_bn' => 'বোরহোল সংখ্যা ও গভীরতা অনুযায়ী',
                'starting_rate_en' => 'Per Borehole & Depth Package',
                'featured' => true,
            ],
            [
                'slug' => 'digital-land-survey',
                'icon' => 'MapPin',
                'category' => 'testing',
                'title_bn' => 'ডিজিটাল ল্যান্ড সার্ভে',
                'title_en' => 'Digital Land & Topographic Survey',
                'short_description_bn' => 'টোটাল স্টেশন ও আধুনিক ডিজিটাল যন্ত্রের সাহায্যে জমির নির্ভুল সীমানা, লেভেল ও কন্টুর সার্ভে।',
                'short_description_en' => 'High-precision Total Station & GPS digital land surveying for exact plot boundaries, area calculation, and elevation contours.',
                'full_description_bn' => 'ফিতা দিয়ে মাপলে বাঁকা বা অসমকোণী জমির কোণ (Diagonal) ভুল হয়, ফলে সাইটে কলাম বসানোর সময় নকশা মেলে না। ডিজিটাল টোটাল স্টেশন মেশিনে মিলিমিটার নিখুঁত AutoCAD সার্ভে ম্যাপ ও রোড লেভেল নির্ণয় করা হয়।',
                'full_description_en' => 'Traditional tape measurements miss diagonal skew angles on irregular plots, causing costly layout errors during excavation. Our Total Station survey captures millimeter-accurate plot angles, existing trees/structures, and road crown levels directly into AutoCAD.',
                'deliverables_bn' => ['টোটাল স্টেশন AutoCAD সার্ভে ড্রয়িং', 'শতক/কাঠা ও বর্গফুটে নিখুঁত জমির হিসাব', 'রাস্তার সাপেক্ষে জমির উঁচু-নিচু স্পট লেভেল'],
                'deliverables_en' => ['Total Station AutoCAD Boundary Drawing', 'Exact Area in Sq.Ft, Decimal & Katha', 'Road Datum & Topographic Spot Levels'],
                'estimated_timeline_bn' => '১–৩ কার্যদিবস',
                'estimated_timeline_en' => '1–3 Business Days',
                'starting_rate_bn' => 'জমির আয়তন ও লোকেশন অনুযায়ী',
                'starting_rate_en' => 'Plot Size & Location Based',
                'featured' => false,
            ],
            [
                'slug' => 'cost-estimating-boq',
                'icon' => 'Calculator',
                'category' => 'approval',
                'title_bn' => 'বিল্ডিং এস্টিমেটিং ও BOQ',
                'title_en' => 'Construction Cost Estimating & BOQ',
                'short_description_bn' => 'রড, সিমেন্ট, বালি, ইট ও লেবার খরচের নিখুঁত হিসাব (BOQ) যাতে বাজেট নিয়ন্ত্রণে থাকে।',
                'short_description_en' => 'Detailed Bill of Quantities (BOQ) breaking down rod, cement, sand, brick, finishing, and labor costs floor by floor.',
                'full_description_bn' => 'বাড়ি নির্মাণে মালামাল চুরি বা বাজেট ঘাটতি এড়াতে ফাউন্ডেশন, গ্রেড বিম, কলাম, ছাদ ও ফিনিশিং—প্রতিটি ধাপে কত কেজি কোন সাইজের রড, কত ব্যাগ সিমেন্ট, কত সিএফটি পাথর/বালি ও কতটি ইট লাগবে তার বিস্তারিত BOQ শিট তৈরি করা হয়।',
                'full_description_en' => 'Prevent contractor overbilling and material wastage with an itemized Bill of Quantities (BOQ) detailing exact rebar diameters (8mm–25mm), cement bags, stone chips, sand CFT, bricks, tiles, MEP, and labor milestones.',
                'deliverables_bn' => ['ধাপভিত্তিক (ফাউন্ডেশন থেকে ফিনিশিং) মালামাল তালিকা', 'ডায়ামিটার অনুযায়ী রডের টন/কেজি হিসাব', 'বর্তমান বাজারদর অনুযায়ী ক্যাশফ্লো বাজেট চার্ট'],
                'deliverables_en' => ['Phase-wise Material Schedule (Substructure to Finish)', 'Bar-Diameter Breakdown (8mm to 25mm Tonnage)', 'Market-Indexed Cashflow Budget Forecast'],
                'estimated_timeline_bn' => '৩–৫ কার্যদিবস',
                'estimated_timeline_en' => '3–5 Business Days',
                'starting_rate_bn' => 'ভবনের আয়তন অনুযায়ী',
                'starting_rate_en' => 'Fixed Dossier Fee',
                'featured' => false,
            ],
            [
                'slug' => 'cda-plan-approval',
                'icon' => 'FileCheck2',
                'category' => 'approval',
                'title_bn' => 'সি.ডি.এ (CDA) প্ল্যান অনুমোদন',
                'title_en' => 'CDA Building Plan Approval',
                'short_description_bn' => 'চট্টগ্রাম উন্নয়ন কর্তৃপক্ষ (CDA) এলাকায় ভবন নির্মাণের শিট প্রস্তুত ও অনুমোদন প্রসেসিং।',
                'short_description_en' => 'Complete architectural & structural submission drawings and regulatory processing for Chattogram Development Authority (CDA) approval.',
                'full_description_bn' => 'চট্টগ্রাম উন্নয়ন কর্তৃপক্ষের (CDA) আওতাধীন এলাকায় ভবন নির্মাণের জন্য ইমারত নির্মাণ বিধিমালা অনুযায়ী FAR, MGC, রোড ওয়াইডেনিং ও সেটব্যাক হিসাবসহ নির্ধারিত ফরমেটে অনুমোদন শিট ও কারিগরি প্রসেসিং।',
                'full_description_en' => 'End-to-end regulatory architectural compliance for Chattogram Development Authority (CDA) jurisdictions—covering FAR/MGC optimization, setback sheets, fire safety circulation, and authorized engineering sign-offs.',
                'deliverables_bn' => ['CDA নির্ধারিত ফরমেটে সাবমিশন ব্লুপ্রিন্ট', 'FAR, MGC ও পার্কিং ক্যালকুলেশন শিট', 'নিবন্ধিত স্থপতি ও প্রকৌশলী স্বাক্ষর ও প্রত্যয়ন'],
                'deliverables_en' => ['CDA-Standard Submission Blueprints', 'FAR, MGC & Mandatory Setback Calculations', 'Authorized Architect & Engineer Attestations'],
                'estimated_timeline_bn' => 'কর্তৃপক্ষের সময়সূচি অনুযায়ী',
                'estimated_timeline_en' => 'Per Authority Schedule',
                'starting_rate_bn' => 'ভবনের ধরন ও তলা অনুযায়ী',
                'starting_rate_en' => 'Scope & Storey Dependent',
                'featured' => false,
            ],
            [
                'slug' => 'paurashava-upazila-plan-approval',
                'icon' => 'Landmark',
                'category' => 'approval',
                'title_bn' => 'পৌরসভা ও উপজেলা পরিষদ প্ল্যান অনুমোদন',
                'title_en' => 'Municipality (Paurashava) & Upazila Plan Approval',
                'short_description_bn' => 'চৌমুহনী পৌরসভা, নোয়াখালী পৌরসভা ও সকল উপজেলা পরিষদের বিল্ডিং প্ল্যান অনুমোদন শিট প্রস্তুত ও প্রসেসিং।',
                'short_description_en' => 'Fast-track municipal and Upazila Parishad building approval sheets for Chowmuhani, Noakhali, Feni, Lakshmipur & surrounding municipalities.',
                'full_description_bn' => 'চৌমুহনী পৌরসভা, নোয়াখালী (মাইজদী) পৌরসভা, সোনাইমুড়ী, চাটখিল, ফেনী, লক্ষ্মীপুরসহ যেকোনো পৌরসভা ও উপজেলা পরিষদের নির্ধারিত বিধি মোতাবেক অনুমোদন শিট প্রস্তুত, ইঞ্জিনিয়ার সিল-স্বাক্ষর ও ফাইল সাবমিশন গাইডেন্স।',
                'full_description_en' => 'Authorized municipal submission drawings and engineering sign-offs tailored for Chowmuhani Paurashava, Noakhali Paurashava, Feni, Lakshmipur, and Upazila Parishad jurisdictions—ensuring hassle-free legal building permits and bank loan eligibility.',
                'deliverables_bn' => ['পৌরসভা/উপজেলা স্ট্যান্ডার্ড অ্যামোনিয়া/ব্লুপ্রিন্ট শিট', 'IDEB নিবন্ধিত প্রকৌশলী সিল ও স্বাক্ষর (#57239)', 'দলিল, খতিয়ান ও আবেদন ফরম চেকলিস্ট সহায়তা'],
                'deliverables_en' => ['Paurashava / Upazila Standard Approval Sheets', 'IDEB Registered Engineer Seal & Signature (#57239)', 'Complete Land Dossier & Application Guidance'],
                'estimated_timeline_bn' => '৫–১০ কার্যদিবস (শিট প্রস্তুতি)',
                'estimated_timeline_en' => '5–10 Business Days (Sheet Prep)',
                'starting_rate_bn' => 'পৌরসভা ও ভবনের তলা অনুযায়ী',
                'starting_rate_en' => 'Municipality & Storey Based',
                'featured' => true,
            ],
            [
                'slug' => 'bank-loan-estimate-preparation',
                'icon' => 'Banknote',
                'category' => 'approval',
                'title_bn' => 'ব্যাংক লোনের জন্য এস্টিমেট প্রস্তুত',
                'title_en' => 'Bank Home Loan Valuation & Estimate',
                'short_description_bn' => 'সরকারি ও বেসরকারি ব্যাংক থেকে হাউজ বিল্ডিং লোন প্রাপ্তির জন্য অনুমোদিত ফরমেটে ইঞ্জিনিয়ারিং এস্টিমেট।',
                'short_description_en' => 'Bank-compliant civil engineering cost estimates and certified BOQ documentation for HBFC, state, and private commercial bank home loans.',
                'full_description_bn' => 'সোনালী, অগ্রণী, জনতা, ইসলামী ব্যাংক, ব্র্যাক ব্যাংক, সিটি ব্যাংক কিংবা বাংলাদেশ হাউজ বিল্ডিং ফাইন্যান্স কর্পোরেশন (BHBFC) থেকে গৃহনির্মাণ ঋণ নেওয়ার জন্য অনুমোদিত প্ল্যানের সাথে সামঞ্জস্যপূর্ণ ও ব্যাংক-গ্রহণযোগ্য ইঞ্জিনিয়ারিং এস্টিমেট প্রস্তুত করা হয়।',
                'full_description_en' => 'Prepared strictly to the appraisal format of BHBFC, Islami Bank, Sonali Bank, BRAC Bank, DBBL, and private commercial lenders—matching your approved municipal blueprint with stage-wise tranche disbursement breakdowns.',
                'deliverables_bn' => ['ব্যাংক-স্ট্যান্ডার্ড সিভিল ও ফিনিশিং এস্টিমেট বুকলেট', 'কিস্তি ছাড়করণের (Disbursement) ধাপভিত্তিক ব্যয় ছক', 'প্রকৌশলী প্রত্যয়নপত্র, সিল ও IDEB রেজিস্ট্রেশন ভেরিফিকেশন'],
                'deliverables_en' => ['Bank-Formatted Civil & MEP Cost Valuation Booklet', 'Tranche-Wise Loan Disbursement Progress Schedule', 'Certified Engineer Seal & IDEB Credential Attestation'],
                'estimated_timeline_bn' => '২–৪ কার্যদিবস',
                'estimated_timeline_en' => '2–4 Business Days',
                'starting_rate_bn' => 'ফিক্সড ডকুমেন্টেশন চার্জ',
                'starting_rate_en' => 'Fixed Valuation Dossier Fee',
                'featured' => false,
            ],
        ];

        foreach ($services as $idx => $srv) {
            Service::query()->updateOrCreate(
                ['slug' => $srv['slug']],
                array_merge($srv, [
                    'process_steps_bn' => $defaultStepsBn,
                    'process_steps_en' => $defaultStepsEn,
                    'required_docs_bn' => $defaultDocsBn,
                    'required_docs_en' => $defaultDocsEn,
                    'sort_order' => $idx + 1,
                    'is_active' => true,
                ])
            );
        }

        $projects = [
            [
                'slug' => 'modern-green-terrace-apartment-chowmuhani',
                'category' => 'residential',
                'category_label_bn' => 'আবাসিক ভবন',
                'category_label_en' => 'Residential Apartment',
                'title_bn' => 'মডার্ন গ্রিন-টেরাস ৬-তলা আবাসিক ভবন',
                'title_en' => 'Modern Green-Terrace 6-Storey Residential Apartment',
                'client_bn' => 'প্রাইভেট ল্যান্ডওনার (চৌমুহনী)',
                'client_en' => 'Private Landowner (Chowmuhani)',
                'location_bn' => 'চৌমুহনী, বেগমগঞ্জ, নোয়াখালী',
                'location_en' => 'Chowmuhani, Begumganj, Noakhali',
                'district' => 'Noakhali',
                'area_sqft' => '3,200 Sq.Ft / Floor',
                'floors_bn' => 'জি+৫ (৬ তলা)',
                'floors_en' => 'G+5 (6 Storeys)',
                'foundation_bn' => 'আরসিসি কাস্ট-ইন-সিটু পাইল ফাউন্ডেশন',
                'foundation_en' => 'RCC Cast-in-Situ Bored Pile Foundation',
                'structural_system_bn' => 'BNBC-2020 স্পেশাল মোমেন্ট রেজিস্টিং আরসিসি ফ্রেম',
                'structural_system_en' => 'BNBC-2020 Special Moment Resisting RCC Frame',
                'status' => 'completed',
                'year' => '2026',
                'image' => '/images/projects/proj-duplex-1.jpg',
                'gallery' => ['/images/projects/proj-duplex-1.jpg', '/images/projects/proj-duplex-2.jpg'],
                'summary_bn' => 'ইট-টেক্সচার ফ্যাসাদ, পারগোলা রুফটপ এবং প্রতিটি বারান্দায় ট্রপিক্যাল প্ল্যান্টার বক্স সমৃদ্ধ আধুনিক আবাসিক অ্যাপার্টমেন্ট ডিজাইন।',
                'summary_en' => 'Contemporary G+5 residential apartment featuring exposed brick-textured facade panels, cantilevered glass balconies with lush planter boxes, and a signature geometric pergola canopy.',
                'challenge_bn' => 'প্রধান সড়কের পাশে শব্দ ও ধুলাবালি নিয়ন্ত্রণ করে প্রতিটি ফ্ল্যাটে পর্যাপ্ত প্রাকৃতিক আলো-বাতাস এবং গ্রাউন্ড ফ্লোরে প্রশস্ত পার্কিং নিশ্চিত করা।',
                'challenge_en' => 'Mitigating main-road dust and western afternoon solar heat while maximizing daylight, cross-ventilation, and column-free ground floor car parking.',
                'solution_bn' => 'গভীর রিসেসড বারান্দা, ভার্টিক্যাল অ্যালুমিনিয়াম লুভার স্ক্রিন, ঝুলন্ত সবুজ প্ল্যান্টার বক্স এবং ডাবল-হাইট পারগোলা রুফ ক্যানোপি ডিজাইন করা হয়েছে।',
                'solution_en' => 'Engineered deep recessed cantilevered balconies with vertical louver screens, integrated planter ledges, and a perforated rooftop pergola canopy.',
                'highlights_bn' => ['পৌরসভা অনুমোদিত সেটব্যাক ও গার্ডেন এন্ট্রি', 'BNBC ভূমিকম্প সহনীয় আরসিসি স্ট্রাকচার', 'ক্রস-ভেন্টিলেশন নিশ্চিতকারী ফ্লোর লেআউট'],
                'highlights_en' => ['Paurashava-compliant setback with landscaped entry', 'BNBC seismic-zone compliant RCC frame', 'Cross-ventilated apartment units'],
                'featured' => true,
            ],
            [
                'slug' => 'sky-oculus-luxury-residence-maijdee',
                'category' => 'residential',
                'category_label_bn' => 'আবাসিক ও ফ্যামিলি ভবন',
                'category_label_en' => 'Luxury Residential',
                'title_bn' => 'স্কাই-অকুলাস লাক্সারি ৬-তলা রেসিডেন্স',
                'title_en' => 'Sky-Oculus Luxury 6-Storey Residence',
                'client_bn' => 'প্রবাসী পরিবার প্রজেক্ট (মাইজদী)',
                'client_en' => 'NRB Family Residence (Maijdee)',
                'location_bn' => 'মাইজদী, নোয়াখালী',
                'location_en' => 'Maijdee, Noakhali',
                'district' => 'Noakhali',
                'area_sqft' => '2,850 Sq.Ft / Floor',
                'floors_bn' => 'জি+৫ (৬ তলা)',
                'floors_en' => 'G+5 (6 Storeys)',
                'foundation_bn' => 'SPT সয়েল টেস্ট ভিত্তিক ৬৫ ফুট পাইল ফাউন্ডেশন',
                'foundation_en' => '65-Ft SPT-Engineered Deep Pile Foundation',
                'structural_system_bn' => 'আরসিসি শিয়ার ওয়াল ও ফ্রেম স্ট্রাকচার',
                'structural_system_en' => 'Dual RCC Frame & Lift-Core Shear Wall',
                'status' => 'ongoing',
                'year' => '2026',
                'image' => '/images/projects/proj-residential-1.jpg',
                'gallery' => ['/images/projects/proj-residential-1.jpg', '/images/projects/proj-residential-2.jpg'],
                'summary_bn' => 'সার্কুলার রুফ কাট-আউট (Oculus), নেভি-ব্লু ও টেরাকোটা প্যাস্টেল ফ্যাসাদ এবং সবুজ ঝুলন্ত বাগানবিশিষ্ট নান্দনিক ৬-তলা ভবন।',
                'summary_en' => 'Distinctive 6-storey architectural statement defined by circular sky-cutout roof canopies, deep architectural blue grooved cladding, and cascading balcony greenery.',
                'challenge_bn' => 'প্রবাসী ক্লায়েন্টের চাহিদা ছিল নোয়াখালী শহরে এমন একটি সিগনেচার আইকনিক ফ্যাসাদ তৈরি করা যা দূর থেকে আলাদাভাবে নজর কাড়বে এবং ছাদে পারিবারিক গার্ডেন থাকবে।',
                'challenge_en' => 'Creating an iconic urban landmark facade in Maijdee for an NRB family, incorporating a usable shaded rooftop community terrace on soft alluvial soil.',
                'solution_bn' => 'ছাদে সার্কুলার স্কাই-অকুলাস ক্যানোপি এবং ওয়েদার-প্রুফ ব্লু গ্রুভড ক্ল্যাডিং ব্যবহার করে আধুনিক ও দীর্ঘস্থায়ী এলিভেশন তৈরি করা হয়েছে।',
                'solution_en' => 'Designed a signature cantilevered roof slab with circular sky cutouts, paired with monsoon-resistant textured exterior paint and engineered pile caps.',
                'highlights_bn' => ['সয়েল টেস্ট ভিত্তিক ডিপ পাইল ফাউন্ডেশন', 'রুফটপ কমিউনিটি গার্ডেন ও হিট-প্রুফ স্ল্যাব', 'গ্রাউন্ড ফ্লোর প্রশস্ত কার পার্কিং'],
                'highlights_en' => ['SPT soil-test engineered deep pile foundation', 'Circular oculus rooftop pavilion', 'Column-free ground floor parking'],
                'featured' => true,
            ],
            [
                'slug' => 'arched-heritage-institutional-villa-feni',
                'category' => 'duplex',
                'category_label_bn' => 'ডুপ্লেক্স ও ইনস্টিটিউশনাল',
                'category_label_en' => 'Duplex & Institutional',
                'title_bn' => 'হেরিটেজ আর্চ ৩-তলা ভবন ও ইনস্টিটিউশনাল কমপ্লেক্স',
                'title_en' => 'Heritage Arch 3-Storey Villa & Institutional Complex',
                'client_bn' => 'ট্রাস্ট ও পারিবারিক কমপ্লেক্স (ফেনী)',
                'client_en' => 'Heritage Family & Institutional Trust (Feni)',
                'location_bn' => 'ফেনী সদর, ফেনী',
                'location_en' => 'Feni Sadar, Feni',
                'district' => 'Feni',
                'area_sqft' => '4,400 Sq.Ft / Floor',
                'floors_bn' => 'জি+২ (৩ তলা)',
                'floors_en' => 'G+2 (3 Storeys)',
                'foundation_bn' => 'কম্বাইন্ড ও আইসোলেটেড আরসিসি ফুটিং',
                'foundation_en' => 'Combined & Isolated RCC Footing System',
                'structural_system_bn' => 'লং-স্প্যান আরসিসি বিম-কলাম কলোনেড',
                'structural_system_en' => 'Long-Span Arched Veranda RCC Colonnade',
                'status' => 'completed',
                'year' => '2026',
                'image' => '/images/projects/proj-villa-1.jpg',
                'gallery' => ['/images/projects/proj-villa-1.jpg'],
                'summary_bn' => 'নীল-সাদা পয়েন্টেড আর্চ বারান্দা, প্রশস্ত পেভড প্রাঙ্গণ এবং রুফটপ ল্যান্ডস্কেপিং সমৃদ্ধ ঐতিহ্যবাহী ও আধুনিক স্থাপত্যের অপূর্ব সমন্বয়।',
                'summary_en' => 'Harmonious blend of pointed heritage arches in signature royal blue & white, expansive paved courtyard, and shaded green verandas.',
                'challenge_bn' => 'ইসলামিক ও ঐতিহ্যবাহী আর্চ নান্দনিকতা বজায় রেখে বড় হলরুম এবং বৃষ্টির ছাঁটমুক্ত প্রশস্ত করিডোর ডিজাইন করা।',
                'challenge_en' => 'Combining classical pointed-arch heritage aesthetics with wide unobstructed interior spans and monsoon-shielded corridors.',
                'solution_bn' => '৮ ফুট প্রশস্ত আর্চ বারান্দা কলোনেড এবং সামনে পেভড ল্যান্ডস্কেপ প্লাজা যুক্ত করে প্রাকৃতিক কুলিং ও রাজকীয় লুক আনা হয়েছে।',
                'solution_en' => 'Implemented a continuous 8-ft deep pointed-arch veranda facade acting as a passive thermal buffer, complemented by a brick-paved forecourt.',
                'highlights_bn' => ['দীর্ঘ স্প্যান আর্চ করিডোর ও প্রশস্ত বারান্দা', 'প্রাকৃতিক তাপমাত্রা নিয়ন্ত্রণে ডিপ বারান্দা শেডিং'],
                'highlights_en' => ['Long-span arched veranda colonnade', 'Integrated courtyard stormwater drainage'],
                'featured' => true,
            ],
            [
                'slug' => '36000-sqft-super-market-supervision-chowmuhani',
                'category' => 'supervision',
                'category_label_bn' => 'বাণিজ্যিক সুপারভিশন',
                'category_label_en' => 'Commercial & Supervision',
                'title_bn' => '৩৬,০০০ বর্গফুট সুপার মার্কেট স্ট্রাকচারাল সুপারভিশন',
                'title_en' => '36,000 Sq.Ft Commercial Super Market Construction Supervision',
                'client_bn' => 'বাণিজ্যিক মার্কেট ডেভেলপমেন্ট কমিটি',
                'client_en' => 'Commercial Market Development Consortium',
                'location_bn' => 'চৌমুহনী বাণিজ্যিক এলাকা, নোয়াখালী',
                'location_en' => 'Chowmuhani Commercial Zone, Noakhali',
                'district' => 'Noakhali',
                'area_sqft' => '36,000 Sq.Ft',
                'floors_bn' => 'বহুতল বাণিজ্যিক মার্কেট',
                'floors_en' => 'Multi-Storey Commercial Market',
                'foundation_bn' => 'হেভি-লোড পাইল ও ম্যাট ফাউন্ডেশন',
                'foundation_en' => 'Heavy-Load Deep Pile & Thick Mat Foundation',
                'structural_system_bn' => 'হাই লাইভ-লোড ডাবল-মেশ কমার্শিয়াল স্ল্যাব ও কলাম গ্রিড',
                'structural_system_en' => 'High Live-Load Commercial Two-Way Slab & Heavy Column Grid',
                'status' => 'ongoing',
                'year' => '2026',
                'image' => '/images/projects/proj-supermarket-1.jpg',
                'gallery' => ['/images/projects/proj-supermarket-1.jpg', '/images/projects/proj-construction-1.jpg', '/images/projects/proj-site-1.jpg'],
                'summary_bn' => '৩৬ হাজার বর্গফুট বিশাল আয়তনের সুপার মার্কেটের রড বাইন্ডিং, প্লেসমেন্ট ও কলাম-স্ল্যাব ঢালাই কাজের প্রত্যক্ষ প্রকৌশল সুপারভিশন।',
                'summary_en' => 'Direct structural engineering supervision of rebar binding, heavy-load slab mat placement, electrical conduit routing, and column casting for a 36,000 sq.ft commercial super market.',
                'challenge_bn' => '৩৬,০০০ বর্গফুটের বিশাল স্ল্যাবে শত শত টন রডের সঠিক ল্যাপিং, চেয়ার বার, কংক্রিট কভার ব্লক ও ইলেকট্রিক্যাল পাইপলাইন একসাথে নিখুঁত রাখা।',
                'challenge_en' => 'Coordinating multi-ton rebar placement, staggered lapping zones, heavy-duty chair bars, clear cover blocks, and concealed electrical conduits across a massive 36,000 sq.ft pour.',
                'solution_bn' => 'ইঞ্জিঃ রেজাউল হকের প্রত্যক্ষ উপস্থিতিতে জোন-ভিত্তিক রড বাইন্ডিং চেকলিস্ট ও ঢালাই পূর্ববর্তী কোয়ালিটি অডিট সম্পন্ন করা হয়েছে।',
                'solution_en' => 'Executed zone-by-zone structural pre-pour audits led personally on-site by Engr. Rezaul Hoque before authorizing ready-mix/site concrete casting.',
                'highlights_bn' => ['হেভি কমার্শিয়াল লাইভ-লোড ডাবল জালি রড বাইন্ডিং চেক', 'কংক্রিট কভারিং ও ল্যাপিং জোন যাচাই', 'ইঞ্জিঃ রেজাউল হকের নেতৃত্বে অন-সাইট কোয়ালিটি অডিট'],
                'highlights_en' => ['Heavy commercial live-load double-mesh slab inspection', 'Strict verification of clear cover & seismic ties', 'Led on-site by Engr. Rezaul Hoque'],
                'featured' => true,
            ],
            [
                'slug' => 'residential-6-storey-soil-test-sonaimuri',
                'category' => 'geotechnical',
                'category_label_bn' => 'সয়েল টেস্ট ও সার্ভে',
                'category_label_en' => 'Soil Test & Geotechnical',
                'title_bn' => '৫/৬ তলা আবাসিক ভবনের সয়েল টেস্ট ও জিওটেকনিক্যাল ইনভেস্টিগেশন',
                'title_en' => '5/6-Storey Residential Geotechnical Soil Test Project',
                'client_bn' => 'আবাসিক ভবন মালিক (সোনাইমুড়ী)',
                'client_en' => 'Residential Landowner (Sonaimuri)',
                'location_bn' => 'সোনাইমুড়ী / আমিশাপাড়া, নোয়াখালী',
                'location_en' => 'Sonaimuri / Amishapara, Noakhali',
                'district' => 'Noakhali',
                'area_sqft' => 'Multiple Boreholes (SPT)',
                'floors_bn' => '৬ তলা ফাউন্ডেশন অ্যাসেসমেন্ট',
                'floors_en' => '6-Storey Foundation Investigation',
                'foundation_bn' => 'জিওটেকনিক্যাল SPT বোরহোল ও ল্যাব অ্যানালাইসিস',
                'foundation_en' => 'Geotechnical SPT Borehole & Lab Analysis',
                'structural_system_bn' => 'ফাউন্ডেশন বেয়ারিং ক্যাপাসিটি নির্ধারণ',
                'structural_system_en' => 'Sub-Surface Bearing Capacity & Settlement Profiling',
                'status' => 'completed',
                'year' => '2026',
                'image' => '/images/projects/proj-soiltest-1.jpg',
                'gallery' => ['/images/projects/proj-soiltest-1.jpg'],
                'summary_bn' => 'বহুতল আবাসিক ভবনের নিরাপদ ও সাশ্রয়ী ফাউন্ডেশন ডিজাইনের লক্ষ্যে ফিল্ড বোরিং, এসপিটি স্যাম্পল সংগ্রহ ও ল্যাবরেটরি মাটি পরীক্ষা।',
                'summary_en' => 'Comprehensive sub-surface borehole drilling and Standard Penetration Test (SPT) soil sampling to engineer safe, cost-effective foundations.',
                'challenge_bn' => 'জমির পাশেই পুকুর ও ভরাটকৃত মাটি থাকায় কোন গভীরতায় শক্ত স্তর (Hard Stratum) পাওয়া যাবে তা নিশ্চিত করা জরুরি ছিল।',
                'challenge_en' => 'Adjacent pond embankment and recent land-filling created high differential settlement risk for a proposed 6-storey structure.',
                'solution_bn' => 'একাধিক পয়েন্টে গভীর বোরিং ও প্রতি ৫ ফুট অন্তর SPT হ্যামার টেস্ট করে সঠিক পাইল লেন্থ নির্ধারণ করা হয়, যাতে প্রায় ৪ লক্ষ টাকার অপ্রয়োজনীয় ফাউন্ডেশন খরচ সাশ্রয় হয়েছে।',
                'solution_en' => 'Multi-borehole SPT logging pinpointed the dense sand bearing layer, optimizing pile length and saving ~4 Lakh BDT in over-designed foundation costs.',
                'highlights_bn' => ['প্রতি ৫ ফুট অন্তর SPT N-ভ্যালু নির্ণয়', 'নোয়াখালী অঞ্চলের মাটির উপযোগী ফাউন্ডেশন গাইডলাইন'],
                'highlights_en' => ['Continuous SPT N-value logging', 'Tailored for Greater Noakhali alluvial soil profiles'],
                'featured' => true,
            ],
            [
                'slug' => 'contemporary-family-duplex-lakshmipur',
                'category' => 'duplex',
                'category_label_bn' => 'ডুপ্লেক্স ও আবাসিক',
                'category_label_en' => 'Duplex & Residence',
                'title_bn' => 'কনটেম্পোরারি ফ্যামিলি রেসিডেন্স ও রুফটপ প্যাভিলিয়ন',
                'title_en' => 'Contemporary Family Residence & Rooftop Pavilion',
                'client_bn' => 'প্রবাসী বাংলাদেশি পরিবার',
                'client_en' => 'Middle-East NRB Family Client',
                'location_bn' => 'লক্ষ্মীপুর / কুমিল্লা জোন',
                'location_en' => 'Lakshmipur / Cumilla Zone',
                'district' => 'Lakshmipur',
                'area_sqft' => '2,600 Sq.Ft / Floor',
                'floors_bn' => 'জি+৪ (৫ তলা)',
                'floors_en' => 'G+4 (5 Storeys)',
                'foundation_bn' => 'আরসিসি পাইল ও গ্রেড বিম সিস্টেম',
                'foundation_en' => 'RCC Pile & Tie-Beam System',
                'structural_system_bn' => 'BNBC আরসিসি ফ্রেম ও ক্যান্টিলিভার ব্যালকনি',
                'structural_system_en' => 'BNBC Moment Frame with Cantilevered Terraces',
                'status' => 'completed',
                'year' => '2026',
                'image' => '/images/projects/proj-duplex-2.jpg',
                'gallery' => ['/images/projects/proj-duplex-2.jpg', '/images/projects/proj-residential-2.jpg'],
                'summary_bn' => 'প্রবাসীদের স্বপ্নের বাড়ির আদলে আধুনিক ফ্যাসাদ লাইটিং, প্রশস্ত লিভিং স্পেস ও ব্যাংক লোন এস্টিমেট সুবিধাসহ পূর্ণাঙ্গ ডিজাইন প্যাকেজ।',
                'summary_en' => 'Designed for NRB and local families seeking modern facade lighting, spacious living-dining separation, and complete municipality approval support.',
                'challenge_bn' => 'বিদেশে অবস্থানরত ক্লায়েন্টের পরিবারের জন্য নিচতলায় পার্কিং ও গার্ডেন এবং উপরের তলায় বড় ফ্যামিলি ইউনিট ও ভাড়ার ইউনিটের সমন্বয়।',
                'challenge_en' => 'Balancing owner-occupied luxury duplex-style living floors with high-yield rental apartment units below for an NRB homeowner.',
                'solution_bn' => 'হোয়াটসঅ্যাপ ভিডিও মিটিংয়ে ৩ডি মডেল রিভিউ করে চূড়ান্ত ওয়ার্কিং ড্রয়িং, পৌর অনুমোদন শিট ও ব্যাংক লোন এস্টিমেট একসাথে হস্তান্তর করা হয়।',
                'solution_en' => 'Delivered iterative 3D exterior walkarounds remotely via WhatsApp alongside complete Paurashava approval sheets and certified bank BOQ.',
                'highlights_bn' => ['৩ডি এক্সটেরিয়র ও ফার্নিচার লেআউট ইন্টিগ্রেশন', 'পৌরসভা অনুমোদন ও ব্যাংক লোন BOQ সম্পন্ন'],
                'highlights_en' => ['Integrated 3D exterior visualization', 'Municipality plan approval & bank estimate ready'],
                'featured' => true,
            ],
        ];

        foreach ($projects as $idx => $prj) {
            Project::query()->updateOrCreate(
                ['slug' => $prj['slug']],
                array_merge($prj, ['sort_order' => $idx + 1, 'is_active' => true])
            );
        }

        $packages = [
            [
                'slug' => 'essential-plan-approval',
                'badge_bn' => 'সাশ্রয়ী শুরু',
                'badge_en' => 'Starter Package',
                'name_bn' => '২ডি প্ল্যান ও পৌরসভা অনুমোদন প্যাকেজ',
                'name_en' => '2D Plan & Municipality Approval',
                'ideal_for_bn' => '১–৩ তলা আবাসিক বাড়ি বা দ্রুত পৌর/উপজেলা অনুমোদনের জন্য উপযুক্ত',
                'ideal_for_en' => 'Ideal for 1–3 storey homes needing fast floor plans & municipal approval sheets',
                'rate_label_bn' => '৳ ১২ – ১৮',
                'rate_label_en' => '৳ 12 – 18',
                'unit_bn' => 'প্রতি বর্গফুট (মোট ফ্লোর এরিয়া)',
                'unit_en' => 'Per Sq.Ft (Total Built Area)',
                'features_bn' => [
                    'জমির মাপ অনুযায়ী ২ডি ফার্নিচার ফ্লোর প্ল্যান',
                    'কলাম পজিশন ও ফাউন্ডেশন লেআউট',
                    'পৌরসভা / উপজেলা পরিষদ অনুমোদন শিট',
                    'IDEB নিবন্ধিত প্রকৌশলী সিল ও স্বাক্ষর (#57239)',
                    'প্রাথমিক মালামাল ও বাজেট ধারণা',
                ],
                'features_en' => [
                    'Custom 2D Architectural & Furniture Floor Plans',
                    'Column Grid & Basic Structural Layout',
                    'Paurashava / Upazila Approval Submission Sheets',
                    'IDEB Registered Engineer Sign-Off (#57239)',
                    'Preliminary Construction Cost Summary',
                ],
                'highlighted' => false,
            ],
            [
                'slug' => 'complete-3d-engineering-suite',
                'badge_bn' => 'সবচেয়ে জনপ্রিয়',
                'badge_en' => 'Most Popular',
                'name_bn' => 'পূর্ণাঙ্গ আর্কিটেকচারাল, স্ট্রাকচারাল ও ৩ডি প্যাকেজ',
                'name_en' => 'Complete Architectural, BNBC Structural & 3D Suite',
                'ideal_for_bn' => 'আধুনিক ডুপ্লেক্স, ৪–৭ তলা আবাসিক ভবন ও প্রবাসীদের স্বপ্নের বাড়ির জন্য',
                'ideal_for_en' => 'Best for luxury duplexes, 4–7 storey apartments & NRB dream homes',
                'rate_label_bn' => '৳ ২৫ – ৩৫',
                'rate_label_en' => '৳ 25 – 35',
                'unit_bn' => 'প্রতি বর্গফুট (সকল ড্রয়িংসহ)',
                'unit_en' => 'Per Sq.Ft (All-Inclusive Working Drawings)',
                'features_bn' => [
                    'পূর্ণাঙ্গ আর্কিটেকচারাল ২ডি ওয়ার্কিং ড্রয়িং বুকলেট',
                    '৪কে ফটোরিয়ালিস্টিক ডে ও নাইট ৩ডি এক্সটেরিয়র ভিউ',
                    'BNBC-২০২০ ভূমিকম্প সহনীয় পূর্ণাঙ্গ স্ট্রাকচারাল ডিজাইন',
                    'ইলেকট্রিক্যাল, প্লাম্বিং ও স্যানিটারি (MEP) ড্রয়িং',
                    'পৌরসভা / উপজেলা প্ল্যান অনুমোদন শিট প্রস্তুত',
                    'ধাপভিত্তিক নিখুঁত মালামাল ও খরচের হিসাব (BOQ)',
                ],
                'features_en' => [
                    'Full Architectural 2D Working Drawing Booklet',
                    '4K Photorealistic Day & Night 3D Exterior Views',
                    'BNBC-2020 Seismic Structural & Rebar Detailing',
                    'Complete Electrical, Plumbing & Sanitary (MEP) Plans',
                    'Municipality / Upazila Approval Blueprints Included',
                    'Detailed Floor-by-Floor Material & Cost BOQ',
                ],
                'highlighted' => true,
            ],
            [
                'slug' => 'commercial-turnkey-supervision',
                'badge_bn' => 'কমার্শিয়াল ও NRB প্রিমিয়াম',
                'badge_en' => 'Commercial & NRB VIP',
                'name_bn' => 'কমার্শিয়াল / বহুতল ডিজাইন + অন-সাইট সুপারভিশন',
                'name_en' => 'Commercial / High-Rise Design + Site Supervision',
                'ideal_for_bn' => 'মার্কেট, হাসপাতাল, স্কুল, ৮+ তলা ভবন ও প্রবাসীদের টার্নকি প্রজেক্টের জন্য',
                'ideal_for_en' => 'For commercial markets, hospitals, 8+ storey complexes & remote NRB turnkey builds',
                'rate_label_bn' => 'কাস্টম কোটেশন',
                'rate_label_en' => 'Custom Quote',
                'unit_bn' => 'প্রজেক্টের আয়তন ও সুপারভিশন শিডিউল অনুযায়ী',
                'unit_en' => 'Tailored to Scope & Site Visit Frequency',
                'features_bn' => [
                    'ডিজিটাল ল্যান্ড সার্ভে ও মাল্টি-বোরহোল SPT সয়েল টেস্ট',
                    'আর্কিটেকচারাল, হেভি-লোড স্ট্রাকচারাল, MEP ও ফায়ার সেফটি ডিজাইন',
                    'এক্সটেরিয়র ও মূল ফ্লোরের ৩ডি ইন্টেরিয়র ভিজ্যুয়ালাইজেশন',
                    'সিডিএ (CDA) / পৌরসভা অনুমোদন ও ব্যাংক লোন ভ্যালুয়েশন ডসিয়ার',
                    'ইঞ্জিঃ রেজাউল হকের টিমের সরাসরি রড বাইন্ডিং ও ঢালাই সুপারভিশন',
                    'হোয়াটসঅ্যাপে লাইভ ভিডিও অডিট ও কোয়ালিটি কন্ট্রোল রিপোর্ট',
                ],
                'features_en' => [
                    'Total Station Digital Survey & Multi-Borehole SPT Soil Test',
                    'Architectural, Heavy-Load Structural, MEP & Fire Safety Plans',
                    '4K Exterior + Key Interior Space 3D Visualizations',
                    'CDA / Paurashava Approval & Bank Loan Valuation Dossier',
                    'Direct Rebar Binding & Casting Supervision by Senior Engineers',
                    'Live WhatsApp Video Site Audits for NRB / Busy Stakeholders',
                ],
                'highlighted' => false,
            ],
        ];

        foreach ($packages as $idx => $pkg) {
            DesignPackage::query()->updateOrCreate(
                ['slug' => $pkg['slug']],
                array_merge($pkg, ['sort_order' => $idx + 1, 'is_active' => true])
            );
        }

        $articles = [
            [
                'slug' => 'soil-test-guide-noakhali-pile-vs-footing',
                'category' => 'soil',
                'category_label_bn' => 'সয়েল টেস্ট ও ফাউন্ডেশন',
                'category_label_en' => 'Soil Test & Foundation',
                'title_bn' => 'নোয়াখালী ও উপকূলীয় অঞ্চলে বাড়ি নির্মাণে সয়েল টেস্ট: পাইল নাকি সাধারণ ফুটিং কখন প্রয়োজন?',
                'title_en' => 'Soil Testing in Greater Noakhali: When Do You Need Pile vs. Shallow Footing?',
                'excerpt_bn' => 'অনেকে পাশের বাড়ির দেখাদেখি আন্দাজে পাইল বা ফুটিং দিয়ে লাখ লাখ টাকা অপচয় করেন অথবা ভবনকে ঝুঁকিতে ফেলেন। জানুন SPT সয়েল টেস্ট কীভাবে ফাউন্ডেশন খরচ ১৫%–২৫% সাশ্রয় করে।',
                'excerpt_en' => 'Copying a neighbor’s foundation blindly either wastes lakhs on unnecessary piling or risks differential settlement cracks. Learn how SPT borehole testing optimizes foundation safety and cost.',
                'image' => '/images/projects/proj-soiltest-1.jpg',
                'read_time_bn' => '৬ মিনিট পড়া',
                'read_time_en' => '6 min read',
                'published_date' => '2026-12-05',
                'sections_bn' => [
                    [
                        'heading' => 'পাশের বাড়ির ফাউন্ডেশন দেখে সিদ্ধান্ত নেওয়া কেন বড় ভুল?',
                        'body' => 'চৌমুহনী, মাইজদী, সোনাইমুড়ী, ফেনী ও লক্ষ্মীপুর অঞ্চলের মাটি মূলত পলিমাটি ও ডেল্টাইক স্তরে গঠিত। মাত্র ৫০ ফুট দূরত্বেও পুরাতন পুকুর ভরাট, কাদামাটির পকেট বা বালির স্তরের গভীরতা বদলে যেতে পারে। ফলে পাশের বাড়িতে ফুটিং কাজ করলেও আপনার জমিতে নাও করতে পারে—আবার উল্টোটাও হতে পারে।',
                    ],
                    [
                        'heading' => 'SPT (Standard Penetration Test) কী এবং কীভাবে কাজ করে?',
                        'body' => 'সয়েল টেস্টে বোরিং মেশিন দিয়ে মাটির নিচে প্রতি ৫ ফুট (১.৫ মিটার) অন্তর SPT N-Value রেকর্ড করা হয় এবং মাটির নমুনা ল্যাবে পরীক্ষা করে Bearing Capacity বের করা হয়। সাধারণত উপরের স্তরে N-Value ভালো থাকলে ৩–৫ তলা ভবন আইসোলেটেড বা ম্যাট ফুটিংয়েই নিরাপদে করা যায়। আর নরম কাদামাটি গভীর হলে সঠিক গভীরতার কাস্ট-ইন-সিটু পাইল ডিজাইন করা হয়।',
                    ],
                    [
                        'heading' => 'মাত্র ১৫–২৫ হাজার টাকার সয়েল টেস্ট যেভাবে ৩–৫ লক্ষ টাকা বাঁচায়',
                        'body' => 'সয়েল টেস্ট না থাকলে ইঞ্জিনিয়ার বা মিস্ত্রি নিরাপদ থাকার জন্য আন্দাজে বেশি রড ও বড় ফুটিং/পাইল ধরেন। সঠিক SPT রিপোর্ট থাকলে BNBC কোড অনুযায়ী নিখুঁত লোড ক্যালকুলেশন করে অপ্রয়োজনীয় রড-সিমেন্ট খরচ সহজেই ১৫% থেকে ২৫% কমানো সম্ভব।',
                    ],
                ],
                'sections_en' => [
                    [
                        'heading' => 'Why Copying Your Neighbor’s Foundation Is Dangerous in Alluvial Soil',
                        'body' => 'Greater Noakhali, Chowmuhani, Sonaimuri, Feni, and Lakshmipur sit on alluvial and coastal deltaic deposits. Reclaimed ponds, soft silty clay pockets, and water-table heights frequently shift within just 30–50 feet. Assuming uniform bearing capacity without boring leads either to structural settlement cracks or costly over-engineering.',
                    ],
                    [
                        'heading' => 'How Standard Penetration Testing (SPT) Determines Pile vs. Footing',
                        'body' => 'During an SPT geotechnical investigation, our team drills 50 ft to 100+ ft boreholes, recording hammer blow counts (N-values) every 1.5 meters alongside laboratory grain-size and plasticity tests. Where competent medium-dense strata appear early, isolated or combined mat footings safely support 3–5 storeys; where soft organic clay persists, exact cast-in-situ pile lengths are calculated.',
                    ],
                    [
                        'heading' => 'Saving 15%–25% on Substructure Costs',
                        'body' => 'Without geotechnical data, builders guess foundation dimensions conservatively—wasting tons of rebar and cement. A certified soil report typically pays for itself tenfold before the plinth beam is even cast.',
                    ],
                ],
                'key_takeaways_bn' => [
                    '৩ তলা বা তদূর্ধ্ব যেকোনো ভবনের আগে ন্যূনতম ২–৩টি বোরহোল সয়েল টেস্ট করুন।',
                    'পুকুর পাড় বা নতুন ভরাট জমিতে সয়েল টেস্ট ছাড়া কখনোই ফাউন্ডেশন দেবেন না।',
                    'সয়েল রিপোর্টের ভিত্তিতে IDEB/IEB নিবন্ধিত সিভিল ইঞ্জিনিয়ার দিয়ে স্ট্রাকচারাল ডিজাইন করান।',
                ],
                'key_takeaways_en' => [
                    'Always commission 2–3 SPT boreholes before designing any 3+ storey building.',
                    'Never build on filled ponds or canal-adjacent plots without laboratory bearing-capacity verification.',
                    'Pair your soil report directly with BNBC-2020 ETABS structural modeling for maximum economy.',
                ],
            ],
            [
                'slug' => 'paurashava-cda-plan-approval-checklist-bangladesh',
                'category' => 'approval',
                'category_label_bn' => 'প্ল্যান অনুমোদন গাইড',
                'category_label_en' => 'Plan Approval Guide',
                'title_bn' => 'চৌমুহনী পৌরসভা, উপজেলা পরিষদ ও সিডিএ (CDA) বিল্ডিং প্ল্যান অনুমোদনের সম্পূর্ণ গাইডলাইন',
                'title_en' => 'Complete Checklist for Paurashava, Upazila & CDA Building Plan Approval',
                'excerpt_bn' => 'প্ল্যান অনুমোদন ছাড়া ভবন নির্মাণ করলে জরিমানা ও ব্যাংক লোন আটকে যাওয়ার ঝুঁকি থাকে। জেনে নিন প্রয়োজনীয় কাগজপত্র, সেটব্যাক নিয়ম ও অনুমোদন ধাপসমূহ।',
                'excerpt_en' => 'Building without municipal approval blocks bank home loans and risks regulatory penalties. Review the exact document checklist, setback rules, and submission workflow.',
                'image' => '/images/projects/proj-duplex-1.jpg',
                'read_time_bn' => '৫ মিনিট পড়া',
                'read_time_en' => '5 min read',
                'published_date' => '2026-12-03',
                'sections_bn' => [
                    [
                        'heading' => 'প্ল্যান অনুমোদনের জন্য আবশ্যকীয় জমির কাগজপত্র',
                        'body' => '১) জমির মূল সাফ-কবলা বা হেবা দলিলের সত্যায়িত ফটোকপি, ২) নিজ নামে নামজারি (Mutation) খতিয়ান ও ডিসিআর কপি, ৩) চলতি অর্থবছরের হালনাগাদ ভূমি উন্নয়ন কর (খাজনা) রশিদ, ৪) মালিকের জাতীয় পরিচয়পত্র (NID) ও পাসপোর্ট সাইজ ছবি, এবং ৫) ডিজিটাল ল্যান্ড সার্ভে ম্যাপ।',
                    ],
                    [
                        'heading' => 'রাস্তা ও চারপাশে কতটুকু জায়গা (Setback) ছাড়তে হয়?',
                        'body' => 'ইমারত নির্মাণ বিধিমালা অনুযায়ী সামনের রাস্তার প্রস্থ এবং জমির আয়তনের উপর ভিত্তি করে ভবনের সামনে, পেছনে ও দুই পাশে নির্দিষ্ট পরিমাণ আলো-বাতাস ও ফায়ার সেফটি সেটব্যাক রাখা বাধ্যতামূলক। সঠিকভাবে সেটব্যাক রেখে ডিজাইন করলে অনুমোদন দ্রুত হয় এবং ভবনের ভেন্টিলেশন চমৎকার থাকে।',
                    ],
                    [
                        'heading' => 'হোম আর্ট আর্কিটেক্টস্ কীভাবে অনুমোদন প্রক্রিয়া সহজ করে?',
                        'body' => 'আমাদের চৌমুহনী অফিস থেকে আমরা জমির সরেজমিন ডিজিটাল সার্ভে, পৌরসভা/উপজেলা বা সিডিএ ফরমেটে ব্লুপ্রিন্ট শিট তৈরি, নিবন্ধিত প্রকৌশলীর স্বাক্ষর ও ফাইল সাবমিশনের প্রতিটি ধাপে সরাসরি কারিগরি সহায়তা প্রদান করি।',
                    ],
                ],
                'sections_en' => [
                    [
                        'heading' => 'Mandatory Ownership & Revenue Documents',
                        'body' => 'To submit a building permit dossier to Chowmuhani Paurashava, Noakhali Paurashava, Upazila Parishad, or CDA, prepare: (1) Registered Title Deed copy, (2) Mutated Khatiyan & DCR in the applicant’s name, (3) Current fiscal-year Land Tax (Khajna) receipt, (4) Applicant NID & photographs, and (5) Digital Survey Site Map.',
                    ],
                    [
                        'heading' => 'Setbacks, Road Widening & Ventilation Compliance',
                        'body' => 'Municipal bylaws mandate front, rear, and side setbacks proportional to plot area and abutting road width. Respecting mandatory open-space ratios guarantees rapid committee sign-off, prevents neighbor disputes, and qualifies your property for commercial bank financing.',
                    ],
                    [
                        'heading' => 'End-to-End Engineering Dossier Support',
                        'body' => 'Home Art Architects prepares authority-compliant blueprint sheets, structural stability certificates (for multi-storey buildings), and signed engineering attestations under IDEB Reg #57239.',
                    ],
                ],
                'key_takeaways_bn' => [
                    'নির্মাণ কাজ শুরুর কমপক্ষে ১ মাস আগে প্ল্যান অনুমোদনের ফাইল প্রস্তুত করুন।',
                    'ব্যাংক হাউজ বিল্ডিং লোনের জন্য অনুমোদিত প্ল্যান বাধ্যতামূলক।',
                    'দলিল ও খতিয়ানে জমির দাগ ও চৌহদ্দি মিল আছে কি না আগে যাচাই করে নিন।',
                ],
                'key_takeaways_en' => [
                    'Initiate municipal plan approval at least 4–6 weeks prior to ground breaking.',
                    'Approved municipal blueprints are mandatory for any Bank or BHBFC home loan.',
                    'Verify plot Dag/Khatiyan numbers match your physical boundary survey before drafting.',
                ],
            ],
            [
                'slug' => 'rebar-binding-slab-casting-supervision-checklist',
                'category' => 'engineering',
                'category_label_bn' => 'স্ট্রাকচারাল ইঞ্জিনিয়ারিং',
                'category_label_en' => 'Structural Engineering',
                'title_bn' => 'ছাদ ও বিম ঢালাইয়ের আগে ১০টি বাধ্যতামূলক রড বাইন্ডিং চেকলিস্ট (৩৬,০০০ বর্গফুট সাইট অভিজ্ঞতা)',
                'title_en' => '10 Mandatory Rebar & Pre-Pour Checks Before Slab Casting (Lessons from a 36,000 Sq.Ft Site)',
                'excerpt_bn' => 'ভালো ড্রয়িং থাকলেও শুধু সাইটে ভুল রড বাঁধা ও ক্লিয়ার কভারের অভাবে ভবন দুর্বল হয়ে পড়ে। ঢালাইয়ের আগে ইঞ্জিনিয়ার দিয়ে কোন ১০টি বিষয় চেক করাবেন জানুন।',
                'excerpt_en' => 'Even a flawless structural drawing fails if stirrup hooks, lapping zones, chair bars, or concrete cover blocks are compromised on site. Review our 10-point field audit checklist.',
                'image' => '/images/projects/proj-supermarket-1.jpg',
                'read_time_bn' => '৭ মিনিট পড়া',
                'read_time_en' => '7 min read',
                'published_date' => '2026-12-07',
                'sections_bn' => [
                    [
                        'heading' => '১. কলাম-বিম জয়েন্ট ও ১৩৫-ডিগ্রি ভূমিকম্প সহনীয় রিং (Stirrup Hook)',
                        'body' => 'ভূমিকম্পের সময় সবচেয়ে বেশি চাপ পড়ে বিম-কলাম জয়েন্টে। মিস্ত্রিরা অনেক সময় রিংয়ের হুক ৯০ ডিগ্রি রাখে, অথচ BNBC অনুযায়ী ১৩৫ ডিগ্রি বাঁকানো হুক এবং জয়েন্টের ভেতরেও নির্ধারিত স্পেসিংয়ে রিং থাকা বাধ্যতামূলক।',
                    ],
                    [
                        'heading' => '২. ক্র্যাঙ্ক বার / এক্সট্রা টপ, চেয়ার বার ও কংক্রিট কভার ব্লক',
                        'body' => 'ডাবল জালির ছাদে উপরের জালি সঠিক উচ্চতায় ধরে রাখার জন্য পর্যাপ্ত শক্ত চেয়ার বার দিতে হয়—না হলে ঢালাইয়ের সময় শ্রমিকদের পায়ের চাপে উপরের রড নিচে নেমে ছাদের শক্তি অর্ধেক হয়ে যায়। পাশাপাশি নিচে ১.৫ ইঞ্চি/০.৭৫ ইঞ্চি কংক্রিট ব্লক ব্যবহার না করলে কয়েক বছরেই রডে মরিচা ধরে প্লাস্টার খসে পড়ে।',
                    ],
                    [
                        'heading' => '৩. ল্যাপিং জোন ও ইলেকট্রিক্যাল পাইপ রাউটিং',
                        'body' => 'সব রডের জোড়া (Lapping) একই জায়গায় দেওয়া মারাত্মক ঝুঁকিপূর্ণ। টেনশন জোন এড়িয়ে স্ট্যাগার্ড ল্যাপিং এবং বিমের মূল রডের ক্ষতি না করে ইলেকট্রিক্যাল কনডুইট পাইপ বসানো নিশ্চিত করতে ঢালাইয়ের ১ দিন আগে অভিজ্ঞ সিভিল ইঞ্জিনিয়ার দিয়ে সাইট চেক করান।',
                    ],
                ],
                'sections_en' => [
                    [
                        'heading' => '1. Beam-Column Joint Confinement & 135° Seismic Hooks',
                        'body' => 'Earthquake shear forces concentrate heavily at beam-column joints. BNBC seismic detailing requires 135-degree bent stirrup hooks and continuous confining ties inside the joint core—details unsupervised masons routinely skip.',
                    ],
                    [
                        'heading' => '2. Heavy-Duty Chair Bars & Concrete Clear-Cover Blocks',
                        'body' => 'On large two-way commercial or residential slabs (such as our 36,000 sq.ft Chowmuhani market project), inadequate chair bars cause the top negative-moment mesh to collapse underfoot during pouring, slashing structural capacity. Proper mortar cover blocks prevent premature rebar corrosion.',
                    ],
                    [
                        'heading' => '3. Staggered Lapping Zones & MEP Conduit Discipline',
                        'body' => 'Never allow 100% rebar splicing at a single cross-section or dense electrical PVC bundling through critical column/beam shear zones. Schedule an on-site pre-pour engineering sign-off 24 hours before concrete casting.',
                    ],
                ],
                'key_takeaways_bn' => [
                    'প্রতিটি ছাদ ঢালাইয়ের কমপক্ষে ২৪ ঘণ্টা আগে স্ট্রাকচারাল ইঞ্জিনিয়ার দিয়ে রড চেক করান।',
                    'ইটের টুকরার বদলে সঠিক মাপের সিমেন্ট-বালির কভারিং ব্লক ব্যবহার করুন।',
                    'ঢালাইয়ে ভাইব্রেটর মেশিন ব্যবহার এবং পরবর্তী ১৪–২১ দিন নিয়মিত পানি দিয়ে কিউরিং নিশ্চিত করুন।',
                ],
                'key_takeaways_en' => [
                    'Book a certified structural engineer site audit 24 hours before every slab pour.',
                    'Replace broken brick chips with cast cement-mortar cover blocks of exact thickness.',
                    'Enforce mechanical concrete vibration and uninterrupted 14–21 day water ponding curing.',
                ],
            ],
            [
                'slug' => 'nrb-remote-home-building-guide-bangladesh',
                'category' => 'nrb',
                'category_label_bn' => 'প্রবাসী বাড়ি নির্মাণ',
                'category_label_en' => 'NRB Home Building',
                'title_bn' => 'প্রবাসীরা বিদেশে বসে কীভাবে দেশে নিরাপদ ও বাজেট-নিয়ন্ত্রিত স্বপ্নের বাড়ি নির্মাণ করবেন?',
                'title_en' => 'How NRBs Can Design & Build Their Dream Home in Bangladesh Without Cost Overruns',
                'excerpt_bn' => 'প্রবাসীদের কষ্টার্জিত অর্থে দেশের বাড়ি নির্মাণে নকশা পরিবর্তন, ভুল হিসাব ও তদারকির অভাব বড় সমস্যা। জেনে নিন ৬-ধাপের নিরাপদ রিমোট ইঞ্জিনিয়ারিং পদ্ধতি।',
                'excerpt_en' => 'Avoid mid-construction demolition, contractor guesswork, and budget leaks while living abroad. Follow our 6-stage remote engineering & live video supervision workflow.',
                'image' => '/images/projects/proj-residential-1.jpg',
                'read_time_bn' => '৫ মিনিট পড়া',
                'read_time_en' => '5 min read',
                'published_date' => '2026-12-08',
                'sections_bn' => [
                    [
                        'heading' => 'মিস্ত্রির মৌখিক কথায় কাজ শুরু না করে পূর্ণাঙ্গ ৩ডি ও BOQ আগে চূড়ান্ত করুন',
                        'body' => 'অনেক প্রবাসী দেশে ছুটিতে এসে তাড়াহুড়ো করে শুধু কলাম তুলে যান, পরে রুম বা ডিজাইন পছন্দ না হওয়ায় দেয়াল ভাঙতে হয়। কাজ শুরুর আগেই হোয়াটসঅ্যাপ ভিডিও মিটিংয়ে ২ডি প্ল্যান ও ৪কে ৩ডি ভিউ দেখে পরিবারের সবার মতামত নিয়ে নকশা লক করুন।',
                    ],
                    [
                        'heading' => 'ধাপভিত্তিক BOQ ও ইঞ্জিনিয়ারিং ভিডিও সুপারভিশন',
                        'body' => 'আমাদের BOQ শিটে ফাউন্ডেশন, গ্রেড বিম, প্রতিটি ছাদ ও ফিনিশিংয়ে ঠিক কত টন রড ও কত ব্যাগ সিমেন্ট লাগবে তা লেখা থাকে—ফলে বিদেশ থেকে আপনি নিজেই মালামালের হিসাব মেলাতে পারবেন। আর প্রতিটি ঢালাইয়ের দিন আমাদের ইঞ্জিনিয়ার সাইটে গিয়ে রড চেক করে আপনাকে লাইভ ভিডিও রিপোর্ট পাঠাবেন।',
                    ],
                ],
                'sections_en' => [
                    [
                        'heading' => 'Lock 3D Architecture & Itemized BOQ Before Breaking Ground',
                        'body' => 'Many expatriates rush foundation work during a short holiday without finalized drawings, resulting in expensive wall demolitions later. Through WhatsApp video consultations, we finalize your digital land survey, SPT soil report, 4K 3D renders, and family room zoning before a single pile is cast.',
                    ],
                    [
                        'heading' => 'Transparent Milestone BOQ & Live Video Site Audits',
                        'body' => 'With our phase-by-phase Bill of Quantities, you know the exact rebar tonnage and cement bag count required for each floor from abroad. Prior to every casting milestone, our Chowmuhani engineering team inspects the site and sends verified photo/video checklists directly to your WhatsApp.',
                    ],
                ],
                'key_takeaways_bn' => [
                    'বিদেশে থেকেই জমির ডিজিটাল সার্ভে ও সয়েল টেস্ট সম্পন্ন করান।',
                    'ধাপভিত্তিক BOQ অনুযায়ী মালামাল কিনলে ১৫%–২০% অপচয় রোধ হয়।',
                    'সরাসরি WhatsApp (+880 1835-172277)-এ ইঞ্জিঃ রেজাউল হকের সাথে প্রজেক্ট শিডিউল করুন।',
                ],
                'key_takeaways_en' => [
                    'Commission digital plot survey and SPT soil testing remotely before finalizing floor counts.',
                    'Track material purchases against an engineer-certified BOQ to prevent 15%–20% wastage.',
                    'Connect directly on WhatsApp (+880 1835-172277) for milestone video site inspections.',
                ],
            ],
        ];

        foreach ($articles as $idx => $art) {
            Article::query()->updateOrCreate(
                ['slug' => $art['slug']],
                array_merge($art, ['sort_order' => $idx + 1, 'is_active' => true])
            );
        }

        $testimonials = [
            [
                'client_name_bn' => 'আলহাজ্ব মোঃ নুরুল আমিন',
                'client_name_en' => 'Alhaj Md. Nurul Amin',
                'role_bn' => 'ব্যবসায়ী ও ভবন মালিক',
                'role_en' => 'Businessman & Property Owner',
                'location_bn' => 'চৌমুহনী, নোয়াখালী',
                'location_en' => 'Chowmuhani, Noakhali',
                'project_type_bn' => '৬-তলা আবাসিক ভবন ডিজাইন ও পৌর অনুমোদন',
                'project_type_en' => '6-Storey Apartment Design & Municipal Approval',
                'quote_bn' => 'ইঞ্জিঃ রেজাউল হক ভাই ও হোম আর্ট আর্কিটেক্টস্ টিম আমাদের জমির সয়েল টেস্ট থেকে শুরু করে ৩ডি ডিজাইন ও চৌমুহনী পৌরসভা প্ল্যান অনুমোদন অত্যন্ত আন্তরিকতা ও দক্ষতার সাথে সম্পন্ন করেছেন। ঢালাইয়ের আগে উনাদের সাইট সুপারভিশন আমাদের নিশ্চিন্ত রেখেছে।',
                'quote_en' => 'Engr. Rezaul Hoque and the Home Art Architects team handled everything from SPT soil testing to 3D facade design and Chowmuhani Paurashava approval seamlessly. Their pre-casting rebar checks gave our family complete peace of mind.',
                'rating' => 5,
                'is_nrb' => false,
            ],
            [
                'client_name_bn' => 'মোঃ সাইফুল ইসলাম (প্রবাসী)',
                'client_name_en' => 'Md. Saiful Islam (NRB - UAE)',
                'role_bn' => 'দুবাই প্রবাসী উদ্যোক্তা',
                'role_en' => 'Expatriate Entrepreneur (Dubai, UAE)',
                'location_bn' => 'সোনাইমুড়ী, নোয়াখালী',
                'location_en' => 'Sonaimuri, Noakhali',
                'project_type_bn' => 'লাক্সারি ডুপ্লেক্স ও অনলাইন সুপারভিশন',
                'project_type_en' => 'Luxury Family Duplex & Remote Supervision',
                'quote_bn' => 'বিদেশে থেকে দেশে বাড়ি করার সবচেয়ে বড় চিন্তা ছিল সঠিক ড্রয়িং ও মালামালের হিসাব। হোয়াটসঅ্যাপে ৩ডি ভিউ দেখে ডিজাইন ফাইনাল করেছি এবং উনাদের নিখুঁত BOQ এস্টিমেটের কারণে বাজেটের মধ্যেই স্বপ্নের ডুপ্লেক্সের কাজ এগিয়ে যাচ্ছে।',
                'quote_en' => 'Building a home in Noakhali while living in Dubai felt daunting until we partnered with Home Art Architects. Every 3D revision, BOQ sheet, and site rebar inspection video arrived right on WhatsApp.',
                'rating' => 5,
                'is_nrb' => true,
            ],
            [
                'client_name_bn' => 'মোঃ টিপু সুলতান',
                'client_name_en' => 'Md. Tipu Sultan',
                'role_bn' => 'বাণিজ্যিক প্রজেক্ট ইনভেস্টর',
                'role_en' => 'Commercial Project Investor',
                'location_bn' => 'মাইজদী / ফেনী জোন',
                'location_en' => 'Maijdee / Feni Zone',
                'project_type_bn' => 'বাণিজ্যিক ভবন স্ট্রাকচারাল ডিজাইন ও ব্যাংক এস্টিমেট',
                'project_type_en' => 'Commercial Structural Design & Bank Valuation',
                'quote_bn' => 'ব্যাংক লোনের এস্টিমেট এবং স্ট্রাকচারাল ড্রয়িং এত গোছানো ছিল যে ব্যাংক ভেরিফিকেশনে কোনো ঝামেলাই হয়নি। নোয়াখালী অঞ্চলে প্রফেশনাল ইঞ্জিনিয়ারিং পরামর্শের জন্য হোম আর্ট আর্কিটেক্টস্ নিঃসন্দেহে সেরা।',
                'quote_en' => 'Their structural detailing and bank-formatted valuation dossier passed commercial bank technical appraisal on the first submission. Easily the most dependable engineering consultancy in the region.',
                'rating' => 5,
                'is_nrb' => false,
            ],
        ];

        foreach ($testimonials as $idx => $tm) {
            Testimonial::query()->updateOrCreate(
                ['client_name_en' => $tm['client_name_en']],
                array_merge($tm, ['sort_order' => $idx + 1, 'is_active' => true])
            );
        }

        $faqs = [
            [
                'category' => 'general',
                'question_bn' => 'হোম আর্ট আর্কিটেক্টস্ কোথায় অবস্থিত এবং কোন কোন এলাকায় সেবা দেয়?',
                'question_en' => 'Where is Home Art Architects located and which areas do you serve?',
                'answer_bn' => 'আমাদের প্রধান কার্যালয় পৌর বিপনী বিতান (পশ্চিম পাশের সিঁড়ি দিয়ে ৩য় তলায়), ডি.বি রোড, চৌমুহনী, বেগমগঞ্জ, নোয়াখালীতে অবস্থিত। আমরা বৃহত্তর নোয়াখালী, ফেনী, লক্ষ্মীপুর, কুমিল্লা, চাঁদপুর ও চট্টগ্রামসহ সারাদেশে সেবা দিয়ে থাকি।',
                'answer_en' => 'Our head office is at Paura Bipani Bitan (3rd Floor, West Staircase), D.B. Road, Chowmuhani, Begumganj, Noakhali. Led by Engr. Rezaul Hoque (IDEB No: 57239), we serve Greater Noakhali, Feni, Lakshmipur, Cumilla, Chandpur, Chattogram, and nationwide.',
            ],
            [
                'category' => 'engineering',
                'question_bn' => 'বাড়ি নির্মাণের আগে সয়েল টেস্ট (মাটি পরীক্ষা) করা কেন জরুরি?',
                'question_en' => 'Why is Geotechnical Soil Testing mandatory before designing a multi-storey building?',
                'answer_bn' => 'সয়েল টেস্ট ছাড়া আন্দাজে ফাউন্ডেশন দিলে ভবন দেবে যাওয়া বা ফাটল ধরার ঝুঁকি থাকে অথবা অতিরিক্ত খরচে রড-সিমেন্ট অপচয় হয়। সয়েল টেস্ট করে BNBC কোড অনুযায়ী ডিজাইন করলে ভবন শতভাগ নিরাপদ হয় এবং ফাউন্ডেশন খরচ ১৫%–২৫% পর্যন্ত সাশ্রয় হতে পারে।',
                'answer_en' => 'Standard Penetration Test (SPT) soil testing prevents differential settlement cracks and avoids over-designing foundations—often saving 15%–25% in unnecessary piling or steel costs while ensuring 100% BNBC seismic safety.',
            ],
            [
                'category' => 'approval',
                'question_bn' => 'চৌমুহনী পৌরসভা, উপজেলা পরিষদ বা সিডিএ (CDA) প্ল্যান অনুমোদনে কী কী কাগজপত্র লাগে?',
                'question_en' => 'What documents are required for Paurashava, Upazila Parishad, or CDA building plan approval?',
                'answer_bn' => 'জমির দলিলের কপি, নামজারি খতিয়ান, হালনাগাদ খাজনার রশিদ, জাতীয় পরিচয়পত্র (NID), ডিজিটাল ল্যান্ড সার্ভে ম্যাপ এবং অনুমোদিত প্রকৌশলী স্বাক্ষরিত ড্রয়িং শিট প্রয়োজন হয়। আমরা ড্রয়িং প্রস্তুতি থেকে অনুমোদন প্রসেসিং পর্যন্ত সম্পূর্ণ সহায়তা করি।',
                'answer_en' => 'Required documents include land deed copy, mutated khatiyan, land tax receipt, NID, digital survey map, soil test report, and certified engineering blueprints. Home Art Architects prepares the complete submission dossier.',
            ],
            [
                'category' => 'cost',
                'question_bn' => 'প্রবাসীরা কি বিদেশে থেকে অনলাইনে বাড়ির ডিজাইন ও সুপারভিশন করাতে পারবেন?',
                'question_en' => 'Can Non-Resident Bangladeshis (NRBs) commission designs and site supervision remotely?',
                'answer_bn' => 'হ্যাঁ! হোয়াটসঅ্যাপ (+880 1835-172277) ও ভিডিও মিটিংয়ের মাধ্যমে আমরা জমির ডিজিটাল সার্ভে ও সয়েল টেস্ট থেকে শুরু করে ৩ডি ডিজাইন চূড়ান্তকরণ এবং সাইটে রড বাইন্ডিং/ঢালাই সুপারভিশনের লাইভ আপডেট প্রদান করি।',
                'answer_en' => 'Yes. Via WhatsApp (+880 1835-172277) and video consultations, our team visits your plot for survey & soil testing, shares iterative 3D renders, handles municipal approvals, and provides photo/video-verified on-site supervision reports.',
            ],
            [
                'category' => 'cost',
                'question_bn' => 'ডিজাইন ফি কীভাবে নির্ধারণ করা হয় এবং কয় কপি ড্রয়িং বুকলেট দেওয়া হয়?',
                'question_en' => 'How are architectural & structural design fees structured and what do we receive?',
                'answer_bn' => 'ভবনের মোট নির্মিতব্য বর্গফুট (Sq.Ft) এবং সেবার পরিধির (২ডি অনুমোদন শিট নাকি পূর্ণাঙ্গ আর্কিটেকচারাল + স্ট্রাকচারাল + ৩ডি + MEP + BOQ) উপর ভিত্তি করে অত্যন্ত সাশ্রয়ী প্যাকেজ নির্ধারণ করা হয়। চূড়ান্ত পর্যায়ে বাঁধাইকৃত প্রিন্টেড ড্রয়িং বুকলেট ও ডিজিটাল পিডিএফ প্রদান করা হয়।',
                'answer_en' => 'Design fees are transparently calculated per built-up Sq.Ft based on your selected tier (2D Approval Package vs. Complete Architectural + BNBC Structural + 4K 3D + MEP + BOQ Suite), delivered as bound A3 blueprint booklets plus digital PDFs.',
            ],
            [
                'category' => 'engineering',
                'question_bn' => 'পুরাতন ভবনের উপর নতুন তলা বাড়াতে চাইলে কি আপনারা পরীক্ষা করে পরামর্শ দেন?',
                'question_en' => 'Can you assess an existing building before adding extra floors or retrofitting?',
                'answer_bn' => 'জি! বিদ্যমান কলাম, বিম ও ফাউন্ডেশনের সক্ষমতা যাচাই (Structural Assessment) না করে কখনোই উপরে তলা বাড়ানো উচিত নয়। আমাদের প্রকৌশলী টিম সরেজমিন পরিদর্শন করে কলাম জ্যাকেটিং বা রেট্রোফিটিং প্রয়োজন কি না তার নিরাপদ সমাধান দেয়।',
                'answer_en' => 'Yes. Adding floors without verifying existing foundation and column load capacity is hazardous. Our structural team conducts on-site assessments and designs column jacketing or retrofitting upgrades when needed.',
            ],
        ];

        foreach ($faqs as $idx => $f) {
            Faq::query()->updateOrCreate(
                ['question_en' => $f['question_en']],
                array_merge($f, ['sort_order' => $idx + 1, 'is_active' => true])
            );
        }
    }
}

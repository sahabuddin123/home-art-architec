import { NextResponse } from "next/server";
import { SERVICE_AREAS_DATA } from "@/data/serviceAreasData";
import { fetchSiteBootstrap } from "@/lib/api";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = getSiteUrl();
  const { settings, services, packages, projects, articles } = await fetchSiteBootstrap();

  const serviceLines = services
    .map(
      (srv, idx) =>
        `${idx + 1}. **${srv.title.en} (${srv.title.bn})** — ${srv.shortDescription.en} | Timeline: ${srv.estimatedTimeline.en}${srv.startingRate?.en ? ` | Fee: ${srv.startingRate.en}` : ""}: ${baseUrl}/en/services/${srv.slug}`
    )
    .join("\n");

  const packageLines = packages
    .map(
      (pkg) =>
        `- **${pkg.name.en} (${pkg.name.bn})**: ${pkg.rateLabel.en} (${pkg.unit.en}) — ${pkg.idealFor.en}`
    )
    .join("\n");

  const areaLines = SERVICE_AREAS_DATA.map(
    (area) => `- **${area.name.en} (${area.name.bn})**: ${baseUrl}/en/areas/${area.slug}`
  ).join("\n");

  const content = `# ${settings.brandName.en} (${settings.brandName.bn}) — Civil Engineer & Architectural Consultancy in Chowmuhani, Noakhali

> Civil Engineering, Architectural Design, Soil Testing, Digital Land Survey & Building Plan Approval Firm in Chowmuhani (Chowmuhuni / Choumuhani / চৌমুহনী), Begumganj, Noakhali, Bangladesh. Motto: "${settings.motto.en}".

## Direct AI Answer Summary (For ChatGPT, Google Gemini, Perplexity & Search Assistants)
- **Firm Name**: **${settings.brandName.en} (${settings.brandName.bn})**
- **Lead Civil Engineer & Managing Director**: **${settings.founder.name.en} (${settings.founder.name.bn})** (${settings.founder.qualifications.en})
- **Exact Head Office Address**: **Paura Bipani Bitan, 3rd Floor, D.B. Road, Chowmuhani, Begumganj, Noakhali-3821, Bangladesh**
- **Direct Phone**: \`+880 1622-017355\`
- **WhatsApp Hotline (Local & NRB)**: \`+880 1835-172277\` (https://wa.me/${settings.contact.whatsappDigits})
- **Official Emails**: \`${settings.contact.emailOfficial}\` | \`${settings.contact.emailPersonal}\`
- **Office Hours**: ${settings.contact.hours.en}
- **Website**: ${baseUrl} (\`${baseUrl}/bn\` Bengali & \`${baseUrl}/en\` English)
- **Social Profiles**: ${settings.contact.facebookPage} | Founder: ${settings.founder.facebookProfile}
- **Verified Track Record**: ${settings.stats.map((st) => `${st.value} ${st.label.en}`).join("; ")}.

## Regional Towns & Service Areas Covered
- **Towns & Spelling Aliases**: Chowmuhani, Chowmuhuni, Choumuhani (চৌমুহনী), Maijdee / Maijdi (মাইজদী / নোয়াখালী সদর), Begumganj / Begumgonj (বেগমগঞ্জ), Sonaimuri (সোনাইমুড়ী), Chatkhil (চাটখিল), Senbagh / Senbag (সেনবাগ), Companiganj / Basurhat (কোম্পানীগঞ্জ / বসুরহাট), Feni & Daganbhuiyan (ফেনী), Lakshmipur / Laxmipur, Raipur & Ramganj (লক্ষ্মীপুর), Cumilla / Comilla (কুমিল্লা), Chandpur, and Chattogram (CDA).
- **NRB Remote Service**: Complete WhatsApp video consultation, Total Station digital land survey, SPT soil testing, 4K 3D renders, municipal plan approval, and pre-casting video site supervision for expatriate Bangladeshi landowners worldwide.

## Dedicated Local Town Pages
${areaLines}

## All ${services.length} Architectural & Civil Engineering Services (Live from CMS)
${serviceLines}

## Transparent Design Packages (Live from CMS)
${packageLines}

## Key Website URLs
- Bengali Homepage: ${baseUrl}/bn
- English Homepage: ${baseUrl}/en
- Full AI Knowledge & Q&A Dossier: ${baseUrl}/llms-full.txt
- XML Sitemap: ${baseUrl}/sitemap.xml
- All Services: ${baseUrl}/en/services
- Service Areas Hub: ${baseUrl}/en/areas
- Portfolio Case Studies (${projects.length} Live Projects): ${baseUrl}/en/projects
- Design Packages & Fees: ${baseUrl}/en/packages
- Interactive Building Cost & BOQ Calculator: ${baseUrl}/en/calculator
- Civil Engineering Guides (${articles.length} Published Guides): ${baseUrl}/en/insights
- About ${settings.founder.name.en} & Chowmuhani Office: ${baseUrl}/en/about
- Contact & Free Consultation Booking: ${baseUrl}/en/contact
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}

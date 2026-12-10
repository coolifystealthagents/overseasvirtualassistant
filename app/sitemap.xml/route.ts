import { fleetServices, researchPosts } from "../fleet-content";
import { blogPosts } from "../data";
import { alternatives } from "../alternatives/data";
const base = "https://overseasvirtualassistant.com";
export async function GET() {
  const pages = [
    "",
    "/services",
    "/about",
    "/blog",
    "/research",
    "/alternatives",
    "/contact-us",
    "/privacy",
    "/terms",
    "/cancellation-policy",
  ];
  const blogPages = Array.from(
    { length: Math.max(1, Math.ceil(blogPosts.length / 20)) },
    (_, i) => i + 1,
  )
    .filter((n) => n > 1)
    .map((n) => `/blog/page/${n}`);
  const urls = [...["/services/crm-management-virtual-assistant", "/services/customer-support-virtual-assistant", "/services/virtual-assistant-for-invoice-processing", "/services/data-entry-outsourcing-services", "/services/real-estate-listing-management-va", "/services/real-estate-lead-follow-up-va", "/services/real-estate-crm-management-assistant", "/services/real-estate-transaction-coordination-virtual-assistant", "/services/real-estate-social-media-virtual-assistant", "/services/real-estate-appointment-scheduling-assistant", "/services/healthcare-appointment-scheduling-virtual-assistant", "/services/healthcare-billing-follow-up-virtual-assistant", "/services/virtual-admin-assistant-for-patient-communications", "/services/hr-virtual-assistant", "/services/employee-records-management", "/services/recruitment-logistics-support", "/services/moderation-reporting-and-oversight", "/services/supply-chain-reporting", "/services/procurement-virtual-assistant", "/services/inventory-control-assistant", "/services/inbound-call-center-services", "/services/law-firm-intake-coordination-virtual-assistant", "/services/amazon-seller-support-virtual-assistant", "/services/virtual-assistant-ebay-lister", "/services/hubspot-operations-virtual-assistant", "/services/rfp-preparation-support", "/services/supplier-communication-management", "/services/lead-follow-up-virtual-assistant", "/services/virtual-assistant-cold-caller", "/services/virtual-assistant-for-invoice-reconciliation", "/services/virtual-assistant-for-social-media-analytics", "/services/outsourced-competitor-monitoring-desk", "/services/outsourced-payroll-data-entry"],
    ...pages,
    ...fleetServices.map((s) => `/services/${s.slug}`),
    ...blogPosts.map((p) => `/blog/${p.slug}`),
    ...blogPages,
    ...researchPosts.map((p) => `/research/${p.slug}`),
    ...alternatives.map((p) => `/alternatives/${p.slug}`),
  ];
  const uniqueUrls = [...new Set(urls)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${uniqueUrls.map((x) => `<url><loc>${base}${x}</loc></url>`).join("")}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
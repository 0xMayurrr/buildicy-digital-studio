import { createFileRoute } from "@tanstack/react-router";
import { VerticalFlowPage } from "../../components/VerticalFlowPage";
import { SITE_META } from "../../data/buildicy";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Growth Systems (ENTRO)",
  serviceType: "AI Business Growth & Enquiry Automation",
  url: "https://buildicy.com/verticals/ai-growth-systems",
  provider: { "@id": "https://buildicy.com/#organization", name: "Buildicy" },
  areaServed: [
    { "@type": "City", name: "Coimbatore" },
    { "@type": "State", name: "Tamil Nadu" },
    { "@type": "Country", name: "India" },
  ],
};

export const Route = createFileRoute("/verticals/ai-growth-systems")({
  head: () => ({
    meta: [
      { title: "AI Growth Systems (ENTRO) — Coimbatore & India | Buildicy" },
      {
        name: "description",
        content:
          "ENTRO by Buildicy — AI-powered business growth and enquiry automation for companies in Coimbatore, Tamil Nadu, and across India. Capture, qualify, and convert more leads.",
      },
      { property: "og:title", content: "AI Growth Systems (ENTRO) — Coimbatore & India | Buildicy" },
      {
        property: "og:description",
        content:
          "ENTRO by Buildicy: AI-powered business growth platform serving Coimbatore and Pan-India businesses.",
      },
      {
        property: "og:url",
        content: "https://buildicy.com/verticals/ai-growth-systems",
      },
      {
        property: "og:image",
        content: "https://buildicy.com/images/vertical-entro.webp",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "AI Growth Systems (ENTRO) — Coimbatore & India | Buildicy" },
      {
        name: "twitter:description",
        content:
          "ENTRO by Buildicy: AI-powered business growth platform serving Coimbatore and Pan-India businesses.",
      },
      {
        name: "twitter:image",
        content: "https://buildicy.com/images/vertical-entro.webp",
      },
      {
        name: "keywords",
        content:
          "ENTRO, AI Growth Systems India, AI automation Coimbatore, lead qualification AI Tamil Nadu, follow-up automation India, Buildicy AI",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://buildicy.com/verticals/ai-growth-systems",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(serviceSchema),
      },
    ],
  }),
  component: AiGrowthSystemsPage,
});

function AiGrowthSystemsPage() {
  return (
    <VerticalFlowPage
      verticalId="entro"
      indexLabel="01"
      eyebrow="OUR AI PRODUCT · ENTRO"
      titleLine1="AI Growth"
      titleLine2="Systems."
      subtitle="Grow and convert incoming enquiries."
      heroImage="/images/vertical-entro.webp"
      heroAlt="AI Growth Systems platform showcase"
      statementSegments={[
        { text: "Buildicy's own" },
        { text: "AI-powered business growth platform.", accent: true },
        { text: "It helps businesses manage incoming enquiries, qualify leads, automate follow-ups," },
        { text: "recover missed opportunities,", accent: true },
        { text: "and convert more enquiries into customers." },
      ]}
      listEyebrow="OUR PACKAGES"
      listItems={["Starter", "Growth", "Scale"]}
      listFootnote="THREE PACKAGES BUILT FOR EVERY STAGE OF ENQUIRY GROWTH"
      marqueeRows={[
        ["MANAGE ENQUIRIES", "QUALIFY LEADS", "AUTOMATE FOLLOW-UPS", "CONVERT MORE"],
        ["STARTER", "GROWTH", "SCALE", "ENTRO.BUILDICY.COM"],
        ["RECOVER MISSED LEADS", "FASTER RESPONSE", "SMART ROUTING", "AI GROWTH"],
      ]}
      primaryCtaLabel="Visit entro.buildicy.com"
      primaryCtaHref={SITE_META.entroUrl}
      primaryCtaExternal
      nextVerticalLabel="Custom Software"
      nextVerticalTo="/verticals/custom-software"
    />
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { VerticalFlowPage } from "../../components/VerticalFlowPage";
import { SITE_META } from "../../data/buildicy";

export const Route = createFileRoute("/verticals/ai-growth-systems")({
  head: () => ({
    meta: [
      { title: "AI Growth Systems (ENTRO) — Buildicy" },
      {
        name: "description",
        content:
          "Buildicy's own AI-powered business growth platform. Manage incoming enquiries, qualify leads, automate follow-ups, recover missed opportunities, and convert more enquiries into customers.",
      },
      { property: "og:title", content: "AI Growth Systems (ENTRO) — Buildicy" },
      {
        property: "og:description",
        content:
          "ENTRO by Buildicy: AI-powered business growth platform for enquiry capture, lead qualification, and automated follow-ups.",
      },
      {
        property: "og:url",
        content: "https://buildicy.com/verticals/ai-growth-systems",
      },
      {
        property: "og:image",
        content: "https://buildicy.com/images/vertical-entro.jpg",
      },
      { name: "twitter:title", content: "AI Growth Systems (ENTRO) — Buildicy" },
      {
        name: "twitter:description",
        content:
          "ENTRO by Buildicy: AI-powered business growth platform for enquiry capture, lead qualification, and automated follow-ups.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://buildicy.com/verticals/ai-growth-systems",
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
      heroImage="/images/vertical-entro.jpg"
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

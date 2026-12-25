import { createFileRoute } from "@tanstack/react-router";
import { VerticalFlowPage } from "../../components/VerticalFlowPage";
import { SITE_META } from "../../data/buildicy";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Dedicated Development Teams",
  serviceType: "Extended Software Engineering Teams",
  url: "https://buildicy.com/verticals/dedicated-teams",
  provider: { "@id": "https://buildicy.com/#organization", name: "Buildicy" },
  areaServed: [
    { "@type": "City", name: "Coimbatore" },
    { "@type": "State", name: "Tamil Nadu" },
    { "@type": "Country", name: "India" },
  ],
};

export const Route = createFileRoute("/verticals/dedicated-teams")({
  head: () => ({
    meta: [
      { title: "Dedicated Development Teams in India | Coimbatore — Buildicy" },
      {
        name: "description",
        content:
          "Hire dedicated full-stack, backend, frontend, and mobile development teams from Coimbatore, Tamil Nadu working as an extended engineering team for organizations across India.",
      },
      {
        property: "og:title",
        content: "Dedicated Development Teams in India | Coimbatore — Buildicy",
      },
      {
        property: "og:description",
        content:
          "Dedicated full-stack, backend, frontend, and mobile developers from Coimbatore serving startups and enterprises Pan-India.",
      },
      {
        property: "og:url",
        content: "https://buildicy.com/verticals/dedicated-teams",
      },
      {
        property: "og:image",
        content: "https://buildicy.com/images/vertical-organization.webp",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Dedicated Development Teams in India | Coimbatore — Buildicy",
      },
      {
        name: "twitter:description",
        content:
          "Dedicated full-stack, backend, frontend, and mobile developers from Coimbatore serving startups and enterprises Pan-India.",
      },
      {
        name: "twitter:image",
        content: "https://buildicy.com/images/vertical-organization.webp",
      },
      {
        name: "keywords",
        content:
          "dedicated development teams India, hire developers Coimbatore, extended engineering team Tamil Nadu, full-stack team India, Buildicy",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://buildicy.com/verticals/dedicated-teams",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(serviceSchema),
      },
    ],
  }),
  component: DedicatedTeamsPage,
});

function DedicatedTeamsPage() {
  return (
    <VerticalFlowPage
      verticalId="organization"
      indexLabel="04"
      eyebrow="YOUR EXTENDED TECHNOLOGY TEAM"
      titleLine1="Dedicated"
      titleLine2="Teams."
      subtitle="Get a development team to build your idea."
      heroImage="/images/vertical-organization.webp"
      heroAlt="Dedicated development team collaboration"
      statementSegments={[
        { text: "Organizations and founders may have a" },
        { text: "product vision", accent: true },
        { text: "without their own engineering team. Buildicy provides a" },
        { text: "dedicated development team", accent: true },
        { text: "that works as an extension of your organization to plan, build, and deliver." },
      ]}
      listEyebrow="WHAT WE PROVIDE"
      listItems={[
        "Dedicated Developers",
        "Full-Stack Teams",
        "Backend & Frontend",
        "Mobile Engineering",
        "Idea to Execution",
        "Ongoing Support",
      ]}
      listFootnote="YOUR EXTENDED ENGINEERING POD FROM DAY ONE"
      marqueeRows={[
        ["DEDICATED DEVELOPERS", "FULL-STACK TEAMS", "BACKEND & FRONTEND", "MOBILE APPS"],
        ["IDEA TO EXECUTION", "TECHNICAL SUPPORT", "EXTENDED TEAM", "BUILDICY"],
        ["SHIP FASTER", "SCALABLE CODE", "PRODUCT DELIVERY", "LONG-TERM PARTNER"],
      ]}
      primaryCtaLabel="Visit org.buildicy.com"
      primaryCtaHref={SITE_META.orgUrl}
      primaryCtaExternal
      nextVerticalLabel="AI Growth Systems"
      nextVerticalTo="/verticals/ai-growth-systems"
    />
  );
}

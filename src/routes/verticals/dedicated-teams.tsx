import { createFileRoute } from "@tanstack/react-router";
import { VerticalFlowPage } from "../../components/VerticalFlowPage";
import { SITE_META } from "../../data/buildicy";

export const Route = createFileRoute("/verticals/dedicated-teams")({
  head: () => ({
    meta: [
      { title: "Dedicated Development Teams — Buildicy" },
      {
        name: "description",
        content:
          "Your extended technology team. Buildicy provides dedicated developers, full-stack teams, backend/frontend engineering, mobile development, and ongoing technical support.",
      },
      {
        property: "og:title",
        content: "Dedicated Development Teams — Buildicy",
      },
      {
        property: "og:description",
        content:
          "Dedicated full-stack, backend, frontend, and mobile development teams working as an extension of your organization.",
      },
      {
        property: "og:url",
        content: "https://buildicy.com/verticals/dedicated-teams",
      },
      {
        property: "og:image",
        content: "https://buildicy.com/images/vertical-organization.jpg",
      },
      {
        name: "twitter:title",
        content: "Dedicated Development Teams — Buildicy",
      },
      {
        name: "twitter:description",
        content:
          "Dedicated full-stack, backend, frontend, and mobile development teams working as an extension of your organization.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://buildicy.com/verticals/dedicated-teams",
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
      heroImage="/images/vertical-organization.jpg"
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

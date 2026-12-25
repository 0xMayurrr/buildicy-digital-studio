import { createFileRoute } from "@tanstack/react-router";
import { VerticalFlowPage } from "../../components/VerticalFlowPage";
import { SITE_META } from "../../data/buildicy";

export const Route = createFileRoute("/verticals/custom-software")({
  head: () => ({
    meta: [
      { title: "Custom Software Development (BuildTech) — Buildicy" },
      {
        name: "description",
        content:
          "We design, develop, and deliver custom software tailored to a business's requirements: ERP, CRM, custom web applications, mobile apps, and business management systems.",
      },
      {
        property: "og:title",
        content: "Custom Software Development (BuildTech) — Buildicy",
      },
      {
        property: "og:description",
        content:
          "Custom ERP, CRM, web applications, mobile apps, and business management systems engineered by Buildicy.",
      },
      {
        property: "og:url",
        content: "https://buildicy.com/verticals/custom-software",
      },
      {
        property: "og:image",
        content: "https://buildicy.com/images/vertical-buildtech.jpg",
      },
      {
        name: "twitter:title",
        content: "Custom Software Development (BuildTech) — Buildicy",
      },
      {
        name: "twitter:description",
        content:
          "Custom ERP, CRM, web applications, mobile apps, and business management systems engineered by Buildicy.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://buildicy.com/verticals/custom-software",
      },
    ],
  }),
  component: CustomSoftwarePage,
});

function CustomSoftwarePage() {
  return (
    <VerticalFlowPage
      verticalId="buildtech"
      indexLabel="02"
      eyebrow="WE BUILD DIGITAL PRODUCTS · BUILDTECH"
      titleLine1="Custom"
      titleLine2="Software."
      subtitle="Build software tailored to your business."
      heroImage="/images/vertical-buildtech.jpg"
      heroAlt="Custom software and digital product engineering showcase"
      statementSegments={[
        { text: "We design, develop, and deliver" },
        { text: "custom software", accent: true },
        { text: "tailored to a business's exact requirements — from" },
        { text: "ERP and CRM platforms", accent: true },
        { text: "to web, mobile, and business management systems." },
      ]}
      listEyebrow="OUR SERVICES"
      listItems={[
        "ERP Development",
        "CRM Development",
        "Custom Web Apps",
        "Mobile App Development",
        "Business Management",
        "Custom Solutions",
      ]}
      listFootnote="ENGINEERED AROUND YOUR EXACT OPERATIONS"
      marqueeRows={[
        ["ERP DEVELOPMENT", "CRM DEVELOPMENT", "CUSTOM WEB APPS", "MOBILE APPS"],
        ["BUSINESS MANAGEMENT", "TAILORED SYSTEMS", "PORTFOLIO.BUILDICY.COM", "BUILT TO MOVE"],
        ["SCALABLE BACKENDS", "CLEAN INTERFACES", "BUILDTECH", "DIGITAL PRODUCTS"],
      ]}
      primaryCtaLabel="Visit portfolio.buildicy.com"
      primaryCtaHref={SITE_META.portfolioUrl}
      primaryCtaExternal
      nextVerticalLabel="EduTech"
      nextVerticalTo="/verticals/edutech"
    />
  );
}

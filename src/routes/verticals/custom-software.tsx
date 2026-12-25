import { createFileRoute } from "@tanstack/react-router";
import { VerticalFlowPage } from "../../components/VerticalFlowPage";
import { SITE_META } from "../../data/buildicy";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Custom Software Development (BuildTech)",
  serviceType: "Custom Software, ERP, CRM, Web & Mobile App Development",
  url: "https://buildicy.com/verticals/custom-software",
  provider: { "@id": "https://buildicy.com/#organization", name: "Buildicy" },
  areaServed: [
    { "@type": "City", name: "Coimbatore" },
    { "@type": "State", name: "Tamil Nadu" },
    { "@type": "Country", name: "India" },
  ],
};

export const Route = createFileRoute("/verticals/custom-software")({
  head: () => ({
    meta: [
      { title: "Custom Software Development in Coimbatore & India | Buildicy" },
      {
        name: "description",
        content:
          "BuildTech by Buildicy designs and delivers custom ERP, CRM, web applications, mobile apps, and business management systems from Coimbatore for clients across India.",
      },
      {
        property: "og:title",
        content: "Custom Software Development in Coimbatore & India | Buildicy",
      },
      {
        property: "og:description",
        content:
          "Custom ERP, CRM, web applications, and mobile apps engineered in Coimbatore for Pan-India businesses.",
      },
      {
        property: "og:url",
        content: "https://buildicy.com/verticals/custom-software",
      },
      {
        property: "og:image",
        content: "https://buildicy.com/images/vertical-buildtech.webp",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Custom Software Development in Coimbatore & India | Buildicy",
      },
      {
        name: "twitter:description",
        content:
          "Custom ERP, CRM, web applications, and mobile apps engineered in Coimbatore for Pan-India businesses.",
      },
      {
        name: "twitter:image",
        content: "https://buildicy.com/images/vertical-buildtech.webp",
      },
      {
        name: "keywords",
        content:
          "custom software development Coimbatore, software company Coimbatore, ERP development India, CRM development Tamil Nadu, web app development India, BuildTech",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://buildicy.com/verticals/custom-software",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(serviceSchema),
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
      heroImage="/images/vertical-buildtech.webp"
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

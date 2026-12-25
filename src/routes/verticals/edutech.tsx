import { createFileRoute } from "@tanstack/react-router";
import { VerticalFlowPage } from "../../components/VerticalFlowPage";
import { SITE_META } from "../../data/buildicy";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Buildicy EduTech",
  serviceType: "AI, Coding & Technology Education Programs",
  url: "https://buildicy.com/verticals/edutech",
  provider: { "@id": "https://buildicy.com/#organization", name: "Buildicy" },
  areaServed: [
    { "@type": "City", name: "Coimbatore" },
    { "@type": "State", name: "Tamil Nadu" },
    { "@type": "Country", name: "India" },
  ],
};

export const Route = createFileRoute("/verticals/edutech")({
  head: () => ({
    meta: [
      { title: "EduTech — AI & Coding Programs | Coimbatore & India — Buildicy" },
      {
        name: "description",
        content:
          "Practical AI and coding education for college students and Grades 8–12 across India — proven in Coimbatore with 600+ students trained at Kumaraguru Institution.",
      },
      {
        property: "og:title",
        content: "EduTech — AI & Coding Programs | Coimbatore & India — Buildicy",
      },
      {
        property: "og:description",
        content:
          "Practical AI and coding programs from Coimbatore for schools and colleges across India (600+ trained at Kumaraguru Institution).",
      },
      { property: "og:url", content: "https://buildicy.com/verticals/edutech" },
      {
        property: "og:image",
        content: "https://buildicy.com/images/vertical-edutech.webp",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "EduTech — AI & Coding Programs | Coimbatore & India — Buildicy",
      },
      {
        name: "twitter:description",
        content:
          "Practical AI and coding programs from Coimbatore for schools and colleges across India (600+ trained at Kumaraguru Institution).",
      },
      {
        name: "twitter:image",
        content: "https://buildicy.com/images/vertical-edutech.webp",
      },
      {
        name: "keywords",
        content:
          "Buildicy EduTech, AI training Coimbatore, coding classes Grades 8-12 India, Kumaraguru AI workshop, college AI programs Tamil Nadu, tech education India",
      },
    ],
    links: [{ rel: "canonical", href: "https://buildicy.com/verticals/edutech" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(serviceSchema),
      },
    ],
  }),
  component: EduTechPage,
});

function EduTechPage() {
  return (
    <VerticalFlowPage
      verticalId="edutech"
      indexLabel="03"
      eyebrow="EDUCATION & TECHNOLOGY LEARNING"
      titleLine1="Buildicy"
      titleLine2="EduTech."
      subtitle="Learn AI, coding, and emerging technology."
      heroImage="/images/vertical-edutech.webp"
      heroAlt="Buildicy EduTech students and creators learning technology"
      statementSegments={[
        { text: "We bring" },
        { text: "practical technology education", accent: true },
        { text: "to students through structured programs, workshops, and online classes — proven through our" },
        { text: "collaboration with Kumaraguru College.", accent: true },
      ]}
      listEyebrow="OUR INITIATIVES"
      listItems={[
        "AI College Programs",
        "Kumaraguru Collaboration",
        "Grades 8–12 Coding",
        "Emerging Tech Education",
        "Student Skill Programs",
      ]}
      listFootnote="600+ STUDENTS TRAINED · INSTITUTIONAL & SCHOOL PROGRAMS"
      marqueeRows={[
        ["KUMARAGURU COLLEGE", "600+ STUDENTS", "AI PROGRAMS", "GRADES 8–12 CODING"],
        ["PRACTICAL AI", "WORKSHOPS", "ONLINE CLASSES", "STUDENT SKILLS"],
        ["AI SKILL HUB", "BUILDICY EDUTECH", "HANDS-ON LEARNING", "FUTURE READY"],
      ]}
      primaryCtaLabel="Visit edtech.buildicy.com"
      primaryCtaHref={SITE_META.edtechUrl}
      primaryCtaExternal
      nextVerticalLabel="Dedicated Development Teams"
      nextVerticalTo="/verticals/dedicated-teams"
    />
  );
}

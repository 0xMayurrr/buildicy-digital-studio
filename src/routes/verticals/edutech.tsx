import { createFileRoute } from "@tanstack/react-router";
import { VerticalFlowPage } from "../../components/VerticalFlowPage";
import { SITE_META } from "../../data/buildicy";

export const Route = createFileRoute("/verticals/edutech")({
  head: () => ({
    meta: [
      { title: "EduTech — AI, Coding & Technology Learning | Buildicy" },
      {
        name: "description",
        content:
          "We bring practical technology education to students through structured programs, workshops, and online classes—including collaboration with Kumaraguru College and grades 8–12 coding.",
      },
      {
        property: "og:title",
        content: "EduTech — AI, Coding & Technology Learning | Buildicy",
      },
      {
        property: "og:description",
        content:
          "Practical AI and coding programs for college and school students (Grades 8–12), including 600+ students trained at Kumaraguru Institution.",
      },
      { property: "og:url", content: "https://buildicy.com/verticals/edutech" },
      {
        property: "og:image",
        content: "https://buildicy.com/images/vertical-edutech.jpg",
      },
      {
        name: "twitter:title",
        content: "EduTech — AI, Coding & Technology Learning | Buildicy",
      },
      {
        name: "twitter:description",
        content:
          "Practical AI and coding programs for college and school students (Grades 8–12), including 600+ students trained at Kumaraguru Institution.",
      },
    ],
    links: [{ rel: "canonical", href: "https://buildicy.com/verticals/edutech" }],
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
      heroImage="/images/vertical-edutech.jpg"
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

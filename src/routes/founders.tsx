import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { moveMagnet, resetMagnet } from "../lib/motion";

export const Route = createFileRoute("/founders")({
  head: () => ({
    meta: [
      { title: "The Founders — Buildicy Story & Vision | Coimbatore, India" },
      {
        name: "description",
        content:
          "The story behind Buildicy in Coimbatore, Tamil Nadu — why we started in February 2026, how we connect AI, engineering, and education, and how we serve businesses across India.",
      },
      { property: "og:title", content: "The Founders — Buildicy Story & Vision | Coimbatore, India" },
      {
        property: "og:description",
        content:
          "Two friends. One shared vision from Coimbatore, Tamil Nadu — building AI, software engineering, and EduTech for India.",
      },
      { property: "og:url", content: "https://buildicy.com/founders" },
      { property: "og:image", content: "https://buildicy.com/images/founders.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "The Founders — Buildicy Story & Vision | Coimbatore, India" },
      {
        name: "twitter:description",
        content:
          "Two friends. One shared vision from Coimbatore, Tamil Nadu — building AI, software engineering, and EduTech for India.",
      },
      { name: "twitter:image", content: "https://buildicy.com/images/founders.webp" },
      {
        name: "keywords",
        content:
          "Buildicy founders, Coimbatore tech startup, AI startup Tamil Nadu, software founders India, technology ecosystem India",
      },
    ],
    links: [{ rel: "canonical", href: "https://buildicy.com/founders" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://buildicy.com/" },
            { "@type": "ListItem", position: 2, name: "Founders", item: "https://buildicy.com/founders" },
          ],
        }),
      },
    ],
  }),
  component: FoundersPage,
});

const STORY_SEGMENTS: Array<{ text: string; accent?: boolean }> = [
  { text: "Buildicy began with" },
  { text: "two friends,", accent: true },
  {
    text: "a shared curiosity for technology, and a vision that grew beyond individual ambitions. From our school days to different academic journeys, we explored software engineering, emerging technologies, innovation, and entrepreneurship — until our paths led to",
  },
  { text: "the same destination.", accent: true },
];

const STORY_WORDS = STORY_SEGMENTS.flatMap((seg) =>
  seg.text.split(" ").map((word) => ({
    word,
    accent: Boolean(seg.accent),
  })),
);

const CHAPTERS = [
  {
    index: "01",
    label: "THE JOURNEY",
    title: "From school days to one shared destination.",
    body: "From our school days to different academic journeys, we explored software engineering, emerging technologies, innovation, and entrepreneurship, each gaining experiences that shaped the way we think and build. Over time, we realised that our interests and ambitions were leading us towards the same destination.",
  },
  {
    index: "02",
    label: "FEBRUARY 2026",
    title: "More than a company — an ecosystem.",
    body: "We wanted to create something of our own — not just a company, but an ecosystem where AI, software engineering, dedicated development teams, and technology education could come together. In February 2026, we brought that vision to life and Buildicy was born.",
  },
  {
    index: "03",
    label: "WHAT WE'RE BUILDING",
    title: "Curiosity, experimentation, and meaningful impact.",
    body: "What started as a shared idea became a growing technology ecosystem driven by curiosity, experimentation, and the ambition to build meaningful things. Today, we're working towards creating products, empowering businesses, collaborating with organisations, and helping the next generation discover the possibilities of technology.",
  },
  {
    index: "04",
    label: "THE DIRECTION",
    title: "Still at the beginning, with a clear direction.",
    body: "We're still at the beginning of our journey, but our direction is clear: to keep building, keep learning, and create something that goes beyond ourselves.",
  },
];

function FoundersPage() {
  const [litWords, setLitWords] = useState(0);
  const statementRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frameId = 0;

    const update = () => {
      frameId = 0;
      const el = statementRef.current;
      if (!el) return;
      if (reduced) {
        setLitWords(STORY_WORDS.length);
        return;
      }
      const bounds = el.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = window.innerHeight * 0.25;
      const progress = Math.max(
        0,
        Math.min(
          1,
          (start - bounds.top) /
            Math.max(1, start - end + bounds.height * 0.35),
        ),
      );
      const next = Math.round(progress * STORY_WORDS.length);
      setLitWords((prev) => (prev === next ? prev : next));
    };

    const schedule = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <main className="site-shell">
      <SiteHeader />

      {/* 1. MINIMALIST OPENING + CINEMA FRAME */}
      <section className="founders-opening page-gutter" aria-labelledby="founders-title">
        <div className="founders-opening__header">
          <span className="eyebrow eyebrow--accent">THE FOUNDERS · BUILDICY</span>
          <h1 className="founders-opening__title" id="founders-title">
            Two builders.
            <br />
            <span>One direction.</span>
          </h1>
          <a className="scroll-cue founders-scroll-cue" href="#founder-story">
            <span>Read our story</span>
            <span className="circle-icon" aria-hidden="true">
              <ArrowDown />
            </span>
          </a>
        </div>

        <figure className="founders-cinema-frame">
          <img
            src="/images/founders.webp"
            alt="The Founders of Buildicy"
            fetchPriority="high"
            decoding="async"
          />
          <span className="founders-cinema-frame__fade" aria-hidden="true" />
        </figure>
      </section>

      {/* 2. SCROLL-SCRUBBED STORY STATEMENT */}
      <section
        className="intro-section page-gutter"
        id="founder-story"
        ref={statementRef}
        aria-label="Founder story statement"
      >
        <p className="eyebrow eyebrow--accent">WHY WE STARTED</p>
        <p className="intro-copy">
          {STORY_WORDS.map((item, idx) => (
            <span
              key={`${item.word}-${idx}`}
              className={`intro-word${item.accent ? " is-accent" : ""}${
                idx < litWords ? " is-lit" : ""
              }`}
            >
              {item.word}
              {idx < STORY_WORDS.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </p>
      </section>

      {/* 3. MINIMALIST CHAPTERS */}
      <section className="founders-chapters page-gutter" aria-label="Our story chapters">
        {CHAPTERS.map((chapter) => (
          <article className="founders-chapter" key={chapter.index}>
            <div className="founders-chapter__meta">
              <span className="founders-chapter__num">{chapter.index}</span>
              <span className="eyebrow eyebrow--accent">{chapter.label}</span>
            </div>
            <div className="founders-chapter__content">
              <h2>{chapter.title}</h2>
              <p>{chapter.body}</p>
            </div>
          </article>
        ))}
      </section>

      {/* 4. QUIET CLOSING CTA */}
      <section className="founders-closing page-gutter" aria-label="Connect with Buildicy">
        <p className="founders-closing__quote">
          Two friends. One shared vision.
          <br />A future we&apos;re building together.
        </p>
        <Link
          to="/contact"
          className="pill-link pill-link--primary"
          onPointerMove={moveMagnet}
          onPointerLeave={resetMagnet}
        >
          Start a conversation <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>

      <SiteFooter />
    </main>
  );
}

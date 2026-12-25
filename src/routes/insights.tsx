import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { INSIGHTS_ARTICLES, type InsightArticle } from "../data/buildicy";

const CATEGORIES = ["All", "Announcements", "Products", "Education", "Engineering"] as const;

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "Insights & Updates — Buildicy | AI, Software & EduTech India" },
      {
        name: "description",
        content:
          "Announcements, ENTRO updates, institutional education initiatives in Coimbatore, and engineering insights for startups and businesses across India.",
      },
      { property: "og:title", content: "Insights & Updates — Buildicy | AI, Software & EduTech India" },
      {
        property: "og:description",
        content:
          "Company announcements, ENTRO updates, and AI engineering insights from Coimbatore for Pan-India teams.",
      },
      { property: "og:url", content: "https://buildicy.com/insights" },
      { property: "og:image", content: "https://buildicy.com/images/vertical-entro.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Insights & Updates — Buildicy | AI, Software & EduTech India" },
      {
        name: "twitter:description",
        content:
          "Company announcements, ENTRO updates, and AI engineering insights from Coimbatore for Pan-India teams.",
      },
      { name: "twitter:image", content: "https://buildicy.com/images/vertical-entro.webp" },
      {
        name: "keywords",
        content:
          "Buildicy insights, AI growth India, ENTRO updates, Coimbatore tech blog, EduTech Tamil Nadu, software engineering India",
      },
    ],
    links: [{ rel: "canonical", href: "https://buildicy.com/insights" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://buildicy.com/" },
            { "@type": "ListItem", position: 2, name: "Insights", item: "https://buildicy.com/insights" },
          ],
        }),
      },
    ],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(
    null,
  );

  const filteredArticles =
    selectedCategory === "All"
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.category === selectedCategory);

  useEffect(() => {
    if (!activeArticle) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeArticle]);

  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="subpage-hero">
        <span className="hero-glow-orb" aria-hidden="true" />
        <h1 className="subpage-hero__title">
          Insights &amp;
          <br />
          <span>company updates.</span>
        </h1>
        <p className="subpage-hero__lead">
          Announcements, product architecture notes, institutional milestones,
          and engineering perspectives from across Buildicy.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter insights by category">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`pill-link${active ? " pill-link--primary" : ""}`}
                style={{ minHeight: "38px", padding: "0 16px" }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <section className="corporate-band page-gutter">
        <div className="corporate-grid-2">
          {filteredArticles.map((article) => (
            <article key={article.slug} className="editorial-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="eyebrow eyebrow--accent">
                    {article.category}
                  </span>
                  <span className="eyebrow">
                    {article.date} · {article.readTime}
                  </span>
                </div>
                <h2 className="font-display text-4xl uppercase leading-tight mb-3">
                  {article.title}
                </h2>
                <p className="text-xs leading-relaxed text-muted-foreground mb-6">
                  {article.excerpt}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  className="pill-link"
                  onClick={() => setActiveArticle(article)}
                >
                  Read article <ArrowUpRight aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />

      {activeArticle && (
        <div className="project-overlay">
          <button
            className="project-overlay__backdrop"
            type="button"
            aria-label="Close article"
            onClick={() => setActiveArticle(null)}
          />
          <div
            className="project-dialog"
            style={{ gridTemplateColumns: "1fr", maxWidth: "740px" }}
            role="dialog"
            aria-modal="true"
            aria-label={activeArticle.title}
          >
            <button
              className="dialog-close"
              type="button"
              aria-label="Close article"
              onClick={() => setActiveArticle(null)}
            >
              <X aria-hidden="true" />
            </button>
            <div className="project-dialog__body">
              <p className="eyebrow eyebrow--accent">
                {activeArticle.category} · {activeArticle.date} ·{" "}
                {activeArticle.readTime}
              </p>
              <h2 style={{ fontSize: "clamp(40px, 5vw, 64px)" }}>
                {activeArticle.title}
              </h2>
              <div className="flex flex-col gap-4 mt-2">
                {activeArticle.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

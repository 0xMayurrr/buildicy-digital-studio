import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { SITE_META, VERIFIED_MILESTONES } from "../data/buildicy";
import { moveMagnet, resetMagnet } from "../lib/motion";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Our Work & Achievements — Buildicy | Coimbatore & Pan-India" },
      {
        name: "description",
        content:
          "Verified milestones from Coimbatore and across India — including AI training for 600+ students at Kumaraguru Institution, ENTRO, and custom software delivery.",
      },
      { property: "og:title", content: "Our Work & Achievements — Buildicy | Coimbatore & Pan-India" },
      {
        property: "og:description",
        content:
          "Verified product developments and 600+ students trained at Kumaraguru Institution, Coimbatore — serving clients Pan-India.",
      },
      { property: "og:url", content: "https://buildicy.com/work" },
      { property: "og:image", content: "https://buildicy.com/images/vertical-buildtech.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Our Work & Achievements — Buildicy | Coimbatore & Pan-India" },
      {
        name: "twitter:description",
        content:
          "Verified product developments and 600+ students trained at Kumaraguru Institution, Coimbatore — serving clients Pan-India.",
      },
      { name: "twitter:image", content: "https://buildicy.com/images/vertical-buildtech.webp" },
      {
        name: "keywords",
        content:
          "Buildicy work, Coimbatore software portfolio, Kumaraguru Institution AI training, software milestones India, ENTRO",
      },
    ],
    links: [{ rel: "canonical", href: "https://buildicy.com/work" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://buildicy.com/" },
            { "@type": "ListItem", position: 2, name: "Work", item: "https://buildicy.com/work" },
          ],
        }),
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="subpage-hero">
        <span className="hero-glow-orb" aria-hidden="true" />
        <h1 className="subpage-hero__title">
          Evidence of
          <br />
          <span>what we ship.</span>
        </h1>
        <p className="subpage-hero__lead">
          Selected product developments, institutional initiatives, and
          verified milestones across Buildicy—alongside our dedicated project
          portfolio at portfolio.buildicy.com.
        </p>
      </section>

      <section className="corporate-band page-gutter">
        <div className="corporate-grid-3 mb-12">
          {VERIFIED_MILESTONES.map((item) => (
            <article key={item.id} className="editorial-card flex flex-col justify-between">
              <div>
                <p className="eyebrow eyebrow--accent mb-3">{item.category}</p>
                <div className="font-display text-6xl text-foreground leading-none mb-4">
                  {item.metric}
                </div>
                <h2 className="text-base font-semibold mb-3">{item.title}</h2>
                <p className="text-xs leading-relaxed text-muted-foreground mb-5">
                  {item.summary}
                </p>
              </div>
              <p className="text-[11px] text-purple-300/90 border-t border-border pt-4">
                {item.verifiedContext}
              </p>
            </article>
          ))}
        </div>

        <div className="editorial-card corporate-grid-2 items-center">
          <div>
            <p className="eyebrow eyebrow--accent mb-3">
              DEDICATED PROJECT SHOWCASE
            </p>
            <h2 className="font-display text-5xl uppercase leading-none mb-4">
              Explore portfolio.buildicy.com
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground mb-6">
              While buildicy.com serves as our corporate identity, our portfolio
              website remains the home for detailed project breakdowns, client
              deliverables, custom software case studies, and digital marketing
              work.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_META.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-link pill-link--primary"
                onPointerMove={moveMagnet}
                onPointerLeave={resetMagnet}
              >
                Open portfolio.buildicy.com <ArrowUpRight aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className="pill-link"
                onPointerMove={moveMagnet}
                onPointerLeave={resetMagnet}
              >
                Start a conversation <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border-t border-border pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <p className="eyebrow mb-3">WHAT LIVES ON PORTFOLIO.BUILDICY.COM</p>
            <ul className="project-dialog__points mb-0">
              <li>Detailed custom software and web platform case studies</li>
              <li>Client project showcases and technical deliverables</li>
              <li>Digital growth and campaign execution examples</li>
              <li>Visual breakdowns of shipped digital experiences</li>
            </ul>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

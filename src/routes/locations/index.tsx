import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { LOCATION_HUBS } from "../../data/locations";
import { moveMagnet, resetMagnet } from "../../lib/motion";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://buildicy.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Locations",
      item: "https://buildicy.com/locations",
    },
  ],
};

export const Route = createFileRoute("/locations/")({
  head: () => ({
    meta: [
      { title: "Locations — Coimbatore HQ & Pan-India Services | Buildicy" },
      {
        name: "description",
        content:
          "Buildicy is headquartered in Coimbatore, Tamil Nadu and serves businesses, startups, and educational institutions across India — Chennai, Bengaluru, Hyderabad, Mumbai, Pune, Delhi NCR, and Kochi.",
      },
      {
        property: "og:title",
        content: "Locations — Coimbatore HQ & Pan-India Services | Buildicy",
      },
      {
        property: "og:description",
        content:
          "Based in Coimbatore, Tamil Nadu — delivering AI Growth Systems (ENTRO), custom software, dedicated engineering teams, and EduTech across India.",
      },
      { property: "og:url", content: "https://buildicy.com/locations" },
      { property: "og:image", content: "https://buildicy.com/images/vertical-entro.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Locations — Coimbatore HQ & Pan-India Services | Buildicy",
      },
      {
        name: "twitter:description",
        content:
          "Based in Coimbatore, Tamil Nadu — delivering AI, custom software, dedicated teams, and EduTech Pan-India.",
      },
      { name: "twitter:image", content: "https://buildicy.com/images/vertical-entro.webp" },
      {
        name: "keywords",
        content:
          "Buildicy locations, AI company Coimbatore, software company Tamil Nadu, Pan-India software development, Chennai, Bengaluru, Hyderabad, Mumbai, Pune, Delhi NCR, Kochi",
      },
    ],
    links: [{ rel: "canonical", href: "https://buildicy.com/locations" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbSchema),
      },
    ],
  }),
  component: LocationsIndexPage,
});

function LocationsIndexPage() {
  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="subpage-hero">
        <span className="hero-glow-orb" aria-hidden="true" />
        <p className="eyebrow eyebrow--accent mb-4">
          COIMBATORE HQ · PAN-INDIA DELIVERY
        </p>
        <h1 className="subpage-hero__title">
          Rooted in Coimbatore.
          <br />
          <span>Serving all of India.</span>
        </h1>
        <p className="subpage-hero__lead">
          From our headquarters in Coimbatore, Tamil Nadu, we partner with
          startups, enterprises, and educational institutions across every major
          Indian tech and business hub.
        </p>
      </section>

      <section className="corporate-band page-gutter" aria-label="Cities we serve">
        <div className="corporate-grid-3 mb-12">
          {LOCATION_HUBS.map((hub) => (
            <Link
              key={hub.slug}
              to="/locations/$city"
              params={{ city: hub.slug }}
              className="editorial-card flex flex-col justify-between gap-5 no-underline"
            >
              <div>
                <p className="eyebrow eyebrow--accent mb-2 inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {hub.isHq ? "HEADQUARTERS" : hub.state.toUpperCase()}
                </p>
                <h2 className="font-display text-4xl uppercase tracking-tight text-foreground">
                  {hub.city}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {hub.intro}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-purple-300">
                Explore {hub.city} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <p className="mx-auto mb-6 max-w-2xl text-sm text-muted-foreground">
            Don&apos;t see your city listed? We deliver remotely across India —
            including Kolkata, Ahmedabad, Jaipur, Madurai, Trichy, Salem,
            Chandigarh, and Indore.
          </p>
          <Link
            to="/contact"
            className="pill-link pill-link--primary"
            onPointerMove={moveMagnet}
            onPointerLeave={resetMagnet}
          >
            Start a Pan-India enquiry <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { LOCATION_BY_SLUG, LOCATION_HUBS } from "../../data/locations";
import { moveMagnet, resetMagnet } from "../../lib/motion";

export const Route = createFileRoute("/locations/$city")({
  loader: ({ params }) => {
    const hub = LOCATION_BY_SLUG[params.city];
    if (!hub) throw notFound();
    return { hub };
  },
  head: ({ loaderData }) => {
    const hub = loaderData?.hub;
    if (!hub) {
      return {
        meta: [{ title: "Location Not Found — Buildicy" }],
      };
    }

    const canonicalUrl = `https://buildicy.com/locations/${hub.slug}`;

    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: hub.title,
      serviceType:
        "AI Growth Systems, Custom Software Development, Dedicated Engineering Teams, and EduTech",
      url: canonicalUrl,
      provider: {
        "@type": "Organization",
        "@id": "https://buildicy.com/#organization",
        name: "Buildicy",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
      },
      areaServed: [
        { "@type": "City", name: hub.city },
        { "@type": "Country", name: "India" },
      ],
    };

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
        {
          "@type": "ListItem",
          position: 3,
          name: hub.city,
          item: canonicalUrl,
        },
      ],
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: hub.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    };

    return {
      meta: [
        { title: hub.metaTitle },
        { name: "description", content: hub.metaDescription },
        { name: "keywords", content: hub.keywords },
        { property: "og:title", content: hub.metaTitle },
        { property: "og:description", content: hub.metaDescription },
        { property: "og:url", content: canonicalUrl },
        { property: "og:type", content: "website" },
        { property: "og:image", content: "https://buildicy.com/images/vertical-entro.webp" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: hub.metaTitle },
        { name: "twitter:description", content: hub.metaDescription },
        { name: "twitter:image", content: "https://buildicy.com/images/vertical-entro.webp" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(serviceSchema) },
        { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
        { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      ],
    };
  },
  component: LocationDetailPage,
});

function LocationDetailPage() {
  const { hub } = Route.useLoaderData();
  const otherHubs = LOCATION_HUBS.filter((h) => h.slug !== hub.slug);

  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="subpage-hero">
        <span className="hero-glow-orb" aria-hidden="true" />
        <p className="eyebrow eyebrow--accent mb-4 inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {hub.regionLabel}
        </p>
        <h1 className="subpage-hero__title">{hub.headline}</h1>
        <p className="subpage-hero__lead">{hub.intro}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="pill-link pill-link--primary"
            onPointerMove={moveMagnet}
            onPointerLeave={resetMagnet}
          >
            Work with Buildicy in {hub.city} <ArrowRight aria-hidden="true" />
          </Link>
          <Link to="/work" className="pill-link">
            See our work
          </Link>
        </div>
      </section>

      <section className="corporate-band page-gutter">
        <p className="eyebrow eyebrow--accent mb-3">SERVICES IN {hub.city.toUpperCase()}</p>
        <h2 className="section-title mb-10">
          What we build for <span>{hub.city}.</span>
        </h2>

        <div className="corporate-grid-2 mb-12">
          {hub.services.map((service) => (
            <Link
              key={service.href}
              to={service.href}
              className="editorial-card flex flex-col justify-between gap-4 no-underline"
            >
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-purple-300">
                Learn more <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="corporate-grid-2">
          <article className="editorial-card">
            <p className="eyebrow eyebrow--accent mb-3">INDUSTRIES SERVED</p>
            <ul className="space-y-2.5 text-sm text-foreground">
              {hub.industries.map((industry) => (
                <li key={industry} className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-purple-400"
                    aria-hidden="true"
                  />
                  <span>{industry}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="editorial-card">
            <p className="eyebrow eyebrow--accent mb-3">WHY BUILDICY</p>
            <ul className="space-y-2.5 text-sm text-foreground">
              {hub.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-purple-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="corporate-band page-gutter" aria-label="Frequently asked questions">
        <p className="eyebrow eyebrow--accent mb-3">FAQ</p>
        <div className="corporate-grid-2">
          {hub.faqs.map((faq) => (
            <article key={faq.question} className="editorial-card">
              <h3 className="text-base font-semibold text-foreground">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="corporate-band page-gutter" aria-label="Other locations across India">
        <p className="eyebrow eyebrow--accent mb-4">PAN-INDIA COVERAGE</p>
        <div className="flex flex-wrap gap-2.5">
          {otherHubs.map((other) => (
            <Link
              key={other.slug}
              to="/locations/$city"
              params={{ city: other.slug }}
              className="contact-copy-btn no-underline"
            >
              {other.city}
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

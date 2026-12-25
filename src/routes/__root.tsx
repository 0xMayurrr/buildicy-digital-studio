import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { EngagementTracker } from "../components/EngagementTracker";
import { VisitorTracker } from "../components/VisitorTracker";
import { ChristmasModeProvider } from "../components/ChristmasModeProvider";

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://buildicy.com/#organization",
      name: "Buildicy",
      url: "https://buildicy.com",
      logo: {
        "@type": "ImageObject",
        url: "https://buildicy.com/images/logo.png",
      },
      foundingDate: "2026-02",
      email: "hello@buildicy.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "City", name: "Coimbatore" },
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Bengaluru" },
        { "@type": "City", name: "Hyderabad" },
        { "@type": "City", name: "Mumbai" },
        { "@type": "City", name: "Pune" },
        { "@type": "City", name: "New Delhi" },
        { "@type": "City", name: "Kochi" },
        { "@type": "City", name: "Kolkata" },
        { "@type": "City", name: "Ahmedabad" },
        { "@type": "City", name: "Jaipur" },
      ],
      description:
        "Buildicy is a Coimbatore-based technology company serving businesses and institutions across India with AI Growth Systems (ENTRO), independent AI products (Oru Box, Markee, BizzBrain, Neighbor, AI Voice CRM), custom software, dedicated development teams, and EduTech initiatives.",
      knowsAbout: [
        "AI Growth Systems",
        "ENTRO",
        "AI Voice CRM",
        "Custom Software Development",
        "ERP Development",
        "CRM Development",
        "Dedicated Development Teams",
        "EduTech",
        "Digital Marketing",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@buildicy.com",
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["English", "Tamil"],
      },
      sameAs: [
        "https://entro.buildicy.com",
        "https://portfolio.buildicy.com",
        "https://edtech.buildicy.com",
        "https://org.buildicy.com",
      ],
      owns: [
        {
          "@type": "SoftwareApplication",
          name: "ENTRO — AI Growth Systems",
          applicationCategory: "BusinessApplication",
          url: "https://entro.buildicy.com",
          description:
            "Buildicy's AI-powered business growth platform for managing incoming enquiries, qualifying leads, automating follow-ups, and converting enquiries into customers.",
        },
        {
          "@type": "SoftwareApplication",
          name: "Oru Box",
          applicationCategory: "BusinessApplication",
          description: "Independent digital product built within the Buildicy ecosystem.",
        },
        {
          "@type": "SoftwareApplication",
          name: "Markee",
          applicationCategory: "BusinessApplication",
          description: "Dedicated technology product developed under Buildicy.",
        },
        {
          "@type": "SoftwareApplication",
          name: "BizzBrain",
          applicationCategory: "BusinessApplication",
          description: "Intelligent business-focused product and business intelligence system within Buildicy.",
        },
        {
          "@type": "SoftwareApplication",
          name: "Neighbor",
          applicationCategory: "SocialNetworkingApplication",
          description: "Standalone product initiative developed under Buildicy.",
        },
        {
          "@type": "SoftwareApplication",
          name: "AI Voice CRM",
          applicationCategory: "BusinessApplication",
          description: "Voice-enabled AI customer relationship management system built by Buildicy.",
        },
      ],
      subOrganization: [
        {
          "@type": "Organization",
          name: "ENTRO",
          description:
            "Buildicy's AI Growth System for intelligent enquiry management, lead qualification, automated follow-ups, and business growth.",
          url: "https://entro.buildicy.com",
        },
        {
          "@type": "Organization",
          name: "BuildTech",
          description: "Custom software, ERP, CRM, web, and mobile application development.",
          url: "https://portfolio.buildicy.com",
        },
        {
          "@type": "Organization",
          name: "Buildicy Organization Solutions",
          description: "Dedicated development teams and extended engineering capacity.",
          url: "https://org.buildicy.com",
        },
        {
          "@type": "Organization",
          name: "Buildicy EduTech",
          description: "AI programs for college students, Kumaraguru Institution collaboration, and Grades 8–12 coding.",
          url: "https://edtech.buildicy.com",
        },
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://buildicy.com/#localbusiness",
      name: "Buildicy",
      url: "https://buildicy.com",
      image: "https://buildicy.com/images/logo.png",
      email: "hello@buildicy.com",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 11.0168,
        longitude: 76.9558,
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "City", name: "Coimbatore" },
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Bengaluru" },
        { "@type": "City", name: "Hyderabad" },
        { "@type": "City", name: "Mumbai" },
        { "@type": "City", name: "Pune" },
        { "@type": "City", name: "New Delhi" },
        { "@type": "City", name: "Kochi" },
      ],
      parentOrganization: { "@id": "https://buildicy.com/#organization" },
    },
    {
      "@type": "WebSite",
      "@id": "https://buildicy.com/#website",
      url: "https://buildicy.com",
      name: "Buildicy",
      inLanguage: "en-IN",
      description:
        "Coimbatore-based technology company serving Pan-India with AI-powered products, ENTRO AI Growth Systems, custom software, dedicated engineering teams, and future-ready education.",
      publisher: { "@id": "https://buildicy.com/#organization" },
    },
  ],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow eyebrow--accent mb-3">404 · ROUTE NOT FOUND</p>
        <h1 className="font-display text-7xl uppercase text-foreground">
          Page not found
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link to="/" className="pill-link pill-link--primary">
            Go home
          </Link>
          <Link to="/" hash="verticals" className="pill-link">
            Explore verticals
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back
          home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="pill-link pill-link--primary"
          >
            Try again
          </button>
          <a href="/" className="pill-link">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#050507" },
      {
        name: "robots",
        content:
          "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { title: "Buildicy — AI Growth Systems, Products & Software Systems" },
      {
        name: "description",
        content:
          "Buildicy is a technology company building ENTRO (AI Growth Systems), Oru Box, Markee, BizzBrain, Neighbor, AI Voice CRM, custom software, dedicated teams, and EduTech.",
      },
      { name: "author", content: "Buildicy" },
      { name: "geo.region", content: "IN-TN" },
      { name: "geo.placename", content: "Coimbatore, Tamil Nadu, India" },
      { name: "geo.position", content: "11.0168;76.9558" },
      { name: "ICBM", content: "11.0168, 76.9558" },
      { property: "og:locale", content: "en_IN" },
      {
        property: "og:title",
        content: "Buildicy — AI Growth Systems, Products & Software Systems",
      },
      {
        property: "og:description",
        content:
          "Parent technology company behind ENTRO AI Growth Systems, Oru Box, Markee, BizzBrain, Neighbor, AI Voice CRM, Custom Software, Dedicated Teams, and EduTech.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Buildicy" },
      { property: "og:image", content: "https://buildicy.com/images/logo.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Buildicy — AI Growth Systems, Products & Software Systems",
      },
      {
        name: "twitter:description",
        content:
          "Building AI Growth Systems (ENTRO), independent AI products, custom software, dedicated engineering teams, and future-ready education.",
      },
      { name: "twitter:image", content: "https://buildicy.com/images/logo.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Outfit:wght@800&family=Poppins:wght@300;400;500;600;700&family=Six+Caps&display=swap",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "64x64" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(organizationSchema),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ChristmasModeProvider>
        <VisitorTracker />
        <EngagementTracker />
        <Outlet />
      </ChristmasModeProvider>
    </QueryClientProvider>
  );
}

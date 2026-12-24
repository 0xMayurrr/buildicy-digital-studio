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
import { VisitorTracker } from "../components/VisitorTracker";
import { ChristmasModeProvider } from "../components/ChristmasModeProvider";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Buildicy",
  url: "https://buildicy.com",
  logo: "https://buildicy.com/images/logo.png",
  description:
    "Buildicy is a technology company building intelligent products, custom software systems, organizational solutions, and education technology initiatives.",
  sameAs: ["https://portfolio.buildicy.com", "https://entro.buildicy.com"],
  subOrganization: [
    {
      "@type": "Organization",
      name: "ENTRO",
      description: "Buildicy's AI Growth System for intelligent enquiry management and business growth.",
      url: "https://entro.buildicy.com",
    },
    {
      "@type": "Organization",
      name: "BuildTech",
      url: "https://buildicy.com/verticals#buildtech",
    },
    {
      "@type": "Organization",
      name: "Buildicy Organization Solutions",
      url: "https://buildicy.com/verticals#organization",
    },
    {
      "@type": "Organization",
      name: "Buildicy EduTech",
      url: "https://buildicy.com/verticals#edutech",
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
      { name: "theme-color", content: "#09070f" },
      { title: "Buildicy — Intelligent Products & Software Systems" },
      {
        name: "description",
        content:
          "Buildicy is a technology company building intelligent products, custom software systems, organizational solutions, and education technology initiatives.",
      },
      { name: "author", content: "Buildicy" },
      {
        property: "og:title",
        content: "Buildicy — Intelligent Products & Software Systems",
      },
      {
        property: "og:description",
        content:
          "Central corporate identity for Buildicy and its ecosystem: ENTRO, BuildTech, Organization Solutions, EduTech, and Portfolio.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Buildicy" },
      { name: "twitter:card", content: "summary_large_image" },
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
    <html lang="en">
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
        <Outlet />
      </ChristmasModeProvider>
    </QueryClientProvider>
  );
}

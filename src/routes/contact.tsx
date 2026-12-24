import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { useLayoutEffect, useState, type FormEvent } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { CONTACT_ROUTES, SITE_META } from "../data/buildicy";
import { readAttribution } from "../lib/analytics-client";
import { moveMagnet, resetMagnet } from "../lib/motion";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Buildicy" },
      {
        name: "description",
        content:
          "Reach Buildicy at hello@buildicy.com for business enquiries, technology partnerships, ENTRO, or institutional collaborations.",
      },
      { property: "og:title", content: "Contact — Buildicy" },
      {
        property: "og:description",
        content:
          "Reach Buildicy at hello@buildicy.com for business enquiries, partnerships, ENTRO, or EduTech collaborations.",
      },
      { property: "og:url", content: "https://buildicy.com/contact" },
      { name: "twitter:title", content: "Contact — Buildicy" },
      {
        name: "twitter:description",
        content:
          "Reach Buildicy at hello@buildicy.com for business enquiries, partnerships, ENTRO, or EduTech collaborations.",
      },
    ],
    links: [{ rel: "canonical", href: "https://buildicy.com/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [selectedRoute, setSelectedRoute] = useState<string>("business");
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.emailGeneral);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const city = String(formData.get("city") ?? "").trim();
    const country = String(formData.get("country") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const routeLabel =
      CONTACT_ROUTES.find((r) => r.value === selectedRoute)?.label ??
      "Buildicy Enquiry";
    const attribution = readAttribution();

    setIsSubmitting(true);
    setStatusMessage("");
    setIsError(false);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone: phone || undefined,
          company: company || undefined,
          city: city || undefined,
          country: country || undefined,
          category: routeLabel,
          message,
          sourcePath: window.location.pathname,
          referrer: document.referrer || attribution.referrer || undefined,
          utmSource: attribution.utmSource || undefined,
          utmMedium: attribution.utmMedium || undefined,
          utmCampaign: attribution.utmCampaign || undefined,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        emailSent?: boolean;
        storageMode?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setIsError(true);
        setStatusMessage(
          data?.error ||
            `Could not send automatically right now. Please email ${SITE_META.emailGeneral} directly.`,
        );
        return;
      }

      form.reset();
      setIsError(false);
      setStatusMessage(
        data.emailSent
          ? `Thanks, ${name || "friend"} — your enquiry has been saved and sent to ${SITE_META.emailGeneral}.`
          : `Thanks, ${name || "friend"} — your enquiry has been saved. Our team will follow up shortly.`,
      );
    } catch {
      setIsError(true);
      setStatusMessage(
        `Could not send automatically right now. Please email ${SITE_META.emailGeneral} directly.`,
      );
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  return (
    <main className="site-shell">
      <SiteHeader />

      <section
        className="contact-editorial page-gutter"
        aria-labelledby="contact-page-heading"
      >
        <header className="contact-editorial__hero">
          <span className="eyebrow eyebrow--accent">CONTACT</span>
          <h1 className="contact-editorial__title" id="contact-page-heading">
            Let&apos;s work together.
          </h1>

          <div className="contact-editorial__mail-row">
            <a
              className="contact-editorial__mailto"
              href={`mailto:${SITE_META.emailGeneral}`}
            >
              <span>{SITE_META.emailGeneral}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>

            <button
              type="button"
              className="contact-copy-btn"
              onClick={handleCopyEmail}
              aria-label="Copy hello@buildicy.com"
            >
              {copied ? (
                <>
                  <Check aria-hidden="true" /> Copied
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" /> Copy email
                </>
              )}
            </button>
          </div>
        </header>

        <div className="contact-editorial__body">
          <p className="contact-editorial__note">
            Tell us what you&apos;re building — from AI Growth Systems and
            custom software to dedicated engineering teams and EduTech
            collaborations.
          </p>

          <form className="contact-editorial__form" onSubmit={handleSubmit}>
            <div className="contact-editorial__row">
              <div className="contact-field">
                <label htmlFor="page-contact-name">Your name</label>
                <input
                  id="page-contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Full name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="page-contact-email">Email address</label>
                <input
                  id="page-contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>

            <div className="contact-editorial__row">
              <div className="contact-field">
                <label htmlFor="page-contact-phone">Phone / WhatsApp</label>
                <input
                  id="page-contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="page-contact-company">Company (optional)</label>
                <input
                  id="page-contact-company"
                  name="company"
                  autoComplete="organization"
                  placeholder="Your organization"
                />
              </div>
            </div>

            <div className="contact-editorial__row">
              <div className="contact-field">
                <label htmlFor="page-contact-city">City (optional)</label>
                <input
                  id="page-contact-city"
                  name="city"
                  autoComplete="address-level2"
                  placeholder="Bengaluru"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="page-contact-country">Country (optional)</label>
                <input
                  id="page-contact-country"
                  name="country"
                  autoComplete="country-name"
                  placeholder="India"
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="page-contact-topic">What is this about?</label>
              <select
                id="page-contact-topic"
                value={selectedRoute}
                onChange={(e) => setSelectedRoute(e.target.value)}
              >
                {CONTACT_ROUTES.map((route) => (
                  <option key={route.value} value={route.value}>
                    {route.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="page-contact-message">Message</label>
              <textarea
                id="page-contact-message"
                name="message"
                rows={4}
                placeholder="Share a brief note about your project or enquiry…"
                required
              />
            </div>

            <div className="contact-editorial__actions">
              <button
                className="pill-link pill-link--primary"
                type="submit"
                disabled={isSubmitting}
                onPointerMove={moveMagnet}
                onPointerLeave={resetMagnet}
              >
                {isSubmitting ? "Sending…" : "Send message"}{" "}
                <ArrowRight aria-hidden="true" />
              </button>
            </div>

            {statusMessage && (
              <p
                className={`form-status${isError ? " form-status--error" : ""}`}
                role="status"
              >
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

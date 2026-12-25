import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, CornerDownRight } from "lucide-react";
import { SITE_META } from "../data/buildicy";
import { moveMagnet, resetMagnet } from "../lib/motion";
import { useChristmasMode } from "./ChristmasModeProvider";
import {
  ChristmasFooterEffects,
  ChristmasFooterScene,
} from "./ChristmasFooterEffects";

type SiteFooterProps = {
  onBackToTop?: () => void;
};

export function SiteFooter({ onBackToTop }: SiteFooterProps) {
  const { christmasMode } = useChristmasMode();
  const logoSrc = christmasMode
    ? "/images/logo-christmas.webp"
    : "/images/logo-normal.webp";
  const handleBackToTop = () => {
    if (onBackToTop) {
      onBackToTop();
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <footer
      className={`site-footer page-gutter${christmasMode ? " is-christmas" : ""}`}
    >
      <div className="site-footer__glow" aria-hidden="true" />
      <div className="site-footer__grid-bg" aria-hidden="true" />
      {christmasMode && <ChristmasFooterEffects />}

      <div className="site-footer__inner">
        <div className="site-footer__top">
          {/* Column 1: Navigation */}
          <div className="site-footer__col">
            <span className="site-footer__label">NAVIGATION</span>
            <nav className="site-footer__nav" aria-label="Footer navigation">
              <Link to="/">Home</Link>
              <Link to="/founders">Founders</Link>
              <Link to="/" hash="what-we-build">
                What We Build
              </Link>
              <Link to="/" hash="verticals">
                Verticals
              </Link>
              <Link to="/work">Work</Link>
              <Link to="/locations">Locations</Link>
              <Link to="/contact">Contact</Link>
            </nav>
          </div>

          {/* Column 2: Company Details */}
          <div className="site-footer__col">
            <span className="site-footer__label">COMPANY DETAILS</span>
            <a
              className="site-footer__email"
              href={`mailto:${SITE_META.emailGeneral}`}
            >
              <CornerDownRight aria-hidden="true" />
              <span>{SITE_META.emailGeneral}</span>
            </a>

            <div className="site-footer__badge">
              <img
                src={logoSrc}
                alt=""
                aria-hidden="true"
                width={15}
                height={15}
              />
              <span>Buildicy Ecosystem · Est. 2026</span>
            </div>

            <p className="site-footer__about">
              Based in Coimbatore, Tamil Nadu — serving businesses and
              institutions across India with AI Growth Systems, custom software,
              dedicated engineering teams, and technology education.
            </p>
          </div>

          {/* Column 3: Ecosystem */}
          <div className="site-footer__col">
            <span className="site-footer__label">ECOSYSTEM</span>
            <div className="site-footer__ext-links">
              <a
                href={SITE_META.entroUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>ENTRO</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a
                href={SITE_META.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Portfolio</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <Link to="/verticals/ai-growth-systems">
                <span>AI Growth Systems</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link to="/verticals/edutech">
                <span>EduTech</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Column 4: Glowing Brand Emblem + Back to Top */}
          <div className="site-footer__emblem-col">
            <div className="site-footer__emblem" aria-hidden="true">
              <span className="site-footer__emblem-aura" />
              <img
                src={logoSrc}
                alt="Buildicy emblem"
                width={132}
                height={132}
              />
            </div>

            <button
              className="site-footer__back-top"
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              onPointerMove={moveMagnet}
              onPointerLeave={resetMagnet}
            >
              <ArrowUp aria-hidden="true" />
              <span>TOP</span>
            </button>
          </div>
        </div>

        {/* Lower Statement + Meta */}
        <div className="site-footer__bottom">
          <div className="site-footer__statement">
            <p>
              Building intelligent products
              <br />
              <span>that go beyond ourselves.</span>
            </p>
          </div>

          <div className="site-footer__meta">
            <span>© {new Date().getFullYear()} BUILDICY</span>
            <span>COIMBATORE, TAMIL NADU · PAN-INDIA</span>
            <Link to="/locations/$city" params={{ city: "coimbatore" }} className="hover:text-white">
              Coimbatore
            </Link>
            <Link to="/locations/$city" params={{ city: "chennai" }} className="hover:text-white">
              Chennai
            </Link>
            <Link to="/locations/$city" params={{ city: "bengaluru" }} className="hover:text-white">
              Bengaluru
            </Link>
            <Link to="/locations/$city" params={{ city: "hyderabad" }} className="hover:text-white">
              Hyderabad
            </Link>
            <Link to="/locations/$city" params={{ city: "mumbai" }} className="hover:text-white">
              Mumbai
            </Link>
            <Link to="/locations" className="hover:text-white">
              All Locations
            </Link>
          </div>
        </div>
      </div>

      {/* Giant Watermark (normal) or photorealistic 3D winter wonderland (Christmas mode) */}
      {christmasMode ? (
        <ChristmasFooterScene />
      ) : (
        <div className="site-footer__watermark" aria-hidden="true">
          BUILDICY
        </div>
      )}
    </footer>
  );
}

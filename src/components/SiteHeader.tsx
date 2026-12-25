import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useChristmasMode } from "./ChristmasModeProvider";

type SiteHeaderProps = {
  inverted?: boolean;
};

const MOBILE_LINKS = [
  { to: "/", label: "Home" },
  { to: "/founders", label: "Founders" },
  { to: "/work", label: "Work" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader({ inverted = false }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { christmasMode } = useChristmasMode();
  const logoSrc = christmasMode
    ? "/images/logo-christmas.webp"
    : "/images/logo-normal.webp";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <header
      className={`site-header${inverted && !menuOpen ? " is-inverted" : ""}${
        scrolled && !inverted && !menuOpen ? " is-scrolled" : ""
      }${menuOpen ? " is-menu-open" : ""}`}
    >
      <Link
        className="brand-wordmark"
        to="/"
        aria-label="Buildicy home"
        onClick={() => setMenuOpen(false)}
      >
        <img
          className="brand-wordmark__logo"
          src={logoSrc}
          alt="Buildicy logo"
          width={28}
          height={28}
        />
        <span>
          buildicy<span className="brand-dot">.</span>
        </span>
      </Link>

      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link to="/founders" activeProps={{ className: "is-active" }}>
          Founders
        </Link>
        <Link to="/contact" className="nav-cta">
          Contact
        </Link>
      </nav>

      <button
        type="button"
        className="menu-toggle mobile-menu-btn"
        aria-expanded={menuOpen}
        aria-controls="mobile-site-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span>{menuOpen ? "Close" : "Menu"}</span>
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <div
        id="mobile-site-menu"
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <span className="eyebrow eyebrow--accent mobile-menu__eyebrow">
          NAVIGATION
        </span>
        <nav aria-label="Mobile navigation">
          {MOBILE_LINKS.map((item, idx) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
            >
              <span>0{idx + 1}</span>
              {item.label}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <p>hello@buildicy.com · Buildicy Ecosystem</p>
      </div>
    </header>
  );
}

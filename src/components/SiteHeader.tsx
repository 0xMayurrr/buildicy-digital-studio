import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useChristmasMode } from "./ChristmasModeProvider";

type SiteHeaderProps = {
  inverted?: boolean;
};

export function SiteHeader({ inverted = false }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const { christmasMode } = useChristmasMode();
  const logoSrc = christmasMode
    ? "/images/logo-christmas.png"
    : "/images/logo-normal.png";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header${inverted ? " is-inverted" : ""}${
        scrolled && !inverted ? " is-scrolled" : ""
      }`}
    >
      <Link className="brand-wordmark" to="/" aria-label="Buildicy home">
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
    </header>
  );
}

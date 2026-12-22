import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

type ServiceCard = {
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  detail: string;
};

type LenisController = {
  raf: (time: number) => void;
  destroy: () => void;
  scrollTo: (target: number, options?: { duration?: number }) => void;
};

const cards: ServiceCard[] = [
  {
    title: "Digital marketing",
    category: "MAKE EVERY CLICK COUNT",
    image: "/images/digital-growth.webp",
    imageAlt: "Sculptural orange glass forms rising in a warm spotlight",
    summary: "A sharper signal in a very busy feed.",
    detail:
      "Thoughtful digital marketing starts with a clear point of view. Buildicy brings strategy, creative, and channel thinking into one connected plan for your business.",
  },
  {
    title: "Social campaigns",
    category: "SHOW UP WITH PURPOSE",
    image: "/images/social-campaigns.webp",
    imageAlt: "A smartphone in a vivid lime-green campaign set",
    summary: "Content with a reason to exist.",
    detail:
      "Build a consistent presence with ideas shaped for the platforms your audience already uses. The focus is clear communication, useful content, and a voice people can recognize.",
  },
  {
    title: "Web development",
    category: "MAKE IT WORK BEAUTIFULLY",
    image: "/images/web-experiences.webp",
    imageAlt: "A silver laptop displaying an abstract blue website design",
    summary: "Useful websites, built to move.",
    detail:
      "From first structure to final detail, Buildicy creates web experiences that feel considered, load clearly, and make the next step easy to understand.",
  },
  {
    title: "Digital experiences",
    category: "A BETTER FIRST IMPRESSION",
    image: "/images/brand-systems.webp",
    imageAlt: "Cream and terracotta paper forms arranged as an editorial system",
    summary: "Every detail working in the same direction.",
    detail:
      "A strong digital presence is more than a page on a screen. Bring structure, visual consistency, and useful journeys together across the places customers meet your business.",
  },
  {
    title: "AI automation",
    category: "MAKE ROOM FOR BETTER WORK",
    image: "/images/ai-automation.webp",
    imageAlt: "Connected polished metal spheres with one amber glass node",
    summary: "Less repetitive work. More room to think.",
    detail:
      "Thoughtful automation connects the repeatable parts of a business without making the experience feel robotic. Find the right tasks to simplify, then build a flow around them.",
  },
  {
    title: "Content strategy",
    category: "IDEAS THAT KEEP MOVING",
    image: "/images/content-studio.webp",
    imageAlt: "An analog camera on a bright yellow acrylic display block",
    summary: "A clear story, carried across channels.",
    detail:
      "Useful content begins with a clear message. Buildicy helps shape what to say, where it belongs, and how each piece supports a consistent digital presence.",
  },
];

const services = [
  "Digital marketing",
  "Web development",
  "AI automation",
  "Connected workflows",
  "Digital strategy",
  "Sustainable growth",
];

const menuLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

const capabilityRows = [
  ["DIGITAL MARKETING", "A CLEARER SIGNAL", "GROWTH, WITH INTENT", "STRATEGY FIRST"],
  ["WEB DEVELOPMENT", "BUILT FOR PEOPLE", "GOOD IDEAS, BUILT WELL", "MADE TO MOVE"],
  ["AI AUTOMATION", "LESS BUSYWORK", "SMARTER SYSTEMS", "HUMAN BY DESIGN"],
  ["DIGITAL STRATEGY", "TEST. LEARN. GROW.", "A LITTLE MORE FOCUS", "BETTER CONNECTED"],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Buildicy — Digital, built with intent" },
      {
        name: "description",
        content:
          "Digital marketing, web development, and AI automation for businesses ready to move forward.",
      },
      { property: "og:title", content: "Buildicy — Digital, built with intent" },
      {
        property: "og:description",
        content:
          "Digital marketing, web development, and AI automation for businesses ready to move forward.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function moveMagnet(event: ReactPointerEvent<HTMLElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - bounds.left - bounds.width / 2;
  const y = event.clientY - bounds.top - bounds.height / 2;
  event.currentTarget.style.transform = `translate3d(${x * 0.14}px, ${y * 0.14}px, 0)`;
}

function resetMagnet(event: ReactPointerEvent<HTMLElement>) {
  event.currentTarget.style.transform = "translate3d(0, 0, 0)";
}

function Home() {
  const [headerInverted, setHeaderInverted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState(0);
  const [selectedCard, setSelectedCard] = useState<ServiceCard | null>(null);
  const [formMessage, setFormMessage] = useState("");
  const skillsSectionRef = useRef<HTMLElement | null>(null);
  const skillsListRef = useRef<HTMLUListElement | null>(null);
  const galleryRef = useRef<HTMLElement | null>(null);
  const marqueeRowsRef = useRef<Array<HTMLDivElement | null>>([]);
  const lenisRef = useRef<LenisController | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let active = true;
    let frameId = 0;
    let controller: LenisController | null = null;

    void import("lenis")
      .then(({ default: Lenis }) => {
        if (!active) return;
        const instance = new Lenis({
          lerp: 0.085,
          smoothWheel: true,
          anchors: true,
        }) as LenisController;
        controller = instance;
        lenisRef.current = instance;

        const tick = (time: number) => {
          instance.raf(time);
          frameId = window.requestAnimationFrame(tick);
        };

        frameId = window.requestAnimationFrame(tick);
      })
      .catch(() => undefined);

    return () => {
      active = false;
      window.cancelAnimationFrame(frameId);
      controller?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    let frameId = 0;

    const updateScrollEffects = () => {
      frameId = 0;

      const gallery = galleryRef.current;
      if (gallery) {
        const bounds = gallery.getBoundingClientRect();
        const headerLine = 104;
        const overLight = bounds.top < headerLine && bounds.bottom > headerLine;
        setHeaderInverted((current) => (current === overLight ? current : overLight));

        const travel = Math.max(1, bounds.height + window.innerHeight);
        const progress = Math.max(
          0,
          Math.min(1, (window.innerHeight - bounds.top) / travel),
        );
        const distance = (progress - 0.5) * 124;
        marqueeRowsRef.current.forEach((row, index) => {
          if (!row) return;
          const direction = index % 2 === 0 ? -1 : 1;
          row.style.transform = `translate3d(${distance * direction}px, 0, 0)`;
        });
      }

      const section = skillsSectionRef.current;
      if (section) {
        const bounds = section.getBoundingClientRect();
        const travel = Math.max(1, bounds.height - window.innerHeight);
        const progress = Math.max(0, Math.min(1, -bounds.top / travel));
        const lastIndex = services.length - 1;
        skillsListRef.current?.style.setProperty("--skill-progress", `${progress}`);
        setActiveSkill((current) => {
          const next = Math.round(progress * lastIndex);
          return current === next ? current : next;
        });
      }
    };

    const scheduleUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateScrollEffects);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!selectedCard) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      document.querySelector<HTMLElement>(".project-dialog")?.focus();
    }, 40);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCard(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedCard]);

  const submitContactForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormMessage(
      "This preview is not connected yet, so your message has not been sent.",
    );
  };

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.15 });
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="site-shell">
      <header className={`site-header${headerInverted ? " is-inverted" : ""}`}>
        <a className="brand-wordmark" href="#home" aria-label="Buildicy home">
          buildicy<span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {menuLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <div
          className={`mobile-menu${menuOpen ? " is-open" : ""}`}
          id="mobile-menu"
          aria-hidden={!menuOpen}
        >
          <span className="eyebrow mobile-menu__eyebrow">MOVE WITH INTENT</span>
          <nav aria-label="Mobile navigation">
            {menuLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={closeMenu}
              >
                <span>0{index + 1}</span>
                {link.label}
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </nav>
          <p>Digital marketing · Web development · AI automation</p>
        </div>
      </header>

      <section className="hero-section" id="home" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">INDEPENDENT DIGITAL AGENCY</p>
          <h1 className="hero-title" id="hero-title">
            Buildicy
          </h1>
          <p className="hero-subtitle">
            DIGITAL MARKETING. WEB DEVELOPMENT. AI AUTOMATION.
            <br />
            <span>Good ideas, built to go further.</span>
          </p>
        </div>

        <div className="hero-baseline">
          <a className="scroll-cue" href="#work">
            <span>Scroll to explore</span>
            <span className="circle-icon" aria-hidden="true">
              <ArrowDown />
            </span>
          </a>
          <span className="hero-baseline__note">A STUDIO FOR WHAT'S NEXT</span>
        </div>
        <span className="hero-grain" aria-hidden="true" />
      </section>

      <section className="work-section" id="work" aria-labelledby="work-heading">
        <div className="work-intro page-gutter">
          <p className="eyebrow">A FEW WAYS WE MOVE THINGS FORWARD</p>
          <h2 className="section-title" id="work-heading">
            Built to make
            <br />
            <span>an impression.</span>
          </h2>
          <p className="work-intro__note">
            A connected mix of digital marketing, web, and automation.
          </p>
        </div>

        <div className="work-stack">
          {cards.map((card, index) => (
            <div className="work-card-shell" key={card.title}>
              <button
                className={`work-card work-card--${index + 1}`}
                type="button"
                style={{ zIndex: index + 1 }}
                onClick={() => setSelectedCard(card)}
                aria-label={`Open ${card.title} details`}
              >
                <img
                  className="work-card__image"
                  src={card.image}
                  alt={card.imageAlt}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
                <span className="work-card__wash" aria-hidden="true" />
                <span className="work-card__topline">
                  <span>0{index + 1} / 0{cards.length}</span>
                  <span>{card.category}</span>
                </span>
                <span className="work-card__title">{card.title}</span>
                <span className="work-card__bottomline">
                  <span className="work-card__dash" aria-hidden="true" />
                  <span>EXPLORE THE APPROACH</span>
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="intro-section page-gutter" aria-labelledby="intro-heading">
        <p className="eyebrow">ONE CONNECTED DIGITAL PRESENCE</p>
        <h2 className="sr-only" id="intro-heading">
          A thoughtful approach to digital growth
        </h2>
        <p className="intro-copy">
          We bring <span>smart marketing</span>, useful websites, and thoughtful
          automation together — so your business can spend less time getting
          stuck and more time moving forward.
        </p>
        <a
          className="pill-link magnetic-link"
          href="#contact"
          onPointerMove={moveMagnet}
          onPointerLeave={resetMagnet}
        >
          Let's talk <ArrowUpRight aria-hidden="true" />
        </a>
      </section>

      <section
        className="skills-section"
        id="services"
        ref={skillsSectionRef}
        aria-label="Buildicy services"
      >
        <div className="skills-pin">
          <div className="skills-heading">
            <span className="eyebrow">WHAT WE BRING TO THE TABLE</span>
            <span className="skill-counter" aria-live="polite">
              0{activeSkill + 1} <span>/</span> 0{services.length}
            </span>
          </div>
          <div className="skills-window">
            <ul className="skills-list" ref={skillsListRef}>
              {services.map((service, index) => (
                <li
                  className={index === activeSkill ? "is-active" : ""}
                  key={service}
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
          <p className="skills-footnote">A GOOD FIT, BUILT AROUND YOUR GOALS</p>
        </div>
      </section>

      <section
        className="proof-section"
        id="proof-light"
        ref={galleryRef}
        aria-labelledby="proof-heading"
      >
        <div className="proof-heading page-gutter">
          <p className="eyebrow">ONE CONNECTED SYSTEM</p>
          <h2 className="proof-title" id="proof-heading">
            Different disciplines.
            <br />
            <span>One direction.</span>
          </h2>
        </div>
        <div className="capability-marquee" aria-label="Buildicy capabilities">
          {capabilityRows.map((row, index) => (
            <div className="marquee-mask" key={row[0]}>
              <div
                className={`marquee-track marquee-track--${index + 1}`}
                ref={(element) => {
                  marqueeRowsRef.current[index] = element;
                }}
                aria-hidden="true"
              >
                {[...row, ...row].map((phrase, phraseIndex) => (
                  <span className="marquee-word" key={`${phrase}-${phraseIndex}`}>
                    {phrase}
                    <span className="marquee-star" aria-hidden="true">
                      ✳
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="proof-caption page-gutter">
          Digital marketing <span>·</span> Web development <span>·</span> AI
          automation
        </p>
      </section>

      <section className="contact-section page-gutter" id="contact">
        <div className="contact-copy">
          <p className="eyebrow">HAVE A GOOD ONE IN MIND?</p>
          <h2 className="contact-title">
            Let's make
            <br />
            <span>it happen.</span>
          </h2>
          <p className="contact-note">
            Tell us what you're working on. We can start with the big picture,
            or a small thing that needs fixing.
          </p>
          <a
            className="contact-email-link"
            href="#contact-form"
            onPointerMove={moveMagnet}
            onPointerLeave={resetMagnet}
          >
            Start a conversation <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <form className="contact-form" id="contact-form" onSubmit={submitContactForm}>
          <p className="eyebrow">A QUICK NOTE</p>
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="What should we call you?"
            required
          />
          <label htmlFor="contact-email">Your email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Where can we reach you?"
            required
          />
          <label htmlFor="contact-brief">A little about it</label>
          <textarea
            id="contact-brief"
            name="brief"
            rows={3}
            placeholder="The idea, the challenge, the question…"
            required
          />
          <div className="form-disclaimer">
            <span className="status-dot" aria-hidden="true" />
            Front-end demo — messages aren't delivered yet.
          </div>
          <button
            className="form-submit magnetic-link"
            type="submit"
            onPointerMove={moveMagnet}
            onPointerLeave={resetMagnet}
          >
            Send a note <ArrowRight aria-hidden="true" />
          </button>
          {formMessage && (
            <p className="form-status" role="status">
              {formMessage}
            </p>
          )}
        </form>
      </section>

      <footer className="site-footer page-gutter">
        <button
          className="back-top"
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          onPointerMove={moveMagnet}
          onPointerLeave={resetMagnet}
        >
          <ArrowUp aria-hidden="true" />
        </button>
        <p>© Buildicy. Made to move.</p>
        <span className="footer-social-note">SOCIAL LINKS COMING SOON</span>
      </footer>

      {selectedCard && (
        <div className="project-overlay">
          <button
            className="project-overlay__backdrop"
            type="button"
            aria-label="Close service details"
            onClick={() => setSelectedCard(null)}
          />
          <div
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCard.title} details`}
            tabIndex={-1}
          >
            <button
              className="dialog-close"
              type="button"
              aria-label="Close service details"
              onClick={() => setSelectedCard(null)}
            >
              <X aria-hidden="true" />
            </button>
            <img src={selectedCard.image} alt={selectedCard.imageAlt} />
            <div className="project-dialog__body">
              <p className="eyebrow">{selectedCard.category}</p>
              <h2>{selectedCard.title}</h2>
              <p className="project-dialog__summary">{selectedCard.summary}</p>
              <p className="project-dialog__detail">{selectedCard.detail}</p>
              <a
                className="pill-link"
                href="#contact"
                onClick={() => setSelectedCard(null)}
              >
                Talk about your project <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

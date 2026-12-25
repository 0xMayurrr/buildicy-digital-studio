import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { ChristmasHeroStage } from "../components/ChristmasHeroStage";
import { ChristmasSnowOverlay } from "../components/ChristmasSnowOverlay";
import { ChristmasTreeBLights } from "../components/ChristmasTreeBLights";
import { useChristmasMode } from "../components/ChristmasModeProvider";
import ParticleRays from "../components/ParticleRays";
import {
  BUILDICY_PRODUCTS,
  BUSINESS_VERTICALS,
  CAPABILITY_AREAS,
  SITE_META,
  type BusinessVertical,
  type ProductItem,
} from "../data/buildicy";

const COLLABORATED_BRAND_LOGOS: Array<{
  id: string;
  name: string;
  src: string;
  icon?: string;
  wide?: boolean;
  lightReady?: boolean;
}> = [
  {
    id: "kumaraguru",
    name: "Kumaraguru Institution",
    src: "/images/brands/kumaraguru.svg",
    wide: true,
  },
  {
    id: "j-impact",
    name: "J-Impact",
    src: "/images/brands/j-impact.webp",
    wide: true,
    lightReady: true,
  },
  {
    id: "oru-box",
    name: "Oru Box",
    src: "/images/products/orubox-wordmark.webp",
    icon: "/images/products/orubox-icon.webp",
    wide: true,
  },
  {
    id: "markee",
    name: "Markee",
    src: "/images/products/markee.svg",
  },
  {
    id: "bizzbrain",
    name: "BizzBrain",
    src: "/images/products/bizzbrain.svg",
    wide: true,
  },
  {
    id: "neighbor",
    name: "Neighbor",
    src: "/images/products/neibour.svg",
  },
  {
    id: "ai-voice-crm",
    name: "AI Voice CRM",
    src: "/images/products/ai-voice-crm.svg",
    wide: true,
  },
];

const BRAND_LOGO_ROWS = [
  COLLABORATED_BRAND_LOGOS,
  [
    ...COLLABORATED_BRAND_LOGOS.slice(3),
    ...COLLABORATED_BRAND_LOGOS.slice(0, 3),
  ],
];
import { moveMagnet, resetMagnet } from "../lib/motion";

type LenisController = {
  raf: (time: number) => void;
  destroy: () => void;
  scrollTo: (target: number, options?: { duration?: number }) => void;
};

const VERTICAL_MEDIA: Record<BusinessVertical["id"], { src: string; alt: string }> = {
  entro: {
    src: "/images/vertical-entro.webp",
    alt: "ENTRO AI Growth System visual featuring AI platform",
  },
  buildtech: {
    src: "/images/vertical-buildtech.webp",
    alt: "BuildTech custom software, web platforms, and digital systems visual",
  },
  organization: {
    src: "/images/vertical-organization.webp",
    alt: "Organization Solutions team collaboration and enterprise platform visual",
  },
  edutech: {
    src: "/images/vertical-edutech.webp",
    alt: "Buildicy EduTech students and creators learning together",
  },
};

const INTRO_SEGMENTS: Array<{ text: string; accent?: boolean }> = [
  { text: "Buildicy is a" },
  { text: "multi-dimensional technology ecosystem", accent: true },
  { text: "bringing together" },
  {
    text: "AI Growth Systems, Custom Software, Dedicated Development Teams, and EduTech",
    accent: true,
  },
  { text: "under one unified vision. We connect" },
  { text: "innovation, engineering, and education", accent: true },
  {
    text: "to create meaningful technology experiences, empower businesses, transform ideas into digital possibilities, and prepare the next generation for a technology-driven future. Built around",
  },
  { text: "continuous innovation and collaboration,", accent: true },
  {
    text: "Buildicy brings together diverse technology capabilities to shape what comes next.",
  },
];

const INTRO_WORDS = INTRO_SEGMENTS.flatMap((segment) =>
  segment.text.split(" ").map((word) => ({
    word,
    accent: Boolean(segment.accent),
  })),
);

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does Buildicy do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Buildicy is a parent technology company founded in February 2026 that brings together AI Growth Systems (ENTRO), independent AI products (Oru Box, Markee, BizzBrain, Neighbor, AI Voice CRM), Custom Software Development (BuildTech), Dedicated Development Teams, Digital Marketing, and EduTech.",
      },
    },
    {
      "@type": "Question",
      name: "What is ENTRO by Buildicy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ENTRO (entro.buildicy.com) is Buildicy's AI Growth System — an AI-powered business growth platform that helps businesses manage incoming enquiries, qualify leads, automate follow-ups, recover missed opportunities, and convert more enquiries into customers across Starter, Growth, and Scale packages.",
      },
    },
    {
      "@type": "Question",
      name: "What products has Buildicy built?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Buildicy builds ENTRO (AI Growth Systems) alongside independent products including Oru Box, Markee, BizzBrain, Neighbor, and AI Voice CRM.",
      },
    },
    {
      "@type": "Question",
      name: "What are Buildicy's business verticals?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Buildicy operates four core verticals: AI Growth Systems (entro.buildicy.com), Custom Software Development (portfolio.buildicy.com), EduTech (edtech.buildicy.com, including training 600+ students at Kumaraguru Institution and Grades 8–12 online coding), and Dedicated Development Teams (org.buildicy.com).",
      },
    },
    {
      "@type": "Question",
      name: "Where is Buildicy based?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Buildicy is headquartered in Coimbatore, Tamil Nadu, India, and collaborates with startups, enterprises, and educational institutions across India.",
      },
    },
    {
      "@type": "Question",
      name: "Does Buildicy serve clients across India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. From Coimbatore, Buildicy serves businesses Pan-India — including Chennai, Bengaluru, Hyderabad, Mumbai, Pune, Delhi NCR, Kochi, Kolkata, Ahmedabad, and Jaipur — delivering AI Growth Systems (ENTRO), custom software, dedicated engineering teams, and online EduTech programs.",
      },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Buildicy — AI Growth Systems & Software Company | Coimbatore & India" },
      {
        name: "description",
        content:
          "Based in Coimbatore, Tamil Nadu and serving Pan-India, Buildicy builds ENTRO AI Growth Systems, Oru Box, Markee, BizzBrain, Neighbor, AI Voice CRM, custom software, dedicated teams, and EduTech.",
      },
      {
        property: "og:title",
        content: "Buildicy — AI Growth Systems & Software Company | Coimbatore & India",
      },
      {
        property: "og:description",
        content:
          "Coimbatore-based technology company serving clients across India with ENTRO AI Growth Systems, custom software, dedicated engineering teams, and EduTech.",
      },
      { property: "og:url", content: "https://buildicy.com/" },
      { property: "og:image", content: "https://buildicy.com/images/vertical-entro.webp" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Buildicy — AI Growth Systems & Software Company | Coimbatore & India" },
      {
        name: "twitter:description",
        content:
          "Coimbatore-based technology company serving clients across India with ENTRO AI Growth Systems, custom software, dedicated engineering teams, and EduTech.",
      },
      { name: "twitter:image", content: "https://buildicy.com/images/vertical-entro.webp" },
      {
        name: "keywords",
        content:
          "Buildicy, AI company Coimbatore, software development company Coimbatore, software company Tamil Nadu, AI automation India, ENTRO, custom software development India, dedicated development teams India, EduTech India, Chennai, Bengaluru, Hyderabad, Mumbai, Pune, Delhi NCR, Kochi",
      },
    ],
    links: [
      { rel: "canonical", href: "https://buildicy.com/" },
      { rel: "alternate", type: "text/plain", href: "/llms.txt", title: "LLMs.txt" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(homeFaqSchema),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { christmasMode } = useChristmasMode();
  const [headerInverted, setHeaderInverted] = useState(false);
  const [activeCapability, setActiveCapability] = useState(0);
  const [activeProductSlide, setActiveProductSlide] = useState(0);
  const [isProductPaused, setIsProductPaused] = useState(false);
  const [introLitCount, setIntroLitCount] = useState(0);
  const [selectedVertical, setSelectedVertical] =
    useState<BusinessVertical | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null,
  );
  const [particleCount, setParticleCount] = useState(7500);

  const skillsSectionRef = useRef<HTMLElement | null>(null);
  const skillsListRef = useRef<HTMLUListElement | null>(null);
  const introSectionRef = useRef<HTMLElement | null>(null);
  const productsRef = useRef<HTMLElement | null>(null);
  const galleryRef = useRef<HTMLElement | null>(null);
  const marqueeRowsRef = useRef<Array<HTMLDivElement | null>>([]);
  const workCardRefs = useRef<Array<HTMLElement | null>>([]);
  const lenisRef = useRef<LenisController | null>(null);

  useEffect(() => {
    if (window.innerWidth < 768) {
      setParticleCount(3500);
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let active = true;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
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
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frameId = 0;

    const updateScrollEffects = () => {
      frameId = 0;

      const headerLine = 104;
      const productsBounds = productsRef.current?.getBoundingClientRect();
      const galleryBounds = galleryRef.current?.getBoundingClientRect();
      const overProducts = Boolean(
        productsBounds &&
          productsBounds.top < headerLine &&
          productsBounds.bottom > headerLine,
      );
      const overGallery = Boolean(
        galleryBounds &&
          galleryBounds.top < headerLine &&
          galleryBounds.bottom > headerLine,
      );
      const overLight = overProducts || overGallery;
      setHeaderInverted((current) =>
        current === overLight ? current : overLight,
      );

      const gallery = galleryRef.current;
      if (gallery && galleryBounds) {
        const travel = Math.max(1, galleryBounds.height + window.innerHeight);
        const progress = Math.max(
          0,
          Math.min(1, (window.innerHeight - galleryBounds.top) / travel),
        );
        const distance = (progress - 0.5) * 124;
        marqueeRowsRef.current.forEach((row, index) => {
          if (!row) return;
          const direction = index % 2 === 0 ? -1 : 1;
          row.style.transform = `translate3d(${distance * direction}px, 0, 0)`;
        });
      }

      const intro = introSectionRef.current;
      if (intro) {
        if (reducedMotion) {
          setIntroLitCount(INTRO_WORDS.length);
        } else {
          const bounds = intro.getBoundingClientRect();
          const start = window.innerHeight * 0.85;
          const end = window.innerHeight * 0.25;
          const progress = Math.max(
            0,
            Math.min(1, (start - bounds.top) / Math.max(1, start - end + bounds.height * 0.35)),
          );
          const nextCount = Math.round(progress * INTRO_WORDS.length);
          setIntroLitCount((current) =>
            current === nextCount ? current : nextCount,
          );
        }
      }

      const section = skillsSectionRef.current;
      if (section) {
        const bounds = section.getBoundingClientRect();
        const travel = Math.max(1, bounds.height - window.innerHeight);
        const progress = Math.max(0, Math.min(1, -bounds.top / travel));
        const lastIndex = CAPABILITY_AREAS.length - 1;
        skillsListRef.current?.style.setProperty(
          "--skill-progress",
          `${progress}`,
        );
        setActiveCapability((current) => {
          const next = Math.round(progress * lastIndex);
          return current === next ? current : next;
        });
      }

      if (!reducedMotion) {
        workCardRefs.current.forEach((card, index) => {
          if (!card) return;
          const nextCard = workCardRefs.current[index + 1];
          if (!nextCard) {
            card.style.transform = "scale(1)";
            return;
          }
          const nextRect = nextCard.getBoundingClientRect();
          const overlap = Math.max(
            0,
            Math.min(
              1,
              (window.innerHeight - nextRect.top) / (window.innerHeight * 0.78),
            ),
          );
          const scale = 1 - overlap * 0.045;
          card.style.transform = `scale(${scale.toFixed(4)})`;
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
    if (!selectedVertical && !selectedProduct) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      document.querySelector<HTMLElement>(".project-dialog")?.focus();
    }, 40);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedVertical(null);
        setSelectedProduct(null);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedVertical, selectedProduct]);

  const handleHeroTitleMove = (event: ReactPointerEvent<HTMLHeadingElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.transform = `perspective(900px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 8).toFixed(2)}deg)`;
  };

  const handleHeroTitleLeave = (event: ReactPointerEvent<HTMLHeadingElement>) => {
    event.currentTarget.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  useEffect(() => {
    if (
      isProductPaused ||
      selectedProduct ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveProductSlide((curr) => (curr + 1) % BUILDICY_PRODUCTS.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [isProductPaused, selectedProduct]);

  const activeProduct = BUILDICY_PRODUCTS[activeProductSlide] ?? BUILDICY_PRODUCTS[0]!;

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

  return (
    <main className="site-shell">
      <SiteHeader inverted={headerInverted} />

      {/* 1. HERO SECTION */}
      <section className="hero-section" id="home" aria-labelledby="hero-title">
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
          }}
        >
          <ParticleRays
            color="#7c3aed"
            particleColor="#d8b4fe"
            angle={0}
            spread={1.05}
            length={1.05}
            intensity={0.95}
            speed={3.2}
            rippleSpeed={1.6}
            particleCount={particleCount}
            sparkle={1}
            rippleStrength={1}
            intro={true}
          />
        </div>
        <span className="hero-glow-orb" aria-hidden="true" />
        {christmasMode && <ChristmasSnowOverlay />}
        <div className="hero-content">
          <p
            className={`eyebrow hero-eyebrow${christmasMode ? " hero-eyebrow--christmas" : ""}`}
          >
            BUILDICY · PARENT TECHNOLOGY COMPANY
          </p>
          <ChristmasHeroStage enabled={christmasMode}>
            <h1
              className="hero-title"
              id="hero-title"
              aria-label="Buildicy"
              onPointerMove={handleHeroTitleMove}
              onPointerLeave={handleHeroTitleLeave}
            >
              {"Buildicy".split("").map((char, idx) =>
                idx === 0 && christmasMode ? (
                  <span
                    key="hero-char-tree-b"
                    className="hero-jump-char hero-tree-b-slot"
                    aria-hidden="true"
                    style={{
                      ["--char-index" as string]: idx,
                    }}
                  >
                    <span className="hero-tree-b-slot__spacer">{char}</span>
                    <span className="hero-tree-b-media">
                      <img
                        src="/images/christmas-tree-b.webp"
                        alt=""
                        className="hero-tree-b__img"
                        decoding="async"
                        fetchPriority="high"
                        width={560}
                        height={657}
                      />
                      <ChristmasTreeBLights />
                    </span>
                  </span>
                ) : (
                  <span
                    key={`hero-char-${idx}`}
                    className="hero-jump-char"
                    aria-hidden="true"
                    style={{
                      ["--char-index" as string]: idx,
                    }}
                  >
                    {char}
                  </span>
                ),
              )}
            </h1>
          </ChristmasHeroStage>
          <p className="hero-subtitle">
            <span>
              The central technology company building products, delivering
              digital solutions, and shaping future-ready education.
            </span>
          </p>
        </div>

        <div className="hero-baseline">
          <a className="scroll-cue" href="#verticals">
            <span>Scroll to explore</span>
            <span className="circle-icon" aria-hidden="true">
              <ArrowDown />
            </span>
          </a>

        </div>
        <span className="hero-grain" aria-hidden="true" />
      </section>

      {/* 2. STICKY STACKED VERTICALS (FLOLAPO SCROLL STACKING) */}
      <section
        className="work-section"
        id="verticals"
        aria-labelledby="verticals-heading"
      >
        <div className="work-intro page-gutter">
          <p className="eyebrow eyebrow--accent">BUSINESS ECOSYSTEM</p>
          <h2 className="section-title" id="verticals-heading">
            Our verticals.
            <br />
            <span>One architecture.</span>
          </h2>
          <p className="work-intro__note">
            From ENTRO as our AI Growth System to BuildTech, Organization
            Solutions, and EduTech.
          </p>
        </div>

        <div className="work-stack">
          {BUSINESS_VERTICALS.map((vertical, index) => {
            const media = VERTICAL_MEDIA[vertical.id];
            return (
              <div
                className="work-card-shell"
                key={vertical.id}
                style={{
                  zIndex: index + 1,
                  ["--card-index" as string]: index,
                }}
              >
                <Link
                  className={`work-card work-card--${index + 1}`}
                  to={vertical.destinationHref}
                  ref={(el) => {
                    workCardRefs.current[index] = el;
                  }}
                  aria-label={`Open ${vertical.name} page`}
                >
                  <img
                    className="work-card__image"
                    src={media.src}
                    alt={media.alt}
                    style={{ viewTransitionName: `vertical-hero-${vertical.id}` }}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    fetchPriority={index === 0 ? "high" : "low"}
                  />
                  <span className="work-card__wash" aria-hidden="true" />

                  <span className="work-card__topline">
                    <span>
                      {vertical.index} / 0{BUSINESS_VERTICALS.length}
                    </span>
                    <span>{vertical.shortTag}</span>
                  </span>

                  <span className="work-card__center">
                    <span className="work-card__title">{vertical.name}</span>
                    <span className="work-card__subtitle">
                      {vertical.headline}
                    </span>
                  </span>

                  <span className="work-card__bottomline">
                    <span className="work-card__dash" aria-hidden="true" />
                    <span>EXPLORE THE VERTICAL</span>
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. EDITORIAL COMPANY STATEMENT */}
      <section
        className="intro-section page-gutter"
        ref={introSectionRef}
        aria-labelledby="intro-heading"
      >
        <p className="eyebrow eyebrow--accent">WHO BUILDICY IS</p>
        <h2 className="sr-only" id="intro-heading">
          Buildicy parent technology company positioning
        </h2>
        <p className="intro-copy">
          {INTRO_WORDS.map((item, idx) => (
            <span
              key={`${item.word}-${idx}`}
              className={`intro-word${item.accent ? " is-accent" : ""}${
                idx < introLitCount ? " is-lit" : ""
              }`}
            >
              {item.word}
              {idx < INTRO_WORDS.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </p>
        <Link
          className="pill-link magnetic-link"
          to="/founders"
          onPointerMove={moveMagnet}
          onPointerLeave={resetMagnet}
        >
          Our story &amp; leadership <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>

      {/* 4. OUR PRODUCTS — CLEAN EDITORIAL SHOWCASE */}
      <section
        className="products-section page-gutter"
        id="products"
        ref={productsRef}
        aria-labelledby="products-heading"
        onMouseEnter={() => setIsProductPaused(true)}
        onMouseLeave={() => setIsProductPaused(false)}
      >
        <div className="products-inner">
          <div className="products-header">
            <h2 className="section-title" id="products-heading">
              Our products.
            </h2>
          </div>

          <div className="product-ref-stage" key={activeProduct.id}>
            <div className="product-ref-left">
              <div className="product-ref-glow" aria-hidden="true" />
              <div className="product-ref-logo-row">
                {activeProduct.icon && (
                  <img
                    src={activeProduct.icon}
                    alt={`${activeProduct.name} icon`}
                    className="product-ref-icon"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                {activeProduct.logo ? (
                  <img
                    src={activeProduct.logo}
                    alt={`${activeProduct.name} logo`}
                    className="product-ref-logo"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="product-ref-wordmark-fallback">
                    {activeProduct.name}
                  </span>
                )}
              </div>
            </div>

            <div className="product-ref-right">
              <span className="product-ref-index">
                {activeProduct.index} / 0{BUILDICY_PRODUCTS.length}
              </span>

              <h3 className="product-ref-headline">
                {activeProduct.name}
                <span className="accent-italic">{activeProduct.tagline}</span>
              </h3>

              <p className="product-ref-desc">{activeProduct.description}</p>

              <div className="product-ref-actions">
                <Link className="product-ref-cta" to="/contact">
                  <span>Enquire about {activeProduct.name}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PINNED SCROLL-SCRUBBED CAPABILITIES */}
      <section
        className="skills-section"
        id="what-we-build"
        ref={skillsSectionRef}
        aria-label="What Buildicy builds"
      >
        <div className="skills-pin">
          <div className="skills-heading">
            <span className="eyebrow eyebrow--accent">WHAT WE BUILD</span>
            <span className="skill-counter" aria-live="polite">
              0{activeCapability + 1} <span>/</span> 0{CAPABILITY_AREAS.length}
            </span>
          </div>
          <div className="skills-window">
            <ul
              className="skills-list"
              ref={skillsListRef}
              style={{
                ["--skill-count" as string]: Math.max(
                  1,
                  CAPABILITY_AREAS.length - 1,
                ),
              }}
            >
              {CAPABILITY_AREAS.map((cap, index) => (
                <li
                  className={index === activeCapability ? "is-active" : ""}
                  key={cap.index}
                >
                  {cap.shortTitle}
                </li>
              ))}
            </ul>
          </div>
          <p className="skills-footnote">ENGINEERED FOR REAL-WORLD SCALE</p>
        </div>
      </section>

      {/* 6. LIGHT PAPER CONTRAST MARQUEE + PORTFOLIO LINK */}
      <section
        className="proof-section"
        id="work"
        ref={galleryRef}
        aria-labelledby="proof-heading"
      >
        <div className="proof-heading page-gutter">
          <p className="eyebrow">PARTNERSHIPS &amp; COLLABORATIONS</p>
          <h2 className="proof-title" id="proof-heading">
            Collaborated
            <br />
            <span>with brands.</span>
          </h2>
        </div>

        <div
          className="capability-marquee capability-marquee--logos"
          aria-label="Collaborated brands and ecosystem products"
        >
          {BRAND_LOGO_ROWS.map((row, index) => (
            <div className="marquee-mask" key={`brand-row-${index}`}>
              <div
                className={`marquee-track marquee-track--${index + 1}`}
                ref={(element) => {
                  marqueeRowsRef.current[index] = element;
                }}
              >
                {[...row, ...row].map((brand, brandIndex) => (
                  <div
                    className={`brand-logo-tile${brand.wide ? " brand-logo-tile--wide" : ""}`}
                    key={`${brand.id}-${brandIndex}`}
                  >
                    {brand.icon ? (
                      <img
                        src={brand.icon}
                        alt=""
                        aria-hidden="true"
                        className="brand-logo-tile__icon"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : null}
                    <img
                      src={brand.src}
                      alt={brand.name}
                      className={`brand-logo-tile__img${brand.lightReady ? " brand-logo-tile__img--light-ready" : ""}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="proof-caption page-gutter">
          <div>
            600 Students at Kumaraguru Institution <span className="sep">·</span>{" "}
            ENTRO AI Agency <span className="sep">·</span> BuildTech{" "}
            <span className="sep">·</span> Organization Solutions
          </div>
          <a
            className="proof-portfolio-link"
            href={SITE_META.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Custom software &amp; client work on portfolio.buildicy.com
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      <SiteFooter onBackToTop={scrollToTop} />

      {/* VERTICAL DETAIL MODAL */}
      {selectedVertical && (
        <div className="project-overlay">
          <button
            className="project-overlay__backdrop"
            type="button"
            aria-label="Close vertical details"
            onClick={() => setSelectedVertical(null)}
          />
          <div
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedVertical.name} details`}
            tabIndex={-1}
          >
            <button
              className="dialog-close"
              type="button"
              aria-label="Close vertical details"
              onClick={() => setSelectedVertical(null)}
            >
              <X aria-hidden="true" />
            </button>

            <img
              src={VERTICAL_MEDIA[selectedVertical.id].src}
              alt={VERTICAL_MEDIA[selectedVertical.id].alt}
            />

            <div className="project-dialog__body">
              <p className="eyebrow eyebrow--accent">
                {selectedVertical.shortTag}
              </p>
              <h2>{selectedVertical.name}</h2>
              <p className="project-dialog__summary">
                {selectedVertical.summary}
              </p>
              <p className="project-dialog__detail">
                {selectedVertical.ecosystemRole}
              </p>
              <ul className="project-dialog__points">
                {selectedVertical.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {selectedVertical.isExternal ? (
                <a
                  className="pill-link pill-link--primary"
                  href={selectedVertical.destinationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {selectedVertical.destinationLabel}{" "}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                <Link
                  className="pill-link pill-link--primary"
                  to={selectedVertical.destinationHref}
                  onClick={() => setSelectedVertical(null)}
                >
                  {selectedVertical.destinationLabel}{" "}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PRODUCT DETAIL MODAL */}
      {selectedProduct && (
        <div className="project-overlay">
          <button
            className="project-overlay__backdrop"
            type="button"
            aria-label="Close product details"
            onClick={() => setSelectedProduct(null)}
          />
          <div
            className="project-dialog"
            style={{ gridTemplateColumns: "1fr", maxWidth: "640px" }}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProduct.name} details`}
            tabIndex={-1}
          >
            <button
              className="dialog-close"
              type="button"
              aria-label="Close product details"
              onClick={() => setSelectedProduct(null)}
            >
              <X aria-hidden="true" />
            </button>

            <div className="project-dialog__body">
              <p className="eyebrow eyebrow--accent">
                {selectedProduct.index} · {selectedProduct.category}
              </p>
              <h2>{selectedProduct.name}</h2>
              <p className="project-dialog__summary">
                {selectedProduct.tagline}
              </p>
              <p className="project-dialog__detail">
                {selectedProduct.description}
              </p>
              <Link
                className="pill-link pill-link--primary"
                to="/contact"
                onClick={() => setSelectedProduct(null)}
              >
                Enquire about {selectedProduct.name}{" "}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

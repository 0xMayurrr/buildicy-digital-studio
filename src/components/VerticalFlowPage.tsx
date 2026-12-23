import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { moveMagnet, resetMagnet } from "../lib/motion";

type LenisController = {
  raf: (time: number) => void;
  destroy: () => void;
  scrollTo: (target: number, options?: { duration?: number }) => void;
};

export type VerticalFlowProps = {
  verticalId: string;
  indexLabel?: string;
  eyebrow?: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  statementSegments: Array<{ text: string; accent?: boolean }>;
  listEyebrow: string;
  listItems: string[];
  listFootnote: string;
  marqueeRows?: string[][];
  primaryCtaLabel: string;
  primaryCtaHref: string;
  primaryCtaExternal?: boolean;
  nextVerticalLabel?: string;
  nextVerticalTo?: string;
};

export function VerticalFlowPage({
  verticalId,
  titleLine1,
  titleLine2,
  subtitle,
  heroImage,
  heroAlt,
  statementSegments,
  listEyebrow,
  listItems,
  listFootnote,
  primaryCtaLabel,
  primaryCtaHref,
  primaryCtaExternal = false,
}: VerticalFlowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [litWords, setLitWords] = useState(0);

  const introRef = useRef<HTMLElement | null>(null);
  const heroBgRef = useRef<HTMLImageElement | null>(null);
  const progressBarRef = useRef<HTMLSpanElement | null>(null);
  const listSectionRef = useRef<HTMLElement | null>(null);
  const listElRef = useRef<HTMLUListElement | null>(null);
  const lenisRef = useRef<LenisController | null>(null);

  const words = statementSegments.flatMap((seg) =>
    seg.text.split(" ").map((w) => ({ word: w, accent: Boolean(seg.accent) })),
  );

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [verticalId]);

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
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frameId = 0;

    const update = () => {
      frameId = 0;

      if (!reduced) {
        const docHeight = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const scrollRatio = Math.max(0, Math.min(1, window.scrollY / docHeight));
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${scrollRatio})`;
        }
        if (heroBgRef.current) {
          const heroShift = Math.min(window.innerHeight, window.scrollY);
          const heroProgress = heroShift / Math.max(1, window.innerHeight);
          heroBgRef.current.style.transform = `translate3d(0, ${(heroShift * 0.18).toFixed(1)}px, 0) scale(${(1 + heroProgress * 0.08).toFixed(4)})`;
        }
      }

      const intro = introRef.current;
      if (intro) {
        if (reduced) {
          setLitWords(words.length);
        } else {
          const bounds = intro.getBoundingClientRect();
          const start = window.innerHeight * 0.85;
          const end = window.innerHeight * 0.25;
          const progress = Math.max(
            0,
            Math.min(
              1,
              (start - bounds.top) /
                Math.max(1, start - end + bounds.height * 0.35),
            ),
          );
          const next = Math.round(progress * words.length);
          setLitWords((c) => (c === next ? c : next));
        }
      }

      const sec = listSectionRef.current;
      if (sec) {
        const bounds = sec.getBoundingClientRect();
        const travel = Math.max(1, bounds.height - window.innerHeight);
        const progress = Math.max(0, Math.min(1, -bounds.top / travel));
        const last = Math.max(0, listItems.length - 1);
        listElRef.current?.style.setProperty("--skill-progress", `${progress}`);
        const next = Math.round(progress * last);
        setActiveIndex((c) => (c === next ? c : next));
      }
    };

    const schedule = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [listItems.length, words.length]);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.15 });
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="site-shell">
      <span
        ref={progressBarRef}
        className="flow-scroll-progress"
        aria-hidden="true"
      />
      <SiteHeader />

      {/* 1. FULL-BLEED CINEMATIC HERO */}
      <section className="vertical-flow-hero">
        <img
          ref={heroBgRef}
          src={heroImage}
          alt={heroAlt}
          className="vertical-flow-hero__bg"
          style={{ viewTransitionName: `vertical-hero-${verticalId}` }}
          fetchPriority="high"
        />
        <span className="vertical-flow-hero__wash" aria-hidden="true" />

        <div className="vertical-flow-hero__inner page-gutter">
          <div className="vertical-flow-hero__top">
            <Link to="/" hash="verticals" className="vertical-flow-back">
              <ArrowLeft aria-hidden="true" /> ALL VERTICALS
            </Link>
          </div>

          <h1 className="vertical-flow-hero__title">
            {titleLine1}
            <br />
            <span>{titleLine2}</span>
          </h1>

          <p className="vertical-flow-hero__sub">{subtitle}</p>
        </div>

        <div className="hero-baseline">
          <a className="scroll-cue" href="#flow-statement">
            <span>Scroll to explore</span>
            <span className="circle-icon" aria-hidden="true">
              <ArrowDown />
            </span>
          </a>
          <span className="hero-baseline__note">BUILDICY ECOSYSTEM</span>
        </div>
      </section>

      {/* 2. SCROLL-SCRUBBED STATEMENT */}
      <section
        className="intro-section page-gutter"
        id="flow-statement"
        ref={introRef}
      >
        <p className="eyebrow eyebrow--accent">WHAT IT IS</p>
        <p className="intro-copy">
          {words.map((item, idx) => (
            <span
              key={`${item.word}-${idx}`}
              className={`intro-word${item.accent ? " is-accent" : ""}${
                idx < litWords ? " is-lit" : ""
              }`}
            >
              {item.word}
              {idx < words.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {primaryCtaExternal ? (
            <a
              href={primaryCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-link pill-link--primary"
              onPointerMove={moveMagnet}
              onPointerLeave={resetMagnet}
            >
              {primaryCtaLabel} <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <Link
              to={primaryCtaHref}
              className="pill-link pill-link--primary"
              onPointerMove={moveMagnet}
              onPointerLeave={resetMagnet}
            >
              {primaryCtaLabel} <ArrowUpRight aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>

      {/* 3. FULL-SPREAD PINNED SCROLL-SCRUBBED OFFERINGS */}
      <section
        className="skills-section"
        ref={listSectionRef}
        style={{ height: `${Math.max(175, listItems.length * 46)}vh` }}
        aria-label={listEyebrow}
      >
        <div className="skills-pin">
          <div className="skills-heading">
            <span className="eyebrow eyebrow--accent">{listEyebrow}</span>
            <span className="skill-counter" aria-live="polite">
              0{activeIndex + 1} <span>/</span> 0{listItems.length}
            </span>
          </div>
          <div className="skills-window">
            <ul
              className="skills-list"
              ref={listElRef}
              style={{
                ["--skill-count" as string]: Math.max(1, listItems.length - 1),
              }}
            >
              {listItems.map((item, idx) => (
                <li
                  key={item}
                  className={idx === activeIndex ? "is-active" : ""}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="skills-footnote">{listFootnote}</p>
        </div>
      </section>

      <SiteFooter onBackToTop={scrollToTop} />
    </main>
  );
}

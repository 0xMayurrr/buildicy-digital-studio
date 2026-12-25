import { useEffect, useRef } from "react";
import { FOOTER_CHRISTMAS_LIGHTS } from "../data/footerChristmasLights";

type FooterFlake = {
  x: number;
  y: number;
  r: number;
  vy: number;
  amp: number;
  freq: number;
  phase: number;
  alpha: number;
  crystal: boolean;
  bokeh: boolean;
  rot: number;
  rotSpeed: number;
};

type FooterStar = {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
  tint: string;
};

type OpticalBulb = {
  x: number;
  y: number;
  phase: number;
  freq1: number;
  freq2: number;
  flareOffset: number;
};

// Refined lantern flame center matching the photorealistic render
const LANTERN_FLAME = { x: 0.175, y: 0.785 };

function drawOpticalFlare(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  alpha: number,
  color: string,
  rotation = 0,
) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = alpha;

  const gradH = ctx.createLinearGradient(-radius, 0, radius, 0);
  gradH.addColorStop(0, "rgba(255,244,200,0)");
  gradH.addColorStop(0.5, color);
  gradH.addColorStop(1, "rgba(255,244,200,0)");
  ctx.fillStyle = gradH;
  ctx.beginPath();
  ctx.moveTo(-radius, 0);
  ctx.quadraticCurveTo(0, -radius * 0.08, radius, 0);
  ctx.quadraticCurveTo(0, radius * 0.08, -radius, 0);
  ctx.fill();

  const gradV = ctx.createLinearGradient(0, -radius, 0, radius);
  gradV.addColorStop(0, "rgba(255,244,200,0)");
  gradV.addColorStop(0.5, color);
  gradV.addColorStop(1, "rgba(255,244,200,0)");
  ctx.fillStyle = gradV;
  ctx.beginPath();
  ctx.moveTo(0, -radius);
  ctx.quadraticCurveTo(radius * 0.08, 0, 0, radius);
  ctx.quadraticCurveTo(-radius * 0.08, 0, 0, -radius);
  ctx.fill();

  ctx.restore();
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  alpha: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(246, 240, 255, ${alpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.6, r * 0.16);
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r * 1.4);
    ctx.moveTo(0, -r * 0.78);
    ctx.lineTo(-r * 0.34, -r * 1.06);
    ctx.moveTo(0, -r * 0.78);
    ctx.lineTo(r * 0.34, -r * 1.06);
    ctx.stroke();
    ctx.rotate(Math.PI / 3);
  }
  ctx.restore();
}

/**
 * Full-footer atmospheric night-sky twinkling stars & depth-of-field falling snow.
 */
export function ChristmasFooterEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes: FooterFlake[] = [];
    let stars: FooterStar[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetFlakes = Math.min(
        130,
        Math.max(48, Math.round((width * height) / 6800)),
      );
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetFlakes }, () => {
          const depth = Math.random();
          const bokeh = depth > 0.91;
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            r: bokeh ? 4.2 + Math.random() * 5.2 : 0.8 + depth * 2.2,
            vy: bokeh ? 26 + Math.random() * 22 : 13 + depth * 32,
            amp: 8 + depth * 22,
            freq: 0.35 + Math.random() * 0.58,
            phase: Math.random() * Math.PI * 2,
            alpha: bokeh ? 0.14 + Math.random() * 0.14 : 0.28 + depth * 0.56,
            crystal: !bokeh && depth > 0.78 && Math.random() > 0.38,
            bokeh,
            rot: Math.random() * Math.PI,
            rotSpeed: (Math.random() - 0.5) * 0.55,
          };
        });
      }

      if (stars.length === 0) {
        stars = Array.from({ length: 54 }, (_, i) => ({
          x: Math.random() * width,
          y: height * (0.03 + Math.random() * 0.62),
          size:
            i % 5 === 0
              ? 4.6 + Math.random() * 3.8
              : 1.2 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          speed: 1.1 + Math.random() * 2.1,
          tint: i % 3 === 0 ? "#e9d5ff" : "#ffffff",
        }));
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Night-sky twinkling stars
      for (const st of stars) {
        const tw =
          0.2 +
          0.8 * Math.pow(Math.max(0, Math.sin(t * st.speed + st.phase)), 2.2);
        if (st.size > 3.6) {
          drawOpticalFlare(
            ctx,
            st.x,
            st.y,
            st.size * (0.85 + tw * 0.45),
            tw * 0.88,
            st.tint,
            0,
          );
        } else {
          ctx.fillStyle = st.tint;
          ctx.globalAlpha = tw * 0.82;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.size * 0.62, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // Ambient falling snow across the entire footer
      const breeze = Math.sin(t * 0.25) * 10;
      for (const f of flakes) {
        const swayX =
          f.x + Math.sin(t * f.freq + f.phase) * f.amp + breeze * 0.4;
        if (f.crystal) {
          drawCrystal(ctx, swayX, f.y, f.r, f.rot + t * f.rotSpeed, f.alpha);
        } else if (f.bokeh) {
          const g = ctx.createRadialGradient(swayX, f.y, 0, swayX, f.y, f.r);
          g.addColorStop(0, `rgba(255,255,255,${(f.alpha * 0.9).toFixed(3)})`);
          g.addColorStop(
            0.48,
            `rgba(226,210,255,${(f.alpha * 0.4).toFixed(3)})`,
          );
          g.addColorStop(1, "rgba(216,196,255,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(swayX, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const g = ctx.createRadialGradient(swayX, f.y, 0, swayX, f.y, f.r * 1.9);
          g.addColorStop(0, `rgba(255,255,255,${f.alpha.toFixed(3)})`);
          g.addColorStop(1, "rgba(232,220,255,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(swayX, f.y, f.r * 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw(0.5);
    });
    ro.observe(canvas);

    if (reducedMotion) {
      draw(0.5);
    } else {
      const frame = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        elapsed += dt;
        for (const f of flakes) {
          f.y += f.vy * dt;
          if (f.y > height + 12) {
            f.y = -12;
            f.x = Math.random() * width;
          }
        }
        draw(elapsed);
        rafId = window.requestAnimationFrame(frame);
      };
      let inView = true;
      let visible = !document.hidden;
      const sync = () => {
        const run = inView && visible;
        if (run && !rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(frame);
        } else if (!run && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };
      const io = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
          sync();
        },
        { threshold: 0.01 },
      );
      io.observe(canvas);
      const onVis = () => {
        visible = !document.hidden;
        sync();
      };
      document.addEventListener("visibilitychange", onVis);
      sync();
      return () => {
        window.cancelAnimationFrame(rafId);
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        ro.disconnect();
      };
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="site-footer__xmas-sky"
      aria-hidden="true"
    />
  );
}

/**
 * Photorealistic 3D winter footer scene with pixel-locked optical twinkling lights,
 * flickering brass lantern glow, and glowing golden star topper.
 */
export function ChristmasFooterScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Exclude gift-ribbon/snowman metallic highlights — keep strictly garland & tree bulbs!
    const bulbs: OpticalBulb[] = FOOTER_CHRISTMAS_LIGHTS.bulbs
      .filter((b) => {
        if (b.y > 0.62 && b.x < 0.22) return false;
        if (b.y > 0.6 && b.x > 0.77 && b.x < 0.87) return false;
        if (b.x > 0.9 && b.y > 0.62) return false;
        return true;
      })
      .map((b, i) => ({
        x: b.x,
        y: b.y,
        phase: i * 1.45 + Math.random() * 1.2,
        freq1: 1.5 + (i % 5) * 0.36,
        freq2: 2.8 + (i % 4) * 0.52,
        flareOffset: i * 2.1,
      }));

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const unit = Math.min(width, height);

      // 1. Right Christmas tree golden star topper bloom + slow delicate optical flare
      const sx = FOOTER_CHRISTMAS_LIGHTS.star.x * width;
      const sy = FOOTER_CHRISTMAS_LIGHTS.star.y * height;
      const sp = 0.78 + 0.22 * Math.sin(t * 2.2);
      const sb = Math.pow(Math.max(0, Math.sin(t * 1.3 + 0.5)), 8);

      const starR = unit * 0.14 * (0.94 + sp * 0.1);
      const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, starR);
      sg.addColorStop(0, `rgba(255, 250, 224, ${(0.7 * sp).toFixed(3)})`);
      sg.addColorStop(0.28, `rgba(255, 208, 102, ${(0.38 * sp).toFixed(3)})`);
      sg.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, starR, 0, Math.PI * 2);
      ctx.fill();

      drawOpticalFlare(
        ctx,
        sx,
        sy,
        unit * (0.1 + sb * 0.05),
        0.55 + sb * 0.3,
        "#fff7d6",
        t * 0.08,
      );

      // 2. Authentic flickering vintage brass lantern glow + warm snow reflection
      const lx = LANTERN_FLAME.x * width;
      const ly = LANTERN_FLAME.y * height;
      const flicker =
        0.82 +
        0.11 * Math.sin(t * 8.4) +
        0.07 * Math.sin(t * 15.7 + 1.1);

      const lCoreR = unit * 0.085 * flicker;
      const lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, lCoreR);
      lg.addColorStop(0, `rgba(255, 250, 212, ${(0.72 * flicker).toFixed(3)})`);
      lg.addColorStop(0.35, `rgba(255, 186, 68, ${(0.36 * flicker).toFixed(3)})`);
      lg.addColorStop(1, "rgba(245, 130, 20, 0)");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, ly, lCoreR, 0, Math.PI * 2);
      ctx.fill();

      // Soft warm amber pool breathing gently on the snow right around the lantern
      const poolR = unit * 0.22 * (0.94 + flicker * 0.08);
      const pg = ctx.createRadialGradient(lx, ly + unit * 0.08, 0, lx, ly + unit * 0.08, poolR);
      pg.addColorStop(0, `rgba(255, 198, 92, ${(0.24 * flicker).toFixed(3)})`);
      pg.addColorStop(1, "rgba(255, 160, 40, 0)");
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(lx, ly + unit * 0.08, poolR * 1.25, poolR * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();

      // 3. Garland & Christmas-tree fairy-light bulbs gently twinkling
      for (const b of bulbs) {
        const bx = b.x * width;
        const by = b.y * height;
        const breath =
          0.42 +
          0.35 * Math.sin(t * b.freq1 + b.phase) +
          0.23 * Math.sin(t * b.freq2 + b.phase * 0.7);
        const tw = Math.pow(
          Math.max(0, Math.sin(t * 1.85 + b.flareOffset)),
          10,
        );
        const bri = Math.min(1, 0.2 + breath * 0.55 + tw * 0.45);
        const r = unit * 0.022 * (0.85 + bri * 0.35);

        const bg = ctx.createRadialGradient(bx, by, 0, bx, by, r);
        bg.addColorStop(0, `rgba(255, 252, 234, ${(0.72 * bri).toFixed(3)})`);
        bg.addColorStop(0.36, `rgba(255, 200, 92, ${(0.34 * bri).toFixed(3)})`);
        bg.addColorStop(1, "rgba(245, 140, 20, 0)");
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.fill();

        if (tw > 0.4) {
          drawOpticalFlare(ctx, bx, by, unit * 0.032 * tw, tw * 0.62, "#fff8d6", 0.2);
        }
      }
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw(0.8);
    });
    ro.observe(canvas);

    if (reducedMotion) {
      draw(0.8);
    } else {
      const frame = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        elapsed += dt;
        draw(elapsed);
        rafId = window.requestAnimationFrame(frame);
      };
      let inView = true;
      let visible = !document.hidden;
      const sync = () => {
        const run = inView && visible;
        if (run && !rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(frame);
        } else if (!run && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };
      const io = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
          sync();
        },
        { threshold: 0.01 },
      );
      io.observe(canvas);
      const onVis = () => {
        visible = !document.hidden;
        sync();
      };
      document.addEventListener("visibilitychange", onVis);
      sync();
      return () => {
        window.cancelAnimationFrame(rafId);
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        ro.disconnect();
      };
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="site-footer__xmas-scene" aria-hidden="true">
      <img
        src="/images/footer-christmas-scene.webp"
        alt=""
        className="site-footer__xmas-img"
        loading="lazy"
        decoding="async"
      />
      <canvas ref={canvasRef} className="site-footer__xmas-lights" />
    </div>
  );
}

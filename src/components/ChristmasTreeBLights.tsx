import { useEffect, useRef } from "react";
import { CHRISTMAS_TREE_B_LIGHTS } from "../data/christmasTreeLights";

type BulbState = {
  x: number;
  y: number;
  phase: number;
  freq1: number;
  freq2: number;
  flareOffset: number;
  sizeMul: number;
};

function drawSubtleFlare(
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
  ctx.quadraticCurveTo(0, -radius * 0.075, radius, 0);
  ctx.quadraticCurveTo(0, radius * 0.075, -radius, 0);
  ctx.fill();

  const gradV = ctx.createLinearGradient(0, -radius, 0, radius);
  gradV.addColorStop(0, "rgba(255,244,200,0)");
  gradV.addColorStop(0.5, color);
  gradV.addColorStop(1, "rgba(255,244,200,0)");
  ctx.fillStyle = gradV;
  ctx.beginPath();
  ctx.moveTo(0, -radius);
  ctx.quadraticCurveTo(radius * 0.075, 0, 0, radius);
  ctx.quadraticCurveTo(-radius * 0.075, 0, 0, -radius);
  ctx.fill();

  ctx.restore();
}

export function ChristmasTreeBLights() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Keep a curated, balanced subset of real fairy-light bulbs so the B stays crisp & tasteful.
    const bulbs: BulbState[] = CHRISTMAS_TREE_B_LIGHTS.bulbs
      .filter((_, i) => i % 2 === 0)
      .slice(0, 14)
      .map((b, i) => ({
        x: b.x,
        y: b.y,
        phase: i * 1.63 + Math.random() * 1.4,
        freq1: 1.5 + (i % 5) * 0.36,
        freq2: 2.9 + (i % 4) * 0.55,
        flareOffset: i * 2.4,
        sizeMul: 0.8 + (i % 3) * 0.14,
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
      const baseUnit = Math.min(width, height);

      // 1. Refined warm golden star topper glow (tight & realistic, not oversized)
      const sx = CHRISTMAS_TREE_B_LIGHTS.star.x * width;
      const sy = CHRISTMAS_TREE_B_LIGHTS.star.y * height;
      const starPulse = 0.78 + 0.22 * Math.sin(t * 2.2);
      const starBurst = Math.pow(Math.max(0, Math.sin(t * 1.3 + 0.5)), 8);

      const starRadius = baseUnit * 0.135 * (0.95 + starPulse * 0.08);
      const starGlow = ctx.createRadialGradient(sx, sy, 0, sx, sy, starRadius);
      starGlow.addColorStop(0, `rgba(255, 250, 224, ${(0.62 * starPulse).toFixed(3)})`);
      starGlow.addColorStop(0.28, `rgba(255, 212, 110, ${(0.34 * starPulse).toFixed(3)})`);
      starGlow.addColorStop(0.62, `rgba(245, 166, 35, ${(0.1 * starPulse).toFixed(3)})`);
      starGlow.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.beginPath();
      ctx.arc(sx, sy, starRadius, 0, Math.PI * 2);
      ctx.fillStyle = starGlow;
      ctx.fill();

      drawSubtleFlare(
        ctx,
        sx,
        sy,
        baseUnit * (0.095 + starBurst * 0.045),
        0.5 + starBurst * 0.28,
        "#fff7d6",
        t * 0.08,
      );

      // 2. Subtle twinkling fairy-light bulbs locked 1:1 onto the exact PNG image coordinates
      for (const b of bulbs) {
        const bx = b.x * width;
        const by = b.y * height;
        const breath =
          0.42 +
          0.36 * Math.sin(t * b.freq1 + b.phase) +
          0.22 * Math.sin(t * b.freq2 + b.phase * 0.7);
        const twinkle = Math.pow(
          Math.max(0, Math.sin(t * 1.9 + b.flareOffset)),
          10,
        );
        const brightness = Math.min(1, 0.2 + breath * 0.55 + twinkle * 0.45);
        const haloR = baseUnit * 0.025 * b.sizeMul * (0.8 + brightness * 0.35);

        const glow = ctx.createRadialGradient(bx, by, 0, bx, by, haloR);
        glow.addColorStop(
          0,
          `rgba(255, 253, 240, ${(0.78 * brightness).toFixed(3)})`,
        );
        glow.addColorStop(
          0.32,
          `rgba(255, 206, 98, ${(0.38 * brightness).toFixed(3)})`,
        );
        glow.addColorStop(1, "rgba(245, 140, 20, 0)");

        ctx.beginPath();
        ctx.arc(bx, by, haloR, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Crisp tiny filament dot
        ctx.beginPath();
        ctx.arc(
          bx,
          by,
          Math.max(0.85, baseUnit * 0.0055 * b.sizeMul),
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = `rgba(255, 255, 244, ${(0.55 + brightness * 0.35).toFixed(3)})`;
        ctx.fill();

        // Delicate sparkle ray only on peak twinkle
        if (twinkle > 0.38) {
          drawSubtleFlare(
            ctx,
            bx,
            by,
            baseUnit * 0.036 * b.sizeMul * twinkle,
            twinkle * 0.68,
            "#fff8d6",
            0.2,
          );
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
    <canvas
      ref={canvasRef}
      className="hero-tree-b__lights"
      aria-hidden="true"
    />
  );
}

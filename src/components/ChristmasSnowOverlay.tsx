import { useEffect, useRef } from "react";

type Snowflake = {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  depth: number;
  kind: "dot" | "bokeh" | "crystal";
  rotation: number;
  rotSpeed: number;
};

type Glint = {
  x: number;
  y: number;
  phase: number;
  speed: number;
  size: number;
};

function createFlake(width: number, height: number, randomY: boolean): Snowflake {
  const depth = Math.random();
  let kind: Snowflake["kind"] = "dot";
  let radius = 0.7 + depth * 2.1;
  let opacity = 0.22 + depth * 0.56;

  if (depth > 0.91) {
    kind = "bokeh";
    radius = 4.2 + Math.random() * 5.5;
    opacity = 0.14 + Math.random() * 0.16;
  } else if (depth > 0.8 && Math.random() > 0.35) {
    kind = "crystal";
    radius = 2.6 + Math.random() * 2.8;
    opacity = 0.38 + Math.random() * 0.4;
  }

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -14 - Math.random() * 50,
    radius,
    speedY: kind === "bokeh" ? 36 + Math.random() * 34 : 14 + depth * 38,
    driftAmp: 10 + depth * 28,
    driftFreq: 0.35 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2,
    opacity,
    depth,
    kind,
    rotation: Math.random() * Math.PI,
    rotSpeed: (Math.random() - 0.5) * 0.65,
  };
}

function drawBranchedCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rotation: number,
  alpha: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(248, 244, 255, ${alpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.65, r * 0.15);
  ctx.lineCap = "round";

  const arm = r * 1.38;
  const branchAt = arm * 0.56;
  const branchLen = arm * 0.4;

  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -arm);
    // Tiny dendritic crystal side-branches
    ctx.moveTo(0, -branchAt);
    ctx.lineTo(-branchLen * 0.72, -(branchAt + branchLen * 0.62));
    ctx.moveTo(0, -branchAt);
    ctx.lineTo(branchLen * 0.72, -(branchAt + branchLen * 0.62));
    ctx.stroke();
    ctx.rotate(Math.PI / 3);
  }
  // Tiny bright core glow
  ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.2).toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(0.7, r * 0.2), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function ChristmasSnowOverlay() {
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
    let flakes: Snowflake[] = [];
    let glints: Glint[] = [];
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

      const targetCount = Math.min(
        145,
        Math.max(52, Math.round((width * height) / 9200)),
      );
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () =>
          createFlake(width, height, true),
        );
      } else if (flakes.length < targetCount) {
        for (let i = flakes.length; i < targetCount; i++) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }

      if (glints.length === 0) {
        glints = Array.from({ length: 18 }, () => ({
          x: Math.random() * width,
          y: Math.random() * height * 0.72,
          phase: Math.random() * Math.PI * 2,
          speed: 1.4 + Math.random() * 1.9,
          size: 1.4 + Math.random() * 2.2,
        }));
      }
    };

    const drawFlake = (f: Snowflake, drawX: number) => {
      if (f.kind === "crystal") {
        drawBranchedCrystal(ctx, drawX, f.y, f.radius, f.rotation, f.opacity);
        return;
      }
      if (f.kind === "bokeh") {
        const grad = ctx.createRadialGradient(
          drawX,
          f.y,
          0,
          drawX,
          f.y,
          f.radius,
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${(f.opacity * 0.95).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(229, 214, 255, ${(f.opacity * 0.45).toFixed(3)})`);
        grad.addColorStop(1, "rgba(210, 190, 255, 0)");
        ctx.beginPath();
        ctx.arc(drawX, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        return;
      }
      if (f.depth > 0.58) {
        const grad = ctx.createRadialGradient(
          drawX,
          f.y,
          0,
          drawX,
          f.y,
          f.radius * 2.2,
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity.toFixed(3)})`);
        grad.addColorStop(0.42, `rgba(226, 212, 255, ${(f.opacity * 0.36).toFixed(3)})`);
        grad.addColorStop(1, "rgba(226, 212, 255, 0)");
        ctx.beginPath();
        ctx.arc(drawX, f.y, f.radius * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(drawX, f.y, f.radius, 0, Math.PI * 2);
        const rgb = f.depth > 0.3 ? "246, 242, 255" : "212, 196, 255";
        ctx.fillStyle = `rgba(${rgb}, ${f.opacity.toFixed(3)})`;
        ctx.fill();
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        drawFlake(f, f.x);
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      // Gentle ambient winter breeze gust sweeping across the hero
      const breeze = Math.sin(elapsed * 0.28) * 14 + Math.sin(elapsed * 0.11) * 8;

      // Subtle diamond ice-glint motes shimmering inside the purple rays
      for (const g of glints) {
        const twinkle = Math.pow(
          Math.max(0, Math.sin(elapsed * g.speed + g.phase)),
          3,
        );
        if (twinkle > 0.08) {
          ctx.save();
          ctx.translate(g.x, g.y);
          ctx.globalAlpha = twinkle * 0.65;
          ctx.fillStyle = "#f4ecff";
          const s = g.size * (0.7 + twinkle * 0.65);
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(s * 0.15, -s * 0.15, s, 0);
          ctx.quadraticCurveTo(s * 0.15, s * 0.15, 0, s);
          ctx.quadraticCurveTo(-s * 0.15, s * 0.15, -s, 0);
          ctx.quadraticCurveTo(-s * 0.15, -s * 0.15, 0, -s);
          ctx.fill();
          ctx.restore();
        }
      }

      for (const f of flakes) {
        f.y += f.speedY * dt;
        f.x += breeze * (0.28 + f.depth * 0.72) * dt;
        f.rotation += f.rotSpeed * dt;
        const swayX = f.x + Math.sin(elapsed * f.driftFreq + f.phase) * f.driftAmp;

        if (f.x > width + 24) f.x -= width + 48;
        if (f.x < -24) f.x += width + 48;
        if (f.y > height + 18) {
          f.y = -14;
          f.x = Math.random() * width;
        }

        drawFlake(f, swayX);
      }

      rafId = window.requestAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let inView = true;
    let visible = !document.hidden;
    const syncLoop = () => {
      if (reducedMotion) return;
      const shouldRun = inView && visible;
      if (shouldRun && !rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(frame);
      } else if (!shouldRun && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    const onVisibility = () => {
      visible = !document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (reducedMotion) {
      drawStatic();
    } else {
      syncLoop();
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-snow-canvas"
      aria-hidden="true"
    />
  );
}

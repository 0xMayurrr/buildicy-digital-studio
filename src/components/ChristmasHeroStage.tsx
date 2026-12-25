import { useEffect, useRef, type ReactNode } from "react";

type SprayParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  kind: "puff" | "flake";
};

type Sparkle = {
  x: number;
  y: number;
  size: number;
  phase: number;
  tint: string;
};

const LOOP_SECONDS = 20.0;
const SNOW_BINS = 112;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeOutBack(t: number): number {
  const x = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function easeOutElasticSoft(t: number): number {
  const x = clamp01(t);
  if (x === 0 || x === 1) return x;
  return (
    Math.pow(2, -9 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3.4)) + 1
  );
}

function drawRoundedSnowDrift(
  ctx: CanvasRenderingContext2D,
  heights: Float32Array,
  startX: number,
  endX: number,
  baseY: number,
  alpha: number,
  time: number,
) {
  if (alpha <= 0.01) return;
  const n = heights.length;
  const span = endX - startX;
  const dx = span / (n - 1);

  ctx.save();
  ctx.globalAlpha = alpha;

  // Soft purple-ink ambient drop shadow anchoring snow onto letter tops
  ctx.shadowColor = "rgba(18, 7, 36, 0.55)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 2;

  ctx.beginPath();
  ctx.moveTo(startX, baseY + 2.5);
  for (let i = 0; i < n; i++) {
    const x = startX + i * dx;
    const h = heights[i] ?? 0;
    const y = baseY - h;
    if (i === 0) {
      ctx.lineTo(x, y);
    } else {
      const px = startX + (i - 1) * dx;
      const py = baseY - (heights[i - 1] ?? 0);
      const cx = (px + x) / 2;
      ctx.quadraticCurveTo(px, py, cx, (py + y) / 2);
    }
  }
  ctx.lineTo(endX, baseY - (heights[n - 1] ?? 0));
  ctx.lineTo(endX, baseY + 2.5);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, baseY - 22, 0, baseY + 3);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.55, "#f5f1ff");
  grad.addColorStop(0.84, "#dfd5f6");
  grad.addColorStop(1, "#b9a8de");
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.shadowColor = "transparent";

  // Crisp glossy snow crest highlight along the top edge
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = startX + i * dx;
    const h = heights[i] ?? 0;
    const y = baseY - h;
    if (i === 0) ctx.moveTo(x, y);
    else {
      const px = startX + (i - 1) * dx;
      const py = baseY - (heights[i - 1] ?? 0);
      ctx.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
    }
  }
  ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Tiny sunlit ice glint specks across settled snow
  for (let i = 4; i < n - 4; i += 7) {
    const h = heights[i] ?? 0;
    if (h < 3.5) continue;
    const twinkle = Math.pow(
      Math.max(0, Math.sin(time * 2.4 + i * 1.37)),
      4,
    );
    if (twinkle > 0.25) {
      const x = startX + i * dx;
      const y = baseY - h * (0.45 + 0.35 * ((i % 3) / 2));
      ctx.fillStyle = `rgba(255, 255, 255, ${(twinkle * 0.9).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, 0.8 + twinkle * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawSnowMound(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  radiusX: number,
  radiusY: number,
  alpha: number,
) {
  if (alpha <= 0.01 || radiusX <= 1 || radiusY <= 1) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  ctx.beginPath();
  ctx.moveTo(x - radiusX, baseY + 2);
  ctx.bezierCurveTo(
    x - radiusX * 0.78,
    baseY - radiusY * 1.05,
    x - radiusX * 0.22,
    baseY - radiusY * 1.18,
    x,
    baseY - radiusY,
  );
  ctx.bezierCurveTo(
    x + radiusX * 0.34,
    baseY - radiusY * 1.24,
    x + radiusX * 0.82,
    baseY - radiusY * 0.92,
    x + radiusX,
    baseY + 2,
  );
  ctx.closePath();

  const grad = ctx.createRadialGradient(
    x - radiusX * 0.22,
    baseY - radiusY * 0.65,
    radiusY * 0.12,
    x,
    baseY - radiusY * 0.1,
    radiusX * 1.1,
  );
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.62, "#f0eaff");
  grad.addColorStop(1, "#b8a7dc");
  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle rim highlight
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.restore();
}

function drawSanta(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  scale: number,
  walkPhase: number,
  mode: "scrape" | "build" | "wave",
  alpha: number,
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);

  const bob =
    mode === "scrape"
      ? Math.abs(Math.sin(walkPhase)) * -3.6
      : mode === "build"
        ? Math.sin(walkPhase * 1.6) * -1.8
        : Math.sin(walkPhase * 0.9) * -1.4;
  const lean = mode === "scrape" ? 0.095 + Math.sin(walkPhase * 2) * 0.025 : 0;
  const stride = mode === "scrape" ? Math.sin(walkPhase) * 6.8 : 0;

  // Soft purple-ink contact shadow
  const shadowGrad = ctx.createRadialGradient(0, 1.5, 2, 0, 1.5, 22);
  shadowGrad.addColorStop(0, "rgba(18, 7, 36, 0.56)");
  shadowGrad.addColorStop(1, "rgba(18, 7, 36, 0)");
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 1.5, 22, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Articulated leather boots with crisp heel & cuff highlights
  const drawBoot = (bx: number, rot: number) => {
    ctx.save();
    ctx.translate(bx, -2);
    ctx.rotate(rot);
    ctx.fillStyle = "#17101f";
    ctx.beginPath();
    ctx.roundRect(-5, -8.5, 11.5, 8.5, 4);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.ellipse(1.5, -6.2, 3.2, 1.2, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawBoot(-6 - stride * 0.72, mode === "scrape" ? Math.sin(walkPhase) * -0.16 : 0);
  drawBoot(6 + stride * 0.72, mode === "scrape" ? Math.sin(walkPhase) * 0.16 : 0);

  // Subtle legs in velvet red trousers
  ctx.fillStyle = "#8d0c1e";
  ctx.beginPath();
  ctx.roundRect(-10 - stride * 0.45, -16, 8, 9, 3.5);
  ctx.roundRect(2 + stride * 0.45, -16, 8, 9, 3.5);
  ctx.fill();

  ctx.save();
  ctx.translate(0, bob);
  ctx.rotate(lean);

  // Back arm reaching forward to grip shovel handle
  if (mode === "scrape") {
    ctx.save();
    ctx.translate(4, -34);
    ctx.rotate(0.42 + Math.sin(walkPhase * 2) * 0.05);
    ctx.fillStyle = "#980e20";
    ctx.beginPath();
    ctx.roundRect(-3, -3.5, 16, 8.5, 4);
    ctx.fill();
    ctx.fillStyle = "#1c1324";
    ctx.beginPath();
    ctx.arc(14, 0.8, 3.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Premium snow shovel with wooden grain handle + beveled metallic blade + heaped snow!
  if (mode === "scrape" || mode === "build") {
    const pushTilt =
      mode === "scrape" ? Math.sin(walkPhase * 2) * 0.05 : -0.32;
    ctx.save();
    ctx.translate(mode === "scrape" ? 9 : 13, -24);
    ctx.rotate(pushTilt);

    // Shaft
    const woodGrad = ctx.createLinearGradient(-8, -6, 26, 17);
    woodGrad.addColorStop(0, "#dea363");
    woodGrad.addColorStop(0.55, "#b87439");
    woodGrad.addColorStop(1, "#8c5121");
    ctx.strokeStyle = woodGrad;
    ctx.lineWidth = 3.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-8, -5);
    ctx.lineTo(25, 17);
    ctx.stroke();

    // Grip bar
    ctx.strokeStyle = "#7a4419";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-11, -8.5);
    ctx.lineTo(-5.5, -1.5);
    ctx.stroke();

    // Steel blade with specular sheen
    ctx.save();
    ctx.translate(27, 18);
    ctx.rotate(-0.2);
    const bladeGrad = ctx.createLinearGradient(-5, -11, 9, 8);
    bladeGrad.addColorStop(0, "#f5f3fb");
    bladeGrad.addColorStop(0.45, "#cfc5e6");
    bladeGrad.addColorStop(1, "#8677b0");
    ctx.fillStyle = bladeGrad;
    ctx.beginPath();
    ctx.roundRect(-4.5, -11, 12.5, 17, 3.2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 0.9;
    ctx.stroke();
    // Little scoop of bright snow resting on the blade while scraping!
    if (mode === "scrape") {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.ellipse(6.5, -5, 5.2, 6.2, 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  }

  // Velvet red coat body with plush depth & purple rim light
  const coatGrad = ctx.createRadialGradient(-4, -33, 4, 2, -22, 26);
  coatGrad.addColorStop(0, "#ff4755");
  coatGrad.addColorStop(0.5, "#d81b2f");
  coatGrad.addColorStop(1, "#7e0a1a");
  ctx.fillStyle = coatGrad;
  ctx.beginPath();
  ctx.roundRect(-16.5, -42, 33, 33, 13.5);
  ctx.fill();

  // Subtle purple ambient rim glow on left edge of coat (matches hero rays!)
  ctx.strokeStyle = "rgba(202, 168, 255, 0.35)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(-6, -27, 13, Math.PI * 0.78, Math.PI * 1.38);
  ctx.stroke();

  // Fluffy center coat trim (soft cloud bumps)
  ctx.fillStyle = "#f9f6ff";
  ctx.beginPath();
  ctx.roundRect(-3.2, -40, 6.4, 28, 3.2);
  ctx.fill();

  // Bottom coat fur hem with sculpted tufts
  const hemGrad = ctx.createLinearGradient(0, -15, 0, -7);
  hemGrad.addColorStop(0, "#ffffff");
  hemGrad.addColorStop(1, "#d5c9ee");
  ctx.fillStyle = hemGrad;
  ctx.beginPath();
  ctx.roundRect(-17.5, -14.5, 35, 7.2, 3.6);
  ctx.fill();

  // Polished leather belt + gleaming gold buckle
  ctx.fillStyle = "#1c1324";
  ctx.beginPath();
  ctx.roundRect(-16.5, -25.5, 33, 5.8, 1.5);
  ctx.fill();
  const goldGrad = ctx.createLinearGradient(-5, -26.5, 5, -18.5);
  goldGrad.addColorStop(0, "#fef08a");
  goldGrad.addColorStop(0.5, "#eab308");
  goldGrad.addColorStop(1, "#a16207");
  ctx.fillStyle = goldGrad;
  ctx.beginPath();
  ctx.roundRect(-5, -26.6, 10, 8.2, 2);
  ctx.fill();
  ctx.fillStyle = "#1c1324";
  ctx.fillRect(-2.4, -24.1, 4.8, 3.4);

  // Front articulated arm
  ctx.save();
  ctx.translate(8.5, -34.5);
  const armAngle =
    mode === "wave"
      ? -1.25 + Math.sin(walkPhase * 2.8) * 0.36
      : mode === "build"
        ? -0.3 + Math.sin(walkPhase * 2) * 0.3
        : 0.45 + Math.sin(walkPhase * 2) * 0.09;
  ctx.rotate(armAngle);
  const sleeveGrad = ctx.createLinearGradient(-3, -4, 15, 5);
  sleeveGrad.addColorStop(0, "#f23042");
  sleeveGrad.addColorStop(1, "#9e1022");
  ctx.fillStyle = sleeveGrad;
  ctx.beginPath();
  ctx.roundRect(-4, -4, 18.5, 9.2, 4.6);
  ctx.fill();
  // Fluffy white wrist cuff
  ctx.fillStyle = "#f9f6ff";
  ctx.beginPath();
  ctx.roundRect(10.5, -5.2, 5.8, 11.6, 3);
  ctx.fill();
  // Mitten + thumb
  ctx.fillStyle = "#1c1324";
  ctx.beginPath();
  ctx.arc(17.5, 0.8, 4.4, 0, Math.PI * 2);
  ctx.arc(16.2, -3.1, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Warm sculpted face
  const faceGrad = ctx.createRadialGradient(2, -52, 2, 0, -49, 13);
  faceGrad.addColorStop(0, "#ffe8d6");
  faceGrad.addColorStop(1, "#f2bea0");
  ctx.fillStyle = faceGrad;
  ctx.beginPath();
  ctx.arc(0, -49.5, 11.8, 0, Math.PI * 2);
  ctx.fill();

  // Rosy cheek + joyful nose
  ctx.fillStyle = "rgba(244, 63, 94, 0.36)";
  ctx.beginPath();
  ctx.ellipse(6.2, -46.8, 3.6, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e06d66";
  ctx.beginPath();
  ctx.arc(10.2, -48.6, 2.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.42)";
  ctx.beginPath();
  ctx.arc(9.4, -49.5, 0.9, 0, Math.PI * 2);
  ctx.fill();

  // Eye + tiny gold glasses glint
  ctx.fillStyle = "#1a1122";
  ctx.beginPath();
  ctx.arc(5.1, -51.4, 1.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(5.5, -51.9, 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(250, 204, 21, 0.72)";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.arc(5.1, -51.4, 3.2, 0, Math.PI * 2);
  ctx.stroke();

  // Sculpted layered white beard & curling mustache
  const beardGrad = ctx.createLinearGradient(0, -45, 0, -29);
  beardGrad.addColorStop(0, "#ffffff");
  beardGrad.addColorStop(1, "#ddd3f2");
  ctx.fillStyle = beardGrad;
  ctx.beginPath();
  ctx.arc(2.5, -41.5, 10.2, -0.05, Math.PI + 0.05);
  ctx.arc(8.2, -43.2, 4.9, 0, Math.PI * 2);
  ctx.arc(-2.5, -42.5, 4.6, 0, Math.PI * 2);
  ctx.arc(3.2, -35.8, 5.4, 0, Math.PI * 2);
  ctx.fill();
  // Mustache
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(7.5, -45.5, 5.2, 2.2, 0.16, 0, Math.PI * 2);
  ctx.fill();

  // Velvet Santa hat with drooping tail & bouncing pom-pom
  const hatGrad = ctx.createLinearGradient(-16, -70, 6, -50);
  hatGrad.addColorStop(0, "#ff4d5a");
  hatGrad.addColorStop(0.55, "#d81b2f");
  hatGrad.addColorStop(1, "#850b1c");
  ctx.fillStyle = hatGrad;
  ctx.beginPath();
  ctx.moveTo(-11.5, -55);
  ctx.bezierCurveTo(-9, -74, 8, -72, 9, -66);
  ctx.bezierCurveTo(-12, -68, -20, -61, -22, -49);
  ctx.closePath();
  ctx.fill();

  const pomWag = Math.sin(walkPhase * 1.7) * 2.5;
  const pomGrad = ctx.createRadialGradient(-23.5, -50 + pomWag * 0.45, 0.8, -22, -48.5 + pomWag * 0.45, 5);
  pomGrad.addColorStop(0, "#ffffff");
  pomGrad.addColorStop(1, "#cfc3ea");
  ctx.fillStyle = pomGrad;
  ctx.beginPath();
  ctx.arc(-22, -48.5 + pomWag * 0.45, 4.6, 0, Math.PI * 2);
  ctx.fill();

  // Hat fluffy brim
  ctx.fillStyle = hemGrad;
  ctx.beginPath();
  ctx.roundRect(-13.2, -58.5, 26.5, 7, 3.8);
  ctx.fill();

  ctx.restore();
  ctx.restore();
}

function drawSnowman(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  scale: number,
  progress: number,
  wavePhase: number,
  alpha: number,
) {
  if (alpha <= 0.01 || progress <= 0.01) return;

  const baseP = easeOutBack(clamp01(progress / 0.34));
  const midP = easeOutElasticSoft(clamp01((progress - 0.24) / 0.42));
  const headP = easeOutElasticSoft(clamp01((progress - 0.48) / 0.4));
  const detailP = easeOutBack(clamp01((progress - 0.72) / 0.28));

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);

  // Soft purple-ink ambient shadow on letter top
  const shGrad = ctx.createRadialGradient(0, 1.5, 2, 0, 1.5, 24 * Math.min(1, baseP));
  shGrad.addColorStop(0, "rgba(18, 7, 36, 0.56)");
  shGrad.addColorStop(1, "rgba(18, 7, 36, 0)");
  ctx.fillStyle = shGrad;
  ctx.beginPath();
  ctx.ellipse(0, 1.5, 24 * Math.min(1, baseP), 4.8, 0, 0, Math.PI * 2);
  ctx.fill();

  const drawSnowball = (cy: number, r: number, s: number, squash = 1) => {
    if (s <= 0.02) return;
    ctx.save();
    ctx.translate(0, cy);
    ctx.scale(s * (1 / squash), s * squash);
    const g = ctx.createRadialGradient(
      -r * 0.34,
      -r * 0.36,
      r * 0.1,
      0,
      r * 0.12,
      r * 1.12,
    );
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.58, "#f3efff");
    g.addColorStop(0.86, "#d7cbf2");
    g.addColorStop(1, "#aa96d6");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    // Subtle sunlit top specular rim
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(0, 0, r - 0.5, Math.PI * 1.1, Math.PI * 1.72);
    ctx.stroke();
    ctx.restore();
  };

  // Bottom snowball
  const baseSquash = 1 - Math.sin(clamp01(progress / 0.34) * Math.PI) * 0.1;
  drawSnowball(-14.8, 16.5, baseP, baseSquash);

  // Middle torso snowball
  if (midP > 0.01) {
    const dropOffset = (1 - Math.min(1, midP)) * -22;
    drawSnowball(-36 + dropOffset, 12.6, Math.min(1.06, midP));
  }

  // Organic branched twig arms
  if (detailP > 0.05) {
    ctx.save();
    ctx.strokeStyle = "#5c3921";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.globalAlpha = alpha * Math.min(1, detailP);

    // Left arm
    ctx.beginPath();
    ctx.moveTo(-11, -37);
    ctx.lineTo(-26, -44 + Math.sin(wavePhase) * 2.5);
    ctx.moveTo(-20.5, -41.5);
    ctx.lineTo(-24.5, -48.5);
    ctx.moveTo(-23, -43);
    ctx.lineTo(-28.5, -41.5);
    ctx.stroke();

    // Right arm waving cheerfully
    ctx.save();
    ctx.translate(11, -37);
    ctx.rotate(-0.38 + Math.sin(wavePhase * 1.8) * 0.3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(17.5, -7.5);
    ctx.moveTo(11.5, -5);
    ctx.lineTo(15, -12.5);
    ctx.moveTo(14.5, -6.2);
    ctx.lineTo(19.5, -5);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  // Glossy coal buttons on torso
  if (midP > 0.65) {
    const ba = clamp01((midP - 0.65) / 0.35);
    ctx.save();
    ctx.globalAlpha = alpha * ba;
    for (const by of [-38.5, -32.2]) {
      ctx.fillStyle = "#171022";
      ctx.beginPath();
      ctx.arc(0, by, 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.arc(-0.5, by - 0.5, 0.55, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Knitted Buildicy-purple scarf with fringe!
  if (midP > 0.52) {
    const scarfA = clamp01((midP - 0.52) / 0.38);
    ctx.save();
    ctx.globalAlpha = alpha * scarfA;

    const scarfGrad = ctx.createLinearGradient(-12, -48, 12, -41);
    scarfGrad.addColorStop(0, "#6d28d9");
    scarfGrad.addColorStop(0.5, "#8b5cf6");
    scarfGrad.addColorStop(1, "#5b21b6");
    ctx.fillStyle = scarfGrad;
    ctx.beginPath();
    ctx.roundRect(-11.4, -47.8, 22.8, 6.2, 3.1);
    ctx.fill();

    // Subtle knit stripe highlight
    ctx.strokeStyle = "rgba(233, 213, 255, 0.55)";
    ctx.lineWidth = 1;
    ctx.setLineDash([2.2, 2.2]);
    ctx.beginPath();
    ctx.moveTo(-8.5, -44.7);
    ctx.lineTo(8.5, -44.7);
    ctx.stroke();
    ctx.setLineDash([]);

    // Fluttering scarf tail + fringe tassels
    const flutter = Math.sin(wavePhase * 1.6) * 2.6;
    ctx.fillStyle = "#7c3aed";
    ctx.beginPath();
    ctx.moveTo(5, -42.5);
    ctx.quadraticCurveTo(10.5, -35, 8.2 + flutter, -26);
    ctx.lineTo(14.2 + flutter, -26.8);
    ctx.quadraticCurveTo(15, -35, 10, -42.5);
    ctx.closePath();
    ctx.fill();

    // Tiny white fringe tassels
    ctx.strokeStyle = "#f3e8ff";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(9 + flutter, -26);
    ctx.lineTo(8.6 + flutter, -23.2);
    ctx.moveTo(11.3 + flutter, -26.3);
    ctx.lineTo(11.1 + flutter, -23.4);
    ctx.moveTo(13.5 + flutter, -26.6);
    ctx.lineTo(13.6 + flutter, -23.6);
    ctx.stroke();

    ctx.restore();
  }

  // Head snowball + expressive face + beveled Buildicy velvet top hat
  if (headP > 0.01) {
    const dropOffset = (1 - Math.min(1, headP)) * -24;
    const hy = -55.8 + dropOffset;
    drawSnowball(hy, 10, Math.min(1.05, headP));

    if (detailP > 0.05) {
      ctx.save();
      ctx.globalAlpha = alpha * Math.min(1, detailP);

      // Glossy coal eyes with bright catchlight
      for (const ex of [-3.6, 3.6]) {
        ctx.fillStyle = "#160e20";
        ctx.beginPath();
        ctx.arc(ex, hy - 2.3, 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(ex - 0.5, hy - 2.8, 0.52, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rosy cold-weather cheeks
      ctx.fillStyle = "rgba(244, 114, 182, 0.28)";
      ctx.beginPath();
      ctx.ellipse(-5.8, hy + 1.4, 2.2, 1.4, 0, 0, Math.PI * 2);
      ctx.ellipse(5.8, hy + 1.4, 2.2, 1.4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Happy smile dots
      ctx.fillStyle = "#160e20";
      ctx.beginPath();
      ctx.arc(-3.2, hy + 3.4, 0.9, 0, Math.PI * 2);
      ctx.arc(0, hy + 4.5, 0.9, 0, Math.PI * 2);
      ctx.arc(3.2, hy + 3.4, 0.9, 0, Math.PI * 2);
      ctx.fill();

      // Sculpted shaded carrot nose
      const noseGrad = ctx.createLinearGradient(0, hy - 1, 12, hy + 2.5);
      noseGrad.addColorStop(0, "#fdba74");
      noseGrad.addColorStop(0.55, "#f97316");
      noseGrad.addColorStop(1, "#c2410c");
      ctx.fillStyle = noseGrad;
      ctx.beginPath();
      ctx.moveTo(0, hy - 0.8);
      ctx.lineTo(12.2, hy + 1.2);
      ctx.lineTo(0, hy + 2.8);
      ctx.closePath();
      ctx.fill();

      // Velvet mini top hat with Buildicy purple satin band & gold clasp
      ctx.save();
      ctx.translate(0, hy - 9.8);
      ctx.rotate(0.08);
      ctx.fillStyle = "#160f22";
      ctx.beginPath();
      ctx.roundRect(-11.5, -1.8, 23, 3.6, 1.8);
      ctx.fill();
      const hatGrad = ctx.createLinearGradient(-7, -14, 7, -1);
      hatGrad.addColorStop(0, "#31204a");
      hatGrad.addColorStop(0.55, "#191126");
      hatGrad.addColorStop(1, "#0d0815");
      ctx.fillStyle = hatGrad;
      ctx.beginPath();
      ctx.roundRect(-7.2, -13.5, 14.4, 12.2, 2.2);
      ctx.fill();
      // Purple satin ribbon
      ctx.fillStyle = "#9333ea";
      ctx.fillRect(-7.2, -4.6, 14.4, 3);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(-1.8, -4.9, 3.6, 3.6);
      ctx.restore();

      ctx.restore();
    }
  }

  ctx.restore();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  alpha: number,
  tint: string,
) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = tint;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.14, -size * 0.14, size, 0);
  ctx.quadraticCurveTo(size * 0.14, size * 0.14, 0, size);
  ctx.quadraticCurveTo(-size * 0.14, size * 0.14, -size, 0);
  ctx.quadraticCurveTo(-size * 0.14, -size * 0.14, 0, -size);
  ctx.fill();
  ctx.restore();
}

export function ChristmasHeroStage({
  enabled = true,
  children,
}: {
  enabled?: boolean;
  children: ReactNode;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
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
    let rafId = 0;
    let lastTime = performance.now();
    let cycleTime = 0;
    let spray: SprayParticle[] = [];
    let sprayCooldown = 0;
    let stepCooldown = 0;

    // Multi-harmonic organic snowdrift profile
    const driftShape = new Float32Array(SNOW_BINS);
    for (let i = 0; i < SNOW_BINS; i++) {
      const u = i / (SNOW_BINS - 1);
      const edgeFade = Math.sin(u * Math.PI);
      const bump =
        0.54 +
        0.24 * Math.sin(u * 17.5 + 0.4) +
        0.14 * Math.sin(u * 35.2 + 1.9) +
        0.08 * Math.cos(u * 53.7 + 0.8);
      driftShape[i] = Math.max(0.18, Math.pow(edgeFade, 0.3) * bump);
    }

    const currentSnow = new Float32Array(SNOW_BINS);

    const sparkles: Sparkle[] = [
      { x: -26, y: -68, size: 7.5, phase: 0.2, tint: "#f5edff" },
      { x: 25, y: -79, size: 9, phase: 1.4, tint: "#d8b4fe" },
      { x: -18, y: -26, size: 5.5, phase: 2.3, tint: "#fef08a" },
      { x: 28, y: -34, size: 6.5, phase: 0.9, tint: "#ffffff" },
      { x: 4, y: -88, size: 6, phase: 3.1, tint: "#fef08a" },
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawScene = (t: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      const baseY = height - 4;
      // Rail stretches seamlessly from the right edge of the Christmas tree B across UILDICY behind the Y hat!
      const isNarrow = width < 460;
      const startX = width * (isNarrow ? 0.138 : 0.148);
      const endX = width * (isNarrow ? 0.855 : 0.84);
      const scale = clamp01((width - 220) / 760) * 0.56 + 0.42;
      const maxDriftH = (isNarrow ? 5 : 8) + scale * 7;

      // Crisp luminous horizontal snow-frost rail matching the reference hero line
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
      ctx.shadowColor = "rgba(216, 180, 254, 0.55)";
      ctx.shadowBlur = 8;
      ctx.lineWidth = Math.max(2, scale * 3);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(startX, baseY);
      ctx.lineTo(endX, baseY);
      ctx.stroke();
      ctx.restore();

      // 20s choreographed premium loop:
      //  0.0 -  4.2s : Snow accumulates organically across the UILDICY rail
      //  4.2 - 11.4s : Santa walks from B -> toward Y scraping snow with powder spray
      // 11.4 - 14.8s : Snow mound stacks with elastic bounce into Buildicy Snowman near C/Y
      // 14.8 - 18.6s : Santa & Snowman wave together amidst sparkles
      // 18.6 - 20.0s : Soft fade & seamless reset
      const snowIn = clamp01(t / 4.0);
      const scrapeP = easeInOutCubic((t - 4.2) / 7.2);
      const fadeOut = 1 - clamp01((t - 18.6) / 1.4);

      const santaStartX = startX + width * 0.02;
      const santaStopX = width * 0.685;
      const santaX =
        t < 4.2
          ? santaStartX
          : t <= 11.4
            ? santaStartX + scrapeP * (santaStopX - santaStartX)
            : santaStopX;
      const shovelX = santaX + 38 * scale;
      const snowmanX = width * 0.785;

      for (let i = 0; i < SNOW_BINS; i++) {
        const bx = startX + (i / (SNOW_BINS - 1)) * (endX - startX);
        const targetFull = (driftShape[i] ?? 0.5) * maxDriftH * snowIn;
        if (t < 4.2) {
          currentSnow[i] = targetFull;
        } else if (t <= 11.4) {
          currentSnow[i] =
            bx < shovelX
              ? (driftShape[i] ?? 0.5) * 2.2 * scale
              : (driftShape[i] ?? 0.5) * maxDriftH;
        } else {
          currentSnow[i] = (driftShape[i] ?? 0.5) * 2.4 * scale;
        }
      }

      drawRoundedSnowDrift(
        ctx,
        currentSnow,
        startX,
        endX,
        baseY,
        fadeOut * (0.28 + snowIn * 0.72),
        t,
      );

      if (t >= 4.4 && t <= 12.1) {
        const moundProgress = clamp01((t - 4.4) / 6.8);
        const moundFade = t > 11.3 ? 1 - clamp01((t - 11.3) / 0.8) : 1;
        const moundX = Math.min(shovelX + 12 * scale, snowmanX);
        drawSnowMound(
          ctx,
          moundX,
          baseY,
          (12 + moundProgress * 23) * scale,
          (6 + moundProgress * 19) * scale,
          moundFade * fadeOut,
        );
      }

      // Rich powder spray & crisp ice chips flying off Santa's shovel
      if (t >= 4.6 && t <= 11.2 && dt > 0) {
        sprayCooldown -= dt;
        while (sprayCooldown <= 0) {
          sprayCooldown += 0.032;
          const isPuff = Math.random() > 0.55;
          spray.push({
            x: shovelX + (Math.random() - 0.35) * 14 * scale,
            y: baseY - 3 - Math.random() * 11 * scale,
            vx: (40 + Math.random() * 92) * scale,
            vy: -(48 + Math.random() * 105) * scale,
            r: (isPuff ? 2.6 + Math.random() * 3.4 : 1.2 + Math.random() * 1.9) * scale,
            life: 0,
            maxLife: (isPuff ? 0.55 : 0.42) + Math.random() * 0.32,
            kind: isPuff ? "puff" : "flake",
          });
        }
        // Subtle tiny snow puffs kicking up behind Santa's boots!
        stepCooldown -= dt;
        while (stepCooldown <= 0) {
          stepCooldown += 0.22;
          spray.push({
            x: santaX - 8 * scale,
            y: baseY - 2,
            vx: -(18 + Math.random() * 24) * scale,
            vy: -(16 + Math.random() * 24) * scale,
            r: (2.2 + Math.random() * 2.4) * scale,
            life: 0,
            maxLife: 0.48,
            kind: "puff",
          });
        }
      }

      const alive: SprayParticle[] = [];
      for (const p of spray) {
        p.life += dt;
        if (p.life < p.maxLife) {
          p.vy += (p.kind === "puff" ? 130 : 255) * dt * scale;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const frac = 1 - p.life / p.maxLife;
          const pa = frac * fadeOut * (p.kind === "puff" ? 0.55 : 0.94);
          ctx.beginPath();
          ctx.arc(
            p.x,
            p.y,
            p.kind === "puff" ? p.r * (0.75 + (1 - frac) * 0.85) : p.r * (0.65 + frac * 0.35),
            0,
            Math.PI * 2,
          );
          ctx.fillStyle = `rgba(255, 255, 255, ${pa.toFixed(3)})`;
          ctx.fill();
          alive.push(p);
        }
      }
      spray = alive;

      const snowmanProgress = clamp01((t - 11.35) / 2.9);
      if (snowmanProgress > 0) {
        drawSnowman(
          ctx,
          snowmanX,
          baseY,
          scale * 0.98,
          snowmanProgress,
          t * 3.1,
          fadeOut,
        );
      }

      if (t >= 13.9 && t <= 18.8) {
        const sparkEnvelope = Math.sin(clamp01((t - 13.9) / 4.9) * Math.PI);
        for (const s of sparkles) {
          const twinkle = 0.4 + 0.6 * Math.sin(t * 6.8 + s.phase);
          drawSparkle(
            ctx,
            snowmanX + s.x * scale,
            baseY + s.y * scale,
            s.size * scale * (0.7 + twinkle * 0.45),
            sparkEnvelope * twinkle * fadeOut,
            s.tint,
          );
        }
      }

      if (t >= 4.1) {
        const santaIn = clamp01((t - 4.1) / 0.45);
        const mode: "scrape" | "build" | "wave" =
          t < 11.4 ? "scrape" : t < 14.5 ? "build" : "wave";
        const walkPhase = t < 11.4 ? t * 7.8 : t * 2.6;
        drawSanta(ctx, santaX, baseY, scale * 0.98, walkPhase, mode, santaIn * fadeOut);
      }
    };

    const drawStaticFestive = () => {
      ctx.clearRect(0, 0, width, height);
      const baseY = height - 4;
      const isNarrow = width < 460;
      const startX = width * (isNarrow ? 0.138 : 0.148);
      const endX = width * (isNarrow ? 0.855 : 0.84);
      const scale = clamp01((width - 220) / 760) * 0.56 + 0.42;

      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
      ctx.lineWidth = Math.max(2, scale * 3);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(startX, baseY);
      ctx.lineTo(endX, baseY);
      ctx.stroke();
      ctx.restore();

      for (let i = 0; i < SNOW_BINS; i++) {
        currentSnow[i] = (driftShape[i] ?? 0.5) * (4 + scale * 3);
      }
      drawRoundedSnowDrift(ctx, currentSnow, startX, endX, baseY, 0.85, 0);
      drawSnowman(ctx, width * 0.785, baseY, scale * 0.98, 1, 0, 1);
      drawSanta(ctx, width * 0.685, baseY, scale * 0.98, 0, "wave", 1);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawStaticFestive();
    });
    ro.observe(canvas);

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      cycleTime = (cycleTime + dt) % LOOP_SECONDS;
      drawScene(cycleTime, dt);
      rafId = window.requestAnimationFrame(frame);
    };

    if (reducedMotion) {
      drawStaticFestive();
    } else {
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
  }, [enabled]);

  return (
    <div className={`hero-title-stage${enabled ? " is-christmas" : ""}`}>
      {enabled && (
        <>
          <canvas
            ref={canvasRef}
            className="hero-christmas-canvas"
            aria-hidden="true"
          />
          <img
            src="/images/santa-hat.webp"
            alt=""
            className="hero-santa-hat"
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
            width={560}
            height={410}
          />
        </>
      )}
      {children}
    </div>
  );
}

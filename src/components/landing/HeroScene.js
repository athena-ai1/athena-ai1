import { useEffect, useRef } from "react";

// ─── Emotion segments (Plutchik wheel) ───────────────────────────────────
const EMOTIONS = [
  { label: "JOY",          startAngle: 0,    color: [255, 60,  60 ] },
  { label: "ANTICIPATION", startAngle: 45,   color: [255, 140, 0  ] },
  { label: "ANGER",        startAngle: 90,   color: [200, 0,   180] },
  { label: "DISGUST",      startAngle: 135,  color: [130, 0,   255] },
  { label: "SADNESS",      startAngle: 180,  color: [0,   120, 255] },
  { label: "FEAR",         startAngle: 225,  color: [0,   200, 255] },
  { label: "SURPRISE",     startAngle: 270,  color: [0,   255, 140] },
  { label: "TRUST",        startAngle: 315,  color: [255, 200, 0  ] },
];

function lerpColor(c1, c2, t) {
  return [
    Math.round(c1[0] + (c2[0] - c1[0]) * t),
    Math.round(c1[1] + (c2[1] - c1[1]) * t),
    Math.round(c1[2] + (c2[2] - c1[2]) * t),
  ];
}

function getColorAtAngle(deg) {
  const norm = ((deg % 360) + 360) % 360;
  for (let i = 0; i < EMOTIONS.length; i++) {
    const curr = EMOTIONS[i];
    const next = EMOTIONS[(i + 1) % EMOTIONS.length];
    const start = curr.startAngle;
    const end = next.startAngle > curr.startAngle ? next.startAngle : next.startAngle + 360;
    const d = norm >= start ? norm : norm + 360;
    if (d >= start && d < end) {
      const t = (d - start) / (end - start);
      return lerpColor(curr.color, next.color, t);
    }
  }
  return [255, 255, 255];
}

function buildBars(BAR_COUNT) {
  return Array.from({ length: BAR_COUNT }, (_, i) => {
    const t = i / BAR_COUNT;
    const angleDeg = t * 360;
    const segT = (t * 8) % 1;
    const baseH = 0.15 + Math.sin(segT * Math.PI) * 0.85;
    const noise = Math.sin(i * 0.31) * 0.09 + Math.cos(i * 0.17) * 0.07;
    const normH = Math.max(0.05, baseH + noise);
    return { angleDeg, normH, color: getColorAtAngle(angleDeg) };
  });
}

export default function HeroScene() {
  const mainRef  = useRef(null);
  const grainRef = useRef(null);

  // ── Main scene ─────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = mainRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let rotation = 0;
    const bars = buildBars(220);

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (ts) => {
      const time = ts * 0.001;
      rotation += 0.0022;

      const W = canvas.width;
      const H = canvas.height;

      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, W, H);

      const cx = W * 0.5;
      const cy = H * 0.54;
      const RX = Math.min(W, H) * 0.36;
      const RY = RX * 0.27;
      const maxBarH = Math.min(W, H) * 0.28;

      // ── orbital rings
      for (let r = 0; r < 12; r++) {
        const f = (r + 1) / 12;
        ctx.beginPath();
        ctx.ellipse(cx, cy, RX * (0.25 + f * 0.9), RY * (0.25 + f * 0.9), 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(140,155,255,${0.015 + f * 0.04})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // ── spokes
      for (let s = 0; s < 36; s++) {
        const a = (s / 36) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * RX * 0.12, cy + Math.sin(a) * RY * 0.12);
        ctx.lineTo(cx + Math.cos(a) * RX * 1.06, cy + Math.sin(a) * RY * 1.06);
        ctx.strokeStyle = "rgba(255,255,255,0.01)";
        ctx.lineWidth = 0.4;
        ctx.stroke();
      }

      // ── sort back→front by depth
      const sorted = bars.map((bar) => {
        const wa = (bar.angleDeg * Math.PI / 180) + rotation;
        const depth = Math.sin(wa); // -1 back, +1 front
        return { ...bar, wa, depth };
      }).sort((a, b) => a.depth - b.depth);

      // ── draw bars
      for (const bar of sorted) {
        const cosA = Math.cos(bar.wa);
        const sinA = Math.sin(bar.wa);

        const bx = cx + cosA * RX;
        const by = cy + sinA * RY;

        const depthFactor = 0.38 + (bar.depth + 1) * 0.31;
        const wave = 1 + Math.sin(time * 0.5 + bar.angleDeg * 0.08) * 0.055;
        const barH = bar.normH * maxBarH * depthFactor * wave;

        const tx = bx;
        const ty = by - barH;

        const [r, g, b] = bar.color;
        const br = 0.25 + (bar.depth + 1) * 0.38;
        const alpha = (0.35 + (bar.depth + 1) * 0.28) * (0.72 + Math.sin(time * 0.6 + bar.angleDeg * 0.05) * 0.14);

        const grad = ctx.createLinearGradient(bx, by, tx, ty);
        grad.addColorStop(0,   `rgba(${Math.round(r*br)},${Math.round(g*br)},${Math.round(b*br)},0)`);
        grad.addColorStop(0.35, `rgba(${Math.round(r*br)},${Math.round(g*br)},${Math.round(b*br)},${alpha * 0.5})`);
        grad.addColorStop(1,   `rgba(${Math.round(r*br)},${Math.round(g*br)},${Math.round(b*br)},${alpha})`);

        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.8 + (bar.depth + 1) * 0.45;
        ctx.stroke();

        // glowing tip
        const dotR = 1.0 + (bar.depth + 1) * 1.1;
        const grd = ctx.createRadialGradient(tx, ty, 0, tx, ty, dotR * 3);
        grd.addColorStop(0, `rgba(${r},${g},${b},${alpha * 1.3})`);
        grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.beginPath();
        ctx.arc(tx, ty, dotR * 3, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      }

      // ── labels
      ctx.font = "600 9px 'Courier New', monospace";

      const lps = [
        { label: "JOY",          x: cx,             y: cy + RY * 1.75, align: "center", color: EMOTIONS[0].color },
        { label: "ANTICIPATION", x: cx + RX * 1.12, y: cy + RY * 1.4,  align: "left",   color: EMOTIONS[1].color },
        { label: "ANGER",        x: cx + RX * 1.28, y: cy + RY * 0.1,  align: "left",   color: EMOTIONS[2].color },
        { label: "DISGUST",      x: cx + RX * 1.12, y: cy - RY * 1.6,  align: "left",   color: EMOTIONS[3].color },
        { label: "SADNESS",      x: cx,             y: cy - RY * 2.9,  align: "center", color: EMOTIONS[4].color },
        { label: "FEAR",         x: cx - RX * 1.28, y: cy + RY * 0.1,  align: "right",  color: EMOTIONS[5].color },
        { label: "SURPRISE",     x: cx - RX * 1.12, y: cy - RY * 1.6,  align: "right",  color: EMOTIONS[6].color },
        { label: "TRUST",        x: cx - RX * 1.12, y: cy + RY * 1.4,  align: "right",  color: EMOTIONS[7].color },
      ];

      for (const lp of lps) {
        const [r, g, b] = lp.color;
        ctx.fillStyle = `rgba(${r},${g},${b},0.72)`;
        ctx.textAlign  = lp.align;
        ctx.fillText(lp.label, lp.x, lp.y);
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // ── Film grain ─────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = grainRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let frame = 0;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // offscreen tiny canvas scaled up for cheap grain
    const off = document.createElement("canvas");

    const drawGrain = () => {
      frame++;
      if (frame % 3 === 0) {
        const W = canvas.width, H = canvas.height;
        const SCALE = 4;
        const gW = Math.ceil(W / SCALE);
        const gH = Math.ceil(H / SCALE);
        off.width  = gW;
        off.height = gH;
        const octx = off.getContext("2d");
        const img  = octx.createImageData(gW, gH);
        const d    = img.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = (Math.random() * 2 - 1) * 255;
          d[i] = d[i+1] = d[i+2] = 128 + v;
          d[i+3] = Math.random() < 0.45 ? 0 : Math.floor(Math.random() * 20 + 4);
        }
        octx.putImageData(img, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(off, 0, 0, W, H);
      }
      raf = requestAnimationFrame(drawGrain);
    };

    drawGrain();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        background: "#000",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      <canvas
        ref={mainRef}
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100%",
        }}
      />
      <canvas
        ref={grainRef}
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100%",
          mixBlendMode: "overlay",
          opacity: 0.5,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
import { useCallback, useEffect, useRef } from 'react'

const RAMP = ' .:-=+*cxoaX#%&@';
const WORLD_W = 1000;
const WORLD_H = 1100;
const FPS = 30;
const OPEN_DUR = 3.4;

const STEM_START = 0, STEM_DUR = 2.6;
const LEAF_START = 1.0;
const BUD_START = 2.2;
const BLUSH_START = 3.6;
const LILY_OPEN_START = 5.0, LILY_OPEN_GAP = 0.85, LILY_OPEN_DUR = 3.2;
const RUSCUS_START = 0.6;
const GYP_START = 2.4;

const LILY_PALETTE = {
  petal: '#f39ab2',
  edge: '#f9c3d2',
  blush: '#d99aa6',
  throat: '#c9dc78',
  vein: 'rgba(170,40,80,0.45)',
  anther: '#4a1d10',
  spots: true,
};

const PETAL_COLORS = {
  rose: '#d6182c',
  tulip: '#df2a6c',
  sunflower: '#fbbf24',
  lily: '#f39ab2',
  daisy: '#fef3c7',
  lavender: '#9b6be8',
  peony: '#f8c3cd',
  gerbera: '#e17055',
  poppy: '#d63031',
  iris: '#8e44ad',
};

const CENTER_COLORS = {
  rose: '#7f1d1d',
  tulip: '#7e22ce',
  sunflower: '#78350f',
  lily: '#c9dc78',
  daisy: '#d97706',
  lavender: '#5b21b6',
  peony: '#a67ba3',
  gerbera: '#b34a3a',
  poppy: '#8e141b',
  iris: '#5b2c6f',
};

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (T, start, dur) => clamp((T - start) / dur, 0, 1);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const rad = (d) => (d * Math.PI) / 180;

function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function rgbOf(c) {
  if (c[0] === '#') {
    const n = parseInt(c.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return c.match(/\d+/g).slice(0, 3).map(Number);
}
function mix(a, b, t) {
  const A = rgbOf(a), B = rgbOf(b);
  return `rgb(${Math.round(lerp(A[0], B[0], t))},${Math.round(lerp(A[1], B[1], t))},${Math.round(lerp(A[2], B[2], t))})`;
}
function bez(p, t) {
  const u = 1 - t;
  return [
    u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0],
    u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1],
  ];
}
function bezAngle(p, t) {
  const a = bez(p, Math.max(0, t - 0.01)), b = bez(p, Math.min(1, t + 0.01));
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
}

let T = 0;
function sway(x, y) {
  const lift = clamp((1090 - y) / 800, 0, 1);
  return [x + Math.sin(T * 0.9 + y * 0.006) * 8 * lift + Math.sin(T * 0.43 + x * 0.004) * 4 * lift, y];
}

function strokeCurve(g, pts, from, upto, width, color) {
  if (upto <= from) return;
  const N = 36;
  g.beginPath();
  for (let i = 0; i <= N; i++) {
    const p = bez(pts, lerp(from, upto, i / N));
    const q = sway(p[0], p[1]);
    i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]);
  }
  g.lineWidth = width;
  g.strokeStyle = color;
  g.lineCap = 'round';
  g.stroke();
}

function leafShape(g, L, W, bend) {
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(L * 0.25, -W, L * 0.7, -W * 0.8 + bend * 0.5, L, bend);
  g.bezierCurveTo(L * 0.7, W * 0.8 + bend * 0.5, L * 0.25, W, 0, 0);
}

function drawLeaf(g, stem, t, side, start, scale = 1) {
  const p = easeOut(prog(T, start, 1.4));
  if (!p) return;
  const a = bez(stem, t);
  const [x, y] = sway(a[0], a[1]);
  const ang = bezAngle(stem, t) + side * rad(32);
  const L = 76 * scale * p, W = 15 * scale * p;
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  leafShape(g, L, W, side * L * 0.14);
  const grad = g.createLinearGradient(0, -W, L, W);
  grad.addColorStop(0, '#2a5a26');
  grad.addColorStop(0.55, '#59a642');
  grad.addColorStop(1, '#84cc56');
  g.fillStyle = grad;
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.6)';
  g.lineWidth = 4;
  g.stroke();
  g.strokeStyle = 'rgba(165, 225, 115, 0.55)';
  g.lineWidth = 2.5;
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(L * 0.88, side * L * 0.11);
  g.stroke();
  g.restore();
}

function drawLavenderFloret(g, x, y, rx, ry, angle, shade, open) {
  const k = 0.35 + 0.65 * open;
  const pos = sway(x, y);
  g.save();
  g.translate(pos[0], pos[1]);
  g.rotate(angle);
  g.scale(k, k);

  for (let i = -1; i <= 1; i++) {
    g.save();
    g.rotate(i * rad(36));
    g.beginPath();
    g.ellipse(0, -ry * 0.48, rx * 0.58, ry * 0.72, 0, 0, Math.PI * 2);
    g.fillStyle = shade === 'light' ? '#cfa8ff' : shade === 'mid' ? '#9f68f2' : '#6532ba';
    g.fill();
    g.strokeStyle = 'rgba(22, 6, 48, 0.75)';
    g.lineWidth = 3.2;
    g.stroke();
    g.restore();
  }

  g.beginPath();
  g.ellipse(0, 0, rx * 0.76, ry * 0.62, 0, 0, Math.PI * 2);
  g.fillStyle = shade === 'light' ? '#e1c4ff' : shade === 'mid' ? '#b47eff' : '#854ce3';
  g.fill();
  g.strokeStyle = 'rgba(22, 6, 48, 0.75)';
  g.lineWidth = 3.2;
  g.stroke();

  g.beginPath();
  g.ellipse(0, -ry * 0.15, rx * 0.28, ry * 0.22, 0, 0, Math.PI * 2);
  g.fillStyle = '#f3e5ff';
  g.fill();

  g.restore();
}

function drawLavenderSpike(g, basePts, tipAngle, length, tiers, start, openAt, widthScale = 1) {
  const sp = easeInOut(prog(T, start, 2.2));
  if (!sp) return;
  strokeCurve(g, basePts, 0, sp, 7.5 * widthScale, '#4b8634');

  const open = easeInOut(prog(T, openAt, 2.5));
  if (sp < 0.7 || open <= 0) return;

  const top = bez(basePts, 1);
  const perp = tipAngle + Math.PI / 2;

  for (let i = 0; i < tiers; i++) {
    const tFrac = i / Math.max(1, tiers - 1);
    const tierDelay = tFrac * 0.42;
    const tp = easeOut(clamp((open - tierDelay) / (1 - tierDelay), 0, 1));
    if (tp <= 0) continue;

    const dist = lerp(length * 0.12, length, tFrac);
    const cx = top[0] + Math.cos(tipAngle) * dist;
    const cy = top[1] + Math.sin(tipAngle) * dist;
    const taper = (1 - tFrac * 0.45) * widthScale;
    const rx = 19 * taper * tp;
    const ry = 16 * taper * tp;

    if (i < tiers - 1) {
      const spread = 20 * taper * tp;
      drawLavenderFloret(
        g,
        cx - Math.cos(perp) * spread,
        cy - Math.sin(perp) * spread,
        rx,
        ry,
        tipAngle - rad(24),
        i % 2 === 0 ? 'mid' : 'dark',
        tp
      );
      drawLavenderFloret(
        g,
        cx + Math.cos(perp) * spread,
        cy + Math.sin(perp) * spread,
        rx,
        ry,
        tipAngle + rad(24),
        i % 2 === 0 ? 'light' : 'mid',
        tp
      );

      if (i % 2 === 1 && i < tiers - 2) {
        const outerSpread = spread * 1.48;
        drawLavenderFloret(
          g,
          cx - Math.cos(perp) * outerSpread,
          cy - Math.sin(perp) * outerSpread,
          rx * 0.85,
          ry * 0.85,
          tipAngle - rad(38),
          'dark',
          tp
        );
        drawLavenderFloret(
          g,
          cx + Math.cos(perp) * outerSpread,
          cy + Math.sin(perp) * outerSpread,
          rx * 0.85,
          ry * 0.85,
          tipAngle + rad(38),
          'light',
          tp
        );
      }
    }

    drawLavenderFloret(
      g,
      cx,
      cy,
      rx * 1.12,
      ry * 1.12,
      tipAngle,
      i % 2 === 0 ? 'light' : 'mid',
      tp
    );
  }
}

function drawLavenderBouquetScene(g) {
  const mainStem = [[500, 1050], [501, 830], [499, 610], [500, 440]];
  const leftSpikeStem = [[500, 740], [442, 668], [388, 592], [352, 515]];
  const rightSpikeStem = [[500, 725], [558, 658], [606, 588], [638, 520]];

  strokeCurve(g, mainStem, 0, easeInOut(prog(T, 0.2, 2.2)), 9.5, '#498632');
  strokeCurve(g, leftSpikeStem, 0, easeInOut(prog(T, 1.0, 1.6)), 6.8, '#498632');
  strokeCurve(g, rightSpikeStem, 0, easeInOut(prog(T, 1.2, 1.6)), 6.8, '#498632');

  drawLavenderSpike(g, [[500, 610], [500, 505], [500, 405], [500, 345]], rad(-90), 230, 10, 1.6, 2.3, 1.08);
  drawLavenderSpike(g, leftSpikeStem, rad(-108), 180, 8, 2.0, 2.7, 0.96);
  drawLavenderSpike(g, rightSpikeStem, rad(-72), 175, 8, 2.2, 2.9, 0.96);
}

function drawTulipBlade(g, blade) {
  const p = easeOut(prog(T, blade.start, 1.8));
  if (!p) return;
  const base = sway(blade.base[0], blade.base[1]);
  const L = blade.len * p;
  const W = blade.width * (0.35 + 0.65 * p);
  const tipX = base[0] + Math.cos(blade.angle) * L;
  const tipY = base[1] + Math.sin(blade.angle) * L;
  const ctrlX = lerp(base[0], tipX, 0.55) + blade.arch;
  const ctrlY = lerp(base[1], tipY, 0.55);

  const perpAngle = blade.angle + Math.PI / 2;
  const nx = Math.cos(perpAngle);
  const ny = Math.sin(perpAngle);

  g.save();
  g.beginPath();
  g.moveTo(base[0] - nx * W * 0.45, base[1] - ny * W * 0.45);
  g.quadraticCurveTo(ctrlX - nx * W, ctrlY - ny * W, tipX, tipY);
  g.quadraticCurveTo(ctrlX + nx * W, ctrlY + ny * W, base[0] + nx * W * 0.45, base[1] + ny * W * 0.45);
  g.closePath();

  const grad = g.createLinearGradient(base[0], base[1], tipX, tipY);
  grad.addColorStop(0, '#2c5e28');
  grad.addColorStop(0.55, '#4b8f36');
  grad.addColorStop(1, '#73b848');
  g.fillStyle = grad;
  g.fill();

  g.strokeStyle = 'rgba(0,0,0,0.55)';
  g.lineWidth = 5;
  g.stroke();

  g.strokeStyle = 'rgba(130, 195, 85, 0.55)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(base[0], base[1]);
  g.quadraticCurveTo(ctrlX, ctrlY, lerp(ctrlX, tipX, 0.85), lerp(ctrlY, tipY, 0.85));
  g.stroke();
  g.restore();
}

function drawTulipHead(g, cx, cy, tilt, scale, open) {
  const k = 0.72 + 0.28 * open;
  const rx = 92 * scale * k;
  const ry = 112 * scale * k;

  g.save();
  const pos = sway(cx, cy);
  g.translate(pos[0], pos[1]);
  g.rotate(tilt);

  g.fillStyle = '#3d7a2c';
  g.beginPath();
  g.ellipse(0, ry * 0.72, rx * 0.22, ry * 0.14, 0, 0, Math.PI * 2);
  g.fill();

  g.beginPath();
  g.moveTo(-rx * 0.25, ry * 0.68);
  g.bezierCurveTo(-rx * 0.92, ry * 0.55, -rx * 1.05, -ry * 0.35, -rx * 0.78, -ry * 0.88);
  g.quadraticCurveTo(-rx * 0.46, -ry * 0.58, -rx * 0.24, -ry * 0.84);
  g.quadraticCurveTo(0, -ry * 0.52, rx * 0.24, -ry * 0.84);
  g.quadraticCurveTo(rx * 0.46, -ry * 0.58, rx * 0.78, -ry * 0.88);
  g.bezierCurveTo(rx * 1.05, -ry * 0.35, rx * 0.92, ry * 0.55, rx * 0.25, ry * 0.68);
  g.closePath();

  const bodyGrad = g.createLinearGradient(-rx, -ry, rx, ry);
  bodyGrad.addColorStop(0, '#b81d58');
  bodyGrad.addColorStop(0.5, '#df2a6c');
  bodyGrad.addColorStop(1, '#981446');
  g.fillStyle = bodyGrad;
  g.fill();

  g.strokeStyle = 'rgba(0,0,0,0.6)';
  g.lineWidth = 6;
  g.stroke();

  g.save();
  g.strokeStyle = '#ff85b3';
  g.lineCap = 'round';
  g.lineWidth = 14 * scale * k;
  g.beginPath();
  g.moveTo(-rx * 0.58, -ry * 0.22);
  g.lineTo(-rx * 0.08, ry * 0.22);
  g.stroke();

  g.lineWidth = 11 * scale * k;
  g.beginPath();
  g.moveTo(rx * 0.18, -ry * 0.08);
  g.lineTo(rx * 0.56, ry * 0.26);
  g.stroke();

  g.fillStyle = '#ffa6c9';
  g.beginPath();
  g.arc(rx * 0.48, -ry * 0.35, 8 * scale * k, 0, Math.PI * 2);
  g.fill();
  g.restore();

  g.strokeStyle = 'rgba(75, 8, 34, 0.55)';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(-rx * 0.22, ry * 0.62);
  g.quadraticCurveTo(-rx * 0.18, 0, -rx * 0.12, -ry * 0.65);
  g.moveTo(rx * 0.22, ry * 0.62);
  g.quadraticCurveTo(rx * 0.18, 0, rx * 0.12, -ry * 0.65);
  g.stroke();

  g.restore();
}

function drawClassicRose(g, x, y, scale, tilt, open) {
  const k = 0.5 + 0.5 * open;
  const R = 34 * scale * k;

  g.save();
  const pos = sway(x, y);
  g.translate(pos[0], pos[1]);
  g.rotate(tilt);

  const sepals = [
    { ang: rad(132), len: 1.35, w: 0.22 },
    { ang: rad(108), len: 1.55, w: 0.20 },
    { ang: rad(82), len: 1.45, w: 0.21 },
    { ang: rad(54), len: 1.30, w: 0.22 },
    { ang: rad(28), len: 1.15, w: 0.20 },
  ];
  for (const sp of sepals) {
    g.save();
    g.rotate(sp.ang);
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(R * sp.len * 0.55, -R * sp.w, R * sp.len, 0);
    g.quadraticCurveTo(R * sp.len * 0.55, R * sp.w, 0, 0);
    const sepGrad = g.createLinearGradient(0, 0, R * sp.len, 0);
    sepGrad.addColorStop(0, '#3f7c2c');
    sepGrad.addColorStop(0.6, '#67b046');
    sepGrad.addColorStop(1, '#8fd462');
    g.fillStyle = sepGrad;
    g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.65)';
    g.lineWidth = 3.5;
    g.stroke();
    g.restore();
  }

  g.beginPath();
  g.moveTo(-R * 1.15, -R * 0.45);
  g.bezierCurveTo(-R * 1.05, R * 0.55, -R * 0.45, R * 0.95, 0, R * 1.02);
  g.bezierCurveTo(R * 0.55, R * 0.92, R * 1.02, R * 0.42, R * 1.12, -R * 0.52);
  g.quadraticCurveTo(R * 0.55, -R * 0.28, 0, -R * 0.55);
  g.quadraticCurveTo(-R * 0.55, -R * 0.25, -R * 1.15, -R * 0.45);
  g.closePath();
  const cupGrad = g.createLinearGradient(-R, -R, R, R);
  cupGrad.addColorStop(0, '#7c0a18');
  cupGrad.addColorStop(0.45, '#b81426');
  cupGrad.addColorStop(0.85, '#680712');
  cupGrad.addColorStop(1, '#48040b');
  g.fillStyle = cupGrad;
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.75)';
  g.lineWidth = 5;
  g.stroke();

  g.beginPath();
  g.moveTo(-R * 1.18, -R * 0.52);
  g.bezierCurveTo(-R * 1.24, -R * 0.92, -R * 0.78, -R * 1.05, -R * 0.42, -R * 0.88);
  g.quadraticCurveTo(-R * 0.55, -R * 0.22, -R * 0.72, R * 0.48);
  g.bezierCurveTo(-R * 1.02, R * 0.15, -R * 1.15, -R * 0.22, -R * 1.18, -R * 0.52);
  g.closePath();
  const leftPetalGrad = g.createLinearGradient(-R * 1.2, -R, -R * 0.4, R * 0.4);
  leftPetalGrad.addColorStop(0, '#ff4d5e');
  leftPetalGrad.addColorStop(0.45, '#d6182c');
  leftPetalGrad.addColorStop(1, '#6e0712');
  g.fillStyle = leftPetalGrad;
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.7)';
  g.lineWidth = 4.5;
  g.stroke();

  g.beginPath();
  g.moveTo(R * 0.35, -R * 0.72);
  g.bezierCurveTo(R * 0.72, -R * 1.08, R * 1.22, -R * 1.02, R * 1.18, -R * 0.56);
  g.bezierCurveTo(R * 1.14, -R * 0.05, R * 0.85, R * 0.55, R * 0.42, R * 0.78);
  g.quadraticCurveTo(R * 0.52, R * 0.12, R * 0.35, -R * 0.72);
  g.closePath();
  const rightPetalGrad = g.createLinearGradient(R * 0.35, -R, R * 1.2, R * 0.7);
  rightPetalGrad.addColorStop(0, '#ff5c6c');
  rightPetalGrad.addColorStop(0.4, '#cf172a');
  rightPetalGrad.addColorStop(1, '#5d0610');
  g.fillStyle = rightPetalGrad;
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.7)';
  g.lineWidth = 4.5;
  g.stroke();

  g.beginPath();
  g.moveTo(-R * 0.52, -R * 0.86);
  g.bezierCurveTo(-R * 0.22, -R * 1.12, R * 0.22, -R * 1.12, R * 0.48, -R * 0.84);
  g.bezierCurveTo(R * 0.34, -R * 0.32, R * 0.16, R * 0.22, 0, R * 0.45);
  g.bezierCurveTo(-R * 0.18, R * 0.22, -R * 0.36, -R * 0.32, -R * 0.52, -R * 0.86);
  g.closePath();
  const centerGrad = g.createLinearGradient(0, -R * 1.1, 0, R * 0.45);
  centerGrad.addColorStop(0, '#ff6b78');
  centerGrad.addColorStop(0.55, '#c91426');
  centerGrad.addColorStop(1, '#54050e');
  g.fillStyle = centerGrad;
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.65)';
  g.lineWidth = 4;
  g.stroke();

  g.strokeStyle = '#ff8a94';
  g.lineCap = 'round';
  g.lineWidth = Math.max(2, R * 0.12);
  g.beginPath();
  g.moveTo(-R * 0.98, -R * 0.78);
  g.quadraticCurveTo(-R * 0.75, -R * 0.94, -R * 0.48, -R * 0.84);
  g.moveTo(-R * 0.35, -R * 0.95);
  g.quadraticCurveTo(0, -R * 1.05, R * 0.36, -R * 0.92);
  g.moveTo(R * 0.52, -R * 0.84);
  g.quadraticCurveTo(R * 0.84, -R * 0.96, R * 1.08, -R * 0.76);
  g.stroke();

  g.restore();
}

function drawGenericBloom(g, type, x, y, tilt, s, open) {
  const pos = sway(x, y);
  g.save();
  g.translate(pos[0], pos[1]);
  g.rotate(tilt);

  const n = type === 'sunflower' ? 24 : type === 'daisy' ? 26
    : type === 'peony' ? 22 : type === 'gerbera' ? 40 : type === 'poppy' ? 5
    : type === 'iris' ? 6 : 14;
  const L = type === 'sunflower' ? 20 * s : type === 'daisy' ? 16 * s
    : type === 'peony' ? 18 * s : type === 'gerbera' ? 17 * s : type === 'poppy' ? 20 * s
    : type === 'iris' ? 14 * s : 20 * s;
  const W = type === 'sunflower' ? 4 * s : type === 'daisy' ? 3 * s
    : type === 'peony' ? 4 * s : type === 'gerbera' ? 4 * s : type === 'poppy' ? 8 * s
    : type === 'iris' ? 6 * s : 6 * s;
  const color = PETAL_COLORS[type] || '#e11d48';

  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    g.save();
    g.rotate(a);
    g.translate(0, -L * 0.35);
    const k = smooth(0.35, 1, open);
    g.beginPath();
    if (type === 'iris') {
      g.moveTo(0, 0);
      g.bezierCurveTo(5 * s, -4 * s, 12 * s, -10 * s, 14 * s * k, 6 * s * k);
      g.bezierCurveTo(12 * s, 10 * s, 5 * s, 4 * s, 0, 0);
    } else {
      g.ellipse(0, 0, W * k, L * k, 0, 0, Math.PI * 2);
    }
    g.fillStyle = color;
    g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.5)';
    g.lineWidth = 1.5;
    g.stroke();
    g.restore();
  }
  g.fillStyle = CENTER_COLORS[type] || '#cfe0a0';
  g.beginPath();
  g.arc(0, 0, 6 * s * open, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function addBouquetFillers(S, seed = 29, config = {}) {
  const r = rng(seed);
  S.ruscus = [];
  S.gyp = [];

  const sprigEnds = config.sprigEnds || [[210, 560], [270, 340], [420, 215], [600, 205], [750, 320], [810, 560]];
  const cloudPoints = config.cloudPoints || [
    [340, 460], [660, 430], [500, 330], [280, 610], [740, 610],
    [450, 610], [590, 640], [400, 340], [620, 340], [520, 520],
  ];

  const sprig = (base, ang, len, start, depth) => {
    const end = [base[0] + Math.cos(ang) * len, base[1] + Math.sin(ang) * len];
    const bend = (r() - 0.5) * len * 0.3;
    const pts = [
      base,
      [lerp(base[0], end[0], 0.33) + bend, lerp(base[1], end[1], 0.33)],
      [lerp(base[0], end[0], 0.7) + bend * 0.5, lerp(base[1], end[1], 0.7)],
      end,
    ];
    const leaves = [];
    for (let t = 0.2 + r() * 0.08, i = 0; t <= 1; t += 0.075 + r() * 0.035, i++) {
      leaves.push({ t, side: i % 2 ? 1 : -1, len: 34 + r() * 18, w: 10 + r() * 4, tint: r() });
    }
    leaves.push({ t: 1, side: 0, len: 46 + r() * 16, w: 11, tint: r() });
    S.ruscus.push({ pts, leaves, start });
    if (depth > 0) {
      for (let k = 0; k < 2; k++) {
        const t = 0.35 + r() * 0.35;
        const p = bez(pts, t);
        const side = k ? 1 : -1;
        sprig(p, ang + side * rad(25 + r() * 20), len * (0.4 + r() * 0.2), start + t * 1.4, depth - 1);
      }
    }
  };

  for (const end of sprigEnds) {
    const base = [490 + r() * 20, 820 - r() * 40];
    const ang = Math.atan2(end[1] - base[1], end[0] - base[0]);
    sprig(base, ang, Math.hypot(end[0] - base[0], end[1] - base[1]), RUSCUS_START + r() * 0.8, 0);
  }

  cloudPoints.forEach(([cx, cy], ci) => {
    const base = [485 + r() * 30, 1000 + r() * 60];
    const start = GYP_START + ci * 0.12 + r() * 0.4;
    const outward = Math.atan2(cy - 620, cx - 500);
    const segs = [], flowers = [];
    const branch = (x, y, ang, len, depth, t) => {
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      segs.push({ x, y, x2, y2, t, w: 1.5 + depth * 0.8 });
      const t2 = t + 0.18;
      if (depth === 0) {
        flowers.push({ x: x2, y: y2, s: 4.5 + r() * 3.5, t: t2 + r() * 0.3, puffs: 2 + Math.floor(r() * 2) });
        return;
      }
      if (depth < 3 && r() < 0.75) flowers.push({ x: x2, y: y2, s: 3.5 + r() * 2.5, t: t2 + r() * 0.3, puffs: 1 });
      const kids = 2 + (r() < 0.45 ? 1 : 0);
      for (let k = 0; k < kids; k++) {
        const spread = rad(lerp(-70, 70, kids === 1 ? 0.5 : k / (kids - 1)) + (r() - 0.5) * 30);
        const target = lerp(ang + spread, outward, 0.25);
        branch(x2, y2, target, len * (0.4 + r() * 0.45), depth - 1, t2);
      }
    };
    const main = [[base[0], base[1]], [lerp(base[0], cx, 0.2), lerp(base[1], cy, 0.5)], [lerp(base[0], cx, 0.8), cy + 60], [cx, cy + 40]];
    branch(cx, cy + 40, outward * 0.5 - Math.PI / 4, 40 + r() * 10, 4, 0.6);
    S.gyp.push({ main, segs, flowers, start, front: ci % 2 === 1 });
  });
}

function buildLilyBouquet() {
  const r = rng(11);
  const S = { stems: [], leaves: [], buds: [] };

  const tops = [
    [310, 470, 2], [395, 360, 2], [500, 300, 3], [600, 350, 2],
    [700, 420, 2], [740, 500, 1], [350, 560, 1], [650, 560, 1],
  ];
  for (const [tx, ty, sides] of tops) {
    const bx = 485 + r() * 30;
    const stem = [[bx, 1090], [bx + (tx - bx) * 0.1, 860], [lerp(bx, tx, 0.7), ty + 220], [tx, ty]];
    const lean = (tx - 500) * 0.1;
    const stemRef = { pts: stem, start: STEM_START + r() * 0.4 };
    S.stems.push(stemRef);

    const n = 5 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) {
      const t = 0.22 + (i / n) * 0.5 + r() * 0.04;
      const side = i % 2 ? 1 : -1;
      S.leaves.push({
        stem, t, side, len: 85 + r() * 55, w: 13 + r() * 6,
        spread: rad(28 + r() * 26), start: LEAF_START + t * 1.5 + r() * 0.3, tint: r(),
      });
    }

    S.buds.push({ stem, stemRef, at: 1, ped: null, dir: rad(-90 + lean + (r() - 0.5) * 10) });
    for (let k = 0; k < sides; k++) {
      const side = k % 2 ? 1 : -1;
      const at = 0.82 + r() * 0.12;
      const base = bez(stem, at);
      const ang = rad(-90 + lean + side * (30 + r() * 25));
      const len = 40 + r() * 45;
      const end = [base[0] + Math.cos(ang) * len, base[1] + Math.sin(ang) * len];
      const ped = [base, [lerp(base[0], end[0], 0.3), base[1] - len * 0.35], [lerp(base[0], end[0], 0.8), lerp(base[1], end[1], 0.7)], end];
      S.buds.push({ stem, stemRef, at, ped, dir: ang });
    }
  }

  const order = S.buds.map((_, i) => i).sort(() => r() - 0.5);
  order.forEach((idx, rank) => {
    const b = S.buds[idx];
    b.len = 120 + r() * 40;
    b.width = 19 + r() * 5;
    b.squash = 0.6 + r() * 0.25;
    b.twist = (r() - 0.5) * 0.8;
    b.droop = rad((b.dir > rad(-90) ? 1 : -1) * (15 + r() * 20));
    b.colorIdx = rank;
    b.rnd = Array.from({ length: 12 }, r);
    b.grow = BUD_START + r() * 1.2;
    if (rank < 7) {
      b.maxOpen = 1; b.blush = 1; b.openAt = LILY_OPEN_START + rank * LILY_OPEN_GAP + r() * 0.3;
    } else if (rank < 11) {
      b.maxOpen = 0.08; b.blush = 0.8; b.openAt = LILY_OPEN_START + 2 + r() * 4;
    } else {
      b.maxOpen = 0; b.blush = 0.1 + r() * 0.2; b.openAt = Infinity; b.len *= 0.75;
    }
  });
  addBouquetFillers(S, 29);
  return S;
}

function lilyBudState(b) {
  const grow = easeOut(prog(T, b.grow, 2.2));
  const blush = smooth(0, 1, prog(T, BLUSH_START + (b.grow - BUD_START), 2.5)) * b.blush;
  const open = easeInOut(prog(T, b.openAt, LILY_OPEN_DUR)) * b.maxOpen;
  return { grow, blush, open };
}

function drawLilyLeaf(g, lf) {
  const p = easeOut(prog(T, lf.start, 1.4));
  if (!p) return;
  const a = bez(lf.stem, lf.t);
  const [x, y] = sway(a[0], a[1]);
  const ang = bezAngle(lf.stem, lf.t) + lf.side * lf.spread * (0.4 + 0.6 * p);
  const L = lf.len * p, W = lf.w * (0.4 + 0.6 * p);
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  const bend = lf.side * L * 0.18;
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(L * 0.3, -W, L * 0.7, -W * 0.8 + bend * 0.5, L, bend);
  g.bezierCurveTo(L * 0.7, W * 0.8 + bend * 0.5, L * 0.3, W, 0, 0);
  const grad = g.createLinearGradient(0, 0, L, 0);
  grad.addColorStop(0, '#2e6e22');
  grad.addColorStop(0.5, lf.tint > 0.5 ? '#4c9a2e' : '#3f8a2a');
  grad.addColorStop(1, '#78bc44');
  g.fillStyle = grad;
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.55)';
  g.lineWidth = 5;
  g.stroke();
  g.strokeStyle = 'rgba(20,60,15,0.8)';
  g.lineWidth = 3;
  g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.6, bend * 0.3, L * 0.95, bend * 0.95); g.stroke();
  g.restore();
}

function tepal(g, L, W, color, edge, throat, vein, open, curl, spots, rnd) {
  const rc = smooth(0.45, 1, open);
  const tipX = L * (1 - 0.12 * rc), tipY = curl * W * 1.6 * rc;
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(L * 0.3, -W * 0.85, L * 0.72, -W * 1.05 + tipY * 0.3, tipX, tipY);
  g.bezierCurveTo(L * 0.72, W * 1.05 + tipY * 0.3, L * 0.3, W * 0.85, 0, 0);
  const grad = g.createLinearGradient(0, 0, L, 0);
  grad.addColorStop(0, throat);
  grad.addColorStop(lerp(0.45, 0.22, open), color);
  grad.addColorStop(1, edge);
  g.fillStyle = grad;
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.65)';
  g.lineWidth = 6;
  g.stroke();
  g.strokeStyle = open > 0.2 ? vein : 'rgba(40,70,20,0.55)';
  g.lineWidth = 5;
  g.beginPath(); g.moveTo(L * 0.05, 0); g.quadraticCurveTo(L * 0.6, tipY * 0.2, tipX * 0.94, tipY * 0.9); g.stroke();
  if (spots && open > 0.6) {
    g.fillStyle = `rgba(110,15,40,${(open - 0.6) * 2})`;
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.arc(L * (0.18 + rnd[i] * 0.22), (rnd[i + 4] - 0.5) * W * 0.8, 3.5, 0, Math.PI * 2);
      g.fill();
    }
  }
}

function drawBud(g, b, pal) {
  const sp = easeInOut(prog(T, b.stemRef.start, STEM_DUR));
  if (b.ped) {
    if (sp < b.at) return;
    const pp = easeOut(prog(T, b.stemRef.start + STEM_DUR * b.at, 1.0));
    strokeCurve(g, b.ped, 0, pp, 5, '#5f9a34');
    if (pp < 0.6) return;
  } else if (sp < 0.98) {
    return;
  }
  const { grow, blush, open } = lilyBudState(b);
  if (!grow) return;

  const base = b.ped ? b.ped[3] : bez(b.stem, 1);
  const [x, y] = sway(base[0], base[1]);
  const petal = pal.petal;
  const edge = pal.edge || mix(petal, '#ffffff', 0.25);

  const budCol = mix('#9cc63e', pal.blush, blush);
  const color = mix(budCol, petal, smooth(0.05, 0.45, open));
  const edgeCol = mix(mix('#b4d860', pal.blush, blush), edge, smooth(0.05, 0.45, open));
  const throat = mix('#8fbf3a', pal.throat, open);

  const L = b.len * (0.3 + 0.7 * grow) * (1 + 0.3 * open);
  const W = b.width * (0.6 + 0.4 * grow) * (1 + 1.4 * open);

  g.save();
  g.translate(x, y);
  g.rotate(b.dir + b.droop * open);
  g.scale(1, lerp(1, b.squash, open));
  g.fillStyle = '#5f9a34';
  g.beginPath(); g.ellipse(0, 0, 9, 7, 0, 0, Math.PI * 2); g.fill();
  g.rotate(b.twist * open);
  for (const k of [3, 1, -1, 2, -2, 0]) {
    g.save();
    g.rotate(rad(k * 60) * open);
    const wob = 1 + (b.rnd[(k + 3) % 12] - 0.5) * 0.12 * open;
    tepal(g, L * wob, W, color, edgeCol, throat, pal.vein, open, k === 0 ? 0.3 : Math.sign(k) || 1, pal.spots, b.rnd);
    g.restore();
  }
  const st = smooth(0.55, 1, open);
  if (st > 0) {
    for (let i = 0; i < 6; i++) {
      const a = rad(-28 + i * 11);
      const l = L * 0.72 * st * (0.92 + b.rnd[i] * 0.16);
      g.strokeStyle = '#d6dca8';
      g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.5, a * l * 0.3, Math.cos(a) * l, Math.sin(a) * l); g.stroke();
      g.fillStyle = pal.anther;
      g.beginPath(); g.ellipse(Math.cos(a) * l, Math.sin(a) * l, 11, 4.5, a + Math.PI / 2, 0, Math.PI * 2); g.fill();
    }
    const pl = L * 0.82 * st;
    g.strokeStyle = '#cfe0a0';
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(pl, 0); g.stroke();
    g.fillStyle = '#86a83c';
    g.beginPath(); g.arc(pl, 0, 7, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

function drawRuscus(g, S) {
  for (const sp of S.ruscus) {
    const p = easeOut(prog(T, sp.start, 2.2));
    if (!p) continue;
    strokeCurve(g, sp.pts, 0, p, 4, '#4f7a34');
    for (const lf of sp.leaves) {
      const lp = easeOut(prog(p, lf.t - 0.04, 0.22));
      if (!lp) continue;
      const a = bez(sp.pts, lf.t);
      const [x, y] = sway(a[0], a[1]);
      g.save();
      g.translate(x, y);
      g.rotate(bezAngle(sp.pts, lf.t) + lf.side * rad(38));
      const L = lf.len * lp, W = lf.w * lp;
      leafShape(g, L, W, lf.side * L * 0.08);
      const grad = g.createLinearGradient(0, -W, L, W);
      grad.addColorStop(0, lf.tint > 0.5 ? '#356a2c' : '#2c5f30');
      grad.addColorStop(0.55, lf.tint > 0.5 ? '#5aa046' : '#4c9240');
      grad.addColorStop(1, '#3a7436');
      g.fillStyle = grad;
      g.fill();
      g.strokeStyle = 'rgba(0,0,0,0.6)';
      g.lineWidth = 4;
      g.stroke();
      g.strokeStyle = 'rgba(150,190,110,0.5)';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(L * 0.85, lf.side * L * 0.06); g.stroke();
      g.restore();
    }
  }
}

function drawGyp(g, S, front) {
  for (const c of S.gyp) {
    if (c.front !== front) continue;
    const p = prog(T, c.start, 3.2);
    if (!p) continue;
    strokeCurve(g, c.main, 0, easeOut(Math.min(1, p * 3)), 3, '#6b8a4a');
    const local = p * 3.2 - 0.6;
    g.strokeStyle = '#6f8f50';
    for (const sg of c.segs) {
      const k = clamp((local - sg.t) / 0.25, 0, 1);
      if (!k) continue;
      const [x, y] = sway(sg.x, sg.y), [x2, y2] = sway(sg.x2, sg.y2);
      g.lineWidth = sg.w;
      g.beginPath(); g.moveTo(x, y); g.lineTo(lerp(x, x2, k), lerp(y, y2, k)); g.stroke();
    }
    for (const f of c.flowers) {
      const k = easeOut(clamp((local - f.t) / 0.5, 0, 1));
      if (!k) continue;
      const [x, y] = sway(f.x, f.y);
      const tw = 0.88 + 0.12 * Math.sin(T * 2.5 + f.x * 0.3);
      g.fillStyle = `rgba(252,250,244,${tw})`;
      for (let i = 0; i < f.puffs; i++) {
        g.beginPath();
        g.arc(x + (i - (f.puffs - 1) / 2) * f.s * 0.9, y - (i % 2) * f.s * 0.6, f.s * k, 0, Math.PI * 2);
        g.fill();
      }
    }
  }
}

function drawLilyBouquetScene(g, S) {
  drawRuscus(g, S);
  drawGyp(g, S, false);
  for (const st of S.stems) strokeCurve(g, st.pts, 0, easeInOut(prog(T, st.start, STEM_DUR)), 9, '#5a9a30');
  for (const lf of S.leaves) drawLilyLeaf(g, lf);
  const sorted = S.buds.slice().sort((a, b) => lilyBudState(a).open - lilyBudState(b).open || (a.openAt - b.openAt || 0));
  for (const b of sorted) drawBud(g, b, LILY_PALETTE);
  drawGyp(g, S, true);
}

function buildFlowerBouquet(type, seed = 42) {
  const r = rng(seed);
  const S = { stems: [], leaves: [], blooms: [], blades: [] };

  if (type === 'tulip') {
    S.blades = [
      { base: [488, 1060], angle: rad(-94), len: 470, width: 22, arch: -14, start: 0.7 },
      { base: [504, 1060], angle: rad(-76), len: 420, width: 21, arch: 18, start: 0.95 },
      { base: [478, 1060], angle: rad(-112), len: 430, width: 22, arch: -22, start: 1.15 },
      { base: [470, 1060], angle: rad(-128), len: 380, width: 20, arch: -18, start: 1.35 },
      { base: [516, 1060], angle: rad(-58), len: 360, width: 19, arch: 22, start: 1.45 },
    ];
    const heads = [
      { pos: [505, 270], tilt: rad(-4), scale: 0.98, openAt: 2.2, stem: [[506, 1080], [500, 820], [512, 540], [505, 335]] },
      { pos: [295, 480], tilt: rad(-28), scale: 0.94, openAt: 2.7, stem: [[492, 1080], [440, 850], [365, 655], [315, 540]] },
      { pos: [675, 435], tilt: rad(20), scale: 0.84, openAt: 3.2, stem: [[510, 1080], [560, 855], [625, 645], [658, 495]] },
      { pos: [415, 365], tilt: rad(-14), scale: 0.76, openAt: 3.6, stem: [[496, 1080], [465, 810], [430, 560], [418, 420]] },
    ];
    heads.forEach((h, i) => {
      S.stems.push({ pts: h.stem, start: STEM_START + i * 0.25, dur: 2.2, width: 9.5 });
      S.blooms.push({
        type: 'tulip',
        x: h.pos[0],
        y: h.pos[1],
        tilt: h.tilt,
        scale: h.scale,
        openAt: h.openAt,
        stemStart: STEM_START + i * 0.25,
        stemDur: 2.2,
      });
    });
    addBouquetFillers(S, seed + 17, {
      sprigEnds: [[250, 580], [430, 230], [740, 420]],
      cloudPoints: [[340, 520], [630, 480], [500, 350], [440, 620]],
    });
    return S;
  }

  if (type === 'rose') {
    const specs = [
      { head: [500, 285], tilt: rad(-4), scale: 3.35, openAt: 3.1, start: 0.15, dur: 2.4, pts: [[500, 1090], [496, 840], [506, 560], [500, 300]] },
      { head: [295, 430], tilt: rad(-12), scale: 2.95, openAt: 3.6, start: 0.45, dur: 2.3, pts: [[488, 1090], [435, 860], [340, 620], [295, 445]] },
      { head: [710, 445], tilt: rad(10), scale: 2.95, openAt: 4.1, start: 0.75, dur: 2.2, pts: [[512, 1090], [565, 870], [665, 650], [710, 460]] },
    ];
    specs.forEach((sp, idx) => {
      S.stems.push({ pts: sp.pts, start: sp.start, dur: sp.dur, width: 10 });
      S.leaves.push({ stem: sp.pts, t: 0.34, side: idx % 2 === 0 ? -1 : 1, start: LEAF_START + idx * 0.2, scale: 0.95 });
      S.leaves.push({ stem: sp.pts, t: 0.62, side: idx % 2 === 0 ? 1 : -1, start: LEAF_START + 0.4 + idx * 0.2, scale: 0.88 });
      S.blooms.push({
        type: 'rose',
        x: sp.head[0],
        y: sp.head[1],
        tilt: sp.tilt,
        scale: sp.scale,
        openAt: sp.openAt,
        stemStart: sp.start,
        stemDur: sp.dur,
      });
    });
    addBouquetFillers(S, seed + 31, {
      sprigEnds: [[220, 520], [500, 190], [780, 540]],
      cloudPoints: [[380, 470], [620, 480], [500, 390], [280, 620], [720, 620]],
    });
    return S;
  }

  const presets = {
    sunflower: {
      tops: [[500, 265, 5.2], [305, 415, 4.1], [695, 420, 4.1], [385, 545, 3.6], [615, 550, 3.6]],
      sprigEnds: [[190, 530], [360, 210], [640, 210], [810, 530]],
      cloudPoints: [[360, 360], [640, 360], [270, 560], [730, 560], [500, 450]],
    },
    daisy: {
      tops: [[330, 420, 3.6], [435, 310, 3.8], [565, 310, 3.8], [670, 420, 3.6], [270, 540, 3.2], [730, 540, 3.2], [500, 440, 3.7]],
      sprigEnds: [[210, 460], [420, 200], [580, 200], [790, 460]],
      cloudPoints: [[380, 390], [620, 390], [500, 280], [340, 580], [660, 580], [500, 590]],
    },
    peony: {
      tops: [[500, 290, 4.6], [335, 395, 4.0], [665, 400, 4.0], [415, 515, 3.7], [585, 520, 3.7]],
      sprigEnds: [[220, 510], [390, 210], [610, 210], [780, 510]],
      cloudPoints: [[350, 460], [650, 460], [500, 360], [450, 620], [550, 620]],
    },
    gerbera: {
      tops: [[300, 450, 3.9], [410, 330, 4.1], [520, 280, 4.4], [630, 340, 4.1], [715, 465, 3.9], [460, 510, 3.6]],
      sprigEnds: [[200, 540], [450, 195], [620, 210], [800, 550]],
      cloudPoints: [[340, 410], [660, 410], [500, 350], [290, 600], [710, 600]],
    },
    poppy: {
      tops: [[320, 430, 4.3], [500, 275, 4.9], [680, 430, 4.3], [420, 520, 3.8], [580, 520, 3.8]],
      sprigEnds: [[210, 520], [400, 205], [600, 205], [790, 520]],
      cloudPoints: [[370, 450], [630, 450], [500, 380], [310, 610], [690, 610]],
    },
    iris: {
      tops: [[315, 440, 4.2], [440, 300, 4.5], [565, 305, 4.5], [690, 445, 4.2], [500, 470, 4.0]],
      sprigEnds: [[210, 530], [430, 200], [570, 200], [790, 530]],
      cloudPoints: [[350, 420], [650, 420], [500, 360], [320, 600], [680, 600]],
    },
  };

  const chosen = presets[type] || presets.daisy;
  chosen.tops.forEach(([tx, ty, sc], i) => {
    const bx = 482 + (i / Math.max(1, chosen.tops.length - 1)) * 36;
    const stem = [[bx, 1090], [lerp(bx, tx, 0.25), 850], [lerp(bx, tx, 0.72), ty + 210], [tx, ty]];
    const start = STEM_START + i * 0.22;
    const dur = STEM_DUR;
    S.stems.push({ pts: stem, start, dur, width: 9.5 });
    S.leaves.push({ stem, t: 0.34, side: i % 2 ? 1 : -1, start: LEAF_START + i * 0.16, scale: 0.9 });
    S.leaves.push({ stem, t: 0.62, side: i % 2 ? -1 : 1, start: LEAF_START + 0.3 + i * 0.16, scale: 0.85 });
    S.blooms.push({
      type,
      x: tx,
      y: ty,
      tilt: rad((tx - 500) * 0.05),
      scale: sc,
      openAt: 3.2 + i * 0.32,
      stemStart: start,
      stemDur: dur,
    });
  });
  addBouquetFillers(S, seed + 53, {
    sprigEnds: chosen.sprigEnds,
    cloudPoints: chosen.cloudPoints,
  });
  return S;
}

function drawFlowerBouquetScene(g, S) {
  drawRuscus(g, S);
  drawGyp(g, S, false);
  for (const blade of S.blades || []) {
    drawTulipBlade(g, blade);
  }
  for (const st of S.stems) {
    strokeCurve(g, st.pts, 0, easeInOut(prog(T, st.start, st.dur || STEM_DUR)), st.width || 9, '#5a9a30');
  }
  for (const lf of S.leaves) {
    drawLeaf(g, lf.stem, lf.t, lf.side, lf.start, lf.scale);
  }
  for (const bl of S.blooms) {
    const sp = easeInOut(prog(T, bl.stemStart, bl.stemDur || STEM_DUR));
    if (sp < 0.96) continue;
    const open = easeInOut(prog(T, bl.openAt, OPEN_DUR));
    if (open <= 0) continue;
    if (bl.type === 'tulip') {
      drawTulipHead(g, bl.x, bl.y, bl.tilt, bl.scale * (0.45 + 0.55 * open), open);
    } else if (bl.type === 'rose') {
      drawClassicRose(g, bl.x, bl.y, bl.scale, bl.tilt, open);
    } else {
      drawGenericBloom(g, bl.type, bl.x, bl.y, bl.tilt, bl.scale * (0.4 + 0.6 * open), open);
    }
  }
  drawGyp(g, S, true);
}

export default function ASCIIFlower({ flowerId, width = 320, height = 256, canvasRef: externalCanvasRef }) {
  const internalCanvasRef = useRef(null);
  const setCanvasRef = useCallback((canvas) => {
    internalCanvasRef.current = canvas;
    if (externalCanvasRef) externalCanvasRef.current = canvas;
  }, [externalCanvasRef]);

  useEffect(() => {
    const canvas = internalCanvasRef.current;
    if (!canvas) return;

    const sctx = canvas.getContext('2d');
    const off = document.createElement('canvas');
    const octx = off.getContext('2d', { willReadFrequently: true });

    let dpr = 1, cols = 0, rows = 0, cellW = 0, cellH = 0, fontSize = 0;
    const styleCache = new Map();
    function style(r, g, b) {
      const key = (r << 16) | (g << 8) | b;
      let s = styleCache.get(key);
      if (!s) { s = `rgb(${r},${g},${b})`; styleCache.set(key, s); }
      return s;
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(rect.width || width, 1);
      const h = Math.max(rect.height || height, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      fontSize = clamp(Math.floor(Math.min(w / 95, h / 82)), 4, 11);
      sctx.font = `bold ${fontSize}px Menlo, Consolas, "DejaVu Sans Mono", monospace`;
      cellW = sctx.measureText('M').width || fontSize * 0.6;
      cellH = fontSize;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      cols = Math.ceil(w / cellW);
      rows = Math.ceil(h / cellH);
      off.width = cols;
      off.height = rows;
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const activeType = flowerId || 'rose';
    const lilyBouquet = buildLilyBouquet();
    const flowerBouquet = buildFlowerBouquet(activeType, 42);

    function drawASCIIScene(g) {
      if (activeType === 'lily') {
        drawLilyBouquetScene(g, lilyBouquet);
        return;
      }
      if (activeType === 'lavender') {
        drawLavenderBouquetScene(g);
        return;
      }
      drawFlowerBouquetScene(g, flowerBouquet);
    }

    function render() {
      const aspect = cellH / cellW;
      const sx = Math.min(cols / WORLD_W, (rows * aspect) / WORLD_H) * 0.96;
      octx.setTransform(1, 0, 0, 1, 0, 0);
      octx.fillStyle = '#000';
      octx.fillRect(0, 0, cols, rows);
      octx.setTransform(sx, 0, 0, sx / aspect, (cols - WORLD_W * sx) / 2, (rows - (WORLD_H * sx) / aspect) / 2);
      drawASCIIScene(octx);

      const data = octx.getImageData(0, 0, cols, rows).data;
      const viewW = canvas.width / dpr;
      const viewH = canvas.height / dpr;
      sctx.fillStyle = '#000';
      sctx.fillRect(0, 0, viewW, viewH);

      sctx.save();
      sctx.globalAlpha = 0.35;
      sctx.filter = `blur(${Math.max(1, Math.round(cellH * 0.35))}px)`;
      sctx.imageSmoothingEnabled = true;
      sctx.drawImage(off, 0, 0, cols * cellW, rows * cellH);
      sctx.restore();

      sctx.textBaseline = 'top';
      const n = RAMP.length - 1;
      const flick = Math.floor(T * 8);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const rr = data[i], gg = data[i + 1], bb = data[i + 2];
          const m = Math.max(rr, gg, bb);
          if (m < 14) continue;
          const v = m / 255;
          const h = ((x * 73856093) ^ (y * 19349663) ^ (flick * 83492791)) >>> 0;
          const j = h % 7 === 0 ? (h & 8 ? 1 : -1) : 0;
          const idx = clamp(Math.round(Math.pow(v, 0.7) * n) + j, 1, n);
          const k = Math.min(1.25, (40 + 215 * v) / m);
          sctx.fillStyle = style(
            Math.min(255, (rr * k) | 0) & 0xf8,
            Math.min(255, (gg * k) | 0) & 0xf8,
            Math.min(255, (bb * k) | 0) & 0xf8
          );
          sctx.fillText(RAMP[idx], x * cellW, y * cellH);
        }
      }
    }

    let t0 = performance.now(), last = 0, raf;
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (now - last < 1000 / FPS) return;
      last = now;
      T = (now - t0) / 1000;
      render();
    }

    resize();
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, [flowerId, width, height]);

  return (
    <canvas
      ref={setCanvasRef}
      style={{ display: 'block', width: '100%', height: '100%', background: '#000' }}
    />
  );
}
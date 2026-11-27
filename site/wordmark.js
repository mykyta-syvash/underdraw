/*
 * The Underdraw wordmark, drawn as an Underdraw figure: every letter is built from circles of
 * one radius and stems of one width, and the pointer moves the weight like a variable font axis.
 * It is a custom figure on the public API (mount + underdraw/geometry), about a hundred lines.
 */
import { P, pt, poly, circ, circCW, clamp } from '../src/geometry.js';

const R = 36, BASE = 212, XH = BASE - 2 * R, ASC = BASE - 116, GAP = 12, W = 960;
const stem = (x, y0, y1, t) => poly([[x, y0], [x + t, y0], [x + t, y1], [x, y1]]);
const ring = (c, ro, ri) => circCW(c, ro) + ' ' + circ(c, ri);
const arc = (c, ro, ri, a0, a1) => {
  const big = a1 - a0 > 180 ? 1 : 0;
  return `M${pt(P(c, ro, a0))} A${ro},${ro} 0 ${big} 1 ${pt(P(c, ro, a1))} L${pt(P(c, ri, a1))} A${ri},${ri} 0 ${big} 0 ${pt(P(c, ri, a0))} Z`;
};

const glyphs = {
  u: (x, t, ri) => ({ w: 2 * R, fills: [stem(x, XH, BASE - R, t), arc([x + R, BASE - R], R, ri, 0, 180), stem(x + 2 * R - t, XH, BASE, t)], bowls: [[x + R, BASE - R]] }),
  n: (x, t, ri) => ({ w: 2 * R, fills: [stem(x, XH, BASE, t), arc([x + R, XH + R], R, ri, 180, 360), stem(x + 2 * R - t, XH + R, BASE, t)], bowls: [[x + R, XH + R]] }),
  d: (x, t, ri) => ({ w: 2 * R, fills: [ring([x + R, BASE - R], R, ri), stem(x + 2 * R - t, ASC, BASE, t)], bowls: [[x + R, BASE - R]] }),
  a: (x, t, ri) => ({ w: 2 * R, fills: [ring([x + R, BASE - R], R, ri), stem(x + 2 * R - t, XH, BASE, t)], bowls: [[x + R, BASE - R]] }),
  e: (x, t, ri) => {
    const c = [x + R, BASE - R], bh = Math.max(3, t * .78);
    return { w: 2 * R, fills: [arc(c, R, ri, 45, 360), poly([[x + t / 2, c[1] - bh / 2], [x + 2 * R, c[1] - bh / 2], [x + 2 * R, c[1] + bh / 2], [x + t / 2, c[1] + bh / 2]])], bowls: [c] };
  },
  r: (x, t, ri) => ({ w: 54, fills: [stem(x, XH, BASE, t), arc([x + R, XH + R], R, ri, 180, 300)], bowls: [[x + R, XH + R]] }),
  w: (x, t, ri) => {
    const c1 = [x + R, BASE - R], c2 = [x + 3 * R - t, BASE - R];
    return { w: 4 * R - t, fills: [stem(x, XH, BASE - R, t), arc(c1, R, ri, 0, 180), stem(x + 2 * R - t, XH, BASE - R, t), arc(c2, R, ri, 0, 180), stem(x + 4 * R - 2 * t, XH, BASE - R, t)], bowls: [c1, c2] };
  },
};

function make(s) {
  const mem = s.mem;
  if (mem.t === undefined) mem.t = 17;
  const target = s.hover && s.px !== undefined ? 6 + 22 * clamp((s.px - 80) / 800) : s.dt ? 17 + 8 * Math.sin((s.t || 0) * .55) : 17;
  if (s.dt) mem.t += (target - mem.t) * Math.min(1, s.dt * 6);
  const t = Math.round(mem.t * 10) / 10, ri = R - t;
  const word = 'underdraw'.split('');
  const widths = word.map(ch => glyphs[ch](0, t, ri).w);
  const total = widths.reduce((a, b) => a + b, 0) + GAP * (word.length - 1);
  let x = Math.round((W - total) / 2);
  const x0 = x, laid = word.map((ch, i) => { const g = glyphs[ch](x, t, ri); const at = x; x += g.w + GAP; return { ch, at, ...g }; });
  const fills = laid.flatMap(g => g.fills), bowls = laid.flatMap(g => g.bowls);
  const n = laid[1], e = laid[3], r1 = laid[4], wl = laid[8];
  const weight = Math.round(100 + (t - 6) / 22 * 800);
  return {
    name: 'Wordmark',
    size: `wght ${weight} · stem ${Math.round(t)}`,
    circles: [
      ...bowls.map(c => ({ c, r: R, n: 'Bowl · R36' })),
      ...bowls.map(c => ({ c, r: ri, n: `Counter · R${Math.round(ri)}`, s: 'dash' })),
    ],
    lines: [
      { a: [x0 - 64, BASE], b: [x0 + total + 40, BASE], s: 'axis' },
      { a: [x0 - 40, XH], b: [x0 + total + 40, XH], s: 'dash' },
      { a: [x0 - 64, ASC], b: [x0 + total + 40, ASC], s: 'dash' },
      ...bowls.map(c => ({ a: [c[0], ASC - 14], b: [c[0], BASE + 14], s: 'axis' })),
      ...laid.flatMap(g => [{ a: [g.at, BASE + 8], b: [g.at, BASE + 22] }, { a: [g.at + g.w, BASE + 8], b: [g.at + g.w, BASE + 22] }]),
      { a: [n.at, XH], b: [n.at, XH - 26] }, { a: [n.at + t, XH], b: [n.at + t, XH - 26] },
    ],
    fills,
    holes: [],
    dims: [
      { t: 'v', y1: XH, y2: BASE, x: x0 - 22, label: '72' },
      { t: 'v', y1: ASC, y2: BASE, x: x0 - 46, label: '116' },
      { t: 'h', x1: n.at, x2: n.at + t, y: XH - 20, label: String(Math.round(t)) },
      { t: 'h', x1: e.at + e.w, x2: r1.at, y: BASE + 18, label: String(GAP) },
      { t: 'r', c: wl.bowls[1], r: R, a: 48, label: 'R36' },
    ],
    points: [
      { p: [x0, BASE], n: 'Baseline' }, { p: [x0, XH], n: 'x-height · 72' }, { p: [laid[2].at + 2 * R - t / 2, ASC], n: 'Ascender · 116' },
      ...bowls.map(c => ({ p: c, n: 'Bowl centre' })),
    ],
  };
}

export default { id: 'wordmark', name: 'Wordmark', kind: 'hero', width: 960, height: 320, label: 'The Underdraw wordmark, built from circles of one radius and stems of one width, with its construction and dimensions visible.', make };

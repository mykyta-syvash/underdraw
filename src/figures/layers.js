import { clamp, poly, oneShot } from '../geometry.js';

function layers(s) {
  const e = oneShot(s.k), gap = 26 + 18 * e, W = 70, Hh = 35, C = 160, y0 = 150 - gap, yc = [y0, y0 + gap, y0 + 2 * gap];
  const dia = y => poly([[C - W, y], [C, y - Hh], [C + W, y], [C, y + Hh]]);
  const dv = 5 * Math.hypot(W, Hh) / W;
  const chev = (yu, yl) => { const t = clamp((yl - yu - dv) / (2 * Hh)), ax = C - W + W * t, ay = yl - Hh * t; return poly([[ax, ay], [C - W, yl], [C, yl + Hh], [C + W, yl], [2 * C - ax, ay], [C, yu + dv + Hh]]); };
  return {
    name: 'Layers', size: `3 layers · ${Math.round(gap)}`,
    circles: [],
    lines: [
      { a: [C, 50], b: [C, 276], s: 'axis' }, ...yc.map(y => ({ a: [64, y], b: [256, y], s: 'dash' })),
      { a: [C - W - 16, y0 + 8], b: [C + 16, y0 - Hh - 8] }, { a: [C + W + 16, y0 + 8], b: [C - 16, y0 - Hh - 8] },
      { a: [C - W, yc[2]], b: [C - W, yc[2] + Hh + 30] }, { a: [C + W, yc[2]], b: [C + W, yc[2] + Hh + 30] },
    ],
    fills: [chev(yc[1], yc[2]), chev(yc[0], yc[1]), dia(yc[0])],
    holes: [],
    dims: [
      { t: 'v', y1: yc[0], y2: yc[1], x: 248, label: String(Math.round(gap)) }, { t: 'v', y1: yc[1], y2: yc[2], x: 248, label: String(Math.round(gap)) },
      { t: 'h', x1: C - W, x2: C + W, y: yc[2] + Hh + 24, label: '140' },
    ],
    points: [...yc.map((y, i) => ({ p: [C, y], n: `Layer ${i + 1}` })), { p: [C, y0 - Hh], n: 'Top' }],
  };
}

export default { id: "layers", name: "Layers", width: 320, height: 320, kind: "icon", offset: [0, 10], scrub: "k", label: "Three stacked layers.", gesture: "The stack spreads; the gaps are measured.", make: layers };

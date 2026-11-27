import { R2, clamp } from '../geometry.js';

function chart(s) {
  const X = [90, 122, 154, 186, 218], W = 20, B = 226, H0 = [40, 64, 52, 88, 72], H1 = [58, 84, 102, 118, 140];
  const hs = X.map((_, i) => { const t = clamp(s.k * 1.5 - i * .12); return H0[i] + (H1[i] - H0[i]) * t * t * (3 - 2 * t); });
  const tops = X.map((x, i) => [x + W / 2, B - hs[i]]);
  const mi = hs.indexOf(Math.max(...hs)), mt = B - hs[mi], mh = Math.round(hs[mi]);
  const lines = [{ a: [68, B], b: [252, B] }, { a: [76, 96], b: [76, 236], s: 'axis' }, ...[194, 162, 130, 98].map(y => ({ a: [76, y], b: [246, y], s: 'dash' }))];
  for (let i = 0; i < 4; i++) lines.push({ a: tops[i], b: tops[i + 1] });
  lines.push({ a: [X[mi] + W, mt], b: [262, mt] }, { a: [90, B], b: [90, 246] }, { a: [110, B], b: [110, 246] });
  return {
    name: 'Chart', size: `5 × 20 · max ${mh}`,
    circles: tops.map((c, i) => ({ c, r: 3, n: 'Bar ' + (i + 1) })),
    lines,
    fills: X.map((x, i) => `M${x},${B} V${R2(B - hs[i])} H${x + W} V${B} Z`),
    holes: [],
    dims: [
      { t: 'v', y1: mt, y2: B, x: 256, label: String(mh) },
      { t: 'h', x1: 90, x2: 110, y: 240, label: '20' },
    ],
    points: [...tops.map((p, i) => ({ p, n: 'Bar ' + (i + 1) + ' · ' + Math.round(hs[i]) })), { p: [68, B], n: 'Base' }, { p: [252, B], n: 'Base' }],
  };
}

export default { id: "chart", name: "Chart", width: 320, height: 320, kind: "icon", offset: [-4, -22], scrub: "k", label: "Five bars on a baseline.", gesture: "The bars grow in turn; the tallest is measured.", make: chart };

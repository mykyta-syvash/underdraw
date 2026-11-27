import { clamp, rr, poly } from '../geometry.js';

function docPage(s) {
  const cyc = (s.phase * .5) % 1;
  const Ls = [92, 100, 80, 96, 68, 48], ys = [136, 152, 168, 184, 200, 216];
  const prog = i => { const t = clamp((cyc * 1.25 - i * .14) / .14); return 1 - s.ek * (1 - t * t * (3 - 2 * t)); };
  const ws = Ls.map((L, i) => L * prog(i));
  const bar = (x, y, w, h) => (w < .6 ? poly([[x, y], [x, y], [x, y]]) : rr(x, y, w, h, Math.min(h / 2, w / 2)));
  const chars = Math.round(ws.reduce((a, b) => a + b, 0) / 5.6);
  return {
    name: 'Page', size: `${chars} ch`,
    circles: [],
    lines: [
      { a: [108, 60], b: [108, 258], s: 'dash' }, { a: [212, 60], b: [212, 258], s: 'dash' }, ...ys.map(y => ({ a: [100, y], b: [220, y], s: 'dash' })),
      { a: [180, 56], b: [244, 120] }, { a: [92, 248], b: [92, 276] }, { a: [228, 248], b: [228, 276] }, { a: [228, 72], b: [262, 72] }, { a: [228, 248], b: [262, 248] },
    ],
    fills: [poly([[92, 72], [196, 72], [228, 104], [228, 248], [92, 248]]), poly([[196, 72], [196, 104], [228, 104]])],
    holes: [poly([[196, 72], [199, 72], [199, 101], [228, 101], [228, 104], [196, 104]]), rr(108, 100, 60, 10, 5), ...ys.map((y, i) => bar(108, y - 3, ws[i], 6))],
    dims: [
      { t: 'h', x1: 92, x2: 228, y: 270, label: '136' }, { t: 'v', y1: 72, y2: 248, x: 256, label: '176' },
      { t: 'h', x1: 196, x2: 228, y: 60, label: '32' },
    ],
    points: [{ p: [196, 72], n: 'Fold' }, { p: [228, 104], n: 'Fold' }, { p: [92, 72], n: 'Corner' }, { p: [228, 248], n: 'Corner' }, ...ys.map((y, i) => ({ p: [108 + ws[i], y], n: 'Line ' + (i + 1) }))],
  };
}

export default { id: "page", name: "Page", width: 320, height: 320, kind: "icon", scrub: 2, label: "A page with a folded corner and lines of text.", gesture: "The lines type in; the readout counts characters.", make: docPage };

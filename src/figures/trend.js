import { circ, rr, circCW, none0, band, ezs } from '../geometry.js';

function trend(s) {
  const xs = Array.from({ length: 8 }, (_, i) => 72 + i * 26), ys = [208, 194, 200, 178, 184, 158, 142, 114];
  const cyc = (s.phase * .4) % 1, p = cyc < .75 ? ezs(cyc / .75) : 1, F = 1 - s.ek * (1 - p);
  const segF = F * 7, n = Math.min(7, Math.floor(segF)), fr = segF - n;
  const pts = []; for (let i = 0; i <= n; i++) pts.push([xs[i], ys[i]]);
  if (n < 7 && fr > .01) pts.push([xs[n] + (xs[n + 1] - xs[n]) * fr, ys[n] + (ys[n + 1] - ys[n]) * fr]);
  const last = pts[pts.length - 1], val = Math.round(12 + (208 - last[1]) * .9);
  return {
    name: 'Trend', size: `MRR $${val}k`,
    circles: [],
    lines: [
      ...[112, 144, 176, 208].map(y => ({ a: [60, y], b: [266, y], s: 'dash' })), { a: [72, 207], b: [254, 116], s: 'axis' },
      { a: [last[0], last[1]], b: [last[0], 218], s: 'dash' }, { a: [last[0], last[1]], b: [282, last[1]] }, { a: [254, 208], b: [282, 208] },
    ],
    fills: [rr(58, 92, 3, 128, 1.5), rr(58, 217, 208, 3, 1.5), pts.length > 1 ? band(pts, 4) : none0(), ...xs.map((x, i) => (i <= n ? circ([x, ys[i]], 4.5) : none0())), circ(last, 4.5), rr(last[0] - 26, last[1] - 36, 52, 18, 9)],
    holes: [circCW(last, 9.5) + ' ' + circ(last, 6.5), rr(last[0] - 18, last[1] - 29, 24, 4, 2), rr(last[0] + 10, last[1] - 29, 8, 4, 2)],
    dims: [{ t: 'v', y1: last[1], y2: 208, x: 276, label: String(Math.round(208 - last[1])) }, { t: 'h', x1: 72, x2: 254, y: 240, label: '182' }],
    points: [...xs.map((x, i) => ({ p: [x, ys[i]], n: `M${i + 1} · $${Math.round(12 + (208 - ys[i]) * .9)}k` }))],
  };
}

export default { id: "trend", name: "Trend", width: 320, height: 320, kind: "icon", offset: [-9, 11], scrub: 2.5, label: "A rising line chart with a tooltip.", gesture: "The line draws to the latest value.", make: trend };

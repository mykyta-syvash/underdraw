import { R2, circ, rr, poly, inset } from '../geometry.js';

function cursor(s) {
  const wv = s.phase * 2 * Math.PI * .6;
  const W = 132 + s.ek * 24 * Math.sin(wv), H = 88 + s.ek * 18 * Math.sin(wv + .7);
  const x = 84, y = 92, x2 = x + W, y2 = y + H;
  const arrow = (T, k) => [[0, 0], [0, 64], [16, 50], [27, 74], [37, 69], [26, 46], [46, 46]].map(p => [T[0] + p[0] * k, T[1] + p[1] * k]);
  const mate = [x2 + 11, y2 + 11], me = [114 + s.ek * 6 * Math.sin(wv * 1.3), y2 + 18];
  const tag = [mate[0] + 6, mate[1] + 66];
  const cyc = (s.phase * .9) % 1, rip = s.ek > .05 ? 3 + 22 * cyc : 0;
  const box = (cx, cy, h) => poly([[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]]);
  const corners = [[x - 6, y - 6], [x2 + 6, y - 6], [x2 + 6, y2 + 6], [x - 6, y2 + 6]];
  return {
    name: 'Cursor', size: `${Math.round(W)} × ${Math.round(H)} · 2 editing`,
    circles: [{ c: me, r: R2(rip), n: 'Click' }],
    lines: [
      { a: [40, y - 6], b: [296, y - 6], s: 'dash' }, { a: [x - 6, 40], b: [x - 6, 290], s: 'dash' },
      { a: [(x + x2) / 2, y - 18], b: [(x + x2) / 2, y2 + 14], s: 'axis' }, { a: [x - 18, (y + y2) / 2], b: [x2 + 14, (y + y2) / 2], s: 'axis' },
      { a: [x, y - 6], b: [x, 64] }, { a: [x2, y - 6], b: [x2, 64] }, { a: [x - 6, y], b: [52, y] }, { a: [x - 6, y2], b: [52, y2] },
    ],
    fills: [rr(x - 6, y - 6, W + 12, H + 12, 2), poly(arrow(me, .9)), poly(arrow(mate, .9)), rr(tag[0], tag[1], 48, 18, 9)],
    holes: [rr(x - 4, y - 4, W + 8, H + 8, 1), poly(inset(arrow(mate, .9), -2.4)), circ([tag[0] + 10, tag[1] + 9], 4.5), rr(tag[0] + 19, tag[1] + 7, 21, 4, 2)],
    inner: [rr(x, y, W, H, 10), ...corners.map(([cx, cy]) => box(cx, cy, 5))],
    inholes: [circ([x + 24, y + 24], 10), rr(x + 42, y + 18, Math.max(4, W * .42), 5, 2.5), rr(x + 42, y + 28, Math.max(4, W * .28), 5, 2.5), rr(x + 14, y2 - 22, Math.max(4, W - 28), 8, 4), ...corners.map(([cx, cy]) => box(cx, cy, 2.5))],
    dims: [
      { t: 'h', x1: x, x2: x2, y: 70, label: String(Math.round(W)) },
      { t: 'v', y1: y, y2: y2, x: 58, label: String(Math.round(H)) },
    ],
    points: [{ p: me, n: 'You' }, { p: mate, n: 'Guest' }, ...corners.map(p => ({ p, n: 'Handle' })), { p: [(x + x2) / 2, (y + y2) / 2], n: 'Center' }],
  };
}

export default { id: "cursor", name: "Cursor", width: 320, height: 320, kind: "icon", offset: [-17, -18], scrub: 1.667, label: "A selected card with handles, and two cursors.", gesture: "A guest cursor resizes the selection; width and height follow.", make: cursor };

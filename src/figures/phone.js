import { circ, rr, none0, clipRR } from '../geometry.js';

function phone(s) {
  const rowH = 30, cyc = rowH * 6, o = ((s.phase * 40) % cyc + cyc) % cyc, Y0 = 88, Y1 = 236;
  const rows = [];
  for (let rep = 0; rep < 2; rep++) for (let k = 0; k < 6; k++) {
    const y = Y0 + 2 + (k + rep * 6) * rowH - o, cy = y + 14;
    rows.push(
      cy - 7 > Y0 && cy + 7 < Y1 ? circ([131, cy], 7) : none0(),
      clipRR(143, y + 8, 30 - (k % 3) * 4, 4, 2, Y0, Y1), clipRR(188, y + 8.5, 11, 3, 1.5, Y0, Y1),
      clipRR(143, y + 16, 50 - (k % 2) * 12, 3, 1.5, Y0, Y1), clipRR(143, y + rowH - .6, 61, .8, .4, Y0, Y1),
    );
  }
  return {
    name: 'Phone', size: s.ek > .02 ? `scroll ${Math.round(o)}` : 'inbox',
    circles: [[132, 69], [188, 69], [132, 231], [188, 231]].map(c => ({ c, r: 22, n: 'Corner · R22' })),
    lines: [
      { a: [84, Y0], b: [236, Y0], s: 'dash' }, { a: [84, Y1], b: [236, Y1], s: 'dash' }, { a: [160, 32], b: [160, 268], s: 'axis' },
      { a: [110, 253], b: [110, 276] }, { a: [210, 253], b: [210, 276] }, { a: [214, 47], b: [244, 47] }, { a: [214, 253], b: [244, 253] },
    ],
    fills: [rr(110, 47, 100, 206, 22), rr(107, 90, 3, 10, 1.5), rr(107, 108, 3, 18, 1.5), rr(107, 130, 3, 18, 1.5), rr(210, 112, 3, 28, 1.5)],
    holes: [rr(113.5, 50.5, 93, 199, 18.5)],
    inner: [rr(115.5, 52.5, 89, 195, 16.5)],
    inholes: [
      rr(124, 58.3, 14, 4.6, 2.3), rr(146, 55.5, 28, 10, 5),
      rr(177, 60.8, 1.8, 2.4, .5), rr(179.9, 59.4, 1.8, 3.8, .5), rr(182.8, 58, 1.8, 5.2, .5), rr(187.5, 58, 9.5, 5.2, 1.6), rr(197.4, 59.5, 1.3, 2.2, .6),
      rr(123, 74, 40, 7, 3.5),
      ...rows,
      rr(126, 212, 68, 20, 10), rr(143, 241.5, 34, 2.4, 1.2),
    ],
    top: [rr(132, 218, 14, 8, 4), circ([160, 222], 2.6), circ([172, 222], 2.6), circ([184, 222], 2.6)],
    dims: [
      { t: 'h', x1: 110, x2: 210, y: 270, label: '100' }, { t: 'v', y1: 47, y2: 253, x: 238, label: '206' },
      { t: 'r', c: [188, 231], r: 22, a: 45, label: 'R22' },
      { t: 'note', from: [164, 55.5], to: [222, 40], label: 'island' },
      { t: 'note', from: [96, Y0], to: [72, 104], label: 'viewport', left: true },
    ],
    points: [{ p: [160, 60.5], n: 'Dynamic Island' }, { p: [160, Y0], n: 'Viewport' }, { p: [160, 222], n: 'Tab bar' }, { p: [160, 242.7], n: 'Home indicator' }],
  };
}

export default { id: "phone", name: "Phone", width: 320, height: 320, kind: "icon", offset: [0, 10], scrub: 4.96, label: "A phone with a feed on screen.", gesture: "The feed scrolls.", make: phone };

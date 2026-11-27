import { R2, circ, rr } from '../geometry.js';

function plug(s) {
  const k = s.k, e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const x = 84 + 58 * e, gap = Math.round(200 - (x + 50));
  const cav = y => [{ a: [200, y - 6], b: [232, y - 6], s: 'dash' }, { a: [200, y + 6], b: [232, y + 6], s: 'dash' }, { a: [232, y - 6], b: [232, y + 6], s: 'dash' }];
  return {
    name: 'Plug', size: gap > 9 ? `gap ${gap}` : `gap ${gap} · live`,
    circles: [{ c: [210, 122], r: 10, n: 'Corner' }, { c: [x + 38, 132], r: 12, n: 'Corner' }],
    lines: [
      { a: [16, 160], b: [300, 160], s: 'axis' }, { a: [x + 40, 141], b: [236, 141], s: 'dash' }, { a: [x + 40, 179], b: [236, 179], s: 'dash' },
      { a: [200, 92], b: [200, 226] }, ...cav(141), ...cav(179),
      { a: [x + 50, 120], b: [x + 50, 92] }, { a: [264, 112], b: [288, 112] }, { a: [264, 208], b: [288, 208] },
      { a: [260, 70], b: [260, 250] },
    ],
    extra: [Array.from({ length: 16 }, (_, i) => `M260,${76 + i * 11} l9,-9`).join(' ')],
    fills: [
      `M16,155 H${R2(x - 10)} V165 H16 Z`, rr(x - 16, 146, 18, 28, 4), rr(x, 120, 50, 80, 12),
      `M${R2(x + 50)},137 H${R2(x + 84)} V145 H${R2(x + 50)} Z`, `M${R2(x + 50)},175 H${R2(x + 84)} V183 H${R2(x + 50)} Z`,
      rr(200, 112, 60, 96, 10),
    ],
    holes: [circ([242, 126], 3)],
    dims: [
      { t: 'h', x1: x + 50, x2: 200, y: 98, label: String(gap) },
      { t: 'v', y1: 112, y2: 208, x: 282, label: '96' },
    ],
    points: [{ p: [x + 84, 141], n: 'Prong' }, { p: [x + 84, 179], n: 'Prong' }, { p: [200, 112], n: 'Socket' }, { p: [200, 208], n: 'Socket' }, { p: [242, 126], n: 'Status' }, { p: [x + 50, 120], n: 'Plug' }, { p: [x + 50, 200], n: 'Plug' }],
  };
}

export default { id: "plug", name: "Plug", width: 320, height: 320, kind: "icon", offset: [22, 0], scrub: "k", label: "A plug on its cord and a wall socket.", gesture: "The plug slides in; the gap closes to zero and reads live.", make: plug };

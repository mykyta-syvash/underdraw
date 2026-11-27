import { R2, circ } from '../geometry.js';

function database(s) {
  const k = s.k, e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, gap = 18 * e;
  const rx = 64, ry = 18, x0 = 96, x1 = 224, tops = [104 - gap, 144, 184 + gap];
  const puck = y => `M${x0},${R2(y)} A${rx},${ry} 0 0 1 ${x1},${R2(y)} V${R2(y + 40)} A${rx},${ry} 0 0 1 ${x0},${R2(y + 40)} Z`;
  const rim = y => `M${x0},${R2(y)} A${rx},${ry} 0 0 0 ${x1},${R2(y)} A${rx},${ry - 4.5} 0 0 1 ${x0},${R2(y)} Z`;
  return {
    name: 'Database', size: `3 × 40 · gap ${Math.round(gap)}`,
    circles: tops.map(y => ({ c: [206, y + 26], r: 3, n: 'Status' })),
    lines: [
      { a: [160, 60], b: [160, 284], s: 'axis' }, ...tops.map(y => ({ a: [66, y], b: [254, y], s: 'dash' })),
      { a: [x0, 224 + gap], b: [x0, 286] }, { a: [x1, 224 + gap], b: [x1, 286] },
      { a: [x1, 144 - gap], b: [262, 144 - gap] }, { a: [x1, 184], b: [262, 184] },
    ],
    fills: tops.map(puck),
    holes: [...tops.map(rim), ...tops.map(y => circ([206, y + 26], 3))],
    dims: [
      { t: 'v', y1: 144 - gap, y2: 144, x: 258, label: String(Math.round(gap)) },
      { t: 'v', y1: 184, y2: 184 + gap, x: 258, label: String(Math.round(gap)) },
      { t: 'h', x1: x0, x2: x1, y: 280, label: '128' },
    ],
    points: [...tops.map((y, i) => ({ p: [160, y], n: 'Disk ' + (i + 1) })), { p: [x0, tops[0]], n: 'Edge' }, { p: [x1, tops[0]], n: 'Edge' }],
  };
}

export default { id: "database", name: "Database", width: 320, height: 320, kind: "icon", offset: [0, -4], scrub: "k", label: "A stack of three discs.", gesture: "The discs part; the gaps between them are measured.", make: database };

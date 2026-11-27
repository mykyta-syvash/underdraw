import { add, unit, angOf, circ, rr, poly } from '../geometry.js';

function message(s) {
  const T = [100, 232], L = [114, 190], R = [154, 190];
  const hop = i => 7 * s.ek * Math.max(0, Math.sin(s.phase * 2 * Math.PI * 1.4 - i * .9));
  const dots = [130, 160, 190].map((x, i) => [x, 144 - hop(i)]);
  const ext = q => { const u = unit(T, q); return add(T, u, (T[1] - 164) / -u[1]); };
  return {
    name: 'Message', size: '148 × 140',
    circles: [{ c: [112, 118], r: 26, n: 'Corner' }, { c: [208, 118], r: 26, n: 'Corner' }, { c: [112, 170], r: 26, n: 'Corner' }, { c: [208, 170], r: 26, n: 'Corner' }, ...dots.map(c => ({ c, r: 7, n: 'Dot' }))],
    lines: [
      { a: [60, 144], b: [260, 144], s: 'dash' }, { a: [160, 70], b: [160, 222], s: 'axis' },
      { a: T, b: ext(L) }, { a: T, b: ext(R) },
      { a: [86, 92], b: [86, 60] }, { a: [234, 92], b: [234, 60] }, { a: [234, 92], b: [266, 92] }, { a: [234, 196], b: [266, 196] },
    ],
    fills: [rr(86, 92, 148, 104, 26), poly([L, T, R])],
    holes: dots.map(c => circ(c, 7)),
    dims: [
      { t: 'h', x1: 86, x2: 234, y: 66, label: '148' }, { t: 'v', y1: 92, y2: 196, x: 260, label: '104' },
      { t: 'r', c: [112, 170], r: 26, a: 140, label: 'R26' },
      { t: 'a', c: T, r: 20, a0: angOf(T, L), a1: angOf(T, R), label: '', lr: 30 }, { t: 'txt', x: T[0] - 22, y: T[1] - 4, label: Math.round(angOf(T, R) - angOf(T, L)) + '°' },
    ],
    points: [...dots.map(p => ({ p, n: 'Dot' })), { p: T, n: 'Tail' }, { p: [112, 118], n: 'Corner' }, { p: [208, 118], n: 'Corner' }, { p: [112, 170], n: 'Corner' }, { p: [208, 170], n: 'Corner' }],
  };
}

export default { id: "message", name: "Message", width: 320, height: 320, kind: "icon", offset: [0, -2], scrub: 0.714, label: "A speech bubble with three dots.", gesture: "The dots hop in turn, the way someone types.", make: message };

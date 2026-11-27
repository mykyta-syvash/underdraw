import { D, pt, P, add, unit, circ, poly } from '../geometry.js';

function clock(s) {
  const C = [160, 160], R = 76, total = 10 * 60 + 10 + s.phase * 95;
  const mins = total % 60, hrs = (total / 60) % 12;
  const ma = -90 + 6 * mins, ha = -90 + 30 * hrs;
  const cap = (from, to, w) => { const u = unit(from, to), n = [-u[1], u[0]], h = w / 2; return `M${pt(add(from, n, h))} L${pt(add(to, n, h))} A${h},${h} 0 0 0 ${pt(add(to, n, -h))} L${pt(add(from, n, -h))} A${h},${h} 0 0 0 ${pt(add(from, n, h))} Z`; };
  const marks = [];
  for (let i = 0; i < 12; i++) {
    const a = -90 + 30 * i, u = [Math.cos(a * D), Math.sin(a * D)], n = [-u[1], u[0]];
    marks.push(i % 3 === 0 ? poly([add(add(C, u, 58), n, 2.5), add(add(C, u, 70), n, 2.5), add(add(C, u, 70), n, -2.5), add(add(C, u, 58), n, -2.5)]) : circ(P(C, 64, a), 2.4));
  }
  const hourTip = P(C, 40, ha), minTip = P(C, 60, ma);
  const diff = (((ha - ma) % 360) + 360) % 360;
  const [a0, a1] = diff <= 180 ? [ma, ma + diff] : [ha, ha + 360 - diff];
  const hh = Math.floor(total / 60) % 12 || 12, mm = Math.floor(mins);
  return {
    name: 'Clock', size: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`,
    circles: [{ c: C, r: R, n: 'Face' }, { c: C, r: 64, n: 'Index', s: 'axis' }, { c: C, r: 40, n: 'Hour reach', s: 'dash' }, { c: C, r: 60, n: 'Minute reach', s: 'dash' }],
    lines: [
      { a: C, b: P(C, 88, ha) }, { a: C, b: P(C, 88, ma) },
      { a: [72, 160], b: [248, 160], s: 'axis' }, { a: [160, 72], b: [160, 248], s: 'axis' },
      { a: [84, 160], b: [84, 262] }, { a: [236, 160], b: [236, 262] },
    ],
    fills: [circ(C, R)],
    holes: [...marks, cap(P(C, 8, ha + 180), hourTip, 9), cap(P(C, 10, ma + 180), minTip, 6)],
    dims: [
      { t: 'a', c: C, r: 86, a0, a1, label: `${Math.round(Math.min(diff, 360 - diff))}°`, lr: 98 },
      { t: 'h', x1: 84, x2: 236, y: 256, label: 'Ø152' },
    ],
    points: [{ p: C, n: 'Center' }, { p: hourTip, n: 'Hour' }, { p: minTip, n: 'Minute' }, ...[0, 90, 180, 270].map(a => ({ p: P(C, 70, a - 90), n: ['XII', 'III', 'VI', 'IX'][a / 90] }))],
  };
}

export default { id: "clock", name: "Clock", width: 320, height: 320, kind: "icon", scrub: 1.263, label: "A clock face at 10:10.", gesture: "The hands run; the angle between them is measured.", make: clock };

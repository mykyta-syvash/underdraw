import { angOf, circ, rr, roundPoly, cornerC } from '../geometry.js';

function errorFig(s) {
  const anim = s.ek > .02, cyc = (s.phase * .7) % 1, n = anim ? Math.floor(s.phase * .7) + 1 : 0;
  const sh = anim ? 7 * s.ek * Math.sin(cyc * Math.PI * 8) * Math.exp(-cyc * 5) : 0;
  const pts = [[160 + sh, 80], [242 + sh, 222], [78 + sh, 222]];
  return {
    name: 'Warning', size: anim ? `500 · retry ${n}` : 'error 500',
    circles: [0, 1, 2].map(i => ({ c: cornerC(pts, i, 16), r: 16, n: 'Corner · R16' })),
    lines: [{ a: [160, 52], b: [160, 262], s: 'axis' }, { a: [56, 222], b: [264, 222], s: 'dash' }, { a: [78, 222], b: [78, 252] }, { a: [242, 222], b: [242, 252] }, { a: [160, 80], b: [270, 80] }],
    fills: [roundPoly(pts, 16)],
    holes: [rr(154 + sh, 118, 12, 58, 6), circ([160 + sh, 196], 7)],
    dims: [
      { t: 'h', x1: 78, x2: 242, y: 246, label: '164' }, { t: 'v', y1: 80, y2: 222, x: 264, label: '142' },
      { t: 'a', c: pts[2], r: 34, a0: angOf(pts[2], pts[0]), a1: 0, label: '', lr: 44 }, { t: 'txt', x: 56, y: 212, label: Math.round(-angOf(pts[2], pts[0])) + '°' },
    ],
    points: [{ p: [160, 80], n: 'Apex' }, { p: [160, 196], n: 'Dot' }, { p: [78, 222], n: 'Corner' }, { p: [242, 222], n: 'Corner' }],
  };
}

export default { id: "warning", name: "Warning", width: 320, height: 320, kind: "icon", offset: [0, 3], scrub: 1.429, label: "An equilateral warning sign.", gesture: "The sign shakes and retries.", make: errorFig };

import { clamp, unit, angOf, poly, inset, capDir, arcPts, ezs } from '../geometry.js';

function shield(s) {
  const tc = [160, 94 + Math.sqrt(200 * 200 - 62 * 62)], cR = [110.4, 150], cL = [209.6, 150], Rr = 111.6;
  const pts = [...arcPts(tc, 200, angOf(tc, [98, 94]), angOf(tc, [222, 94]), 16), [222, 150], ...arcPts(cR, Rr, 0, angOf(cR, [160, 250]), 18).slice(1), ...arcPts(cL, Rr, angOf(cL, [160, 250]), 180, 18).slice(1)];
  const A = [130, 164], B = [151, 185], C2 = [192, 140], l1 = Math.hypot(B[0] - A[0], B[1] - A[1]), l2 = Math.hypot(C2[0] - B[0], C2[1] - B[1]);
  const cyc = (s.phase * .6) % 1, t = clamp(cyc / .6), f = 1 - s.ek * (1 - ezs(t)), L = f * (l1 + l2), u1 = unit(A, B), u2 = unit(B, C2);
  const scanY = s.ek > .02 ? 84 + 166 * cyc : 0;
  return {
    name: 'Shield', size: s.ek > .02 && f < .999 ? `scan ${Math.round(cyc * 100)}%` : 'SOC 2 · verified',
    circles: [{ c: cR, r: Rr, n: 'Side · R112', s: 'dash' }, { c: cL, r: Rr, n: 'Side · R112', s: 'dash' }],
    lines: [
      { a: [160, 56], b: [160, 274], s: 'axis' }, { a: [70, 94], b: [250, 94], s: 'dash' }, { a: [70, 150], b: [250, 150], s: 'dash' },
      { a: [98, 94], b: [98, 56] }, { a: [222, 94], b: [222, 56] }, { a: [222, 84], b: [250, 84] }, { a: [160, 250], b: [250, 250] },
      { a: [scanY ? 78 : 0, scanY], b: [scanY ? 242 : 0, scanY] },
    ],
    fills: [poly(pts)],
    holes: [poly(inset(pts, 9))],
    inner: [capDir(A, u1, Math.min(L, l1), 13), L > l1 ? capDir(B, u2, L - l1, 13) : capDir(A, u1, 0, 13)],
    dims: [
      { t: 'h', x1: 98, x2: 222, y: 62, label: '124' }, { t: 'v', y1: 84, y2: 250, x: 244, label: '166' },
      { t: 'r', c: cR, r: Rr, a: 40, label: 'R112' },
    ],
    points: [{ p: [160, 84], n: 'Crown' }, { p: [160, 250], n: 'Tip' }, { p: [98, 94], n: 'Shoulder' }, { p: [222, 94], n: 'Shoulder' }, { p: B, n: 'Check · 90°' }],
  };
}

export default { id: "shield", name: "Shield", width: 320, height: 320, kind: "icon", offset: [0, -7], scrub: 1.667, label: "A shield with a check.", gesture: "A scan sweeps the shield, then it reads verified.", make: shield };

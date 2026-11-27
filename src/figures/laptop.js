import { D, P, add, rr, poly, none0 } from '../geometry.js';

function laptop(s) {
  const cyc = (s.phase * .3) % 1, ez = t => t * t * (3 - 2 * t);
  const shut = (cyc < .38 ? ez(cyc / .38) : cyc < .5 ? 1 : cyc < .88 ? 1 - ez((cyc - .5) / .38) : 0) * s.ek;
  const phi = 105 * (1 - shut), k = Math.sin(phi * D), H = 132, Yb = 206;
  const hp = Math.max(4, H * k), Yl = Yb - 2 - hp, N = none0, vis = H * k > 16, f = v => v * k;
  const fr = 3, sTop = Yl + fr + f(4), sBot = Yb - 2 - fr - f(5), sH = sBot - sTop;
  const hs = [46, 288], lidDir = [Math.cos(phi * D), -Math.sin(phi * D)];
  const rest = Yb - 2 - H * Math.sin(105 * D);
  return {
    name: 'Laptop', size: `lid ${Math.round(phi)}°`,
    circles: vis ? [{ c: [62, Yl + 10], r: 10, n: 'Corner · R10' }, { c: [258, Yl + 10], r: 10, n: 'Corner · R10' }] : [{ c: [62, Yl], r: 0, n: '' }, { c: [258, Yl], r: 0, n: '' }],
    lines: [
      { a: [24, Yb], b: [296, Yb], s: 'axis' }, { a: [160, 40], b: [160, 236], s: 'axis' }, { a: [36, rest], b: [284, rest], s: 'dash' },
      { a: [52, Yb + 7], b: [52, 244] }, { a: [268, Yb + 7], b: [268, 244] }, { a: [268, Yl], b: [298, Yl] }, { a: [268, Yb - 2], b: [298, Yb - 2] },
    ],
    fills: [
      rr(52, Yl, 216, hp, Math.min(10, hp / 2)), rr(52, Yb, 216, 7, 3.5),
      rr(hs[0], hs[1] + .9, 56, 4, 1.2), poly([hs, add(hs, lidDir, 56), add(add(hs, lidDir, 56), [lidDir[1], -lidDir[0]], 3), add(hs, [lidDir[1], -lidDir[0]], 3)]),
    ],
    holes: [
      vis ? rr(52 + fr, Yl + fr, 216 - 2 * fr, hp - 2 * fr, Math.min(7.5, (hp - 2 * fr) / 2)) : N(),
      rr(72, Yb - 2, 176, 2, 1), rr(144, Yb, 32, 2.6, 1.3),
    ],
    inner: [vis ? rr(59, sTop, 202, sH, Math.min(2.5, sH / 2)) : N()],
    inholes: vis ? [
      rr(148, sTop, 24, f(6), Math.min(3, f(3))),
      ...[[66, 4], [74, 10], [88, 11], [103, 11], [234, 8], [246, 9]].map(([x, w]) => rr(x, sTop + f(2), w, f(2.2), f(1.1))),
      rr(116, sBot - f(14), 88, f(10), f(5)), rr(86, sTop + f(16), 120, f(66), Math.min(5, f(5))),
    ] : Array.from({ length: 9 }, N),
    top: vis ? [
      ...Array.from({ length: 6 }, (_, j) => rr(121.5 + j * 13.5, sBot - f(12), 8, f(6), f(2))),
      ...[0, 1, 2].map(j => rr(92 + j * 6.5, sTop + f(21), 3.6, f(3.6), f(1.8))),
      rr(94, sTop + f(34), 64, f(4), f(2)), rr(94, sTop + f(45), 96, f(4), f(2)), rr(94, sTop + f(56), 78, f(4), f(2)), rr(94, sTop + f(67), 40, f(4), f(2)),
    ] : Array.from({ length: 13 }, N),
    dims: [
      { t: 'h', x1: 52, x2: 268, y: 238, label: '216' },
      { t: 'v', y1: Yl, y2: Yb - 2, x: 292, label: String(Math.round(hp)) },
      { t: 'a', c: hs, r: 18, a0: -phi, a1: 0, label: '', lr: 29 },
      (() => { const q = phi >= 50 ? P(hs, 32, -phi / 2) : P(hs, 70, -phi / 2); return { t: 'txt', x: q[0], y: q[1] + 2.5, label: `${Math.round(phi)}°` }; })(),
    ],
    points: [{ p: [160, Yb], n: 'Hinge' }, { p: [160, Yl], n: `Lid · ${Math.round(phi)}°` }, { p: [160, sTop], n: 'Notch' }, { p: [160, Yb + 1], n: 'Thumb scoop' }],
  };
}

export default { id: "laptop", name: "Laptop", width: 320, height: 320, kind: "icon", offset: [0, -20], scrub: 3.333, label: "A laptop, front view, lid open at 105\u00b0.", gesture: "The lid closes flat and opens again.", make: laptop };

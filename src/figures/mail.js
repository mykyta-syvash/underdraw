import { add, unit, angOf, rr, poly, capDir } from '../geometry.js';

function mail(s) {
  const k = s.k, e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const ay = 176 - 128 * e, apex = [160, ay], TL = [88, 116], TR = [232, 116];
  const fold = [160, Math.max(ay, 116)];
  const lA = Math.hypot(fold[0] - TL[0], fold[1] - TL[1]);
  const open = ay < 100;
  const flap = [[80, 110], [160, Math.min(ay, 110)], [240, 110]];
  const gy = 128 - 48 * e, g = [108, gy, 212, gy + 72];
  const a0 = angOf(apex, TL), a1 = angOf(apex, TR), [d0, d1] = a1 > a0 ? [a0, a1] : [a1, a0];
  const none = poly([[160, 110], [160, 110], [160, 110]]);
  return {
    name: 'Mail', size: e > .05 ? `flap ${Math.round(d1 - d0)}° · 0` : 'mail 0',
    circles: [[88, 120], [232, 120], [88, 208], [232, 208]].map(c => ({ c, r: 12, n: 'Corner' })),
    lines: [
      { a: [160, 36], b: [160, 262], s: 'axis' }, { a: [56, 112], b: [264, 112], s: 'dash' },
      { a: TL, b: add(apex, unit(TL, apex), 18) }, { a: TR, b: add(apex, unit(TR, apex), 18) },
      { a: [g[0], g[1]], b: [g[2], g[1]], s: 'dash' }, { a: [g[2], g[1]], b: [g[2], g[3]], s: 'dash' }, { a: [g[2], g[3]], b: [g[0], g[3]], s: 'dash' }, { a: [g[0], g[3]], b: [g[0], g[1]], s: 'dash' },
      { a: [76, 220], b: [76, 250] }, { a: [244, 220], b: [244, 250] }, { a: [244, 108], b: [270, 108] }, { a: [244, 220], b: [270, 220] },
    ],
    fills: [rr(76, 108, 168, 112, 12), open ? poly(flap) : none],
    holes: [capDir(TL, unit(TL, fold), lA, 5), capDir(TR, unit(TR, fold), lA, 5)],
    dims: [
      { t: 'h', x1: 76, x2: 244, y: 244, label: '168' }, { t: 'v', y1: 108, y2: 220, x: 264, label: '112' },
      { t: 'note', from: [160, gy], to: [204, gy - 40], label: '0' },
    ],
    points: [{ p: apex, n: 'Flap' }, { p: TL, n: 'Hinge' }, { p: TR, n: 'Hinge' }, { p: [76, 108], n: 'Corner' }, { p: [244, 220], n: 'Corner' }, { p: [160, gy], n: 'Letter · 0' }],
  };
}

export default { id: "mail", name: "Mail", width: 320, height: 320, kind: "icon", offset: [0, -4], scrub: "k", label: "A closed envelope.", gesture: "The flap opens on an empty envelope: 0.", make: mail };

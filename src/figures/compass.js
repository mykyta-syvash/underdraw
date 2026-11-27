import { D, P, add, circ, poly, circCW } from '../geometry.js';

function compass(s) {
  const C = [160, 160], R = 76, r = 64;
  const head = 25 + s.ek * (70 * Math.sin(s.phase * 2 * Math.PI * .9) + 25 * Math.sin(s.phase * 2 * Math.PI * 2.3));
  const a = -90 + head;
  const tipN = P(C, 54, a), tipS = P(C, 54, a + 180), lf = P(C, 10, a - 90), rt = P(C, 10, a + 90);
  const g = [(tipS[0] + lf[0] + rt[0]) / 3, (tipS[1] + lf[1] + rt[1]) / 3], shrink = p => add(g, [p[0] - g[0], p[1] - g[1]], .5);
  const ticks = [0, 90, 180, 270].map(t => { const b = -90 + t, u = [Math.cos(b * D), Math.sin(b * D)], n = [-u[1], u[0]]; return poly([add(add(C, u, 66), n, 1.6), add(add(C, u, 74), n, 1.6), add(add(C, u, 74), n, -1.6), add(add(C, u, 66), n, -1.6)]); });
  return {
    name: 'Compass', size: `N ${Math.abs(Math.round(head))}° ${head >= 0 ? 'E' : 'W'}`,
    circles: [{ c: C, r: R, n: 'Bezel' }, { c: C, r, n: 'Bezel, inner' }, { c: C, r: 54, n: 'Needle', s: 'dash' }],
    lines: [
      { a: [160, 68], b: [160, 252], s: 'axis' }, { a: [68, 160], b: [252, 160], s: 'axis' },
      { a: P(C, 70, a + 180), b: P(C, 70, a) }, { a: [84, 160], b: [84, 262] }, { a: [236, 160], b: [236, 262] },
    ],
    fills: [circCW(C, R) + ' ' + circ(C, r), poly([tipN, rt, lf]), poly([tipS, lf, rt])],
    holes: [...ticks, poly([shrink(tipS), shrink(lf), shrink(rt)]), circ(C, 3)],
    dims: [
      head >= 0 ? { t: 'a', c: C, r: 34, a0: -90, a1: a, label: `${Math.round(head)}°`, lr: 44 } : { t: 'a', c: C, r: 34, a0: a, a1: -90, label: `${Math.round(-head)}°`, lr: 44 },
      { t: 'h', x1: 84, x2: 236, y: 256, label: 'Ø152' },
    ],
    points: [{ p: C, n: 'Pivot' }, { p: tipN, n: 'North' }, { p: tipS, n: 'South' }, ...[0, 90, 180, 270].map(t => ({ p: P(C, 70, t - 90), n: ['N', 'E', 'S', 'W'][t / 90] }))],
  };
}

export default { id: "compass", name: "Compass", width: 320, height: 320, kind: "icon", scrub: 1.111, label: "A compass with its needle.", gesture: "The needle hunts for north; the bearing reads N/E/W.", make: compass };

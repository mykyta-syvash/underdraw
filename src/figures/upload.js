import { poly, arcTo, inter } from '../geometry.js';

function upload(s) {
  const bob = 12 * s.ek * (.5 - .5 * Math.cos(s.phase * 2 * Math.PI * .9));
  const C1 = { c: [160, 150], r: 48, n: 'C1' }, C2 = { c: [107, 173], r: 32, n: 'C2' }, C3 = { c: [213, 175], r: 30, n: 'C3' }, B = 205;
  const P21 = inter(C2, C1), P13 = inter(C1, C3);
  const ar = [[160, 136], [181, 157], [166, 157], [166, 190], [154, 190], [154, 157], [139, 157]].map(p => [p[0], p[1] - bob]);
  const tip = ar[0];
  return {
    name: 'Upload', size: bob > .5 ? `168 × 103 · ↑${Math.round(bob)}` : '168 × 103',
    circles: [C1, C2, C3],
    lines: [
      { a: [36, B], b: [284, B], s: 'dash' }, { a: [160, 84], b: [160, 226], s: 'axis' },
      { a: [75, 173], b: [75, 250] }, { a: [243, 175], b: [243, 250] }, { a: [160, 102], b: [276, 102] },
      { a: ar[6], b: tip }, { a: tip, b: ar[1] },
    ],
    fills: [`M107,${B} ${arcTo(C2.c, C2.r, [107, B], P21)} ${arcTo(C1.c, C1.r, P21, P13)} ${arcTo(C3.c, C3.r, P13, [213, B])} Z`],
    holes: [poly(ar)],
    dims: [
      { t: 'h', x1: 75, x2: 243, y: 244, label: '168' }, { t: 'v', y1: 102, y2: 205, x: 270, label: '103' },
      { t: 'r', c: C1.c, r: C1.r, a: -130, label: 'R48' }, { t: 'r', c: C2.c, r: C2.r, a: 200, label: 'R32' }, { t: 'r', c: C3.c, r: C3.r, a: -30, label: 'R30' },
    ],
    points: [
      { p: C1.c, n: 'C1' }, { p: C2.c, n: 'C2' }, { p: C3.c, n: 'C3' }, { p: P21, n: 'C2 ∩ C1' }, { p: P13, n: 'C1 ∩ C3' },
      { p: tip, n: 'Tip' }, { p: [160, 102], n: 'Top' }, { p: [107, B], n: 'Base' }, { p: [213, B], n: 'Base' },
    ],
  };
}

export default { id: "upload", name: "Upload", width: 320, height: 320, kind: "icon", offset: [1, 7], scrub: 1.111, label: "A cloud built from three circles, with an arrow through it.", gesture: "The arrow lifts out of the cloud and settles back.", make: upload };

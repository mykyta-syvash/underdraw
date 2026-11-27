import { add, unit, angOf, rr, poly, inset, none0, arcPts, clipBelow } from '../geometry.js';

function hourglass(s) {
  const k = s.k, e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, f = .3 + .7 * e;
  const Rb = 64, ctr = (p0, p1) => { const M = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2], u = unit(p0, p1), L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), h = Math.sqrt(Rb * Rb - L * L / 4), n = [-u[1], u[0]]; return add(M, n, h); };
  const cTR = ctr([204, 86], [165, 156]), cBR = ctr([165, 164], [204, 234]);
  const arc = (c, p0, p1) => { const a0 = angOf(c, p0); let d = angOf(c, p1) - a0; while (d > 180) d -= 360; while (d <= -180) d += 360; return arcPts(c, Rb, a0, a0 + d, 16); };
  const mir = q => [320 - q[0], q[1]];
  const right = [...arc(cTR, [204, 86], [165, 156]), ...arc(cBR, [165, 164], [204, 234])];
  const leftSide = right.map(mir).reverse();
  const outer = [[116, 86], ...right, ...leftSide.slice(0, -1)];
  const inn = inset(outer, 5);
  const clipAbove = (pts, y1) => clipBelow(pts.map(([x, y]) => [x, -y]), -y1).map(([x, y]) => [x, -y]);
  const ht = 56 * Math.sqrt(1 - f), hb = 50 * (1 - Math.sqrt(1 - f)), yt = 160 - ht, yb = 229 - hb;
  const topS = ht > .5 ? clipAbove(clipBelow(inn, yt), 160) : [];
  const botS = hb > .5 ? clipBelow(inn, yb) : [];
  const atY = botS.filter(q => Math.abs(q[1] - yb) < .01).map(q => q[0]), w = atY.length ? (Math.max(...atY) - Math.min(...atY)) / 2 : 0;
  const mound = Math.min(8, hb * .4);
  return {
    name: 'Hourglass', size: `${Math.round((1 - f) * 100)}% left`,
    circles: [{ c: cTR, r: Rb, n: 'Bulb · R64', s: 'dash' }],
    lines: [
      { a: [160, 54], b: [160, 268], s: 'axis' }, { a: [92, 160], b: [228, 160], s: 'dash' },
      { a: [96, yt], b: [242, yt], s: 'dash' }, { a: [96, yb], b: [242, yb], s: 'dash' },
      { a: [98, 250], b: [98, 274] }, { a: [222, 250], b: [222, 274] }, { a: [166, 160], b: [244, 160] }, { a: [190, 229], b: [244, 229] },
    ],
    fills: [rr(98, 70, 124, 16, 6), rr(98, 234, 124, 16, 6), rr(104, 84, 7, 152, 3.5), rr(209, 84, 7, 152, 3.5), poly(outer)],
    holes: [poly(inn)],
    inner: [
      topS.length > 2 ? poly(topS) : none0(), botS.length > 2 ? poly(botS) : none0(),
      w > 2 ? poly([[160 - w, yb + .5], [160, yb - mound], [160 + w, yb + .5]]) : none0(),
      f < .995 ? rr(159.2, 158, 1.6, Math.max(1, yb - mound - 158), .8) : none0(),
    ],
    dims: [
      { t: 'v', y1: yt, y2: 160, x: 238, label: String(Math.round(ht)) },
      { t: 'v', y1: yb, y2: 229, x: 238, label: String(Math.round(hb)) },
      { t: 'h', x1: 98, x2: 222, y: 268, label: '124' },
      { t: 'r', c: cTR, r: Rb, a: -40, label: 'R64' },
    ],
    points: [{ p: [160, 160], n: 'Neck' }, { p: [160, yt], n: 'Sand · ' + Math.round(ht) }, { p: [160, yb - mound], n: 'Pile · ' + Math.round(hb) }, { p: [98, 70], n: 'Frame' }],
  };
}

export default { id: "hourglass", name: "Hourglass", width: 320, height: 320, kind: "icon", scrub: "k", label: "An hourglass with 70% of its sand left.", gesture: "The sand runs out.", make: hourglass };

import { D, pt, P } from '../geometry.js';

function donut(s) {
  const C = [160, 160], R = 74, r = 44, gp = 4, HI = 0, names = ['Pro', 'Team', 'Free', 'Enterprise'];
  const A = [36, 24, 26, 14], Bv = [26, 32, 22, 20];
  const t = s.ek * (.5 - .5 * Math.cos(s.phase * 2 * Math.PI * .3));
  const vals = A.map((a, i) => a + (Bv[i] - a) * t), tot = vals.reduce((x, y) => x + y, 0);
  let a0 = -90;
  const raw = vals.map(v => v / tot * 100), fl = raw.map(Math.floor), order = raw.map((v, i) => [v - fl[i], i]).sort((x, y) => y[0] - x[0]);
  for (let j = 0; j < 100 - fl.reduce((x, y) => x + y, 0); j++) fl[order[j][1]]++;
  const segs = vals.map((v, i) => { const span = v / tot * 360, g = { s0: a0, s1: a0 + span, mid: a0 + span / 2, pct: fl[i] }; a0 += span; return g; });
  const dO = Math.asin(gp / 2 / R) / D, dI = Math.asin(gp / 2 / r) / D;
  const sector = (c, s0, s1) => { const o0 = s0 + dO, o1 = s1 - dO, i0 = s0 + dI, i1 = s1 - dI; return `M${pt(P(c, R, o0))} A${R},${R} 0 ${o1 - o0 > 180 ? 1 : 0} 1 ${pt(P(c, R, o1))} L${pt(P(c, r, i1))} A${r},${r} 0 ${i1 - i0 > 180 ? 1 : 0} 0 ${pt(P(c, r, i0))} Z`; };
  const left = [false, false, true, true], off = i => (i === HI ? 7 : 0);
  return {
    name: 'Donut', size: `${names[HI]} ${segs[HI].pct}%`,
    circles: [{ c: C, r: R, n: 'Outer · R74' }, { c: C, r, n: 'Inner · R44' }],
    lines: [
      ...segs.map((g, i) => { const c = P(C, off(i), g.mid); return { a: P(c, r - 8, g.s0), b: P(c, R + 10, g.s0) }; }),
      (() => { const g = segs[HI], c = P(C, off(HI), g.mid); return { a: P(c, r - 8, g.s1), b: P(c, R + 10, g.s1) }; })(),
      { a: [64, 160], b: [256, 160], s: 'axis' }, { a: [160, 64], b: [160, 256], s: 'axis' },
    ],
    fills: segs.map((g, i) => sector(P(C, off(i), g.mid), g.s0, g.s1)),
    holes: [],
    dims: [
      ...segs.map((g, i) => { const to = P(C, R + 30, g.mid); return { t: 'note', from: P(C, R + off(i), g.mid), to: [to[0] + (left[i] ? -6 : 6), to[1]], label: `${g.pct}%`, left: left[i] }; }),
      { t: 'txt', x: 160, y: 149, label: names[HI] }, { t: 'txt', x: 160, y: 177, label: `${segs[HI].pct}%` },
      { t: 'note', from: P(C, R, 128), to: [70, 266], label: 'Ø148', left: true },
    ],
    points: segs.map((g, i) => ({ p: P(C, (R + r) / 2 + off(i), g.mid), n: `${names[i]} · ${g.pct}%` })),
  };
}

export default { id: "donut", name: "Donut", width: 320, height: 320, kind: "icon", offset: [-3, 1], scrub: 1.667, label: "A donut chart of four plans.", gesture: "The shares rebalance and always sum to 100.", make: donut };

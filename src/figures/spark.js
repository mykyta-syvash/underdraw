import { pt, arcTo } from '../geometry.js';

function spark(s) {
  const C = [150, 172], R = 70, q = R * (1 + .12 * s.ek * Math.sin(s.phase * 2 * Math.PI * .75));
  const C2 = [220, 102], r2 = 22 * (1 + .25 * s.ek * Math.sin(s.phase * 2 * Math.PI * .75 + Math.PI));
  const star = (c, r, qq) => {
    const N = [c[0], c[1] - r], E = [c[0] + r, c[1]], So = [c[0], c[1] + r], Wp = [c[0] - r, c[1]];
    const cs = [[c[0] + qq, c[1] - qq], [c[0] + qq, c[1] + qq], [c[0] - qq, c[1] + qq], [c[0] - qq, c[1] - qq]];
    const rho = Math.hypot(qq, r - qq);
    return { d: `M${pt(N)} ${arcTo(cs[0], rho, N, E, 0)} ${arcTo(cs[1], rho, E, So, 0)} ${arcTo(cs[2], rho, So, Wp, 0)} ${arcTo(cs[3], rho, Wp, N, 0)} Z`, N, E, S: So, W: Wp, cs, rho };
  };
  const big = star(C, R, q), small = star(C2, r2, r2);
  return {
    name: 'Spark', size: `R70 · arc R${Math.round(big.rho)}`,
    circles: [...big.cs.map((c, i) => ({ c, r: big.rho, n: 'Arc ' + (i + 1), s: 'dash' })), { c: C, r: R, n: 'Reach', s: 'axis' }, { c: C2, r: r2, n: 'Small', s: 'dash' }],
    lines: [
      { a: [80, 102], b: [220, 102], s: 'dash' }, { a: [220, 102], b: [220, 242], s: 'dash' }, { a: [80, 242], b: [220, 242], s: 'dash' }, { a: [80, 102], b: [80, 242], s: 'dash' },
      { a: [62, 172], b: [238, 172], s: 'axis' }, { a: [150, 84], b: [150, 260], s: 'axis' },
      ...big.cs.map(c => ({ a: C, b: c, s: 'axis' })),
      { a: [80, 172], b: [80, 266] }, { a: [220, 172], b: [220, 266] },
    ],
    fills: [big.d, small.d],
    holes: [],
    dims: [
      { t: 'r', c: big.cs[0], r: big.rho, a: 135, label: 'R' + Math.round(big.rho), inside: true },
      { t: 'h', x1: 80, x2: 220, y: 260, label: '140' },
    ],
    points: [{ p: C, n: 'Center' }, { p: big.N, n: 'N' }, { p: big.E, n: 'E' }, { p: big.S, n: 'S' }, { p: big.W, n: 'W' }, ...big.cs.map((p, i) => ({ p, n: 'Arc ' + (i + 1) })), { p: C2, n: 'Small' }],
  };
}

export default { id: "spark", name: "Spark", width: 320, height: 320, kind: "icon", scrub: 1.333, label: "A four-point spark drawn from four arcs, and a small one.", gesture: "The spark breathes; the arc radius follows.", make: spark };

import { clamp, back, pt, P, circ, poly, arcTo, band } from '../geometry.js';

function gauge(s) {
  const G = [160, 186], R = 80, r = 66;
  const v = clamp(.3 + .58 * (s.k > 0 ? back(s.k) : 0) + .04 * s.ek * Math.sin(s.phase * 2 * Math.PI * 2.2));
  const th = 150 + 240 * v;
  const band = `M${pt(P(G, R, 150))} ${arcTo(G, R, P(G, R, 150), P(G, R, 30), 1)} L${pt(P(G, r, 30))} ${arcTo(G, r, P(G, r, 30), P(G, r, 150), 0)} Z`;
  const gaps = [180, 210, 240, 270, 300, 330, 360].map(a => poly([P(G, 62, a - 1.1), P(G, 84, a - 1.1), P(G, 84, a + 1.1), P(G, 62, a + 1.1)]));
  const tip = P(G, 58, th);
  return {
    name: 'Gauge', size: `Ø160 · ${Math.round(v * 100)}%`,
    circles: [{ c: G, r: R, n: 'Dial' }, { c: G, r, n: 'Dial, inner' }, { c: G, r: 73, n: 'Scale', s: 'axis' }, { c: G, r: 58, n: 'Needle reach', s: 'dash' }, { c: G, r: 11, n: 'Hub' }],
    lines: [
      { a: G, b: P(G, 96, 150) }, { a: G, b: P(G, 96, 30) }, { a: [70, 186], b: [250, 186], s: 'axis' }, { a: [160, 90], b: [160, 262], s: 'axis' },
      { a: G, b: P(G, 96, th) }, { a: [80, 186], b: [80, 264] }, { a: [240, 186], b: [240, 264] },
    ],
    fills: [band, poly([tip, P(G, 6, th + 90), P(G, 16, th + 180), P(G, 6, th - 90)]), circ(G, 11)],
    holes: [...gaps, circ(G, 4)],
    dims: [
      { t: 'a', c: G, r: 90, a0: 150, a1: th, label: `${Math.round(th - 150)}°`, lr: 101 },
      { t: 'h', x1: 80, x2: 240, y: 258, label: 'Ø160' },
    ],
    points: [{ p: G, n: 'Hub' }, { p: tip, n: 'Needle' }, { p: P(G, R, 150), n: 'Zero' }, { p: P(G, R, 30), n: 'Full' }, { p: P(G, R, 270), n: 'Top' }],
  };
}

export default { id: "gauge", name: "Gauge", width: 320, height: 320, kind: "icon", offset: [0, -4], scrub: "k", label: "A dial with a needle at 30%.", gesture: "The needle sweeps up the scale; the angle reads the value.", make: gauge };

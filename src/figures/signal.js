import { clamp, pt, P, circ, band } from '../geometry.js';

function signal(s) {
  const C = [160, 218], RS = [40, 70, 100], w = 14;
  const cyc = (s.phase * .7) % 1, ez = t => t * t * (3 - 2 * t);
  const down = [.2, .1, 0], up = [.55, .65, .75];
  const del = RS.map((_, i) => 45 * (1 - s.ek * ez(clamp((cyc - down[i]) / .15)) * (1 - ez(clamp((cyc - up[i]) / .15)))));
  const band = (r, d) => { const a0 = -90 - d, a1 = -90 + d, ro = r + w / 2, ri = r - w / 2; return `M${pt(P(C, ro, a0))} A${ro},${ro} 0 0 1 ${pt(P(C, ro, a1))} L${pt(P(C, ri, a1))} A${ri},${ri} 0 0 0 ${pt(P(C, ri, a0))} Z`; };
  const n = del.filter(d => d > 40).length;
  return {
    name: 'Signal', size: `signal ${n}/3`,
    circles: [{ c: C, r: 10, n: 'Dot' }],
    lines: [
      { a: C, b: P(C, 118, -135) }, { a: C, b: P(C, 118, -45) },
      { a: [160, 84], b: [160, 262], s: 'axis' }, { a: [56, 218], b: [264, 218], s: 'axis' },
      { a: [160, 111], b: [276, 111] }, { a: [170, 218], b: [276, 218] },
    ],
    extra: RS.map(r => ({ d: band(r, 45), s: 'dash' })),
    fills: [...RS.map((r, i) => band(r, del[i])), circ(C, 10)],
    holes: [],
    dims: [
      { t: 'a', c: C, r: 114, a0: -135, a1: -45, label: '90°', lr: 124 },
      { t: 'v', y1: 111, y2: 218, x: 270, label: '107' },
    ],
    points: [{ p: C, n: 'Dot' }, ...RS.map((r, i) => ({ p: P(C, r, -90), n: 'Arc ' + (i + 1) })), { p: P(C, 100, -135), n: 'Edge' }, { p: P(C, 100, -45), n: 'Edge' }],
  };
}

export default { id: "signal", name: "Signal", width: 320, height: 320, kind: "icon", offset: [0, -10], scrub: 1.429, label: "A full wifi signal.", gesture: "The bars drop away to none.", make: signal };

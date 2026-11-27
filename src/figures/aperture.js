import { D, R2, clamp, P, add, circ, rr, poly, circCW, capDir } from '../geometry.js';

function aperture(s) {
  const mem = s.mem, stops = ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16'];
  if (mem.ix === undefined) mem.ix = 2.5;
  const tgt = s.hover && s.px !== undefined ? clamp((s.px - 40) / 880) * 7 : 3 + 2.2 * Math.sin((s.t || 0) * .45);
  if (s.dt) mem.ix += (tgt - mem.ix) * Math.min(1, s.dt * 5);
  const ix = clamp(mem.ix, 0, 7), fn = 1.4 * Math.pow(2, ix / 2);
  const C = [330, 208], Ro = 150, Ri = 134, N = 7, r = 118 * 1.4 / fn;
  const tw = -20 - 55 * (1 - r / 118);
  const as = Array.from({ length: N }, (_, i) => i * 360 / N + tw);
  const verts = as.map(a => P(C, r / Math.cos(Math.PI / N), a + 180 / N));
  const cuts = as.map((a, i) => {
    const V = verts[i], d = [Math.cos((a + 90) * D), Math.sin((a + 90) * D)], w = [V[0] - C[0], V[1] - C[1]];
    const b = w[0] * d[0] + w[1] * d[1], c = w[0] * w[0] + w[1] * w[1] - Ri * Ri, t = -b + Math.sqrt(Math.max(0, b * b - c));
    return capDir(V, d, t, 2.4);
  });
  const chords = as.map(a => { const h = Math.sqrt(Ro * Ro - r * r), T = P(C, r, a), d = [Math.cos((a + 90) * D), Math.sin((a + 90) * D)]; return { a: add(T, d, -h), b: add(T, d, h) }; });
  const X0 = 590, step = 290 / 7, xi = X0 + ix * step;
  const ticks = [];
  for (let i = 0; i < 8; i++) ticks.push(poly([[X0 + i * step - 1.2, 192], [X0 + i * step + 1.2, 192], [X0 + i * step + 1.2, 208], [X0 + i * step - 1.2, 208]]));
  for (let i = 0; i < 7; i++) { const x = X0 + (i + .5) * step; ticks.push(poly([[x - 1, 197], [x + 1, 197], [x + 1, 203], [x - 1, 203]])); }
  return {
    name: 'Aperture', size: `f/${fn.toFixed(1)} · Ø${Math.round(2 * r)}`,
    circles: [{ c: C, r: Ro, n: 'Barrel · R150' }, { c: C, r: Ri, n: 'Blades · R134' }, { c: C, r: R2(r), n: `Opening · Ø${Math.round(2 * r)}`, s: 'dash' }, { c: C, r: 142, n: 'Pins', s: 'axis' }],
    lines: [
      { a: [150, C[1]], b: [520, C[1]], s: 'axis' }, { a: [C[0], 42], b: [C[0], 376], s: 'axis' }, ...chords,
      { a: [C[0], C[1] - r], b: [516, C[1] - r] }, { a: [C[0], C[1] + r], b: [516, C[1] + r] },
      { a: [xi, 160], b: [xi, 250] }, { a: C, b: P(C, r, tw) },
    ],
    fills: [circ(C, Ro), rr(570, 186, 330, 28, 6), poly([[xi, 222], [xi - 9, 238], [xi + 9, 238]])],
    holes: [poly(verts), ...cuts, circCW(C, Ri + 1.5) + ' ' + circ(C, Ri - 1.5), ...as.map(a => circ(P(C, 142, a + 25), 3)), ...ticks],
    dims: [
      { t: 'v', y1: C[1] - r, y2: C[1] + r, x: 510, label: `Ø${Math.round(2 * r)}` },
      { t: 'a', c: C, r: 30, a0: tw, a1: 0, label: `${Math.round(-tw)}°`, lr: 42 },
      ...stops.map((l, i) => ({ t: 'txt', x: X0 + i * step, y: 178, label: l })),
      { t: 'txt', x: 590 + 145, y: 262, label: `f/${fn.toFixed(1)}` },
    ],
    points: [{ p: C, n: 'Optical axis' }, ...verts.map((p, i) => ({ p, n: 'Blade ' + (i + 1) })), { p: [xi, 222], n: `f/${fn.toFixed(1)}` }],
  };
}

export default { id: "aperture", name: "Aperture", width: 960, height: 400, kind: "hero", label: "A seven-blade iris beside an f-stop scale.", gesture: "The pointer picks a stop, from f/1.4 to f/16; the opening is measured.", make: aperture };

import { D, R2, clamp, P, circ, rr, poly, gearShape } from '../geometry.js';

function rack(s) {
  const mem = s.mem;
  if (mem.u === undefined) mem.u = 0;
  const ut = s.hover && s.px !== undefined ? clamp(s.px - 480, -300, 300) : 140 * Math.sin((s.t || 0) * .5);
  if (s.dt) mem.u += (ut - mem.u) * Math.min(1, s.dt * 4);
  const u = mem.u, m = 10, z = 16, r = m * z / 2, Y = 262, Cp = [480, Y - r], p = Math.PI * m;
  const th = 90 - u / r / D, turn = -u / r / D;
  const xoff = 480 + p / 2 + u, k0 = Math.floor((-80 - xoff) / p), k1 = Math.ceil((1040 - xoff) / p);
  const tw = p / 4 - m * Math.tan(20 * D), rw = p / 4 + 1.25 * m * Math.tan(20 * D), yt = Y - m, yr = Y + 1.25 * m, yb = Y + 40;
  let d = `M${R2(xoff + k0 * p - p / 2)},${yb}`;
  for (let k = k0; k <= k1; k++) { const x = xoff + k * p; d += ` L${R2(x - rw)},${yr} L${R2(x - tw)},${yt} L${R2(x + tw)},${yt} L${R2(x + rw)},${yr}`; }
  d += ` L${R2(xoff + k1 * p + p / 2)},${yb} Z`;
  const span = 3 * p, base = 480 + ((u % span) + span) % span - span * 4;
  const slots = Array.from({ length: 9 }, (_, j) => rr(base + j * span - 13, Y + 22, 26, 8, 4));
  const xc = 480 + u, kk = Math.ceil((620 - xoff) / p), t1 = xoff + kk * p;
  const scaleTicks = Array.from({ length: 31 }, (_, i) => { const x = 180 + i * 20, h = i % 5 === 0 ? 10 : 5; return poly([[x - 1, 346], [x + 1, 346], [x + 1, 346 + h], [x - 1, 346 + h]]); });
  const pitchPt = [480, Y];
  return {
    name: 'Rack', size: `x ${Math.round(u)} · ∠${Math.round(turn)}°`,
    circles: [{ c: Cp, r, n: 'Pitch · Z16', s: 'axis' }, { c: Cp, r: r + m, n: 'Tip', s: 'dash' }],
    lines: [
      { a: [20, Y], b: [940, Y], s: 'axis' }, { a: [480, 52], b: [480, 300], s: 'axis' },
      { a: P(pitchPt, 110, -20), b: P(pitchPt, 110, 160) }, { a: [t1, Y - 14], b: [t1, Y - 36] }, { a: [t1 + p, Y - 14], b: [t1 + p, Y - 36] },
      { a: [xc, Y + 40], b: [xc, 344] },
    ],
    fills: [d, gearShape(Cp, z, r, m, th), rr(xc - 30, Y + 40, 60, 22, 4), poly([[xc, 342], [xc - 7, 330], [xc + 7, 330]]), rr(160, 344, 640, 16, 3)],
    holes: [...slots, circ(Cp, 16), rr(476, Cp[1] - 20, 8, 8, 1), ...[0, 1, 2, 3].map(k => circ(P(Cp, 46, th + 45 + k * 90), 12)), ...scaleTicks],
    dims: [
      { t: 'h', x1: t1, x2: t1 + p, y: Y - 30, label: 'p 31.4' },
      { t: 'a', c: Cp, r: 102, a0: Math.min(-90, -90 + turn), a1: Math.max(-90, -90 + turn), label: `${Math.round(Math.abs(turn))}°`, lr: 114 },
      ...[-300, -200, -100, 0, 100, 200, 300].map(v => ({ t: 'txt', x: 480 + v, y: 376, label: String(v) })),
    ],
    points: [{ p: Cp, n: 'Pinion' }, { p: pitchPt, n: 'Pitch point · 20°' }, { p: [xc, 342], n: `x ${Math.round(u)}` }],
  };
}

export default { id: "rack", name: "Rack", width: 960, height: 400, kind: "hero", label: "A rack and pinion over a scale.", gesture: "The pointer moves the carriage; the pinion rolls without slipping.", make: rack };

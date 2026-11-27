import { D, R2, clamp, P, add, unit, circ, rr, poly, circCW, capDir } from '../geometry.js';

function cassette(s) {
  const mem = s.mem;
  if (mem.p === undefined) { mem.p = .32; mem.v = 1; mem.dir = 1; mem.aL = 0; mem.aR = 0; }
  const L = [410, 214], Rc = [550, 214], rmin = 28, A = 28 * 28 + 70 * 70;
  const rad = q => Math.sqrt(rmin * rmin + (A - 2 * rmin * rmin) * q);
  if (s.dt) {
    const vt = s.hover && s.px !== undefined ? ((s.px / 960) * 2 - 1) * 7 : mem.dir;
    mem.v += (vt - mem.v) * Math.min(1, s.dt * 4);
    const V = mem.v * 110;
    mem.aL += V / rad(1 - mem.p) * s.dt / D; mem.aR += V / rad(mem.p) * s.dt / D;
    mem.p += mem.v * s.dt / 12;
    if (mem.p > 1) { mem.p = 1; if (!s.hover) mem.dir = -1; }
    if (mem.p < 0) { mem.p = 0; if (!s.hover) mem.dir = 1; }
  }
  const rL = rad(1 - mem.p), rR = rad(mem.p);
  const B1 = [300, 330], B2 = [660, 330];
  const tang = (G, c, rr_, outer) => { const dx = G[0] - c[0], dy = G[1] - c[1], d = Math.hypot(dx, dy), g = Math.atan2(dy, dx), b = Math.acos(clamp(rr_ / d, -1, 1)); const t1 = P(c, rr_, (g + b) / D), t2 = P(c, rr_, (g - b) / D); return outer < 0 ? (t1[0] < t2[0] ? t1 : t2) : (t1[0] > t2[0] ? t1 : t2); };
  const T1 = tang(B1, L, rL, -1), T2 = tang(B2, Rc, rR, 1);
  const tape = (a, b) => capDir(a, unit(a, b), Math.hypot(b[0] - a[0], b[1] - a[1]), 2.6);
  const hub = (c, a) => [circCW(c, 26) + ' ' + circ(c, 22), circ(c, 9), ...[0, 1, 2, 3, 4, 5].map(k => { const u = [Math.cos((a + k * 60) * D), Math.sin((a + k * 60) * D)], n = [-u[1], u[0]]; return poly([add(add(c, u, 12), n, 2.2), add(add(c, u, 19), n, 2.2), add(add(c, u, 19), n, -2.2), add(add(c, u, 12), n, -2.2)]); })];
  const screws = [[266, 88], [694, 88], [266, 336], [694, 336], [480, 312]];
  const counter = String(Math.round(mem.p * 999)).padStart(3, '0');
  const mode = mem.v > 1.6 ? '▶▶' : mem.v < -.3 ? '◀◀' : '▶';
  return {
    name: 'Tape', size: `${mode} · ${counter}`,
    circles: [{ c: L, r: R2(rL), n: `Pack · R${Math.round(rL)}` }, { c: Rc, r: R2(rR), n: `Pack · R${Math.round(rR)}` }, { c: L, r: 70, n: 'Full · R70', s: 'dash' }, { c: Rc, r: 70, n: 'Full · R70', s: 'dash' }, { c: B1, r: 8, n: 'Guide' }, { c: B2, r: 8, n: 'Guide' }],
    lines: [
      { a: [300, 214], b: [660, 214], s: 'axis' }, { a: [L[0], 120], b: [L[0], 300], s: 'axis' }, { a: [Rc[0], 120], b: [Rc[0], 300], s: 'axis' },
      { a: [L[0], 344], b: [L[0], 392] }, { a: [Rc[0], 344], b: [Rc[0], 392] }, { a: [720, 62], b: [752, 62] }, { a: [720, 362], b: [752, 362] },
    ],
    fills: [rr(240, 62, 480, 300, 20)],
    holes: [rr(252, 74, 456, 276, 12)],
    inner: [
      rr(290, 84, 380, 48, 6), poly([[352, 330], [608, 330], [630, 362], [330, 362]]),
      circ(L, rL), circ(Rc, rR), tape(T1, B1), tape(B1, B2), tape(B2, T2), circ(B1, 8), circ(B2, 8),
      ...screws.map(c => circ(c, 9)),
    ],
    inholes: [
      poly([[306, 100], [560, 100], [560, 103], [306, 103]]), poly([[306, 114], [500, 114], [500, 117], [306, 117]]),
      circ([380, 348], 7), circ([580, 348], 7), rr(436, 342, 10, 10, 2), rr(514, 342, 10, 10, 2),
      ...hub(L, mem.aL), ...hub(Rc, mem.aR), circ(B1, 3), circ(B2, 3), ...screws.map(c => circ(c, 3.5)),
    ],
    dims: [
      { t: 'r', c: L, r: rL, a: 205, label: `R${Math.round(rL)}` }, { t: 'r', c: Rc, r: rR, a: -25, label: `R${Math.round(rR)}` },
      { t: 'h', x1: L[0], x2: Rc[0], y: 386, label: '140' }, { t: 'v', y1: 62, y2: 362, x: 746, label: '300' },
      { t: 'txt', x: 630, y: 120, label: counter },
    ],
    points: [{ p: L, n: `Hub · R${Math.round(rL)}` }, { p: Rc, n: `Hub · R${Math.round(rR)}` }, { p: B1, n: 'Guide' }, { p: B2, n: 'Guide' }, { p: T1, n: 'Tangent' }, { p: T2, n: 'Tangent' }],
  };
}

export default { id: "tape", name: "Tape", width: 960, height: 400, kind: "hero", label: "A clear cassette whose tape packs keep their area as they wind.", gesture: "The pointer shuttles the tape; the counter and the pack radii follow.", make: cassette };

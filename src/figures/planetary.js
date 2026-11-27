import { clamp, P, circ, rr, gearShape } from '../geometry.js';

function planetary(s) {
  const mem = s.mem;
  if (mem.ts === undefined) { mem.ts = 0; mem.w = 48; }
  const target = s.hover ? 12 + 288 * clamp((s.px || 0) / 960) : 48;
  if (s.dt) { mem.w += (target - mem.w) * Math.min(1, s.dt * 3); mem.ts += mem.w * s.dt; }
  const C = [480, 204], m = 6, zs = 12, zp = 12, zr = 36, rs = m * zs / 2, rp = m * zp / 2, rg = m * zr / 2, a = rs + rp;
  const ts = mem.ts, tc = ts * zs / (zs + zr), pp = 360 / zp;
  const pl = [0, 1, 2].map(j => { const phi = j * 120, rel = -(zs / zp) * (ts - tc) + (phi + 180 - pp / 2) + (zs / zp) * phi; return { c: P(C, a, tc + phi), th: tc + rel }; });
  const rpmS = (mem.w / 6).toFixed(1), rpmC = (mem.w / 6 / (1 + zr / zs)).toFixed(1);
  return {
    name: 'Planetary', size: `${rpmS} → ${rpmC} rpm · 4:1`,
    circles: [{ c: C, r: rs, n: 'Sun · Z12', s: 'axis' }, { c: C, r: rg, n: 'Ring · Z36', s: 'axis' }, { c: C, r: a, n: 'Carrier · R72', s: 'dash' }, ...pl.map(q => ({ c: q.c, r: rp, n: 'Planet · Z12', s: 'axis' }))],
    lines: [
      { a: [300, 204], b: [660, 204], s: 'axis' }, { a: [480, 40], b: [480, 368], s: 'axis' },
      ...pl.map((q, i) => ({ a: q.c, b: pl[(i + 1) % 3].c })), ...pl.map(q => ({ a: C, b: q.c, s: 'axis' })),
    ],
    fills: [circ(C, 150)],
    holes: [gearShape(C, zr, rg, -m, 0), ...Array.from({ length: 12 }, (_, i) => circ(P(C, 134, i * 30 + 15), 4))],
    inner: [gearShape(C, zs, rs, m, ts), ...pl.map(q => gearShape(q.c, zp, rp, m, q.th))],
    inholes: [circ(C, 9), rr(476, 190, 8, 6, 1), ...pl.flatMap(q => [circ(q.c, 8), ...[0, 1, 2].map(k => circ(P(q.c, 20, q.th + 60 + k * 120), 4.5))])],
    dims: [
      { t: 'note', from: [C[0] - 3, C[1] - 3], to: [300, 84], label: `Sun · Z12 · ${rpmS} rpm`, left: true },
      { t: 'note', from: pl[0].c, to: [676, 84], label: `Carrier · ${rpmC} rpm` },
      { t: 'note', from: P(C, 146, 135), to: [300, 340], label: 'Ring · Z36 · fixed', left: true },
      { t: 'note', from: P(C, 146, 45), to: [676, 340], label: 'i = 4 : 1' },
    ],
    points: [{ p: C, n: 'Sun' }, ...pl.map((q, i) => ({ p: q.c, n: 'Planet ' + (i + 1) }))],
  };
}

export default { id: "planetary", name: "Planetary", width: 960, height: 400, kind: "hero", label: "A planetary gear set: sun Z12, three planets, ring Z36.", gesture: "The pointer drives the sun; the carrier turns at a true 4:1.", make: planetary };

// A page-ready figure from the set: a plain script, helpers taken from the bundle.
const { clamp, P, add, unit, angOf, circ, gearShape } = Underdraw.geometry;

function drive(s) {
  const mem = s.mem;
  if (mem.th === undefined) { mem.th = 0; mem.w = 18; }
  const target = s.hover ? 12 + 220 * clamp((s.px || 0) / 960) : 18;
  if (s.dt) { mem.w += (target - mem.w) * Math.min(1, s.dt * 3); mem.th += mem.w * s.dt; }
  const m = 7;
  const g = [{ c: [320, 222], z: 12 }, { z: 28, d: 140, phi: -8 }, { z: 18, d: 161, phi: 18 }, { z: 10, d: 98, phi: -40 }];
  for (let i = 1; i < g.length; i++) g[i].c = P(g[i - 1].c, g[i].d, g[i].phi);
  g.forEach(x => { x.r = m * x.z / 2; x.p = 360 / x.z; });
  g[0].th = mem.th;
  for (let i = 1; i < g.length; i++) { const A = g[i - 1], B = g[i]; B.th = -(A.z / B.z) * A.th + (B.phi + 180 - B.p / 2) + (A.z / B.z) * B.phi; }
  const rpm = x => (mem.w / 6 * g[0].z / x.z).toFixed(1);
  const holes = [circ(g[0].c, 9), circ(g[1].c, 16), circ(g[2].c, 12), circ(g[3].c, 8)];
  for (let i = 0; i < 6; i++) holes.push(circ(P(g[1].c, 60, g[1].th + i * 60), 13));
  for (let i = 0; i < 4; i++) holes.push(circ(P(g[2].c, 36, g[2].th + 45 + i * 90), 8));
  const lines = [{ a: [140, g[0].c[1]], b: [260, g[0].c[1]], s: 'axis' }];
  for (let i = 1; i < g.length; i++) { const u = unit(g[i - 1].c, g[i].c); lines.push({ a: add(g[i - 1].c, u, -24), b: add(g[i].c, u, 24), s: 'axis' }); }
  g.forEach(x => lines.push({ a: x.c, b: P(x.c, x.r + m + 10, x.th) }));
  const notes = [[g[0], [236, 112], true], [g[1], [500, 64], false], [g[2], [676, 362], false], [g[3], [770, 116], false]];
  return {
    name: 'Drive', size: `${rpm(g[0])} → ${rpm(g[3])} rpm`,
    circles: g.flatMap(x => [{ c: x.c, r: x.r, n: `Pitch · Z${x.z}`, s: 'axis' }, { c: x.c, r: x.r + m, n: `Tip · Z${x.z}`, s: 'dash' }]),
    lines,
    fills: g.map(x => gearShape(x.c, x.z, x.r, m, x.th)),
    holes,
    dims: [
      { t: 'al', a: g[0].c, b: g[1].c, o: 148, label: '140' },
      ...notes.map(([x, to, left]) => ({ t: 'note', from: P(x.c, x.r, angOf(x.c, to)), to, label: `Z${x.z} · ${rpm(x)} rpm`, left })),
    ],
    points: [...g.map(x => ({ p: x.c, n: `Z${x.z} · ${rpm(x)} rpm` })), ...g.slice(1).map((x, i) => ({ p: P(g[i].c, g[i].r, x.phi), n: 'Pitch point' }))],
  };
}

const figure = { id: "drive", name: "Drive", width: 960, height: 400, kind: "hero", label: "A train of four spur gears, Z12 to Z10.", gesture: "The pointer sets the speed; each rpm follows the tooth counts.", make: drive };

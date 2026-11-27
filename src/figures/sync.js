import { pt, P, poly, arcTo, band } from '../geometry.js';

function sync(s) {
  const C = [160, 160], rot = s.phase * 140;
  const arcs = [0, 180].map(o => [rot + o + 25, rot + o + 155]);
  const band = (a0, a1) => `M${pt(P(C, 62, a0))} ${arcTo(C, 62, P(C, 62, a0), P(C, 62, a1), 1)} L${pt(P(C, 50, a1))} ${arcTo(C, 50, P(C, 50, a1), P(C, 50, a0), 0)} Z`;
  const head = a1 => poly([P(C, 71, a1), P(C, 56, a1 + 20), P(C, 41, a1)]);
  const lines = [{ a: [72, 160], b: [248, 160], s: 'axis' }, { a: [160, 72], b: [160, 248], s: 'axis' }, { a: [104, 160], b: [104, 60] }, { a: [216, 160], b: [216, 60] }];
  arcs.forEach(([a0, a1]) => { lines.push({ a: P(C, 30, a0), b: P(C, 80, a0) }, { a: P(C, 30, a1), b: P(C, 80, a1) }); });
  const deg = Math.round(((rot % 360) + 360) % 360);
  return {
    name: 'Sync', size: deg ? `Ø112 · ${deg}°` : 'Ø112',
    circles: [{ c: C, r: 56, n: 'Path', s: 'axis' }, { c: C, r: 62, n: 'Outer' }, { c: C, r: 50, n: 'Inner' }, { c: C, r: 71, n: 'Head', s: 'dash' }, { c: C, r: 41, n: 'Head', s: 'dash' }],
    lines,
    fills: arcs.flatMap(([a0, a1]) => [band(a0, a1), head(a1)]),
    holes: [],
    dims: [
      { t: 'a', c: C, r: 88, a0: arcs[0][0], a1: arcs[0][1], label: '130°', lr: 98 },
      { t: 'h', x1: 104, x2: 216, y: 66, label: 'Ø112' },
    ],
    points: [{ p: C, n: 'Center' }, ...arcs.map(([a0]) => ({ p: P(C, 56, a0), n: 'Start' })), ...arcs.map(([, a1]) => ({ p: P(C, 56, a1 + 20), n: 'Head' }))],
  };
}

export default { id: "sync", name: "Sync", width: 320, height: 320, kind: "icon", scrub: 2.571, label: "Two arrows chasing each other round a circle.", gesture: "The arrows turn; each still spans 130\u00b0.", make: sync };

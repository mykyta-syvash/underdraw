// A page-ready figure from the set: a plain script, helpers taken from the bundle.
const { R2, back, circ, rr, poly } = Underdraw.geometry;

function lock(s) {
  const lift = s.k > 0 ? 22 * back(s.k) : 0, y = 128 - lift, Sc = [160, y];
  return {
    name: 'Lock', size: `120 × ${Math.round(152 + lift)}`,
    circles: [{ c: Sc, r: 40, n: 'Shackle' }, { c: Sc, r: 26, n: 'Shackle, inner' }, { c: [112, 162], r: 12, n: 'Corner' }, { c: [208, 162], r: 12, n: 'Corner' }, { c: [160, 186], r: 9, n: 'Keyway' }],
    lines: [
      { a: [160, 62], b: [160, 262], s: 'axis' }, { a: [60, 150], b: [260, 150], s: 'dash' }, { a: [96, y], b: [224, y], s: 'dash' },
      { a: [100, 240], b: [100, 272] }, { a: [220, 240], b: [220, 272] }, { a: [160, 88 - lift], b: [256, 88 - lift] }, { a: [220, 240], b: [256, 240] },
    ],
    fills: [`M120,${R2(178 - lift)} V${R2(y)} A40,40 0 0 1 200,${R2(y)} V${R2(152 - lift)} H186 V${R2(y)} A26,26 0 0 0 134,${R2(y)} V${R2(178 - lift)} Z`, rr(100, 150, 120, 90, 12)],
    holes: [circ([160, 186], 9), poly([[155.5, 190], [164.5, 190], [166.5, 214], [153.5, 214]])],
    dims: [
      { t: 'h', x1: 100, x2: 220, y: 266, label: '120' }, { t: 'v', y1: 88 - lift, y2: 240, x: 250, label: String(Math.round(152 + lift)) },
      { t: 'r', c: Sc, r: 40, a: -35, label: 'R40' }, { t: 'r', c: Sc, r: 26, a: -145, label: 'R26', inside: true },
      { t: 'r', c: [208, 162], r: 12, a: -45, label: 'R12' },
    ],
    points: [
      { p: Sc, n: 'Shackle' }, { p: [160, 186], n: 'Keyway' }, { p: [160, 88 - lift], n: 'Top' },
      { p: [100, 150], n: 'Body' }, { p: [220, 150], n: 'Body' }, { p: [100, 240], n: 'Body' }, { p: [220, 240], n: 'Body' },
      { p: [112, 162], n: 'Corner' }, { p: [208, 162], n: 'Corner' },
    ],
  };
}

const figure = { id: "lock", name: "Lock", width: 320, height: 320, kind: "icon", offset: [0, -4], scrub: "k", label: "A padlock with a keyhole.", gesture: "The shackle lifts and swings open; the height re-measures from 152 to 174.", make: lock };

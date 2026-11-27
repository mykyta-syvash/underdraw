import { R2, circ, rr, poly, oneShot } from '../geometry.js';

function rocket(s) {
  const e = oneShot(s.k), lift = 24 * e + 2 * s.ek * Math.sin(s.phase * 2 * Math.PI * 3), dy = -lift;
  const fl = (.45 + .55 * e) * (1 + .18 * s.ek * Math.sin(s.phase * 2 * Math.PI * 7));
  const Y = v => R2(v + dy), T = (x, y) => [x, y + dy];
  const flame = q => poly([T(160 - 12 * q, 210), T(160 + 12 * q, 210), T(160 + 6 * q, 210 + 18 * fl * q), T(160, 210 + 38 * fl * q), T(160 - 6 * q, 210 + 18 * fl * q)]);
  const puff = e > .05;
  return {
    name: 'Rocket', size: `alt ${Math.round(40 + lift)}`,
    circles: [{ c: T(187.7, 110), r: 53.7, n: 'Ogive · R54', s: 'dash' }, { c: T(132.3, 110), r: 53.7, n: 'Ogive · R54', s: 'dash' }],
    lines: [{ a: [160, 40], b: [160, 276], s: 'axis' }, { a: [60, 250], b: [260, 250], s: 'dash' }, { a: T(172, 210), b: [242, 210 + dy] }, { a: [204, 250], b: [242, 250] }],
    fills: [
      rr(112, 250, 96, 6, 3), `M134,${Y(200)} V${Y(110)} A53.7,53.7 0 0 1 160,${Y(64)} A53.7,53.7 0 0 1 186,${Y(110)} V${Y(200)} Z`,
      poly([T(134, 166), T(108, 214), T(134, 204)]), poly([T(186, 166), T(212, 214), T(186, 204)]), rr(146, 200 + dy, 28, 10, 2), flame(1),
    ],
    holes: [circ(T(160, 132), 12), rr(134, 178 + dy, 52, 4, 2), flame(.5)],
    inner: [circ(T(160, 132), 7.5)],
    dims: [{ t: 'v', y1: 210 + dy, y2: 250, x: 238, label: String(Math.round(40 + lift)) }, { t: 'r', c: T(132.3, 110), r: 53.7, a: -30, label: 'R54' }],
    points: [{ p: T(160, 64), n: 'Nose' }, { p: T(160, 132), n: 'Window' }, { p: T(160, 210), n: 'Nozzle' }],
  };
}

export default { id: "rocket", name: "Rocket", width: 320, height: 320, kind: "icon", scrub: "k", label: "A rocket on its pad.", gesture: "The rocket lifts off; the altitude re-measures.", make: rocket };

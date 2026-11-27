import { D, R2, P, circ, poly } from '../geometry.js';

function globe(s) {
  const C = [160, 160], R = 76, th = s.phase * 50;
  const ell = (rx, ry, sw) => `M${R2(C[0] - rx)},${C[1]} a${R2(rx)},${R2(ry)} 0 1 ${sw} ${R2(2 * rx)},0 a${R2(rx)},${R2(ry)} 0 1 ${sw} ${R2(-2 * rx)},0 Z`;
  const mer = l => { const rx = R * Math.abs(Math.sin(l * D)); return rx > 1.6 ? ell(rx + 1.3, R, 1) + ' ' + ell(rx - 1.3, R, 0) : ell(1.3, R, 1); };
  const lats = [-60, -30, 0, 30, 60];
  return {
    name: 'Globe', size: `lon ${Math.round(((th % 360) + 360) % 360)}°`,
    circles: [{ c: C, r: R, n: 'Sphere · R76' }],
    lines: [
      { a: [160, 64], b: [160, 256], s: 'axis' }, { a: [64, 160], b: [256, 160], s: 'axis' },
      ...lats.filter(l => l).map(l => ({ a: [62, C[1] + R * Math.sin(l * D)], b: [258, C[1] + R * Math.sin(l * D)], s: 'dash' })),
      { a: [84, 160], b: [84, 262] }, { a: [236, 160], b: [236, 262] }, { a: C, b: P(C, R + 14, -30) },
    ],
    fills: [circ(C, R)],
    holes: [
      ...[0, 1, 2, 3, 4, 5].map(i => mer(th + i * 30)),
      ...lats.map(l => { const y = C[1] + R * Math.sin(l * D), hw = R * Math.cos(l * D); return poly([[C[0] - hw, y - 1.3], [C[0] + hw, y - 1.3], [C[0] + hw, y + 1.3], [C[0] - hw, y + 1.3]]); }),
    ],
    dims: [
      { t: 'a', c: C, r: 88, a0: -30, a1: 0, label: '30°', lr: 100 },
      { t: 'h', x1: 84, x2: 236, y: 256, label: 'Ø152' },
    ],
    points: [{ p: C, n: 'Center' }, { p: [160, 84], n: 'N pole' }, { p: [160, 236], n: 'S pole' }, { p: [84, 160], n: 'Equator' }, { p: [236, 160], n: 'Equator' }],
  };
}

export default { id: "globe", name: "Globe", width: 320, height: 320, kind: "icon", scrub: 3.6, label: "A globe of meridians and parallels.", gesture: "The globe turns; the readout gives the longitude.", make: globe };

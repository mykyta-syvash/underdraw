import { clamp, circ, rr, none0 } from '../geometry.js';

function server(s) {
  const Ys = [70, 120, 170];
  const load = Ys.map((_, i) => clamp(.35 + .15 * i + (s.ek > .02 ? .3 * Math.sin(s.phase * (2.1 + i * .7) + i * 2) + .12 * Math.sin(s.phase * 7.3 + i) : 0), .05, .98));
  const led = Ys.map((_, i) => s.ek < .02 || (Math.sin(s.phase * (9 + i * 3.7) + i) > -.2));
  const screws = [];
  for (let j = 0; j < 13; j++) screws.push(circ([90, 64 + j * 16], 2.4), circ([230, 64 + j * 16], 2.4));
  return {
    name: 'Server', size: `load ${Math.round(load.reduce((a, b) => a + b, 0) / 3 * 100)}%`,
    circles: [],
    lines: [
      { a: [90, 44], b: [90, 280], s: 'axis' }, { a: [230, 44], b: [230, 280], s: 'axis' },
      { a: [66, 117], b: [254, 117], s: 'dash' }, { a: [66, 167], b: [254, 167], s: 'dash' },
      { a: [84, 268], b: [84, 290] }, { a: [236, 268], b: [236, 290] }, { a: [222, 70], b: [258, 70] }, { a: [222, 114], b: [258, 114] },
    ],
    fills: [rr(84, 56, 12, 212, 2), rr(224, 56, 12, 212, 2), ...Ys.map(y => rr(98, y, 124, 44, 4))],
    holes: [
      ...screws,
      ...Ys.flatMap(y => [
        rr(102, y + 8, 6, 28, 3), rr(212, y + 8, 6, 28, 3),
        ...Array.from({ length: 7 }, (_, j) => rr(116 + j * 7, y + 7, 3, 18, 1.5)),
        rr(170, y + 8, 36, 8, 2), rr(170, y + 20, 36, 8, 2),
        circ([176, y + 35], 2.8), circ([186, y + 35], 2.8), rr(116, y + 32, 46, 6, 3),
      ]),
    ],
    inner: Ys.flatMap((y, i) => [rr(117, y + 33, Math.max(1, 44 * load[i]), 4, 2), led[i] ? circ([176, y + 35], 1.6) : none0(), circ([186, y + 35], 1.6)]),
    dims: [
      { t: 'v', y1: 70, y2: 114, x: 252, label: '44' }, { t: 'h', x1: 84, x2: 236, y: 284, label: '152' },
      { t: 'note', from: [139, 155], to: [60, 200], label: 'node-02', left: true },
    ],
    points: [...Ys.map((y, i) => ({ p: [160, y + 22], n: `node-0${i + 1} · ${Math.round(load[i] * 100)}%` })), { p: [90, 56], n: 'Rail' }, { p: [230, 56], n: 'Rail' }],
  };
}

export default { id: "server", name: "Server", width: 320, height: 320, kind: "icon", offset: [0, -2], scrub: 3, label: "A rack of three servers.", gesture: "The load bars rise and fall.", make: server };

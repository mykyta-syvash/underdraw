import { pt, add, circ, arcTo } from '../geometry.js';

function search(s) {
  const a = s.phase * 2 * Math.PI * .55;
  const O = [146 + Math.cos(a) * 9 * s.ek, 146 + Math.sin(a) * 9 * s.ek];
  const u = [Math.SQRT1_2, Math.SQRT1_2], nn = [-Math.SQRT1_2, Math.SQRT1_2];
  const P1 = add(O, u, 50), P2 = add(O, u, 112);
  return {
    name: 'Search', size: s.ek > .02 ? `Ø112 · ${Math.round(O[0])}, ${Math.round(O[1])}` : 'Ø112 · 45°',
    circles: [{ c: O, r: 56, n: 'Ring' }, { c: O, r: 42, n: 'Ring, inner' }, { c: P2, r: 9, n: 'Cap' }],
    lines: [
      { a: O, b: add(P2, u, 26), s: 'axis' }, { a: [O[0] - 74, O[1]], b: [O[0] + 80, O[1]], s: 'dash' }, { a: [O[0], O[1] - 74], b: [O[0], O[1] + 80], s: 'dash' },
      { a: [O[0] - 56, O[1]], b: [O[0] - 56, 64] }, { a: [O[0] + 56, O[1]], b: [O[0] + 56, 64] },
    ],
    fills: [circ(O, 56), `M${pt(add(P1, nn, 9))} L${pt(add(P2, nn, 9))} ${arcTo(P2, 9, add(P2, nn, 9), add(P2, nn, -9), 0)} L${pt(add(P1, nn, -9))} Z`],
    holes: [circ(O, 42)],
    dims: [
      { t: 'h', x1: O[0] - 56, x2: O[0] + 56, y: 70, label: 'Ø112' },
      { t: 'a', c: O, r: 24, a0: 0, a1: 45, label: '45°', lr: 33 },
      { t: 'r', c: P2, r: 9, a: 45, label: 'R9' },
    ],
    points: [{ p: O, n: 'Center' }, { p: P2, n: 'Cap' }, { p: add(P2, u, 9), n: 'End' }, { p: [O[0], O[1] - 56], n: 'Top' }, { p: [O[0] + 56, O[1]], n: 'Ring' }],
  };
}

export default { id: "search", name: "Search", width: 320, height: 320, kind: "icon", offset: [-2, -2], scrub: 1.818, label: "A magnifier: a ring and a handle at 45\u00b0.", gesture: "The lens circles over what it is looking for.", make: search };

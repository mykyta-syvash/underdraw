import { P, rr, poly, ezs, jigEdge } from '../geometry.js';

function puzzle(s) {
  const anim = s.ek > .02, cyc = (s.phase * .4) % 1;
  const out = anim ? (cyc < .35 ? ezs(cyc / .35) : cyc < .55 ? 1 : cyc < .8 ? 1 - ezs((cyc - .55) / .25) : 0) * s.ek : 0;
  const L0 = 74, S = 84, Y0 = 118, g = 3 + 40 * out, xR = L0 + S + g, ty = Y0 + S / 2;
  const left = [...jigEdge([L0, Y0], [L0 + S, Y0], -1), ...jigEdge([L0 + S, Y0], [L0 + S, Y0 + S], 1, 17), ...jigEdge([L0 + S, Y0 + S], [L0, Y0 + S], 1), [L0, Y0 + S]];
  const right = [...jigEdge([xR, Y0], [xR + S, Y0], 1), [xR + S, Y0], [xR + S, Y0 + S], ...jigEdge([xR + S, Y0 + S], [xR, Y0 + S], -1), ...jigEdge([xR, Y0 + S], [xR, Y0], -1)];
  return {
    name: 'Puzzle', size: out > .5 ? 'extension · removed' : 'extension · installed',
    circles: [{ c: [L0 + S + 17, ty], r: 10, n: 'Knob · R10' }, { c: [xR + 14, ty], r: 11.6, n: 'Socket', s: 'dash' }],
    lines: [
      { a: [56, ty], b: [282, ty], s: 'axis' }, { a: [L0 + S / 2, 84], b: [L0 + S / 2, 232], s: 'axis' }, { a: [xR + S / 2, 84], b: [xR + S / 2, 232], s: 'axis' },
      { a: [L0 + S, Y0], b: [L0 + S, Y0 - 38] }, { a: [xR, Y0], b: [xR, Y0 - 38] }, { a: [L0, Y0 + S], b: [L0, Y0 + S + 46] }, { a: [L0 + S, Y0 + S], b: [L0 + S, Y0 + S + 46] },
    ],
    fills: [poly(left), poly(right)],
    holes: [rr(L0 + 33, ty - 9, 18, 18, 5), rr(xR + 34, ty - 2.5, 16, 5, 2.5), rr(xR + 39.5, ty - 8, 5, 16, 2.5)],
    dims: [
      { t: 'h', x1: L0 + S, x2: xR, y: Y0 - 32, label: String(Math.round(g)) },
      { t: 'h', x1: L0, x2: L0 + S, y: Y0 + S + 40, label: '84' },
      { t: 'note', from: P([L0 + S + 17, ty], 10, -125), to: [126, 92], label: 'R10', left: true },
    ],
    points: [{ p: [L0 + S + 17, ty], n: 'Knob' }, { p: [L0 + S / 2, ty], n: 'Core' }, { p: [xR + S / 2, ty], n: 'Extension' }],
  };
}

export default { id: "puzzle", name: "Puzzle", width: 320, height: 320, kind: "icon", scrub: 2.5, label: "Two puzzle pieces joined.", gesture: "One piece comes out; the gap is measured.", make: puzzle };

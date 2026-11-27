import { D, pt, P, add, unit, angOf, circ, arcTo } from '../geometry.js';

function pin(s) {
  const cyc = (s.phase * 1.15) % 1;
  const h = 26 * s.ek * 4 * cyc * (1 - cyc);
  const sq = 7 * s.ek * (Math.exp(-((cyc / .08) ** 2)) + Math.exp(-(((1 - cyc) / .08) ** 2)));
  const r = 50, O = [160, 128 - h + sq], T = [160, 250 - h], top = O[1] - r;
  const phi = Math.acos(r / (T[1] - O[1])) / D;
  const tl = P(O, r, 90 + phi), tr = P(O, r, 90 - phi);
  const right = p => { const ur = unit(p, O), ut = unit(p, T), a = add(p, ur, 6); return `M${pt(a)} L${pt(add(a, ut, 6))} L${pt(add(p, ut, 6))}`; };
  const H = Math.round(T[1] - top);
  return {
    name: 'Pin', size: `100 × ${H}`,
    circles: [{ c: O, r, n: 'Head' }, { c: O, r: 20, n: 'Eye' }],
    lines: [
      { a: T, b: add(tl, unit(T, tl), 26) }, { a: T, b: add(tr, unit(T, tr), 26) },
      { a: O, b: tl }, { a: O, b: tr },
      { a: [160, 62], b: [160, 262], s: 'axis' }, { a: [92, O[1]], b: [228, O[1]], s: 'dash' },
      { a: [110, O[1]], b: [110, Math.max(42, top - 22)] }, { a: [210, O[1]], b: [210, Math.max(42, top - 22)] }, { a: [160, top], b: [248, top] }, { a: [96, 250], b: [248, 250], s: 'dash' },
    ],
    extra: [right(tl), right(tr)],
    fills: [`M${pt(tl)} ${arcTo(O, r, tl, tr, 1)} L${pt(T)} Z`],
    holes: [circ(O, 20)],
    dims: [
      { t: 'h', x1: 110, x2: 210, y: Math.max(48, top - 16), label: '100' }, { t: 'v', y1: top, y2: T[1], x: 240, label: String(H) },
      { t: 'r', c: O, r, a: -40, label: 'R50' },
      { t: 'a', c: T, r: 30, a0: angOf(T, tl), a1: angOf(T, tr), label: '', lr: 40 }, { t: 'txt', x: T[0] + 30, y: T[1] - 20, label: Math.round(2 * (90 - phi)) + '°' },
    ],
    points: [{ p: O, n: 'Center' }, { p: tl, n: 'Tangent' }, { p: tr, n: 'Tangent' }, { p: T, n: 'Tip' }, { p: [160, top], n: 'Top' }],
  };
}

export default { id: "pin", name: "Pin", width: 320, height: 320, kind: "icon", offset: [0, -4], scrub: 0.87, label: "A map pin cut from a circle and two tangents.", gesture: "The pin drops onto its point and the tip angle follows.", make: pin };

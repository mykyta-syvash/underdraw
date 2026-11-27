import { D, R2, back, circ, rr, poly } from '../geometry.js';

function card(s) {
  const k = s.k, e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const phi = 180 * e, c = Math.cos(phi * D), front = c >= 0, sc = Math.abs(c), hw = 94 * sc, X = u => 160 + u * sc;
  const rad = Math.min(14, hw), none = poly([[160, 160], [160, 160], [160, 160]]);
  const F = (ok, d) => (ok && hw > 2 ? d : none);
  const dots = [];
  for (let g = 0; g < 4; g++) for (let j = 0; j < 4; j++) dots.push(F(front, circ([X(-72 + g * 37 + j * 7), 186], R2(2.4 * sc + .01))));
  const chipX = X(-70), chipW = 34 * sc;
  return {
    name: 'Card', size: `${front ? 'front' : 'back'} · ${Math.round(phi)}°`,
    circles: [[-80, 118], [80, 118], [-80, 208], [80, 208]].map(([u, y]) => ({ c: [X(u), y], r: R2(rad), n: 'Corner' })),
    lines: [
      { a: [160, 76], b: [160, 252], s: 'axis' }, { a: [48, 163], b: [272, 163], s: 'axis' },
      { a: [160 - hw, 222], b: [160 - hw, 252] }, { a: [160 + hw, 222], b: [160 + hw, 252] }, { a: [160 + hw, 104], b: [272, 104] }, { a: [160 + hw, 222], b: [272, 222] },
    ],
    fills: [hw < .5 ? none : rr(160 - hw, 104, 2 * hw, 118, rad)],
    holes: [
      F(front, rr(chipX, 134, chipW, 26, Math.min(5, chipW / 2))), ...dots,
      F(front, circ([X(52), 204], R2(11 * sc + .01))), F(front, circ([X(66), 204], R2(11 * sc + .01))),
      F(!front, poly([[160 - hw, 120], [160 + hw, 120], [160 + hw, 142], [160 - hw, 142]])),
      F(!front, rr(X(-80), 158, 110 * sc, 20, Math.min(3, 55 * sc))),
    ],
    inner: [
      F(front, poly([[chipX, 143], [chipX + chipW, 143], [chipX + chipW, 145], [chipX, 145]])),
      F(front, poly([[chipX, 151], [chipX + chipW, 151], [chipX + chipW, 153], [chipX, 153]])),
      F(front, poly([[X(-54), 134], [X(-52), 134], [X(-52), 160], [X(-54), 160]])),
    ],
    dims: [
      { t: 'h', x1: 160 - hw, x2: 160 + hw, y: 246, label: String(Math.round(2 * hw)) },
      { t: 'v', y1: 104, y2: 222, x: 266, label: '118' },
      { t: 'r', c: [X(80), 118], r: R2(rad), a: -45, label: rad >= 3 ? `R${Math.round(rad)}` : '' },
    ],
    points: [{ p: [160, 163], n: 'Center' }, { p: [160 - hw, 104], n: 'Corner' }, { p: [160 + hw, 222], n: 'Corner' }, { p: [X(-53), 147], n: 'Chip' }],
  };
}

export default { id: "card", name: "Card", width: 320, height: 320, kind: "icon", offset: [0, -3], scrub: "k", label: "A payment card with a chip.", gesture: "The card flips to its back; the width foreshortens and re-measures.", make: card };

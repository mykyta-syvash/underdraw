import { circ, rr, poly, none0, clipRR, ezs } from '../geometry.js';

function receipt(s) {
  const Pl = 140, cyc = (s.phase * .4) % 1, pr = cyc < .7 ? ezs(cyc / .7) : 1;
  const L = Pl * (1 - s.ek * (1 - pr)), slotY = 216, top = slotY - L, x0 = 104, x1 = 216;
  const zz = []; for (let i = 0; i <= 14; i++) zz.push([x0 + i * 8, top + (i % 2 ? 5 : 0)]);
  const lo = top + 7, hi = slotY - 3, R_ = (x, d, w, h) => clipRR(x, top + d, w, h, h / 2, lo, hi);
  const rows = [R_(130, 16, 60, 5), R_(140, 26, 40, 3)];
  [42, 52, 62].forEach((d, i) => rows.push(R_(114, d, 50 - i * 8, 3), R_(190, d, 16, 3)));
  for (let j = 0; j < 8; j++) rows.push(R_(114 + j * 12, 76, 8, 1.6));
  rows.push(R_(114, 88, 36, 5), R_(180, 88, 26, 5));
  [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1].forEach((w, j) => rows.push(R_(118 + j * 6, 104, w, 16)));
  return {
    name: 'Receipt', size: s.ek > .02 && pr < 1 ? `printing ${Math.round(L / Pl * 100)}%` : 'paid · $48',
    circles: [],
    lines: [{ a: [x0, 50], b: [x0, slotY], s: 'dash' }, { a: [x1, 50], b: [x1, slotY], s: 'dash' }, { a: [40, slotY + 2], b: [280, slotY + 2], s: 'axis' }, { a: [x1, top], b: [242, top] }, { a: [x0, top], b: [x0, 50] }, { a: [x1, top], b: [x1, 50] }],
    fills: [L < 2 ? none0() : poly([[x0, slotY + 2], ...zz, [x1, slotY + 2]]), rr(70, 214, 180, 40, 12)],
    holes: [...rows, rr(96, 216, 128, 4, 2), rr(86, 230, 40, 12, 3), circ([222, 236], 5), circ([204, 236], 5)],
    dims: [{ t: 'h', x1: x0, x2: x1, y: 56, label: '112' }, { t: 'v', y1: top, y2: slotY, x: 236, label: L > 24 ? String(Math.round(L)) : '' }],
    points: [{ p: [160, top], n: 'Tear edge' }, { p: [160, slotY], n: 'Slot' }, { p: [193, top + 90], n: 'Total' }],
  };
}

export default { id: "receipt", name: "Receipt", width: 320, height: 320, kind: "icon", offset: [0, -5], scrub: 2.5, label: "A receipt in a printer slot.", gesture: "The receipt prints out of the slot.", make: receipt };

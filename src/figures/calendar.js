import { R2, clamp, add, unit, circ, rr, circCW, capDir, ezs } from '../geometry.js';

function calendar(s) {
  const x0 = 76, y0 = 76, W = 168, pad = 16, pitch = (W - 2 * pad) / 7, rowY = 140, rowP = 20, start = 0, days = 30;
  const cx = c => x0 + pad + pitch * (c + .5);
  const cell = d => { const i = d - 1 + start; return [cx(i % 7), rowY + Math.floor(i / 7) * rowP]; };
  const seq = [19, 24, 13, 19], anim = s.ek > .02;
  const lp = anim ? (s.phase * .5) % 3 : 0, leg = Math.floor(lp), t = lp - leg, mv = ezs(clamp(t / .45));
  const a = cell(seq[leg]), b2 = cell(seq[leg + 1]), pos = [a[0] + (b2[0] - a[0]) * mv, a[1] + (b2[1] - a[1]) * mv];
  const near = mv < .5 ? seq[leg] : seq[leg + 1];
  const rip = anim && t > .45 ? 9 + 16 * (t - .45) / .55 : 0;
  const today = cell(8), evs = [9, 13, 19, 24, 27];
  const chev = (x, y, dir) => [capDir([x, y - 3.5], unit([x, y - 3.5], [x + 3.5 * dir, y]), 4.95, 1.8), capDir([x + 3.5 * dir, y], unit([x + 3.5 * dir, y], [x, y + 3.5]), 4.95, 1.8)];
  return {
    name: 'Calendar', size: `Nov ${near}`,
    circles: [
      ...[[x0 + 18, y0 + 18], [x0 + W - 18, y0 + 18], [x0 + 18, y0 + W - 18], [x0 + W - 18, y0 + W - 18]].map(c => ({ c, r: 18, n: 'Corner · R18' })),
      { c: pos, r: R2(rip), n: 'Booked' },
    ],
    lines: [
      ...Array.from({ length: 7 }, (_, c) => ({ a: [cx(c), 108], b: [cx(c), 230], s: 'dash' })),
      ...Array.from({ length: 5 }, (_, r) => ({ a: [84, rowY + r * rowP], b: [236, rowY + r * rowP], s: 'dash' })),
      { a: [160, 56], b: [160, 262], s: 'axis' }, { a: [x0, y0 + W], b: [x0, 270] }, { a: [x0 + W, y0 + W], b: [x0 + W, 270] }, { a: [244, rowY], b: [264, rowY] }, { a: [244, rowY + rowP], b: [264, rowY + rowP] },
    ],
    fills: [rr(x0, y0, W, W, 18)],
    holes: [
      rr(92, 92, 44, 7, 3.5), rr(141, 93.5, 20, 4, 2), ...chev(214, 95.5, -1), ...chev(226, 95.5, 1),
      ...Array.from({ length: 7 }, (_, c) => rr(cx(c) - 3, 116, 6, 3, 1.5)),
      ...Array.from({ length: days }, (_, i) => circ(cell(i + 1), 2.3)),
      ...evs.map(d => circ(add(cell(d), [0, 6.2]), 1.1)),
      circCW(today, 9) + ' ' + circ(today, 7.3), circ(pos, 8.4),
    ],
    inner: [circ(pos, 2.4)],
    dims: [
      { t: 'h', x1: x0, x2: x0 + W, y: 264, label: '168' },
      { t: 'v', y1: rowY, y2: rowY + rowP, x: 258, label: '20' },
      { t: 'note', from: [today[0] - 9, today[1]], to: [58, today[1] + 26], label: 'today', left: true },
    ],
    points: [{ p: pos, n: `Nov ${near}` }, { p: today, n: 'Today · Nov 8' }, ...evs.map(d => ({ p: cell(d), n: `Nov ${d} · event` }))],
  };
}

export default { id: "calendar", name: "Calendar", width: 320, height: 320, kind: "icon", scrub: 6, label: "A month view of November with today marked.", gesture: "A booking moves from date to date.", make: calendar };

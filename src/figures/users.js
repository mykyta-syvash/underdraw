import { R2, pt, circ, rr, none0, oneShot } from '../geometry.js';

function users(s) {
  const e = oneShot(s.k), mF = 4 + e, sp = 58, r = 26, Y = 156;
  const X = i => 160 + (i - (mF - 1) / 2) * sp;
  const av = [0, 1, 2, 3].map(i => ({ c: [X(i), Y], r: i < 3 ? r : Math.max(.01, r * e) }));
  const slot = [X(3 + e), Y];
  const person = ({ c, r: q }) => (q < 3 ? [none0(), none0()] : [circ([c[0], c[1] - q * .26], R2(q * .3)), `M${pt([c[0] - q * .55, c[1] + q * .64])} A${R2(q * .55)},${R2(q * .55)} 0 0 1 ${pt([c[0] + q * .55, c[1] + q * .64])} Z`]);
  return {
    name: 'Users', size: `team ${e > .5 ? 4 : 3} · +1 seat`,
    circles: [...av.map((a, i) => ({ c: a.c, r: R2(a.r), n: 'Member ' + (i + 1) })), { c: slot, r: 26, n: 'Invite', s: 'dash' }],
    lines: [{ a: [24, Y], b: [296, Y], s: 'axis' }, { a: [X(0), Y + 26], b: [X(0), 214] }, { a: [X(1), Y + 26], b: [X(1), 214] }],
    fills: [...av.map(a => circ(a.c, R2(a.r))), rr(slot[0] - 9, Y - 2, 18, 4, 2), rr(slot[0] - 2, Y - 9, 4, 18, 2)],
    holes: av.flatMap(person),
    dims: [
      { t: 'h', x1: X(0), x2: X(1), y: 208, label: '58' },
      { t: 'note', from: [slot[0], Y - 26], to: [Math.min(slot[0] + 6, 258), 104], label: 'invite' },
    ],
    points: [...av.slice(0, 3).map((a, i) => ({ p: a.c, n: 'Member ' + (i + 1) })), { p: slot, n: 'Invite' }],
  };
}

export default { id: "users", name: "Users", width: 320, height: 320, kind: "icon", offset: [8, 4], scrub: "k", label: "Three avatars and an invite button.", gesture: "A fourth seat joins the team.", make: users };

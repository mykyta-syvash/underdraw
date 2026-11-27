import { clamp, pt, add, unit, circ, capDir } from '../geometry.js';

function check(s) {
  const C = [160, 160], R = 76, A = [122, 164], B = [148, 190], Dp = [204, 134], w = 16;
  const l1 = Math.hypot(B[0] - A[0], B[1] - A[1]), l2 = Math.hypot(Dp[0] - B[0], Dp[1] - B[1]);
  const cyc = (s.phase * .8) % 1, t = clamp(cyc / .7), p = cyc < .7 ? t * t * (3 - 2 * t) : 1;
  const f = 1 - s.ek * (1 - p), L = f * (l1 + l2);
  const u1 = unit(A, B), u2 = unit(B, Dp);
  const right = `M${pt(add(B, u1, -9))} L${pt(add(add(B, u1, -9), u2, 9))} L${pt(add(B, u2, 9))}`;
  return {
    name: 'Check', size: f < .999 ? `${Math.round(f * 100)}%` : 'done',
    circles: [{ c: C, r: R, n: 'Disc' }],
    lines: [
      { a: add(A, u1, -22), b: add(B, u1, 16) }, { a: add(B, u2, -16), b: add(Dp, u2, 22) },
      { a: [160, 72], b: [160, 248], s: 'axis' }, { a: [72, 160], b: [248, 160], s: 'axis' },
      { a: [84, 160], b: [84, 262] }, { a: [236, 160], b: [236, 262] },
    ],
    extra: [right],
    fills: [circ(C, R)],
    holes: [capDir(A, u1, Math.min(L, l1), w), L > l1 ? capDir(B, u2, L - l1, w) : capDir(A, u1, 0, w)],
    dims: [
      { t: 'a', c: B, r: 22, a0: -135, a1: -45, label: '', lr: 32 }, { t: 'note', from: B, to: [92, 262], label: '90°', left: true },
      { t: 'h', x1: 84, x2: 236, y: 256, label: 'Ø152' },
    ],
    points: [{ p: C, n: 'Center' }, { p: A, n: 'Start' }, { p: B, n: 'Vertex · 90°' }, { p: Dp, n: 'End' }],
  };
}

export default { id: "check", name: "Check", width: 320, height: 320, kind: "icon", scrub: 1.25, label: "A check in a disc.", gesture: "The check draws in.", make: check };

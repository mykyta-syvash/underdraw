import { D, R2, clamp, P, add, unit, circ, rr, poly, circCW, capDir, none0 } from '../geometry.js';

function hub(s) {
  const C = [160, 164], R = 104, cyc = (s.phase * .35) % 1, anim = s.ek > .02;
  const nodes = [0, 1, 2, 3, 4, 5].map(k => { const a = -90 + 60 * k, d = [Math.cos(a * D), Math.sin(a * D)]; return { a, d, N: P(C, R, a) }; });
  const f = k => clamp((cyc - k * .1) / .28), glow = k => (anim && f(k) >= 1 ? Math.max(0, 1 - (cyc - k * .1 - .28) / .25) : 0);
  const icon = (k, N) => {
    const [x, y] = N;
    if (k === 0) return circCW(N, 7) + ' ' + circ(N, 3.5);
    if (k === 1) return poly([[x, y - 8], [x + 8, y + 6], [x - 8, y + 6]]);
    if (k === 2) return rr(x - 6.5, y - 6.5, 13, 13, 3);
    if (k === 3) return [-5, 0, 5].map(dx => rr(x + dx - 1.5, y - 7, 3, 14, 1.5)).join(' ');
    if (k === 4) return poly([[x, y - 8], [x + 8, y], [x, y + 8], [x - 8, y]]);
    return rr(x - 8, y - 2, 16, 4, 2) + ' ' + rr(x - 2, y - 8, 4, 16, 2);
  };
  const n = anim ? nodes.filter((_, k) => f(k) >= 1).length : 6;
  return {
    name: 'Hub', size: `sync ${n}/6`,
    circles: [{ c: C, r: R, n: 'Orbit · R104', s: 'dash' }, ...nodes.map(({ N }, k) => ({ c: N, r: R2(glow(k) > 0 ? 24 + 14 * (1 - glow(k)) : 0), n: 'Synced' }))],
    lines: nodes.map(({ N }) => ({ a: C, b: add(N, unit(C, N), 30), s: 'axis' })),
    fills: [rr(128, 132, 64, 64, 16), ...nodes.map(({ d, N }) => capDir(add(C, d, 38), d, R - 38 - 20, 3)), ...nodes.map(({ N }) => rr(N[0] - 18, N[1] - 18, 36, 36, 9)), ...nodes.map(({ d }, k) => (anim && f(k) > 0 && f(k) < 1 ? circ(add(C, d, 38 + (R - 58) * f(k)), 5) : none0()))],
    holes: [rr(148, 162, 24, 4, 2), rr(158, 152, 4, 24, 2), ...nodes.map(({ N }, k) => icon(k, N))],
    dims: [
      { t: 'a', c: C, r: 58, a0: -90, a1: -30, label: '60°', lr: 68 },
      { t: 'r', c: C, r: R, a: 180, label: 'R104' },
    ],
    points: [{ p: C, n: 'Your app' }, ...nodes.map(({ N }, k) => ({ p: N, n: ['Slack', 'Drive', 'Linear', 'Stripe', 'Figma', 'Webhooks'][k] }))],
  };
}

export default { id: "hub", name: "Hub", width: 320, height: 320, kind: "icon", offset: [0, -4], scrub: 2.857, label: "A hub with six integrations.", gesture: "The integrations sync one by one.", make: hub };

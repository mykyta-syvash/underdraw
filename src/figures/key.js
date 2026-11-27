import { clamp, circ, rr, none0, ezs } from '../geometry.js';

function keyFig(s) {
  const Y = 160, C = [98, Y], depth = [18, 10, 14], tx = [198, 220, 242], tw = 12, anim = s.ek > .02, cyc = (s.phase * .4) % 1;
  const g = depth.map((_, i) => (!anim ? 1 : cyc < .12 ? 1 - ezs(cyc / .12) : ezs(clamp((cyc - .12 - i * .2) / .18))));
  const G = g.map(v => 1 - s.ek * (1 - v));
  const cut = anim ? G.findIndex(v => v < .999) : -1;
  const cutter = cut >= 0 ? [tx[cut] + tw / 2, 168 + depth[cut] * G[cut] + 8] : [0, 0];
  const done = G.filter(v => v >= .999).length;
  return {
    name: 'Key', size: anim && done < 3 ? `cutting ${done}/3` : 'sk_live · ready',
    circles: [{ c: C, r: 36, n: 'Bow · R36' }, { c: C, r: 14, n: 'Ring · R14' }, { c: cutter, r: cut >= 0 ? 7 : 0, n: 'Cutter' }],
    lines: [
      { a: [40, Y], b: [280, Y], s: 'axis' }, { a: [186, 178], b: [262, 178], s: 'dash' }, { a: [186, 186], b: [262, 186], s: 'dash' },
      ...tx.map(x => ({ a: [x + tw / 2, 140], b: [x + tw / 2, 200], s: 'dash' })),
      { a: [62, Y], b: [62, 232] }, { a: [256, Y], b: [256, 232] }, { a: [tx[0] + tw / 2, 200], b: [tx[0] + tw / 2, 212] }, { a: [tx[1] + tw / 2, 200], b: [tx[1] + tw / 2, 212] },
    ],
    fills: [circ(C, 36), rr(126, 150, 130, 20, 5), ...tx.map((x, i) => (depth[i] * G[i] < .8 ? none0() : rr(x, 166, tw, 4 + depth[i] * G[i], 3)))],
    holes: [circ(C, 14)],
    dims: [
      { t: 'h', x1: 62, x2: 256, y: 226, label: '194' },
      { t: 'h', x1: tx[0] + tw / 2, x2: tx[1] + tw / 2, y: 208, label: '22' },
      { t: 'v', y1: 170, y2: 170 + depth[0] * G[0], x: 184, label: depth[0] * G[0] >= 3 ? String(Math.round(depth[0] * G[0])) : '' },
    ],
    points: [{ p: C, n: 'Bow' }, { p: [256, Y], n: 'Tip' }, ...tx.map((x, i) => ({ p: [x + tw / 2, 170 + depth[i] * G[i]], n: `Tooth ${i + 1} · ${Math.round(depth[i] * G[i])}` }))],
  };
}

export default { id: "key", name: "Key", width: 320, height: 320, kind: "icon", scrub: 2.5, label: "An API key with three teeth.", gesture: "The teeth are cut one by one.", make: keyFig };

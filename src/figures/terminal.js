import { clamp, unit, circ, rr, capDir, none0 } from '../geometry.js';

function terminal(s) {
  const L = [{ c: 1, w: 64 }, { c: 0, w: 120 }, { c: 0, w: 92 }, { c: 1, w: 80 }, { c: 0, w: 140 }, { c: 0, w: 60 }, { c: 1, w: 0 }];
  const st = [[0, .12], [.13, .01], [.15, .01], [.2, .16], [.37, .01], [.4, .01], [.46, .16]];
  const full = [64, 120, 92, 80, 140, 60, 54];
  const cyc = (s.phase * .22) % 1, anim = s.ek > .02;
  const vis = L.map((l, i) => { const v = clamp((cyc - st[i][0]) / st[i][1]); return anim ? v : (i === 6 ? 0 : 1); });
  const w = L.map((l, i) => (l.c ? full[i] * vis[i] : (vis[i] > 0 ? full[i] : 0)));
  let cur = 6; for (let i = 0; i < 7; i++) if (anim && vis[i] > 0 && vis[i] < 1) cur = i;
  const ys = L.map((_, i) => 112 + i * 16);
  const blink = !anim || ((s.phase * 2.4) % 1) < .55;
  const cx = (L[cur].c ? 82 : 70) + w[cur] + 3;
  const chev = (y, on) => on ? [capDir([70, y - 4], unit([70, y - 4], [75, y]), 6.4, 2.2), capDir([75, y], unit([75, y], [70, y + 4]), 6.4, 2.2)] : [none0(), none0()];
  const done = vis.filter(v => v >= 1).length;
  return {
    name: 'Terminal', size: anim ? `$ ${done}/7` : '$ ready',
    circles: [[64, 80], [256, 80], [64, 228], [256, 228]].map(c => ({ c, r: 10, n: 'Corner' })),
    lines: [
      { a: [70, 100], b: [70, 226], s: 'dash' }, { a: [82, 100], b: [82, 226], s: 'dash' }, ...ys.map(y => ({ a: [60, y], b: [260, y], s: 'dash' })),
      { a: [30, 94], b: [290, 94] }, { a: [54, 238], b: [54, 262] }, { a: [266, 238], b: [266, 262] }, { a: [266, 70], b: [290, 70] }, { a: [266, 238], b: [290, 238] },
    ],
    fills: [rr(54, 70, 212, 168, 10)],
    holes: [rr(60, 94, 200, 138, 5), circ([70, 82], 4.2), circ([84, 82], 4.2), circ([98, 82], 4.2), rr(136, 80, 48, 4, 2)],
    inner: [
      ...L.flatMap((l, i) => (l.c ? chev(ys[i], vis[i] > 0 || !anim) : [])),
      ...L.map((l, i) => (w[i] < .8 ? none0() : l.c ? rr(82, ys[i] - 2.5, w[i], 5, 2.5) : rr(70, ys[i] - 2, w[i], 4, 2))),
      blink ? rr(cx, ys[cur] - 5, 7, 10, 1) : none0(),
    ],
    dims: [
      { t: 'h', x1: 54, x2: 266, y: 256, label: '212' }, { t: 'v', y1: 70, y2: 238, x: 284, label: '168' },
      { t: 'v', y1: ys[0], y2: ys[1], x: 246, label: '16' },
    ],
    points: [{ p: [70, 82], n: 'Close' }, { p: [70, ys[0]], n: 'Prompt' }, { p: [cx, ys[cur]], n: 'Cursor' }, { p: [54, 70], n: 'Window' }],
  };
}

export default { id: "terminal", name: "Terminal", width: 320, height: 320, kind: "icon", offset: [0, 6], scrub: 4.545, label: "A terminal window.", gesture: "Commands run line by line.", make: terminal };

import { clamp, rr, none0, band, arcPts, ezs } from '../geometry.js';

function codeFig(s) {
  const brace = sx => {
    const pts = [[120, 98], ...arcPts([120, 112], 14, -90, -180, 8).slice(1), [106, 146], ...arcPts([92, 146], 14, 0, 90, 8).slice(1), ...arcPts([92, 174], 14, -90, 0, 8).slice(1), [106, 208], ...arcPts([120, 208], 14, 180, 90, 8).slice(1)];
    return pts.map(q => [160 + (q[0] - 160) * sx, q[1]]);
  };
  const Ls = [{ x: 130, w: 44 }, { x: 140, w: 46 }, { x: 140, w: 30 }, { x: 130, w: 22 }], ys = [130, 150, 170, 190];
  const cyc = (s.phase * .45) % 1, anim = s.ek > .02;
  const prog = i => { const t = clamp((cyc * 1.3 - i * .2) / .2); return 1 - s.ek * (1 - ezs(t)); };
  const ws = Ls.map((l, i) => l.w * prog(i));
  let cur = 3; for (let i = 0; i < 4; i++) if (anim && prog(i) < .999) { cur = i; break; }
  const blink = !anim || ((s.phase * 2.4) % 1) < .55;
  const chars = Math.round(ws.reduce((a, b) => a + b, 0) / 4);
  const centers = [[120, 112], [92, 146], [92, 174], [120, 208]];
  return {
    name: 'Code', size: `${chars} ch`,
    circles: [...centers, ...centers.map(q => [320 - q[0], q[1]])].map(c => ({ c, r: 14, n: 'Curl · R14', s: 'dash' })),
    lines: [{ a: [160, 70], b: [160, 250], s: 'axis' }, { a: [130, 106], b: [130, 214], s: 'dash' }, { a: [140, 106], b: [140, 214], s: 'dash' }, { a: [78, 222], b: [78, 252] }, { a: [242, 222], b: [242, 252] }, { a: [226, 98], b: [262, 98] }, { a: [226, 222], b: [262, 222] }],
    fills: [band(brace(1), 9), band(brace(-1), 9), ...Ls.map((l, i) => (ws[i] < .8 ? none0() : rr(l.x, ys[i] - 3, ws[i], 6, 3))), blink ? rr(Ls[cur].x + ws[cur] + 3, ys[cur] - 6, 3, 12, 1) : none0()],
    holes: [],
    dims: [
      { t: 'h', x1: 78, x2: 242, y: 246, label: '164' }, { t: 'v', y1: 98, y2: 222, x: 256, label: '124' },
      { t: 'h', x1: 130, x2: 140, y: 116, label: '10' },
    ],
    points: [{ p: [78, 160], n: '{' }, { p: [242, 160], n: '}' }, { p: [Ls[cur].x + ws[cur], ys[cur]], n: 'Cursor' }],
  };
}

export default { id: "code", name: "Code", width: 320, height: 320, kind: "icon", scrub: 2.222, label: "Braces around lines of code.", gesture: "The lines type in and the caret follows.", make: codeFig };

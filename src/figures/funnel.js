import { circ, poly, none0 } from '../geometry.js';

function funnel(s) {
  const C = 160, yT = 84, yB = 244, hT = 100, hB = 28, hw = y => hT - (hT - hB) * (y - yT) / (yB - yT);
  const lv = [84, 126, 168, 210], H = 34;
  const exitLv = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3];
  const pct = lv.map((_, i) => Math.floor(exitLv.filter(x => x >= i).length / exitLv.length * 100) + '%');
  const dots = exitLv.map((ex, i) => {
    const u = ((i * 7) % 16) / 15 * 1.6 - .8, t = ((s.ek > .02 ? s.phase * .32 : 0) + i / 16) % 1, y = 70 + t * 190;
    const yEx = ex < 3 ? lv[ex] + H : 999;
    const x = y < yEx ? C + u * hw(y) * .8 : C + Math.sign(u || 1) * (Math.abs(u) * hw(yEx) * .8 + (y - yEx) * 2.4);
    return y > 82 && Math.abs(x - C) < hw(Math.min(y, 244)) + 4 ? circ([x, y], 3.2) : none0();
  });
  return {
    name: 'Funnel', size: `conv ${pct[3]}`,
    circles: [],
    lines: [{ a: [C - hT, yT], b: [C, 306] }, { a: [C + hT, yT], b: [C, 306] }, ...lv.map(y => ({ a: [40, y], b: [280, y], s: 'dash' })), { a: [C, 56], b: [C, 300], s: 'axis' }, { a: [60, 84], b: [60, 58] }, { a: [260, 84], b: [260, 58] }],
    fills: lv.map(y => poly([[C - hw(y), y], [C + hw(y), y], [C + hw(y + H), y + H], [C - hw(y + H), y + H]])),
    holes: dots,
    dims: [
      { t: 'h', x1: 60, x2: 260, y: 64, label: '200' },
      ...lv.map((y, i) => ({ t: 'note', from: [C + hw(y + H / 2), y + H / 2], to: [C + hT + 12, y + H / 2], label: pct[i] })),
    ],
    points: [...lv.map((y, i) => ({ p: [C, y + H / 2], n: `Stage ${i + 1} · ${pct[i]}` })), { p: [C, 306], n: 'Apex' }],
  };
}

export default { id: "funnel", name: "Funnel", width: 320, height: 320, kind: "icon", offset: [0, -8], scrub: 3.125, label: "A four-stage funnel.", gesture: "Dots fall through; each stage keeps its true share.", make: funnel };

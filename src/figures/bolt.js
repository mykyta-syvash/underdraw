import { angOf, poly, inset, none0, ezs, clipBelow } from '../geometry.js';

function bolt(s) {
  const raw = [[180, 60], [104, 172], [152, 172], [136, 262], [216, 140], [168, 140], [194, 60]];
  const inn = inset(raw, -7), yT = Math.min(...inn.map(q => q[1])), yB = Math.max(...inn.map(q => q[1]));
  const cyc = (s.phase * .45) % 1;
  const qa = cyc < .15 ? 1 - ezs(cyc / .15) : cyc < .85 ? ezs((cyc - .15) / .7) : 1;
  const q = 1 - s.ek * (1 - qa), yf = yB - q * (yB - yT), clipped = clipBelow(inn, yf);
  return {
    name: 'Bolt', size: `charge ${Math.round(q * 100)}%`,
    circles: [],
    lines: [
      { a: [196, 30], b: [92, 190] }, { a: [198, 48], b: [162, 158] }, { a: [156, 152], b: [130, 286] }, { a: [236, 118], b: [128, 276] },
      { a: [60, 140], b: [260, 140], s: 'dash' }, { a: [60, 172], b: [260, 172], s: 'dash' }, { a: [104, 262], b: [104, 290] }, { a: [216, 262], b: [216, 290] },
      { a: [70, yf], b: [262, yf] }, { a: [194, 60], b: [262, 60] }, { a: [140, yB], b: [262, yB] },
    ],
    fills: [poly(raw)],
    holes: [poly(inn)],
    inner: [q > .003 && clipped.length > 2 ? poly(clipped) : none0()],
    dims: [
      { t: 'v', y1: Math.min(yf, yB), y2: yB, x: 256, label: q > .12 ? String(Math.round(yB - Math.min(yf, yB))) : '' }, { t: 'h', x1: 104, x2: 216, y: 284, label: '112' },
      { t: 'a', c: [104, 172], r: 30, a0: angOf([104, 172], [180, 60]), a1: 0, label: '', lr: 40 }, { t: 'txt', x: 82, y: 190, label: Math.round(-angOf([104, 172], [180, 60])) + '°' },
    ],
    points: [{ p: [180, 60], n: 'Top' }, { p: [136, 262], n: 'Tip' }, { p: [104, 172], n: 'Corner · 56°' }, { p: [216, 140], n: 'Corner' }, { p: [160, yf], n: `Level · ${Math.round(q * 100)}%` }],
  };
}

export default { id: "bolt", name: "Bolt", width: 320, height: 320, kind: "icon", scrub: 2.222, label: "A lightning bolt.", gesture: "The bolt fills with charge; the level is measured.", make: bolt };

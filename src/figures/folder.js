import { poly } from '../geometry.js';

function folder(s) {
  const k = s.k, e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const ft = 140 + 34 * e, fx = 8 * e;
  return {
    name: 'Folder', size: 'files 0',
    circles: [],
    lines: [
      { a: [126, 104], b: [152, 130] }, { a: [128, 112], b: [154, 112] }, { a: [160, 80], b: [160, 262], s: 'axis' }, { a: [56, 228], b: [264, 228], s: 'dash' },
      { a: [60, 124], b: [262, 124], s: 'dash' }, { a: [60, ft], b: [262, ft] },
      { a: [106, 96], b: [214, 96], s: 'dash' }, { a: [214, 96], b: [214, 206], s: 'dash' }, { a: [214, 206], b: [106, 206], s: 'dash' }, { a: [106, 206], b: [106, 96], s: 'dash' },
      { a: [84, 228], b: [84, 256] }, { a: [236, 228], b: [236, 256] }, { a: [236, 124], b: [270, 124] }, { a: [236 + fx, ft], b: [270, ft] },
    ],
    fills: ['M84,112 H134 L146,124 H236 V228 H84 Z', poly([[84 - fx, ft], [236 + fx, ft], [236, 228], [84, 228]])],
    holes: [poly([[84 - fx, ft - 3], [236 + fx, ft - 3], [236 + fx, ft], [84 - fx, ft]])],
    dims: [
      { t: 'h', x1: 84, x2: 236, y: 250, label: '152' },
      { t: 'v', y1: 124, y2: ft, x: 264, label: String(Math.round(ft - 124)) },
      { t: 'a', c: [134, 112], r: 12, a0: 0, a1: 45, label: '45°', lr: 22 },
      { t: 'note', from: [190, 96], to: [236, 82], label: '0 files' },
    ],
    points: [{ p: [134, 112], n: 'Tab' }, { p: [146, 124], n: 'Tab' }, { p: [84 - fx, ft], n: 'Flap' }, { p: [236 + fx, ft], n: 'Flap' }, { p: [84, 228], n: 'Base' }, { p: [236, 228], n: 'Base' }, { p: [106, 96], n: 'Ghost' }],
  };
}

export default { id: "folder", name: "Folder", width: 320, height: 320, kind: "icon", offset: [0, -10], scrub: "k", label: "A folder.", gesture: "The folder opens on nothing: 0 files.", make: folder };

import { add, circ, rr, poly } from '../geometry.js';

function play(s) {
  const C = [160, 140], m = s.ek, anim = s.ek > .02, prog = anim ? .32 + (s.phase * .12) % .68 : .32;
  const playQ = [[[-8, -13], [1.5, -6.5], [1.5, 6.5], [-8, 13]], [[1.5, -6.5], [11, 0], [11, 0], [1.5, 6.5]]];
  const pauseQ = [[[-9, -12], [-3, -12], [-3, 12], [-9, 12]], [[3, -12], [9, -12], [9, 12], [3, 12]]];
  const q = playQ.map((qq, j) => poly(qq.map((v, k) => add(C, [v[0] + (pauseQ[j][k][0] - v[0]) * m, v[1] + (pauseQ[j][k][1] - v[1]) * m]))));
  const sec = Math.round(prog * 90), tm = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  return {
    name: 'Video', size: `${tm} / 1:30`,
    circles: [{ c: C, r: 26, n: 'Button · R26' }, { c: C, r: 34, n: 'Hit area', s: 'dash' }, ...[[74, 90], [246, 90], [74, 190], [246, 190]].map(c => ({ c, r: 14, n: 'Corner · R14' }))],
    lines: [{ a: [40, C[1]], b: [280, C[1]], s: 'axis' }, { a: [160, 56], b: [160, 230], s: 'axis' }, { a: [60, 204], b: [60, 232] }, { a: [260, 204], b: [260, 232] }, { a: [260, 76], b: [286, 76] }, { a: [260, 204], b: [286, 204] }],
    fills: [rr(60, 76, 200, 128, 14)],
    holes: [rr(66, 82, 188, 116, 10)],
    inner: [circ(C, 26), rr(78, 186, 164, 3, 1.5), rr(78, 185, Math.max(5, 164 * prog), 5, 2.5), circ([78 + 164 * prog, 187.5], 5.5)],
    inholes: q,
    dims: [{ t: 'h', x1: 60, x2: 260, y: 226, label: '200' }, { t: 'v', y1: 76, y2: 204, x: 280, label: '128' }],
    points: [{ p: C, n: anim ? 'Pause' : 'Play' }, { p: [78 + 164 * prog, 187.5], n: tm }],
  };
}

export default { id: "video", name: "Video", width: 320, height: 320, kind: "icon", offset: [0, 20], scrub: 5.6, label: "A video player with a play button.", gesture: "It plays; the progress bar and the time move together.", make: play };

import { R2, P, rr, band, arcPts } from '../geometry.js';

function support(s) {
  const anim = s.ek > .02, C = [160, 160], Rb = 70;
  const head = arcPts(C, Rb, 196, 344, 30), yl = P(C, Rb, 196), yr = P(C, Rb, 344);
  const bc = [200, 198], boom = [...arcPts(bc, 32, 4, 100, 18), [174, 230]];
  const mic = [168, 230];
  const lv = [0, 1, 2, 3].map(i => (anim ? .25 + .75 * Math.abs(Math.sin(s.phase * (7 + i * 2.3) + i * 1.7)) * s.ek + .25 * (1 - s.ek) : .5));
  const sec = anim ? Math.floor(s.phase * 1.6) : 0;
  return {
    name: 'Support', size: anim ? `call 0:${String(sec % 60).padStart(2, '0')}` : 'support · online',
    circles: [{ c: C, r: Rb, n: 'Headband · R70' }, { c: bc, r: 32, n: 'Boom · R32', s: 'dash' }, { c: mic, r: R2(anim ? 16 + 10 * ((s.phase * 1.2) % 1) : 0), n: 'Voice' }],
    lines: [{ a: [160, 72], b: [160, 262], s: 'axis' }, { a: [56, 177], b: [264, 177], s: 'dash' }, { a: [244, 150], b: [270, 150] }, { a: [244, 204], b: [270, 204] }],
    fills: [
      band(head, 10), rr(yl[0] - 5, yl[1] - 4, 10, 26, 5), rr(yr[0] - 5, yr[1] - 4, 10, 26, 5),
      rr(74, 150, 28, 54, 13), rr(218, 150, 28, 54, 13), band(boom, 5), rr(mic[0] - 12, mic[1] - 7, 22, 14, 7),
      ...lv.map((v, i) => { const h = 6 + 18 * v, x = 112 + i * 9; return rr(x, mic[1] - h / 2, 5, h, 2.5); }),
    ],
    holes: [rr(95, 160, 4, 34, 2), rr(221, 160, 4, 34, 2)],
    dims: [
      { t: 'note', from: P(C, Rb + 5, 230), to: [64, 70], label: 'Ø140', left: true },
      { t: 'v', y1: 150, y2: 204, x: 264, label: '54' },
      { t: 'r', c: bc, r: 32, a: 60, label: 'R32' },
    ],
    points: [{ p: [160, 90], n: 'Headband' }, { p: [88, 177], n: 'Ear cup' }, { p: [232, 177], n: 'Ear cup' }, { p: mic, n: 'Mic' }],
  };
}

export default { id: "support", name: "Support", width: 320, height: 320, kind: "icon", scrub: 2, label: "A headset with a microphone boom.", gesture: "A call starts and the voice bars move.", make: support };

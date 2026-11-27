import { circ, rr, circCW, ezs } from '../geometry.js';

function toggle(s) {
  const cyc = (s.phase * .5) % 1;
  const off = s.ek * (cyc < .4 ? ezs(cyc / .4) : cyc < .5 ? 1 : cyc < .9 ? 1 - ezs((cyc - .5) / .4) : 0);
  const kx = 192 - 64 * off, Y = 164;
  return {
    name: 'Toggle', size: off > .5 ? 'flag · off' : 'flag · on',
    circles: [{ c: [128, Y], r: 32, n: 'End · R32' }, { c: [192, Y], r: 32, n: 'End · R32' }, { c: [128, Y], r: 23, n: 'Off', s: 'dash' }, { c: [192, Y], r: 23, n: 'On', s: 'dash' }],
    lines: [{ a: [70, Y], b: [250, Y], s: 'axis' }, { a: [128, 124], b: [128, 141] }, { a: [192, 124], b: [192, 141] }, { a: [96, 196], b: [96, 220] }, { a: [224, 196], b: [224, 220] }],
    fills: [rr(96, 132, 128, 64, 32)],
    holes: [rr(100, 136, 120, 56, 28)],
    inner: [rr(100, 136, kx - 100 + 28, 56, 28)],
    inholes: [circCW([kx, Y], 26) + ' ' + circ([kx, Y], 23)],
    dims: [
      { t: 'h', x1: 128, x2: 192, y: 120, label: '64' }, { t: 'h', x1: 96, x2: 224, y: 214, label: '128' },
      { t: 'txt', x: 160, y: 246, label: 'new-checkout' },
    ],
    points: [{ p: [kx, Y], n: off > .5 ? 'Knob · off' : 'Knob · on' }, { p: [96, Y], n: 'Track' }, { p: [224, Y], n: 'Track' }],
  };
}

export default { id: "toggle", name: "Toggle", width: 320, height: 320, kind: "icon", offset: [0, -4], scrub: 2, label: "A feature-flag switch.", gesture: "The flag flips off and on.", make: toggle };

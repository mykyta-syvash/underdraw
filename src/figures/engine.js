import { D, clamp, P, unit, circ, rr, poly, circCW, capDir } from '../geometry.js';

function engine(s) {
  const mem = s.mem;
  if (mem.th === undefined) { mem.th = 30; mem.w = 70; }
  const target = s.hover ? 20 + 340 * clamp((s.px || 0) / 960) : 70;
  if (s.dt) { mem.w += (target - mem.w) * Math.min(1, s.dt * 3); mem.th += mem.w * s.dt; }
  const F = [690, 206], r = 48, l = 250, th = mem.th, thn = ((th % 360) + 360) % 360;
  const pin = P(F, r, th);
  const cx = F[0] + r * Math.cos(th * D) - Math.sqrt(l * l - (r * Math.sin(th * D)) ** 2), X = [cx, F[1]];
  const px = cx - 168, rpm = Math.round(mem.w / 6);
  const uR = unit(X, pin), lR = Math.hypot(pin[0] - X[0], pin[1] - X[1]), uC = unit(F, pin);
  return {
    name: 'Engine', size: `${rpm} rpm · ∠${Math.round(thn)}°`,
    circles: [{ c: F, r, n: 'Crank · R48' }, { c: F, r: 118, n: 'Flywheel · R118' }, { c: F, r: 102, n: 'Rim', s: 'dash' }],
    lines: [
      { a: [150, 206], b: [840, 206], s: 'axis' }, { a: [F[0], 70], b: [F[0], 344], s: 'axis' },
      { a: [392, 150], b: [392, 262], s: 'dash' }, { a: [488, 150], b: [488, 262], s: 'dash' },
      { a: [224, 164], b: [224, 248], s: 'dash' }, { a: [320, 164], b: [320, 248], s: 'dash' },
      { a: X, b: pin }, { a: F, b: P(F, 140, th) },
    ],
    fills: [
      rr(160, 284, 400, 16, 3), rr(200, 266, 20, 20, 2), rr(324, 266, 20, 20, 2), rr(380, 236, 12, 50, 2), rr(500, 236, 12, 50, 2),
      rr(178, 146, 188, 120, 8), rr(214, 124, 112, 24, 4), 'M262,74 H278 V126 H262 Z', rr(254, 68, 32, 10, 3), rr(364, 198, 12, 16, 2),
      rr(368, 176, 144, 8, 2), rr(368, 228, 144, 8, 2), rr(cx - 20, 186, 40, 40, 4),
      circCW(F, 118) + ' ' + circ(F, 102), ...[0, 1, 2, 3, 4, 5].map(k => capDir(F, [Math.cos((th + k * 60) * D), Math.sin((th + k * 60) * D)], 104, 14)), circ(F, 28),
    ],
    holes: [rr(192, 160, 160, 92, 4), capDir(X, uR, lR, 26), capDir(F, uC, r, 36), circ(pin, 19)],
    inner: [
      rr(px - 14, 162, 28, 88, 3), capDir([px, 206], [1, 0], cx - px, 10),
      capDir(X, uR, lR, 16), circ(X, 11), capDir(F, uC, r, 28), circ(F, 19), circ(pin, 15),
    ],
    inholes: [
      poly([[px + 5, 162], [px + 7, 162], [px + 7, 250], [px + 5, 250]]), poly([[px + 9, 162], [px + 11, 162], [px + 11, 250], [px + 9, 250]]),
      circ(X, 4), circ(pin, 5), circ(F, 7),
    ],
    dims: [
      { t: 'h', x1: 392, x2: 488, y: 150, label: '96' },
      { t: 'al', a: X, b: pin, o: -28, label: '250' },
      { t: 'a', c: F, r: 132, a0: 0, a1: thn, label: `${Math.round(thn)}°`, lr: 146 },
      { t: 'note', from: [F[0], F[1] - 4], to: [860, 66], label: `${rpm} rpm` },
    ],
    points: [{ p: F, n: 'Crankshaft' }, { p: pin, n: 'Crank pin' }, { p: X, n: 'Crosshead' }, { p: [px, 206], n: 'Piston' }],
  };
}

export default { id: "engine", name: "Engine", width: 960, height: 400, kind: "hero", label: "A horizontal steam engine with its flywheel.", gesture: "The pointer sets the rpm; the stroke and rod length stay true.", make: engine };

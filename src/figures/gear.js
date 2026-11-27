import { pt, P, circ } from '../geometry.js';

function gear(s) {
  const G = [160, 160], RO = 70, RR = 56, rot = s.phase * 70;
  let d = `M${pt(P(G, RR, -103 + rot))}`;
  for (let i = 0; i < 8; i++) {
    const a = -90 + 45 * i + rot;
    d += ` L${pt(P(G, RO, a - 8))} A${RO},${RO} 0 0 1 ${pt(P(G, RO, a + 8))} L${pt(P(G, RR, a + 13))} A${RR},${RR} 0 0 1 ${pt(P(G, RR, a + 32))}`;
  }
  const bolts = [45, 135, 225, 315].map(a => P(G, 38, a + rot));
  const lines = [{ a: [72, 160], b: [248, 160], s: 'axis' }, { a: [160, 72], b: [160, 248], s: 'axis' }, { a: [90, 160], b: [90, 262] }, { a: [230, 160], b: [230, 262] }];
  for (let i = 0; i < 8; i++) { const a = -90 + 45 * i + rot; lines.push({ a: P(G, 24, a), b: P(G, 80, a) }); }
  const deg = Math.round(((rot % 360) + 360) % 360);
  return {
    name: 'Gear', size: deg ? `Ø140 · ${deg}°` : 'Ø140',
    circles: [{ c: G, r: RO, n: 'Tip circle' }, { c: G, r: RR, n: 'Root circle' }, { c: G, r: 63, n: 'Pitch circle', s: 'axis' }, { c: G, r: 38, n: 'Bolt circle', s: 'axis' }, { c: G, r: 20, n: 'Bore' }],
    lines,
    fills: [d + ' Z'],
    holes: [circ(G, 20), ...bolts.map(b => circ(b, 6.5))],
    dims: [
      { t: 'a', c: G, r: 86, a0: -90 + rot, a1: -45 + rot, label: '45°', lr: 96 },
      { t: 'h', x1: 90, x2: 230, y: 256, label: 'Ø140' },
      { t: 'note', from: P(G, 44.5, 45 + rot), to: [234, 218], label: '4× Ø13' },
    ],
    points: [{ p: G, n: 'Center' }, ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ p: P(G, RO, -90 + 45 * i + rot), n: 'Tooth ' + (i + 1) })), ...bolts.map(p => ({ p, n: 'Bolt' }))],
  };
}

export default { id: "gear", name: "Gear", width: 320, height: 320, kind: "icon", scrub: 1.286, label: "An eight-tooth gear with four bolt holes.", gesture: "The gear turns; the 45\u00b0 pitch and the bolt circle turn with it.", make: gear };

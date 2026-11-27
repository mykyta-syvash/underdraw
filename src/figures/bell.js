import { D, pt, unit, circ, capDir } from '../geometry.js';

function bell(s) {
  const al = s.ek * 16 * Math.sin(s.phase * 2 * Math.PI * 1.4), ac = s.ek * 26 * Math.sin(s.phase * 2 * Math.PI * 1.4 - .9);
  const Pv = [160, 74];
  const rot = (p, a) => { const c = Math.cos(a * D), sn = Math.sin(a * D), dx = p[0] - Pv[0], dy = p[1] - Pv[1]; return [Pv[0] + dx * c - dy * sn, Pv[1] + dx * sn + dy * c]; };
  const R = p => rot(p, al);
  const rimA = R([96, 208]), rimB = R([224, 208]), lipA = R([104, 201]), lipB = R([216, 201]);
  const clap = rot([160, 232], ac);
  const a0 = Math.min(90, 90 + al), a1 = Math.max(90, 90 + al);
  return {
    name: 'Bell', size: `swing ${Math.round(al)}°`,
    circles: [{ c: R([160, 130]), r: 46, n: 'Dome · R46' }, { c: Pv, r: 158, n: 'Clapper path · R158', s: 'dash' }, { c: clap, r: 12, n: 'Clapper' }],
    lines: [
      { a: [160, 50], b: [160, 272], s: 'axis' }, { a: Pv, b: R([160, 250]) },
      { a: R([116, 116]), b: R([102, 226]) }, { a: R([204, 116]), b: R([218, 226]) },
    ],
    fills: [
      `M${pt(R([114, 130]))} A46,46 0 0 1 ${pt(R([206, 130]))} L${pt(R([216, 204]))} L${pt(R([104, 204]))} Z`,
      capDir(rimA, unit(rimA, rimB), 128, 16), circ(R([160, 82]), 8), circ(clap, 12),
    ],
    holes: [capDir(lipA, unit(lipA, lipB), 112, 3), circ(R([160, 82]), 3)],
    dims: [
      { t: 'a', c: Pv, r: 160, a0, a1, label: Math.abs(al) >= 1 ? `${Math.abs(Math.round(al))}°` : '', lr: 184 },
      { t: 'al', a: R([88, 208]), b: R([232, 208]), o: 74, label: '144' },
    ],
    points: [{ p: Pv, n: 'Pivot' }, { p: clap, n: 'Clapper' }, { p: R([160, 84]), n: 'Crown' }, { p: rimA, n: 'Rim' }, { p: rimB, n: 'Rim' }],
  };
}

export default { id: "bell", name: "Bell", width: 320, height: 320, kind: "icon", scrub: 0.714, label: "A notification bell.", gesture: "The bell swings on its pivot and the clapper strikes.", make: bell };

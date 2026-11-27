import { D, pt, add, unit, circ, capDir, none0, ezs } from '../geometry.js';

function muted(s) {
  const anim = s.ek > .02, cyc = (s.phase * .4) % 1;
  const sl = anim ? (cyc < .2 ? 1 - ezs(cyc / .2) : cyc < .6 ? 0 : cyc < .8 ? ezs((cyc - .6) / .2) : 1) : 1;
  const rg = anim && cyc > .15 && cyc < .65 ? Math.sin((cyc - .15) / .5 * Math.PI) : 0;
  const al = 14 * rg * Math.sin(s.phase * 2 * Math.PI * 2.2), Pv = [160, 74];
  const rot = (p, a) => { const c = Math.cos(a * D), sn = Math.sin(a * D), dx = p[0] - Pv[0], dy = p[1] - Pv[1]; return [Pv[0] + dx * c - dy * sn, Pv[1] + dx * sn + dy * c]; };
  const R = p => rot(p, al), rimA = R([96, 208]), rimB = R([224, 208]), clap = rot([160, 232], al * 1.5);
  const A = [94, 80], B = [226, 238], u = unit(A, B), len = Math.hypot(B[0] - A[0], B[1] - A[1]) * sl;
  return {
    name: 'Muted', size: sl < .5 ? 'ringing' : 'muted · 0 new',
    circles: [{ c: R([160, 130]), r: 46, n: 'Dome · R46' }],
    lines: [{ a: [160, 50], b: [160, 272], s: 'axis' }, { a: add(A, u, -14), b: add(B, u, 14), s: 'dash' }],
    fills: [`M${pt(R([114, 130]))} A46,46 0 0 1 ${pt(R([206, 130]))} L${pt(R([216, 204]))} L${pt(R([104, 204]))} Z`, capDir(rimA, unit(rimA, rimB), 128, 16), circ(R([160, 82]), 8), circ(clap, 12)],
    holes: [sl > .02 ? capDir(A, u, len, 22) : none0(), circ(R([160, 82]), 3)],
    top: [sl > .02 ? capDir(A, u, len, 8) : none0()],
    dims: [],
    points: [{ p: Pv, n: 'Pivot' }, { p: A, n: 'Slash' }, { p: B, n: 'Slash' }, { p: clap, n: 'Clapper' }],
  };
}

export default { id: "muted", name: "Muted", width: 320, height: 320, kind: "icon", scrub: 2.5, label: "A bell with a slash.", gesture: "The bell rings, then the slash crosses it out.", make: muted };

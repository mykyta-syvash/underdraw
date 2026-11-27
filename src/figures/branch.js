import { R2, clamp, circ, rr, circCW, capDir, none0, band, arcPts } from '../geometry.js';

function branch(s) {
  const Y = 200, B = 140, r = 30;
  const path = [...arcPts([70, 170], r, 90, 0), ...arcPts([130, 170], r, 180, 270).slice(1), [190, 140], ...arcPts([190, 170], r, 270, 360).slice(1), ...arcPts([250, 170], r, 180, 90).slice(1)];
  const seglen = []; let tot = 0; for (let i = 1; i < path.length; i++) { const l = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); seglen.push(l); tot += l; }
  const at = f => { let d = f * tot; for (let i = 0; i < seglen.length; i++) { if (d <= seglen[i]) { const t = d / seglen[i]; return [path[i][0] + (path[i + 1][0] - path[i][0]) * t, path[i][1] + (path[i + 1][1] - path[i][1]) * t]; } d -= seglen[i]; } return path[path.length - 1]; };
  const cyc = (s.phase * .45) % 1, f = clamp(cyc / .8), on = s.ek > .02 && f > 0 && f < 1;
  const glow = s.ek > .02 && cyc > .8 ? (cyc - .8) / .2 : 0;
  const pk = at(f);
  const commits = [[44, Y, 9], [70, Y, 9], [160, Y, 9], [250, Y, 11], [282, Y, 9], [145, B, 9], [176, B, 9]];
  return {
    name: 'Branch', size: on ? `CI ${Math.round(f * 100)}% → main` : 'feature · merged',
    circles: [{ c: [70, 170], r, n: 'Fillet · R30', s: 'dash' }, { c: [130, 170], r, n: 'Fillet · R30', s: 'dash' }, { c: [190, 170], r, n: 'Fillet · R30', s: 'dash' }, { c: [250, 170], r, n: 'Fillet · R30', s: 'dash' }, { c: [250, Y], r: R2(glow > 0 ? 14 + 22 * glow : 0), n: 'Merge' }],
    lines: [
      { a: [20, Y], b: [300, Y], s: 'axis' }, { a: [40, B], b: [280, B], s: 'dash' },
      { a: [70, 226], b: [70, 252] }, { a: [250, 226], b: [250, 252] }, { a: [190, B], b: [304, B] }, { a: [290, Y], b: [304, Y] },
    ],
    fills: [capDir([30, Y], [1, 0], 260, 7), band(path, 7), ...commits.map(([x, y, rr_]) => circ([x, y], rr_)), rr(132, 108, 60, 16, 8), rr(26, 218, 44, 16, 8)],
    holes: [...commits.map(([x, y, rr_]) => circ([x, y], rr_ > 10 ? 5 : 3.5)), circ([250, Y], 8) + ' ' + circCW([250, Y], 9.5), on ? circ(pk, 2.6) : none0(), circ([142, 116], 3), rr(149, 114, 34, 4, 2), rr(34, 224, 28, 4, 2)],
    dims: [
      { t: 'v', y1: B, y2: Y, x: 298, label: '60' }, { t: 'h', x1: 70, x2: 250, y: 246, label: '180' },
      { t: 'r', c: [250, 170], r, a: 200, label: 'R30', inside: true },
    ],
    points: [{ p: [70, Y], n: 'Fork' }, { p: [250, Y], n: 'Merge' }, { p: [145, B], n: 'Commit' }, { p: [176, B], n: 'Commit' }, { p: [160, Y], n: 'main' }],
  };
}

export default { id: "branch", name: "Branch", width: 320, height: 320, kind: "icon", offset: [0, -11], scrub: 2.222, label: "A feature branch beside main.", gesture: "CI runs and the branch merges back.", make: branch };

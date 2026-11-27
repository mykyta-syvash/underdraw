import { R2, clamp, circ, rr, poly, circCW, inset, capDir, none0, band, arcPts, polyPath } from '../geometry.js';

function workflow(s) {
  const c2 = [[176, 140], [176, 120], ...arcPts([186, 120], 10, 180, 270, 8).slice(1), [228, 110]];
  const c3 = [[176, 180], [176, 200], ...arcPts([186, 200], 10, 180, 90, 8).slice(1), [228, 210]];
  const cycF = s.phase * .5, idx = Math.floor(cycF), cyc = cycF % 1, br = idx % 2, anim = s.ek > .02;
  const route = polyPath([[122, 160], [156, 160], ...(br ? c3 : c2)]);
  const u = clamp(cyc / .75), tok = route(u), glow = anim && cyc > .75 ? (cyc - .75) / .25 : 0;
  const dia = [[156, 160], [176, 140], [196, 160], [176, 180]];
  return {
    name: 'Workflow', size: anim ? `run ${idx + 1} · ${br ? 'else' : 'if'}` : 'if / else',
    circles: [{ c: [186, 120], r: 10, n: 'Fillet · R10', s: 'dash' }, { c: [186, 200], r: 10, n: 'Fillet · R10', s: 'dash' }, { c: br ? [256, 210] : [256, 110], r: R2(glow > 0 ? 32 + 18 * glow : 0), n: 'Done' }],
    lines: [
      { a: [96, 70], b: [96, 250], s: 'axis' }, { a: [176, 70], b: [176, 250], s: 'axis' }, { a: [256, 70], b: [256, 250], s: 'axis' },
      { a: [40, 110], b: [290, 110], s: 'dash' }, { a: [40, 160], b: [290, 160], s: 'dash' }, { a: [40, 210], b: [290, 210], s: 'dash' },
    ],
    fills: [rr(70, 140, 52, 40, 10), poly(dia), rr(228, 92, 56, 36, 9), rr(228, 192, 56, 36, 9), capDir([122, 160], [1, 0], 34, 3), band(c2, 3), band(c3, 3), anim && u > 0 && u < 1 ? circ(tok, 5) : none0()],
    holes: [
      poly([[100, 147], [89, 163], [97, 163], [93, 174], [105, 157], [97, 157], [101, 147]]), poly(inset(dia, 6)),
      rr(240, 104, 30, 3.5, 1.75), rr(240, 110, 22, 3.5, 1.75), rr(240, 116, 26, 3.5, 1.75), circCW([256, 210], 7) + ' ' + circ([256, 210], 4),
    ],
    dims: [
      { t: 'h', x1: 96, x2: 176, y: 252, label: '80' }, { t: 'h', x1: 176, x2: 256, y: 252, label: '80' },
      { t: 'v', y1: 110, y2: 210, x: 296, label: '100' },
    ],
    points: [{ p: [96, 160], n: 'Trigger' }, { p: [176, 160], n: 'Condition' }, { p: [256, 110], n: 'If · send' }, { p: [256, 210], n: 'Else · sync' }],
  };
}

export default { id: "workflow", name: "Workflow", width: 320, height: 320, kind: "icon", offset: [-16, 0], scrub: 4, label: "A trigger, a condition and two outcomes.", gesture: "A token runs the flow and takes the if or the else.", make: workflow };

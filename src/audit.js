/*
 * The checks every figure must pass, for figures of your own too. Run in a browser:
 *   const report = audit(handle)  // handle = what mount() or a figure function returned
 * truth: every dimension starts and ends on an edge of the figure or its construction,
 *        and every angle has both rays drawn. (Labels are templates: the engine prints what they measure.)
 * layout: labels stay inside the sheet, off the solid and apart; the shape stays in the frame.
 */
import { measure, trueLabel } from './measure.js';

const pose = (st, p) => { st.mem = {}; const f = st.make({ ...p, t: p.phase * 6, dt: 0, mem: st.mem }); st.draw(f); return f; };
const POSES = [{ k: 0, ek: 0, phase: 0 }, { k: 1, ek: 1, phase: .3 }, { k: 1, ek: 1, phase: 1.6 }, { k: .5, ek: .5, phase: .12 }];

function truthOf(h) {
  const num = l => { const m = String(l).match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : null; };
  {
    const st = h.__state, r = { n: st.def.name, bad: [] }, svg = st.root.querySelector('svg');
    POSES.forEach((ps, pi) => {
      const f = pose(st, ps), B = [];
      const paths = [...svg.querySelectorAll('.ud-shape > path'), ...[...svg.querySelectorAll('.ud-con:not(.ud-over) > path')].filter(e => /ud-dash|ud-axis/.test(e.getAttribute('class') || ''))];
      paths.forEach(e => {
        const d = e.getAttribute('d'); if (!d || d.length < 8) return;
        let L = 0; try { L = e.getTotalLength(); } catch (_) { return; }
        if (!(L > 1)) return;
        const k = Math.min(4000, Math.ceil(L / .5));
        let prev = e.getPointAtLength(0);
        for (let i = 1; i <= k; i++) { const q = e.getPointAtLength(L * i / k), dx = q.x - prev.x, dy = q.y - prev.y, hh = Math.hypot(dx, dy); if (hh > 1e-6 && hh < 3) B.push([(q.x + prev.x) / 2, (q.y + prev.y) / 2, dx / hh, dy / hh]); prev = q; }
      });
      const C = f.circles, Ls = f.lines;
      const near = (a, b) => Math.abs(a - b) < .9;
      const onX = X => B.some(b => near(b[0], X) && Math.abs(b[2]) < .3) || C.some(c => near(c.c[0], X) || near(c.c[0] + c.r, X) || near(c.c[0] - c.r, X)) || Ls.some(l => near(l.a[0], X) || near(l.b[0], X));
      const onY = Y => B.some(b => near(b[1], Y) && Math.abs(b[3]) < .3) || C.some(c => near(c.c[1], Y) || near(c.c[1] + c.r, Y) || near(c.c[1] - c.r, Y)) || Ls.some(l => near(l.a[1], Y) || near(l.b[1], Y));
      const segD = (p, a, b) => { const ab = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1]) / (ab[0] ** 2 + ab[1] ** 2 || 1))); return Math.hypot(p[0] - a[0] - t * ab[0], p[1] - a[1] - t * ab[1]); };
      const onPt = (p, tol = 1.2) => B.some(b => Math.hypot(b[0] - p[0], b[1] - p[1]) < tol) || C.some(c => Math.abs(Math.hypot(c.c[0] - p[0], c.c[1] - p[1]) - c.r) < tol || Math.hypot(c.c[0] - p[0], c.c[1] - p[1]) < tol) || Ls.some(l => segD(p, l.a, l.b) < tol);
      const inFill = p => { const sp = svg.createSVGPoint(); sp.x = p[0]; sp.y = p[1]; let w = false; svg.querySelectorAll('.ud-shape > path').forEach(e => { if (e.getAttribute('d').length > 20 && e.isPointInFill(sp)) w = e.classList.contains('ud-fill'); }); return w; };
      const arcOK = (c, R) => C.some(q => Math.hypot(q.c[0] - c[0], q.c[1] - c[1]) < 1.2 && Math.abs(q.r - R) < 1.2) || B.filter(b => Math.abs(Math.hypot(b[0] - c[0], b[1] - c[1]) - R) < .8 && Math.abs((b[0] - c[0]) * b[2] + (b[1] - c[1]) * b[3]) / R < .2).length > 16;
      const rayOK = (c, ang) => {
        const u = [Math.cos(ang * Math.PI / 180), Math.sin(ang * Math.PI / 180)];
        if (Ls.some(l => { const v = [l.b[0] - l.a[0], l.b[1] - l.a[1]], hh = Math.hypot(...v); if (hh < 4) return false; return Math.abs(u[0] * v[1] - u[1] * v[0]) / hh < .03 && Math.abs((c[0] - l.a[0]) * v[1] - (c[1] - l.a[1]) * v[0]) / hh < 1.5; })) return true;
        return B.filter(b => { const w = [b[0] - c[0], b[1] - c[1]], t = w[0] * u[0] + w[1] * u[1]; return t > 2 && Math.abs(w[0] * u[1] - w[1] * u[0]) < .9 && Math.abs(b[2] * u[1] - b[3] * u[0]) < .12; }).length > 10;
      };
      f.dims.forEach((m, i) => {
        const L = num(m.label), tag = `p${pi} #${i} ${m.t} "${m.label}"`, mv = measure(m);
        let ends = [];
        if (m.t === 'h') ends = [['x1', onX(m.x1)], ['x2', onX(m.x2)]];
        if (m.t === 'v') ends = [['y1', onY(m.y1)], ['y2', onY(m.y2)]];
        if (m.t === 'al') ends = [['a', onPt(m.a)], ['b', onPt(m.b)]];
        if (m.t === 'r') ends = [['arc', arcOK(m.c, m.r)]];
        if (m.t === 'a') ends = [['ray0', rayOK(m.c, m.a0)], ['ray1', rayOK(m.c, m.a1)]];
        if (m.t === 'note') ends = [['from', inFill(m.from) || onPt(m.from, 2.5)]];
        ends.filter(e => !e[1]).forEach(e => r.bad.push(`${tag} ${e[0]} floats`));
      });
    });
    pose(st, POSES[0]);
    r.bad = [...new Set(r.bad)];
    return r;
  }
}

function layoutOf(h) {
  {
    const st = h.__state, svg = st.root.querySelector('svg'), r = { n: st.def.name, issues: [] };
    const sR = svg.getBoundingClientRect(), k = sR.width / st.W;
    const toV = b => ({ x: (b.left - sR.left) / k, y: (b.top - sR.top) / k, w: b.width / k, h: b.height / k });
    [...POSES, { k: 1, ek: 1, phase: .9 }, { k: 1, ek: 1, phase: 2.7 }].forEach((ps, pi) => {
      pose(st, ps);
      const real = [...svg.querySelectorAll('.ud-shape path.ud-fill')].filter(e => { const b = e.getBBox(); return b.width > .6 && b.height > .6 && !(b.x === 0 && b.y === 0); }).map(e => toV(e.getBoundingClientRect()));
      const bb = real.reduce((a, b) => ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), x2: Math.max(a.x2, b.x + b.w), y2: Math.max(a.y2, b.y + b.h) }), { x: 1e9, y: 1e9, x2: -1e9, y2: -1e9 });
      if (pi === 0) { r.bbox = [bb.x, bb.y, bb.x2 - bb.x, bb.y2 - bb.y].map(Math.round); r.center = [Math.round((bb.x + bb.x2) / 2 - st.W / 2), Math.round((bb.y + bb.y2) / 2 - st.H / 2)]; }
      const texts = [...svg.querySelectorAll('.ud-dims text')].filter(t => t.textContent.trim()).map(t => ({ t: t.textContent, b: toV(t.getBoundingClientRect()) }));
      const sp = svg.createSVGPoint(), ordered = [...svg.querySelectorAll('.ud-shape > path')];
      texts.forEach(({ t, b }) => {
        if (b.x < 4 || b.x + b.w > st.W - 4 || b.y + b.h > st.H - 4) r.issues.push(`p${pi} out "${t}"`);
        if (b.y < 30) r.issues.push(`p${pi} header "${t}"`);
        const pts = [[b.x + b.w / 2, b.y + b.h / 2], [b.x + 1, b.y + 1], [b.x + b.w - 1, b.y + b.h - 1], [b.x + 1, b.y + b.h - 1], [b.x + b.w - 1, b.y + 1]];
        const on = pts.filter(([x, y]) => { sp.x = x - st.off[0]; sp.y = y - st.off[1]; let w = false; ordered.forEach(e => { if (e.getAttribute('d').length > 20 && e.isPointInFill(sp)) w = e.classList.contains('ud-fill'); }); return w; }).length;
        if (on >= 2) r.issues.push(`p${pi} on solid "${t}"`);
      });
      for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
        const a = texts[i].b, c = texts[j].b;
        if (Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x) > 1 && Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y) > 1) r.issues.push(`p${pi} overlap "${texts[i].t}" × "${texts[j].t}"`);
      }
      if (st.def.kind !== 'hero' && (bb.x < 6 || bb.y < 32 || bb.x2 > st.W - 6 || bb.y2 > st.H - 6)) r.issues.push(`p${pi} shape near the frame`);
    });
    pose(st, POSES[0]);
    r.issues = [...new Set(r.issues)];
    return r;
  }
}


/** Checks one figure in a few poses and puts it back at rest. */
export function audit(handle) {
  const truth = truthOf(handle), layout = layoutOf(handle);
  return { name: truth.n, truth: truth.bad, layout: layout.issues, bbox: layout.bbox, center: layout.center, ok: !truth.bad.length && !layout.issues.length };
}

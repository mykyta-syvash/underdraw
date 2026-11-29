/* Geometry helpers shared by every figure. Paths are plain SVG path strings in a 320 unit cell (960 × 400 for heroes). */

export const D = Math.PI / 180;
export const R2 = n => Math.round(n * 100) / 100;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const back = t => { const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
export const pt = p => `${R2(p[0])},${R2(p[1])}`;
export const P = (o, r, a) => [o[0] + r * Math.cos(a * D), o[1] + r * Math.sin(a * D)];
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
export const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
export const angOf = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0]) / D;
export const circ = (c, r) => `M${R2(c[0] - r)},${R2(c[1])} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
export const rr = (x, y, w, h, r) => { const f = R2; return `M${f(x + r)},${f(y)} H${f(x + w - r)} A${r},${r} 0 0 1 ${f(x + w)},${f(y + r)} V${f(y + h - r)} A${r},${r} 0 0 1 ${f(x + w - r)},${f(y + h)} H${f(x + r)} A${r},${r} 0 0 1 ${f(x)},${f(y + h - r)} V${f(y + r)} A${r},${r} 0 0 1 ${f(x + r)},${f(y)} Z`; };
export const poly = ps => 'M' + ps.map(pt).join(' L') + ' Z';
export const circCW = (c, r) => `M${R2(c[0] - r)},${R2(c[1])} a${r},${r} 0 1 1 ${2 * r},0 a${r},${r} 0 1 1 ${-2 * r},0 Z`;
export function inset(pts, d) {
  const n = pts.length, off = [];
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l; off.push([[a[0] + nx * d, a[1] + ny * d], [b[0] + nx * d, b[1] + ny * d]]); }
  return pts.map((_, i) => {
    const [p1, p2] = off[(i - 1 + n) % n], [p3, p4] = off[i];
    const den = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
    const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / den;
    return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
  });
}
export function capDir(from, u, len, w) {
  const to = add(from, u, Math.max(len, .01)), n = [-u[1], u[0]], h = w / 2;
  return `M${pt(add(from, n, h))} L${pt(add(to, n, h))} A${h},${h} 0 0 0 ${pt(add(to, n, -h))} L${pt(add(from, n, -h))} A${h},${h} 0 0 0 ${pt(add(from, n, h))} Z`;
}
export function arcTo(c, r, p0, p1, sweep = 1) {
  let s = (angOf(c, p1) - angOf(c, p0)) * D;
  if (sweep) { while (s < 0) s += 2 * Math.PI; } else { while (s > 0) s -= 2 * Math.PI; s = -s; }
  return `A${R2(r)},${R2(r)} 0 ${s > Math.PI ? 1 : 0} ${sweep} ${pt(p1)}`;
}
export function inter(a, b) {
  const dx = b.c[0] - a.c[0], dy = b.c[1] - a.c[1], d = Math.hypot(dx, dy);
  const l = (a.r * a.r - b.r * b.r + d * d) / (2 * d), h = Math.sqrt(a.r * a.r - l * l);
  const mx = a.c[0] + dx * l / d, my = a.c[1] + dy * l / d;
  const p1 = [mx + h * dy / d, my - h * dx / d], p2 = [mx - h * dy / d, my + h * dx / d];
  return p1[1] < p2[1] ? p1 : p2;
}
export const rnd = (a, b) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return v - Math.floor(v); };
export const none0 = () => poly([[0, 0], [0, 0], [0, 0]]);
export function clipRR(x, y, w, h, r, y0, y1) {
  const a = Math.max(y, y0), b = Math.min(y + h, y1);
  return b - a < .8 || w < .8 ? none0() : rr(x, a, w, b - a, Math.min(r, (b - a) / 2, w / 2));
}
export function band(pts, w) {
  const h = w / 2, Lp = [], Rp = [];
  for (let i = 0; i < pts.length; i++) {
    const u = unit(pts[Math.max(0, i - 1)], pts[Math.min(pts.length - 1, i + 1)]), n = [-u[1], u[0]];
    Lp.push(add(pts[i], n, h)); Rp.push(add(pts[i], n, -h));
  }
  return poly([...Lp, ...Rp.reverse()]);
}
export const arcPts = (c, r, a0, a1, n = 14) => Array.from({ length: n + 1 }, (_, i) => P(c, r, a0 + (a1 - a0) * i / n));
export const ezs = t => t * t * (3 - 2 * t);
export const oneShot = k => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export function polyPath(pts) { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; } return f => { let d = clamp(f) * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const t = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]; } d -= seg[i]; } return pts[pts.length - 1]; }; }
export function clipBelow(pts, y0) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], ia = a[1] >= y0, ib = b[1] >= y0;
    if (ia) out.push(a);
    if (ia !== ib) { const t = (y0 - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * t, y0]); }
  }
  return out;
}
export function roundPoly(pts, r) {
  // the corner arcs turn with the polygon, so the points may run either way round
  let area = 0;
  for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; }
  const sweep = area < 0 ? 0 : 1;
  const n = pts.length; let d = '';
  for (let i = 0; i < n; i++) {
    const v = pts[i], u1 = unit(v, pts[(i - 1 + n) % n]), u2 = unit(v, pts[(i + 1) % n]);
    const th = Math.acos(clamp(u1[0] * u2[0] + u1[1] * u2[1], -1, 1)), t = r / Math.tan(th / 2);
    d += (i ? ' L' : 'M') + pt(add(v, u1, t)) + ` A${r},${r} 0 0 ${sweep} ${pt(add(v, u2, t))}`;
  }
  return d + ' Z';
}
export const cornerC = (pts, i, r) => { const n = pts.length, v = pts[i], u1 = unit(v, pts[(i - 1 + n) % n]), u2 = unit(v, pts[(i + 1) % n]), th = Math.acos(clamp(u1[0] * u2[0] + u1[1] * u2[1], -1, 1)), b = unit([0, 0], [u1[0] + u2[0], u1[1] + u2[1]]); return add(v, b, r / Math.sin(th / 2)); };
export function jigEdge(p0, p1, type, d = 14) {
  if (!type) return [p0];
  const u = unit(p0, p1), n = [u[1], -u[0]], sg = type > 0 ? 1 : -1, M = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
  const k = type > 0 ? 10 : 11.6, w = type > 0 ? 6 : 7.6, K = add(M, n, sg * d), base = d - Math.sqrt(k * k - w * w);
  const S = add(add(M, u, -w), n, sg * base), E = add(add(M, u, w), n, sg * base);
  const nrm = a => ((a % 360) + 360) % 360, aS = angOf(K, S), pos = nrm(angOf(K, E) - aS), fPos = nrm(angOf(K, add(K, n, sg * k)) - aS);
  return [p0, add(M, u, -w), ...arcPts(K, k, aS, aS + (fPos < pos ? pos : pos - 360), 24), add(M, u, w)];
}
export function gearShape(c, z, r, m, th) {
  const p = 360 / z, R = r + m, Rr = r - 1.25 * m, tH = .18 * p, rH = .29 * p;
  let d = `M${pt(P(c, Rr, th - rH))}`;
  for (let i = 0; i < z; i++) {
    const a = th + i * p;
    d += ` L${pt(P(c, R, a - tH))} A${R2(R)},${R2(R)} 0 0 1 ${pt(P(c, R, a + tH))} L${pt(P(c, Rr, a + rH))} A${R2(Rr)},${R2(Rr)} 0 0 1 ${pt(P(c, Rr, a + p - rH))}`;
  }
  return d + ' Z';
}

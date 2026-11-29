/*
 * The engine. A figure is a pure function of its gesture that returns geometry; the engine
 * draws it in five layers, re-solves its construction and dimensions on every frame, and
 * runs every figure on the page from one requestAnimationFrame loop that sleeps when idle.
 */
import { R2, P, pt, unit, add, clamp } from './geometry.js';
import { trueLabel } from './measure.js';

const NS = 'http://www.w3.org/2000/svg';
const D = Math.PI / 180;
const el = (tag, attrs, parent) => {
  const e = document.createElementNS(NS, tag);
  if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
};

/* Every selector is wrapped in :where(), which keeps its weight at zero: page CSS overrides it as written. */
export const CSS = `
:where(.ud-root){display:block;position:relative;width:100%;background:var(--ud-paper);
--ud-paper:var(--underdraw-paper,#fafaf8);--ud-ink:var(--underdraw-ink,#121214);--ud-line:var(--underdraw-line,#d3d3ce);--ud-line-hot:var(--underdraw-line-hot,#a5a5a0);
--ud-dim:var(--underdraw-dim,#b4b4af);--ud-dim-hot:var(--underdraw-dim-hot,#6c6c67);--ud-text:var(--underdraw-text,#1d1d1f);--ud-soft:var(--underdraw-soft,#8e8e89);
--ud-select:var(--underdraw-select,#0d99ff);--ud-font:var(--underdraw-font,ui-monospace,"SF Mono",Menlo,Consolas,monospace)}
:where(.ud-root[data-ud-theme="dark"]){--ud-paper:var(--underdraw-paper,#0a0a0b);--ud-ink:var(--underdraw-ink,#ececea);--ud-line:var(--underdraw-line,#33333a);--ud-line-hot:var(--underdraw-line-hot,#5e5e66);
--ud-dim:var(--underdraw-dim,#4a4a51);--ud-dim-hot:var(--underdraw-dim-hot,#8d8d95);--ud-text:var(--underdraw-text,#d9d9d6);--ud-soft:var(--underdraw-soft,#6e6e75)}
:where(.ud-root svg){display:block;width:100%;height:auto;touch-action:pan-y;-webkit-user-select:none;user-select:none}
:where(.ud-root.ud-inspect svg){cursor:none}
:where(.ud-fill){fill:var(--ud-ink);transition:fill .3s}
:where(.ud-hole){fill:var(--ud-paper);transition:fill .3s}
:where(.ud-shape){opacity:0;transition:opacity .6s ease .75s}
:where(.ud-on .ud-shape){opacity:1}
:where(.ud-con *){fill:none;stroke:var(--ud-line);stroke-width:.75;vector-effect:non-scaling-stroke;transition:stroke .3s,stroke-dashoffset .9s cubic-bezier(.6,0,.2,1),opacity .5s}
:where(.ud-hot .ud-con *){stroke:var(--ud-line-hot)}
:where(.ud-con.ud-over){opacity:.5}
:where(.ud-con.ud-over *,.ud-hot .ud-con.ud-over *){stroke:var(--ud-paper)}
:where(.ud-con .ud-dash){stroke-dasharray:2 3}
:where(.ud-con .ud-axis){stroke-dasharray:10 3 2 3}
:where(.ud-con .ud-draw){stroke-dasharray:var(--ud-s,1) var(--ud-s,1);stroke-dashoffset:var(--ud-s,1)}
:where(.ud-on .ud-con .ud-draw){stroke-dashoffset:0}
:where(.ud-drawn .ud-con .ud-draw){stroke-dasharray:none}
:where(.ud-con .ud-fade){opacity:0}
:where(.ud-on .ud-con .ud-fade){opacity:1}
:where(.ud-dims){opacity:0;transition:opacity .5s ease 1.1s}
:where(.ud-on .ud-dims){opacity:1}
:where(.ud-dims line,.ud-dims path){stroke:var(--ud-dim);stroke-width:.6;vector-effect:non-scaling-stroke;fill:none;transition:stroke .3s}
:where(.ud-dims .ud-dot){fill:var(--ud-dim);stroke:none}
:where(.ud-hot .ud-dims line,.ud-hot .ud-dims path){stroke:var(--ud-dim-hot)}
:where(.ud-hot .ud-dims .ud-dot){fill:var(--ud-dim-hot)}
:where(.ud-lbl){font-family:var(--ud-font);font-size:7.5px;letter-spacing:.03em;fill:var(--ud-dim-hot)}
:where(.ud-cap){font-family:var(--ud-font);font-size:8.8px;letter-spacing:.04em;fill:var(--ud-soft)}
:where(.ud-cap .ud-title){fill:var(--ud-text)}
:where(.ud-reg){stroke:var(--ud-dim);stroke-width:.75;fill:none;vector-effect:non-scaling-stroke}
:where(.ud-ui){opacity:0;pointer-events:none}
:where(.ud-inspect.ud-hot .ud-ui){opacity:1}
:where(.ud-ui line){stroke:var(--ud-select);stroke-width:.6;vector-effect:non-scaling-stroke}
:where(.ud-ui .ud-ring,.ud-ui .ud-rad){fill:none;stroke:var(--ud-select);stroke-width:1.3;vector-effect:non-scaling-stroke}
:where(.ud-ui .ud-mk){fill:var(--ud-paper);stroke:var(--ud-select);stroke-width:1.2;vector-effect:non-scaling-stroke}
:where(.ud-ui .ud-tagbg){fill:var(--ud-select)}
:where(.ud-ui .ud-tag){font-family:var(--ud-font);font-size:7.5px;letter-spacing:.03em;fill:#fff}
:where(.ud-still) *{transition:none!important}
@media (prefers-reduced-motion:reduce){:where(.ud-root) *{transition:none!important}}
`;

const styled = new WeakSet();
function injectStyles(node) {
  const root = node.getRootNode ? node.getRootNode() : document;
  const scope = typeof ShadowRoot !== 'undefined' && root instanceof ShadowRoot ? root : document;
  if (styled.has(scope)) return;
  styled.add(scope);
  if (scope === document && document.querySelector('style[data-underdraw]')) return;
  const s = document.createElement('style');
  s.setAttribute('data-underdraw', '');
  s.textContent = CSS;
  (scope === document ? document.head : scope).prepend(s);
}

/* ---------------------------------------------------------------- */
/* Drawing: elements are created once and updated in place.          */
/* ---------------------------------------------------------------- */
function put(g, key, tag, attrs, text) {
  const m = g._m || (g._m = new Map());
  let e = m.get(key);
  if (!e) { e = el(tag, null, g); m.set(key, e); }
  for (const k in attrs) if (e.getAttribute(k) !== String(attrs[k])) e.setAttribute(k, attrs[k]);
  if (text !== undefined && e.textContent !== text) e.textContent = text;
  return e;
}

function construction(g, f) {
  f.circles.forEach((c, i) => put(g, 'c' + i, 'circle', { cx: R2(c.c[0]), cy: R2(c.c[1]), r: R2(Math.max(0, c.r)), ...(c.s ? { class: `ud-${c.s} ud-fade` } : { class: 'ud-draw', pathLength: 1 }) }));
  f.circles.forEach((c, i) => { if (c.r > 12) put(g, 'm' + i, 'path', { d: `M${R2(c.c[0] - 4)},${R2(c.c[1])} h8 M${R2(c.c[0])},${R2(c.c[1] - 4)} v8`, class: 'ud-fade' }); });
  f.lines.forEach((l, i) => put(g, 'l' + i, 'line', { x1: R2(l.a[0]), y1: R2(l.a[1]), x2: R2(l.b[0]), y2: R2(l.b[1]), ...(l.s ? { class: `ud-${l.s} ud-fade` } : { class: 'ud-draw', pathLength: 1 }) }));
  (f.extra || []).forEach((x, i) => put(g, 'x' + i, 'path', typeof x === 'string' ? { d: x, class: 'ud-fade' } : { d: x.d, class: `ud-${x.s} ud-fade` }));
}

function dims(g, f) {
  f.dims.forEach((m0, i) => {
    const m = { ...m0, label: trueLabel(m0) };
    const k = 'd' + i, tick = (j, x, y) => put(g, k + 't' + j, 'path', { d: `M${R2(x - 3)},${R2(y + 3)} L${R2(x + 3)},${R2(y - 3)}` });
    const text = (x, y, t, extra = {}) => put(g, k + 's', 'text', { x: R2(x), y: R2(y), 'text-anchor': 'middle', class: 'ud-lbl', ...extra }, t);
    if (m.t === 'h') { put(g, k, 'line', { x1: R2(m.x1), y1: m.y, x2: R2(m.x2), y2: m.y }); tick(1, m.x1, m.y); tick(2, m.x2, m.y); text((m.x1 + m.x2) / 2, m.y - 4, m.label); }
    if (m.t === 'v') { put(g, k, 'line', { x1: m.x, y1: R2(m.y1), x2: m.x, y2: R2(m.y2) }); tick(1, m.x, m.y1); tick(2, m.x, m.y2); const cy = R2((m.y1 + m.y2) / 2); text(m.x - 4, cy, m.label, { transform: `rotate(-90 ${m.x - 4} ${cy})` }); }
    if (m.t === 'txt') put(g, k + 's', 'text', { x: R2(m.x), y: R2(m.y), 'text-anchor': 'middle', class: 'ud-lbl' }, m.label);
    if (m.t === 'al') {
      const u = unit(m.a, m.b), n = [-u[1], u[0]], o = m.o || 16, sg = Math.sign(o), a2 = add(m.a, n, o), b2 = add(m.b, n, o);
      put(g, k, 'line', { x1: R2(a2[0]), y1: R2(a2[1]), x2: R2(b2[0]), y2: R2(b2[1]) });
      put(g, k + 'e1', 'line', { x1: R2(m.a[0] + n[0] * 3 * sg), y1: R2(m.a[1] + n[1] * 3 * sg), x2: R2(a2[0] + n[0] * 4 * sg), y2: R2(a2[1] + n[1] * 4 * sg) });
      put(g, k + 'e2', 'line', { x1: R2(m.b[0] + n[0] * 3 * sg), y1: R2(m.b[1] + n[1] * 3 * sg), x2: R2(b2[0] + n[0] * 4 * sg), y2: R2(b2[1] + n[1] * 4 * sg) });
      tick(1, a2[0], a2[1]); tick(2, b2[0], b2[1]);
      let ang = Math.atan2(u[1], u[0]) / D; if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
      const mid = add([(a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2], n, 4 * sg * (o < 0 ? 1 : -.2));
      text(mid[0], mid[1], m.label, { transform: `rotate(${R2(ang)} ${R2(mid[0])} ${R2(mid[1])})` });
    }
    if (m.t === 'r') {
      const e = P(m.c, m.r, m.a), l = P(m.c, m.inside ? m.r - 12 : m.r + 12, m.a);
      put(g, k, 'line', { x1: R2(m.c[0]), y1: R2(m.c[1]), x2: R2(e[0]), y2: R2(e[1]) });
      put(g, k + 'o', 'circle', { cx: R2(e[0]), cy: R2(e[1]), r: 1.3, class: 'ud-dot' });
      text(l[0], l[1] + 2.5, m.label);
    }
    if (m.t === 'a') {
      const a = P(m.c, m.r, m.a0), b = P(m.c, m.r, m.a1), l = P(m.c, m.lr, (m.a0 + m.a1) / 2);
      put(g, k, 'path', { d: `M${pt(a)} A${m.r},${m.r} 0 ${m.a1 - m.a0 > 180 ? 1 : 0} 1 ${pt(b)}` });
      text(l[0], l[1] + 2.5, m.label);
    }
    if (m.t === 'note') {
      put(g, k + 'o', 'circle', { cx: R2(m.from[0]), cy: R2(m.from[1]), r: 1.3, class: 'ud-dot' });
      put(g, k, 'path', { d: `M${pt(m.from)} L${pt(m.to)} h${m.left ? -10 : 10}` });
      put(g, k + 's', 'text', { x: R2(m.to[0] + (m.left ? -12 : 12)), y: R2(m.to[1] + 2.5), class: 'ud-lbl', 'text-anchor': m.left ? 'end' : 'start' }, m.label);
    }
  });
}

/* The inspector: a crosshair that snaps to named points and to construction circles. */
function inspector(svg, st) {
  const { W, H, off } = st;
  const ui = el('g', { class: 'ud-ui', transform: `translate(${off[0]},${off[1]})` }, svg);
  const hx = el('line', { x1: -60 - off[0], x2: W + 60 }, ui), vx = el('line', { y1: -60 - off[1], y2: H + 60 }, ui);
  const ring = el('circle', { class: 'ud-ring', opacity: 0 }, ui), rad = el('line', { class: 'ud-rad', opacity: 0 }, ui);
  const mk = el('rect', { width: 6, height: 6, class: 'ud-mk', opacity: 0 }, ui);
  const bg = el('rect', { height: 13, class: 'ud-tagbg', rx: 1 }, ui), tag = el('text', { class: 'ud-tag' }, ui);
  const fmt = p => `${Math.round(p[0])}, ${Math.round(p[1])}`;
  return () => {
    const q = st.pointer;
    if (!q || !st.o.inspect) return;
    const f = st.cur;
    let x = q.x, y = q.y, label = fmt([x, y]);
    const snap = f.points.find(s => Math.hypot(s.p[0] - x, s.p[1] - y) < 9);
    const hit = !snap && f.circles.find(c => c.r > 0 && Math.abs(Math.hypot(x - c.c[0], y - c.c[1]) - c.r) < 4.5);
    if (snap) { x = snap.p[0]; y = snap.p[1]; label = `${snap.n} · ${fmt(snap.p)}`; }
    if (hit) {
      const a = Math.atan2(y - hit.c[1], x - hit.c[0]);
      x = hit.c[0] + hit.r * Math.cos(a); y = hit.c[1] + hit.r * Math.sin(a);
      ring.setAttribute('cx', R2(hit.c[0])); ring.setAttribute('cy', R2(hit.c[1])); ring.setAttribute('r', R2(hit.r));
      rad.setAttribute('x1', R2(hit.c[0])); rad.setAttribute('y1', R2(hit.c[1])); rad.setAttribute('x2', R2(x)); rad.setAttribute('y2', R2(y));
      label = hit.n.includes('R' + Math.round(hit.r)) ? hit.n : `${hit.n} · R${Math.round(hit.r)}`;
    }
    ring.setAttribute('opacity', hit ? 1 : 0); rad.setAttribute('opacity', hit ? 1 : 0);
    mk.setAttribute('opacity', snap ? 1 : 0); mk.setAttribute('x', R2(x - 3)); mk.setAttribute('y', R2(y - 3));
    hx.setAttribute('y1', R2(y)); hx.setAttribute('y2', R2(y)); vx.setAttribute('x1', R2(x)); vx.setAttribute('x2', R2(x));
    tag.textContent = label;
    const w = tag.getComputedTextLength() + 9, tx = x + off[0] > W - w - 14 ? x - w - 7 : x + 7, ty = y + off[1] > H - 26 ? y - 20 : y + 7;
    bg.setAttribute('x', R2(tx)); bg.setAttribute('y', R2(ty)); bg.setAttribute('width', R2(w));
    tag.setAttribute('x', R2(tx + 4.5)); tag.setAttribute('y', R2(ty + 9.2));
  };
}

/* ---------------------------------------------------------------- */
/* One loop for every figure on the page.                             */
/* ---------------------------------------------------------------- */
const live = new Set();
let raf = 0, last = 0;
let reduceMotion = false;
const ease = k => k * k * (3 - 2 * k);

function step(st, dt) {
  const hero = st.def.kind === 'hero';
  const playing = st.o.play && st.visible && (!reduceMotion || st.pointer);
  const scrubbing = st.o.scrub && !hero && st.pointer;
  // play: a gesture that cycles keeps acting; a single move (scrub 'k') goes out and back, with a beat at each end
  if (st.o.play && !hero && !scrubbing) st.target = !playing ? 0 : st.def.scrub === 'k' ? ((st.time % 3.6) < 1.8 ? 1 : 0) : 1;
  const steered = hero && st.pointer;
  if (!playing && !scrubbing && !steered && st.k === 0 && st.target === 0) return false;
  let ek, busy = false;
  if (scrubbing) {
    const sp = st.def.scrub ?? 2, u = st.scrubU ?? 0, a = Math.min(1, dt * 14);
    const kT = sp === 'k' ? u : 1, pT = sp === 'k' ? st.phase : u * sp;
    st.k += (kT - st.k) * a; st.phase += (pT - st.phase) * a; st.target = st.k;
    ek = ease(st.k);
    if (Math.abs(kT - st.k) > .001 || Math.abs(pT - st.phase) > .001) busy = true;
  } else {
    if (st.k < st.target) st.k = Math.min(st.target, st.k + dt / .5); else if (st.k > st.target) st.k = Math.max(st.target, st.k - dt / .5);
    ek = ease(st.k);
    st.phase += dt * ek;
  }
  st.time += dt;
  st.draw(st.make({ k: st.k, ek, phase: st.phase, t: st.time, dt, mem: st.mem, px: st.pointer ? st.pointer.x : undefined, py: st.pointer ? st.pointer.y : undefined, hover: !!st.pointer }));
  st.inspect();
  return busy || playing || steered || st.k > 0 || st.target > 0;
}

function loop(now) {
  const dt = last ? Math.min(.05, (now - last) / 1000) : .016;
  last = now;
  let busy = false;
  for (const st of live) if (step(st, dt)) busy = true;
  if (busy) raf = requestAnimationFrame(loop); else { raf = 0; last = 0; }
}
const kick = () => { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };

/* Theme: "auto" follows an ancestor with class dark/light or data-theme, then the page's color-scheme. */
function resolveTheme(root, pref) {
  if (pref === 'light' || pref === 'dark') return pref;
  const a = root.parentElement && root.parentElement.closest('.dark,.light,[data-theme]');
  if (a) {
    if (a.classList.contains('dark')) return 'dark';
    if (a.classList.contains('light')) return 'light';
    const t = a.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
  }
  const cs = getComputedStyle(document.documentElement).colorScheme || '';
  if (cs.trim() === 'dark') return 'dark';
  if (cs.trim() === 'light') return 'light';
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
const applyTheme = st => st.root.setAttribute('data-ud-theme', resolveTheme(st.root, st.o.theme));

let watching = false, io = null, intros = 0, introReset = 0;
function watch() {
  if (watching) return;
  watching = true;
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  reduceMotion = rm.matches;
  rm.addEventListener('change', e => { reduceMotion = e.matches; });
  const again = () => live.forEach(st => { if (st.o.theme === 'auto') applyTheme(st); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', again);
  const mo = new MutationObserver(again);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
  if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
  io = new IntersectionObserver(entries => entries.forEach(e => {
    const st = e.target._ud;
    if (!st) return;
    st.visible = e.isIntersecting;
    if (st.visible && !st.introduced && e.intersectionRatio >= .2) intro(st);
    if (st.visible) kick();
  }), { threshold: [0, .2] });
}

/* The draw-in is a dash against pathLength="1". On a non-scaling stroke Chrome measures that dash
   in screen pixels, so a figure drawn larger than its viewBox would show only 1/scale of each line.
   The dash is set to the scale for the draw-in, and dropped once the lines are in. */
function reveal(st, delay = 0, instant = false) {
  const r = st.root;
  const show = () => { r.style.setProperty('--ud-s', String(Math.max(1, r.getBoundingClientRect().width / st.W))); r.classList.add('ud-on'); };
  if (delay) st.timers.push(setTimeout(show, delay)); else show();
  clearTimeout(st.drawn);
  if (instant) r.classList.add('ud-drawn'); else st.drawn = setTimeout(() => r.classList.add('ud-drawn'), delay + 1000);
}

function intro(st) {
  st.introduced = true;
  if (!st.o.intro || reduceMotion) { reveal(st, 0, true); return; }
  clearTimeout(introReset);
  introReset = setTimeout(() => { intros = 0; }, 400);
  const d = 60 + 140 * (intros++ % 3);
  reveal(st, d);
  if (st.def.kind !== 'hero' && !st.o.play && !st.o.scrub && st.o.demo) {
    st.timers.push(setTimeout(() => st.go(1), d + 1700));
    st.timers.push(setTimeout(() => { if (!st.pointer) st.go(0); }, d + 3300));
  }
}

/* ---------------------------------------------------------------- */
/* mount: draw a figure definition into an element.                   */
/* ---------------------------------------------------------------- */
export const DEFAULTS = Object.freeze({ play: false, scrub: false, theme: 'auto', caption: true, inspect: true, intro: true, demo: true, label: undefined, title: undefined, onRead: undefined });

export function mount(host, def, options = {}) {
  if (typeof document === 'undefined' || !host || !host.appendChild) throw new TypeError('underdraw: mount() runs in the browser and needs an element to draw into.');
  if (!def || typeof def.make !== 'function') throw new TypeError('underdraw: mount() needs a figure definition with a make(state) function.');
  watch();
  injectStyles(host);
  const o = { ...DEFAULTS };
  for (const k in options) if (options[k] !== undefined) o[k] = options[k];
  const W = def.width || 320, H = def.height || 320, off = def.offset || [0, 0];
  const st = { def, make: def.make, o, W, H, off, k: 0, target: 0, phase: 0, time: 0, mem: {}, timers: [], pointer: null, visible: false, introduced: false, read: null };
  const f0 = def.make({ k: 0, ek: 0, phase: 0, t: 0, dt: 0, mem: st.mem });

  const root = document.createElement('div');
  root.className = 'ud-root';
  st.root = root;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img' }, root);
  const id = 'ud' + Math.random().toString(36).slice(2, 9), defs = el('defs', null, svg);
  // Masks resolve in the construction group's own (offset) space, so their content is not offset again.
  const box = { maskUnits: 'userSpaceOnUse', x: -W, y: -H, width: 3 * W, height: 3 * H };
  const mOut = el('mask', { id: id + 'o', ...box }, defs);
  el('rect', { x: -W, y: -H, width: 3 * W, height: 3 * H, fill: '#fff' }, mOut);
  const mIn = el('mask', { id: id + 'i', ...box }, defs);
  el('rect', { x: -W, y: -H, width: 3 * W, height: 3 * H, fill: '#000' }, mIn);
  const tf = `translate(${off[0]},${off[1]})`;
  const mo = el('g', null, mOut), mi = el('g', null, mIn);
  const cap = el('g', { class: 'ud-cap' }, svg);
  const capT = el('text', { x: 12.8, y: 20, class: 'ud-title' }, cap), capR = el('text', { x: W - 12.8, y: 20, 'text-anchor': 'end' }, cap);
  [[12, H - 12, 1], [W - 12, H - 12, -1]].forEach(([x, y, sx]) => el('path', { d: `M${x},${y - 7} V${y} H${x + 7 * sx}`, class: 'ud-reg' }, svg));
  const shape = el('g', { class: 'ud-shape', transform: tf }, svg);
  const cp = el('clipPath', { id: id + 'c' }, defs); el('rect', { x: 6, y: 34, width: W - 12, height: H - 40 }, cp);
  const conU = el('g', { 'clip-path': `url(#${id}c)` }, svg), conO = el('g', { 'clip-path': `url(#${id}c)` }, svg);
  const cU = el('g', { class: 'ud-con', mask: `url(#${id}o)`, transform: tf }, conU), cO = el('g', { class: 'ud-con ud-over', mask: `url(#${id}i)`, transform: tf }, conO);
  const dg = el('g', { class: 'ud-dims', transform: tf }, svg);

  st.draw = f => {
    st.cur = f;
    const layer = (list, key, cls, out, inn) => (list || []).forEach((d, j) => { put(mo, key + j, 'path', { d, fill: out }); put(mi, key + j, 'path', { d, fill: inn }); put(shape, key + j, 'path', { d, class: cls }); });
    layer(f.fills, 'f', 'ud-fill', '#000', '#fff');
    layer(f.holes, 'h', 'ud-hole', '#fff', '#000');
    layer(f.inner, 'n', 'ud-fill', '#000', '#fff');
    layer(f.inholes, 'q', 'ud-hole', '#fff', '#000');
    layer(f.top, 't', 'ud-fill', '#000', '#fff');
    construction(cU, f); construction(cO, f); dims(dg, f);
    if (f.size !== st.read) {
      st.read = f.size;
      capR.textContent = String(f.size).toUpperCase();
      if (typeof st.o.onRead === 'function') st.o.onRead(f.size);
    }
  };
  const describe = () => {
    capT.textContent = String(st.o.title ?? def.name).toUpperCase();
    svg.setAttribute('aria-label', st.o.label ?? def.label ?? def.name);
    cap.style.display = st.o.caption ? '' : 'none';
    root.classList.toggle('ud-inspect', !!st.o.inspect);
  };
  describe();
  st.draw(f0);
  st.inspect = inspector(svg, st);
  st.go = v => { st.target = v; kick(); };

  const toSvg = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  const clearTimers = () => { st.timers.forEach(clearTimeout); st.timers = []; };
  const onEnter = () => {
    root.classList.add('ud-hot');
    clearTimers();
    if (!st.introduced) intro(st);
    if (!root.classList.contains('ud-on')) reveal(st, 0);
    if (!reduceMotion && !st.o.play && !st.o.scrub && def.kind !== 'hero') st.go(1);
  };
  const onMove = e => {
    const p = toSvg(e);
    st.pointer = { x: p.x - off[0], y: p.y - off[1] };
    st.scrubU = clamp((p.x - W * .12) / (W * .76));
    st.inspect();
    kick();
  };
  const onLeave = () => {
    root.classList.remove('ud-hot');
    st.pointer = null; st.scrubU = 0;
    if (!st.o.play) st.go(0);
    kick();
  };
  svg.addEventListener('pointerenter', onEnter);
  svg.addEventListener('pointermove', onMove);
  svg.addEventListener('pointerleave', onLeave);

  host.appendChild(root);
  applyTheme(st);
  if (!st.o.intro) { root.classList.add('ud-on', 'ud-drawn', 'ud-still'); requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('ud-still'))); }
  svg._ud = st;
  live.add(st);
  io.observe(svg);

  const handle = {
    /** Applies new options. Passing undefined restores a default. */
    update(next = {}) {
      for (const k in next) o[k] = next[k] === undefined ? DEFAULTS[k] : next[k];
      describe();
      applyTheme(st);
      if (!o.play && !st.pointer) st.go(0);
      kick();
      return handle;
    },
    /** Remove everything the figure added. */
    destroy() {
      clearTimers();
      clearTimeout(st.drawn);
      live.delete(st);
      io.unobserve(svg);
      svg.removeEventListener('pointerenter', onEnter);
      svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerleave', onLeave);
      root.remove();
    },
    get element() { return root; },
    get readout() { return st.read; },
  };
  Object.defineProperty(handle, '__state', { value: st });
  return handle;
}

/* Underdraw · the site. Every figure on this page is the real package. */
import { mount, figures, lock, gauge, calendar, database } from '../src/index.js';
import { circ, rr } from '../src/geometry.js';
import wordmark from './wordmark.js';

const GITHUB = 'https://github.com/mykyta-syvash/underdraw';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pascal = id => id.charAt(0).toUpperCase() + id.slice(1);
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
$$('[data-gh]').forEach(a => { a.href = GITHUB; });
// ?still: no transitions, everything shown at once (for screenshots and print)
const STILL = new URLSearchParams(location.search).has('still');
if (STILL) { const st = document.createElement('style'); st.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}html{scroll-behavior:auto!important}.step{min-height:440px!important}.anatomy .stage{height:700px!important}'; document.head.appendChild(st); }

/* Theme: the whole sheet changes ink; figures follow on their own (theme "auto"). */
const html = document.documentElement;
let inverse = null;
function setTheme(t) {
  html.dataset.theme = t;
  store.set('underdraw-theme', t);
  $$('[data-theme-btn]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeBtn === t)));
  const meta = $('meta[name="theme-color"]'); if (meta) meta.content = t === 'dark' ? '#0a0a0b' : '#fafaf8';
  if (inverse) inverse.update({ theme: t === 'dark' ? 'light' : 'dark' });
}
$$('[data-theme-btn]').forEach(b => b.addEventListener('click', () => setTheme(b.dataset.themeBtn)));
setTheme(html.dataset.theme === 'light' ? 'light' : 'dark');

/* Copy */
async function copy(text, el, done = 'Copied') {
  try { await navigator.clipboard.writeText(text); } catch { /* clipboard blocked: still show the text */ }
  const k = el.querySelector('.k') || el, was = k.textContent;
  k.textContent = done; el.classList.add('done');
  setTimeout(() => { k.textContent = was; el.classList.remove('done'); }, 1400);
}
$$('[data-copy]').forEach(b => b.addEventListener('click', () => copy(b.dataset.copy, b)));

/* Hero: the wordmark is a custom figure on the public API. */
const wm = mount($('#wordmark'), wordmark, { title: 'Fig. 00 · Logotype' });
// The logotype draws in at a hairline and settles at its regular weight, once; after that only the pointer moves it.
{
  const st = wm.__state, from = 6, to = 17;
  const paint = t => { st.mem.t = t; st.draw(st.make({ k: 0, ek: 0, phase: 0, t: 0, dt: 0, mem: st.mem })); };
  paint(from);
  const grow = () => {
    let t0 = 0;
    const tick = now => {
      t0 = t0 || now;
      const u = Math.min(1, (now - t0) / 1800), e = u * u * (3 - 2 * u);
      if (!st.pointer) paint(from + (to - from) * e);
      if (u < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (STILL || matchMedia('(prefers-reduced-motion: reduce)').matches) paint(to);
  else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); setTimeout(grow, 700); } }, { threshold: .4 }).observe(wm.element);
}

/* 01 · How it's drawn: one figure taken apart by scroll. */
const stage = $('.anatomy .stage');
const anat = lock($('#anatomy'), { intro: false, title: 'Fig. 01 · Lock' });
const ast = anat.__state;
anat.element.classList.remove('ud-on');
let ghost = 0, gi = 0;
function ghostInspector(on) {
  clearInterval(ghost);
  if (!on) { if (!ast.hovered) { ast.pointer = null; anat.element.classList.remove('ud-hot'); } return; }
  const hop = () => {
    if (ast.hovered) return;
    const f = ast.cur, T = [...f.circles.filter(c => c.r > 12).map(c => [c.c[0] + c.r * Math.cos(-.75), c.c[1] + c.r * Math.sin(-.75)]), ...f.points.map(p => p.p)];
    const p = T[gi++ % T.length];
    ast.pointer = { x: p[0], y: p[1] };
    anat.element.classList.add('ud-hot');
    ast.inspect();
  };
  hop(); ghost = setInterval(hop, 1500);
}
anat.element.addEventListener('pointerenter', () => { ast.hovered = true; });
anat.element.addEventListener('pointerleave', () => { ast.hovered = false; if (stage.dataset.step === '3') ghostInspector(true); });
function setStep(n) {
  if (stage.dataset.step === String(n)) return;
  stage.dataset.step = String(n);
  $$('.step').forEach(s => s.classList.toggle('on', s.dataset.step === String(n)));
  anat.element.classList.add('ud-on');
  ghostInspector(n === 3);
  anat.update({ play: n === 4 });
}
const stepIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setStep(Number(e.target.dataset.step)); }), { rootMargin: '-45% 0px -45% 0px' });
$$('.step').forEach(s => stepIO.observe(s));
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { anat.element.classList.add('ud-on'); $('.step[data-step="1"]').classList.add('on'); o.disconnect(); } }), { threshold: .3 }).observe(stage);

/* 02 · Built in */
gauge($('#f-gauge'), { play: true, title: 'Fig. 02 · Gauge' });
calendar($('#f-calendar'), { scrub: true, title: 'Fig. 03 · Calendar' });
inverse = database($('#f-database'), { play: true, title: 'Fig. 04 · Database', theme: html.dataset.theme === 'dark' ? 'light' : 'dark' });

/* 03 · Figures */
const icons = figures.filter(f => f.kind === 'icon');
const featured = ['lock', 'gear', 'funnel', 'gauge', 'bolt', 'cursor', 'calendar', 'donut', 'rocket', 'laptop', 'hourglass', 'compass'].map(id => icons.find(f => f.id === id));
const groups = [['Featured', featured], ['All', icons], ['Features', icons.slice(0, 18)], ['SaaS', icons.slice(18, 36)], ['Devtools', icons.slice(36, 42)], ['Empty states', icons.slice(42)]];
const grid = $('#grid'), cells = new Map(), handles = [];
icons.forEach((def, i) => {
  const cell = document.createElement('div');
  cell.className = 'cell';
  grid.appendChild(cell);
  handles.push(mount(cell, def, { title: `${String(i + 1).padStart(2, '0')} ${def.name}`, demo: false }));
  const b = document.createElement('button');
  b.className = 'copy';
  b.textContent = `<${pascal(def.id)} />`;
  b.setAttribute('aria-label', `Copy the ${def.name} component`);
  b.addEventListener('click', () => copy(`import { ${pascal(def.id)} } from 'underdraw/react'\n\n<${pascal(def.id)} />`, b));
  cell.appendChild(b);
  cells.set(def, cell);
});
// The grid ends on a tile that points to the engine: whatever the set lacks, you can draw.
const more = document.createElement('div');
more.className = 'more';
more.innerHTML = '<h3>Need a figure that isn\'t here?</h3><p>Draw it on the same engine, or describe it to the skill and let an agent draw it to the same rules.</p><a class="btn ghost sm" href="#engine">See the engine</a>';
grid.appendChild(more);
const filters = $('#filters');
groups.forEach(([name, list], gi) => {
  const b = document.createElement('button');
  b.innerHTML = `${name}<sup>${list.length}</sup>`;
  b.setAttribute('aria-pressed', String(gi === 0));
  const pick = () => {
    $$('button', filters).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const keep = new Set(list);
    cells.forEach((cell, def) => { cell.hidden = !keep.has(def); });
    // featured figures come in their own order; the tile fills whatever the last row leaves empty
    list.forEach(def => grid.insertBefore(cells.get(def), more));
    const empty = (3 - (list.length % 3)) % 3;
    more.hidden = empty === 0;
    more.style.gridColumn = `span ${empty || 1}`;
    $('#showall').hidden = name !== 'Featured';
  };
  b.addEventListener('click', pick);
  if (gi === 0) setTimeout(pick);
  filters.appendChild(b);
});
$('#showall').addEventListener('click', () => $$('button', filters)[1].click());
$$('[data-mode]').forEach(b => b.addEventListener('click', () => {
  const scrub = b.dataset.mode === 'scrub';
  $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  handles.forEach(h => h.update({ scrub }));
}));

/* 04 · Heroes */
const heroes = figures.filter(f => f.kind === 'hero');
const htabs = $('#htabs'), hstage = $('#hstage'), hdesc = $('#hdesc');
const hh = heroes.map((def, i) => {
  const tab = document.createElement('button');
  tab.setAttribute('role', 'tab');
  tab.id = 'ht-' + def.id;
  tab.innerHTML = `<span class="n">H${i + 1}</span><span class="t">${def.name}</span>`;
  htabs.appendChild(tab);
  const panel = document.createElement('div');
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  hstage.appendChild(panel);
  const handle = mount(panel, def, { title: `H${i + 1} ${def.name}` });
  tab.addEventListener('click', () => show(i));
  return { def, tab, panel, handle };
});
function show(i) {
  hh.forEach((h, j) => {
    const on = i === j;
    h.tab.setAttribute('aria-selected', String(on));
    h.tab.tabIndex = on ? 0 : -1;
    h.panel.hidden = !on;
    h.handle.update({ play: on });
  });
  hdesc.textContent = `${hh[i].def.label} ${hh[i].def.gesture}`;
}
htabs.addEventListener('keydown', e => {
  const i = hh.findIndex(h => h.tab.getAttribute('aria-selected') === 'true');
  const j = e.key === 'ArrowRight' ? (i + 1) % hh.length : e.key === 'ArrowLeft' ? (i + hh.length - 1) % hh.length : -1;
  if (j >= 0) { e.preventDefault(); show(j); hh[j].tab.focus(); }
});
show(0);

/* 06 · Engine: the switch on the page is exactly the code beside it. */
const toggle = {
  id: 'switch', name: 'Switch', kind: 'icon', width: 320, height: 320,
  make: ({ ek }) => {
    const x = 112 + 96 * ek;
    return {
      name: 'Switch', size: ek > .5 ? 'on' : 'off',
      fills: [rr(80, 128, 160, 64, 32)],
      holes: [circ([x, 160], 24)],
      circles: [{ c: [112, 160], r: 32, n: 'End', s: 'dash' }, { c: [208, 160], r: 32, n: 'End', s: 'dash' }],
      lines: [{ a: [64, 160], b: [256, 160], s: 'axis' }],
      dims: [{ t: 'h', x1: 112, x2: x, y: 226, label: ek > .1 ? '96' : '' }, { t: 'h', x1: 80, x2: 240, y: 104, label: '160' }],
      points: [{ p: [x, 160], n: 'Knob' }],
    };
  },
};
// hover flips it; on first sight it flips once by itself
mount($('#f-switch'), toggle, { title: 'switch.js' });

/* 05 · Install */
$$('[data-code]').forEach(b => b.addEventListener('click', () => {
  $$('[data-code]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  ['react', 'dom', 'cdn'].forEach(k => { $('#code-' + k).hidden = k !== b.dataset.code; });
}));

/* The page measures itself: each section's real height, in the margin. */
$$('[data-dim]').forEach(sec => {
  const d = document.createElement('div'), label = document.createElement('span');
  d.className = 'zdim';
  d.setAttribute('aria-hidden', 'true');
  d.appendChild(label);
  sec.appendChild(d);
  new ResizeObserver(() => { label.textContent = String(Math.round(sec.getBoundingClientRect().height)); }).observe(sec);
});

/* Reveal once */
const rise = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rise.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.rise').forEach(el => (STILL ? el.classList.add('in') : rise.observe(el)));

// ?still&at=<section>&step=<n>: frame one section for a screenshot
if (STILL) {
  const q = new URLSearchParams(location.search);
  setTimeout(() => {
    const at = q.get('at'), step = Number(q.get('step'));
    if (at) { const el = document.getElementById(at); if (el) window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 56); }
    if (step) { setStep(step); anat.element.classList.add('ud-on'); }
  }, 200);
}

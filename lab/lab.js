/*
 * The lab: every figure on the real API, plus the checks the figures must pass.
 *   #still        every figure at rest, no transitions
 *   #pose<phase>  every figure acting, frozen at that phase
 *   #check        every figure through audit(): dimensions on real geometry, numbers measured,
 *                 labels on the sheet, off the solid and apart (JSON in <pre id="audit">)
 */
import { figures, mount, audit } from '../src/index.js';

const grid = document.getElementById('grid');
const hash = location.hash;
const still = hash === '#still' || hash.startsWith('#pose') || hash === '#check';
const handles = [];
const group = t => { const g = document.createElement('div'); g.className = 'group'; g.textContent = t; grid.appendChild(g); };
const heroes = figures.filter(f => f.kind === 'hero'), icons = figures.filter(f => f.kind === 'icon');
const sections = [['Hero', heroes], ['Features', icons.slice(0, 18)], ['SaaS', icons.slice(18, 36)], ['Devtools and infrastructure', icons.slice(36, 42)], ['Empty states', icons.slice(42)]];
let n = 0;
sections.forEach(([title, list]) => {
  group(`${title} · ${list.length}`);
  list.forEach(def => {
    const cell = document.createElement('section');
    cell.className = 'cell' + (def.kind === 'hero' ? ' wide' : '');
    grid.appendChild(cell);
    const i = def.kind === 'hero' ? 'H' + (heroes.indexOf(def) + 1) : String(++n).padStart(2, '0');
    handles.push(mount(cell, def, { title: `${i} ${def.name}`, play: def.kind === 'hero', intro: !still }));
  });
});

const setTheme = t => {
  document.documentElement.dataset.theme = t;
  document.querySelectorAll('#themeSw button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.t === t)));
};
document.querySelectorAll('#themeSw button').forEach(b => b.addEventListener('click', () => setTheme(b.dataset.t)));
document.querySelectorAll('#modeSw button').forEach(b => b.addEventListener('click', () => {
  const scrub = b.dataset.m === 'scrub';
  handles.forEach(h => h.update({ scrub }));
  document.querySelectorAll('#modeSw button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
}));

const pose = (st, p) => { st.mem = {}; const f = st.make({ ...p, t: p.phase * 6, dt: 0, mem: st.mem }); st.draw(f); return f; };
if (hash.startsWith('#pose')) {
  const ph = parseFloat(hash.slice(5)) || .3;
  handles.forEach(h => { const st = h.__state; st.mem = {}; st.draw(st.make({ k: 1, ek: 1, phase: ph, t: ph * 6, dt: 0, mem: st.mem })); });
}

const report = res => { const pre = document.createElement('pre'); pre.id = 'audit'; pre.textContent = JSON.stringify(res); document.body.appendChild(pre); };
// one pass over every figure; #check reports both checks
const check = () => handles.map(h => audit(h));
if (hash === '#check') setTimeout(() => report(check()), 60);
window.underdrawLab = { handles, check };

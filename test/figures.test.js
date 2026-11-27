import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { measure } from '../src/measure.js';

const dir = new URL('../src/figures/', import.meta.url);
const files = readdirSync(dir).filter(f => f.endsWith('.js'));
const poses = [
  { k: 0, ek: 0, phase: 0 }, { k: .5, ek: .5, phase: .12 }, { k: 1, ek: 1, phase: .3 },
  { k: 1, ek: 1, phase: .9 }, { k: 1, ek: 1, phase: 1.6 }, { k: 1, ek: 1, phase: 2.7 }, { k: 1, ek: 1, phase: 7.3 },
];
const finite = v => typeof v === 'number' && Number.isFinite(v);
const bad = s => /NaN|undefined|Infinity/.test(s);

test('there are 56 figures, 6 of them heroes', async () => {
  assert.equal(files.length, 56);
  const defs = await Promise.all(files.map(f => import(new URL(f, dir)).then(m => m.default)));
  assert.equal(defs.filter(d => d.kind === 'hero').length, 6);
  assert.equal(new Set(defs.map(d => d.id)).size, 56);
});

for (const file of files) {
  test(file.replace('.js', ''), async () => {
    const def = (await import(new URL(file, dir))).default;
    assert.equal(typeof def.make, 'function');
    assert.equal(def.id + '.js', file);
    const mem = {};
    for (const p of poses) {
      // heroes read time from mem, so step them a little too
      const f = def.make({ ...p, t: p.phase * 6, dt: .016, mem, px: def.width / 2, py: def.height / 2, hover: p.k > 0 });
      assert.equal(f.name, def.name);
      assert.equal(typeof f.size, 'string');
      for (const key of ['fills', 'holes', 'inner', 'inholes', 'top']) for (const d of f[key] || []) assert.ok(typeof d === 'string' && !bad(d), `${key} path is broken`);
      for (const c of f.circles) assert.ok(finite(c.c[0]) && finite(c.c[1]) && finite(c.r), 'construction circle');
      for (const l of f.lines) assert.ok([...l.a, ...l.b].every(finite), 'construction line');
      for (const q of f.points) assert.ok(finite(q.p[0]) && finite(q.p[1]), 'inspector point');
      for (const m of f.dims) {
        const v = measure(m), n = String(m.label ?? '').match(/\d+(\.\d+)?/);
        if (v === null || !n || /×/.test(m.label)) continue;
        // the source should already say what the engine will print
        assert.ok(Math.abs(parseFloat(n[0]) - v) <= .75, `${m.t} "${m.label}" measures ${v.toFixed(1)}`);
      }
    }
  });
}

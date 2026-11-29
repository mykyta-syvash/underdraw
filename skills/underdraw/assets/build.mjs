// Builds a figure page that opens from disk, with no network and no build step:
//   node build.mjs figure.js underdraw-<id>.html
// figure.js holds the figure definition (const figure = { ... }), as plain JavaScript, not a module.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = f => fileURLToPath(new URL(f, import.meta.url));
const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error('usage: node build.mjs figure.js underdraw-<id>.html'); process.exit(1); }
const figure = readFileSync(src, 'utf8');
if (/<\/script/i.test(figure)) { console.error('figure.js contains "</script", which would end the page script early.'); process.exit(1); }
if (/^\s*(import|export)\s/m.test(figure)) { console.error('figure.js must be a plain script: no import or export. Take helpers from Underdraw.geometry.'); process.exit(1); }
if (!/\bconst\s+figure\s*=/.test(figure)) { console.error('figure.js must define `const figure = { ... }`.'); process.exit(1); }
// split/join, not replace(): the bundle contains "$$", which String.replace would rewrite
const page = readFileSync(here('template.html'), 'utf8')
  .split('/*__FIGURE__*/').join(figure)
  .split('/*__UNDERDRAW__*/').join(readFileSync(here('underdraw.iife.js'), 'utf8'));
writeFileSync(out, page);
console.log(`wrote ${out}`);

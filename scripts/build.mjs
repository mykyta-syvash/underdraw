// Builds the single-file bundles: dist/underdraw.js (ESM) and dist/underdraw.iife.js (window.Underdraw),
// and copies the IIFE into the skill so the pages it writes open from disk.
import { build } from 'esbuild';
import { copyFile } from 'node:fs/promises';
const common = { entryPoints: ['scripts/bundle-entry.js'], bundle: true, minify: true, target: 'es2020', legalComments: 'none', banner: { js: '/* underdraw · drafting figures designed by Mykyta Syvash · MIT */' } };
await build({ ...common, format: 'esm', outfile: 'dist/underdraw.js' });
await build({ ...common, format: 'iife', globalName: 'Underdraw', outfile: 'dist/underdraw.iife.js' });
await copyFile('dist/underdraw.iife.js', 'skills/underdraw/assets/underdraw.iife.js');
console.log('dist/underdraw.js, dist/underdraw.iife.js, skills/underdraw/assets/underdraw.iife.js');

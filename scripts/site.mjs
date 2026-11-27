// Builds the site into a folder served at /underdraw/ (by default the portfolio's public/underdraw).
//   node scripts/site.mjs [outDir] [basePath]
import { build } from 'esbuild';
import { mkdir, readFile, writeFile, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const out = process.argv[2] || process.env.UNDERDRAW_SITE_OUT || join(homedir(), 'Desktop/portfolio/public/underdraw');
const base = (process.argv[3] || '/underdraw/').replace(/\/?$/, '/');
await mkdir(out, { recursive: true });
await build({ entryPoints: ['site/site.js'], bundle: true, minify: true, format: 'esm', target: 'es2020', outfile: join(out, 'site.js'), legalComments: 'none', banner: { js: '/* Underdraw · designed by Mykyta Syvash · MIT */' } });
const htmlSrc = await readFile('site/index.html', 'utf8');
await writeFile(join(out, 'index.html'), htmlSrc.replaceAll('href="./', `href="${base}`).replaceAll('src="./', `src="${base}`));
await writeFile(join(out, 'site.css'), (await readFile('site/site.css', 'utf8')).replaceAll('url("./fonts/', `url("${base}fonts/`));
await cp('site/fonts', join(out, 'fonts'), { recursive: true });
await cp('site/favicon.svg', join(out, 'favicon.svg'));
if (existsSync('site/og.png')) await cp('site/og.png', join(out, 'og.png'));
console.log(`site → ${out} (served at ${base})`);

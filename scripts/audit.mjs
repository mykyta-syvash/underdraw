// Runs the lab's truth and layout checks in headless Chrome and fails on anything new.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync } from 'node:fs';
import { serve } from './serve.mjs';

const chrome = process.env.CHROME_PATH || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
if (!chrome) { console.error('Set CHROME_PATH to a Chrome or Chromium binary.'); process.exit(2); }
// Known and intended: the tape counter is printed on the cassette label; the rack runs past the frame.
const allowed = [/^Tape: p\d on solid "\d+"$/];
const server = await serve(0);
const { port } = server.address();
// async on purpose: this same process serves the page Chrome is loading
const dump = async h => (await promisify(execFile)(chrome, ['--headless=new', '--disable-gpu', '--window-size=1400,2000', '--virtual-time-budget=4000', '--dump-dom', `http://127.0.0.1:${port}/lab/${h}`], { encoding: 'utf8', maxBuffer: 64 << 20 })).stdout;
const read = async h => JSON.parse((await dump(h)).match(/<pre id="audit">([\s\S]*?)<\/pre>/)[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
const all = await read('#check');
server.close();
const problems = all.flatMap(r => [...r.truth, ...r.layout].map(b => `${r.name}: ${b}`)).filter(p => !allowed.some(a => a.test(p)));
console.log(`${all.length} figures · every number measured, every dimension on real geometry: ${all.every(r => !r.truth.length) ? 'yes' : 'no'}`);
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
console.log('audit clean');

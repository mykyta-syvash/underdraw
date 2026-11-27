import { R2, clamp, P, circ, rr, poly, none0, ezs } from '../geometry.js';

function agent(s) {
  const anim = s.ek > .02, cyc = (s.phase * .2) % 1;
  const els = [
    [[88, 136, 64, 52, 8], [.28, .42]], [[164, 140, 64, 8, 4], [.42, .5]], [[164, 156, 68, 5, 2.5], [.5, .57]],
    [[164, 168, 52, 5, 2.5], [.57, .63]], [[164, 180, 60, 5, 2.5], [.63, .7]], [[88, 206, 56, 20, 10], [.7, .78]], [[152, 210, 40, 12, 6], [.78, .85]],
  ];
  const prog = els.map(([, [t0, t1]]) => (anim ? ezs(clamp((cyc - t0) / (t1 - t0))) : 1));
  const cur = anim ? prog.findIndex(v => v > 0 && v < 1) : -1;
  const shapes = els.map(([[x, y, w, h, r], ], i) => { const wc = w * prog[i]; return wc < .8 ? none0() : rr(x, y, wc, h, Math.min(r, wc / 2)); });
  const sp = cur >= 0 ? (() => { const [x, y, w, h] = els[cur][0]; return [x + w * prog[cur] + 7, y + h / 2]; })() : null;
  const star = (c, k) => poly([0, 1, 2, 3, 4, 5, 6, 7].map(i => P(c, i % 2 ? 2.2 * k : 7 * k, -90 + i * 45)));
  const typed = 112 * (anim ? ezs(clamp(cyc / .15)) : 1);
  const send = anim && cyc > .15 && cyc < .28 ? (cyc - .15) / .13 : 0;
  const pct = Math.round(prog.reduce((a, b) => a + b, 0) / els.length * 100);
  const stage = !anim || cyc >= .85 ? 'ready' : cyc < .15 ? 'prompt' : cyc < .28 ? 'sending' : `generating ${pct}%`;
  return {
    name: 'Agent', size: `agent · ${stage}`,
    circles: [{ c: [242, 87], r: R2(send > 0 ? 12 + 16 * send : 0), n: 'Send' }],
    lines: [{ a: [160, 60], b: [160, 268], s: 'axis' }, { a: [72, 256], b: [72, 276] }, { a: [248, 256], b: [248, 276] }],
    extra: els.map(([[x, y, w, h, r]]) => ({ d: rr(x, y, w, h, r), s: 'dash' })),
    fills: [rr(56, 70, 208, 34, 17), rr(72, 120, 176, 136, 12)],
    holes: [star([76, 87], 1), typed > .8 ? rr(92, 84, typed, 6, 3) : none0(), circ([242, 87], 12), rr(75, 123, 170, 130, 9)],
    inner: [rr(240.8, 83, 2.4, 10, 1.2), poly([[236.5, 87.5], [242, 81], [247.5, 87.5]]), ...shapes, sp ? star(sp, 1) : none0()],
    dims: [
      { t: 'h', x1: 72, x2: 248, y: 270, label: '176' },
    ],
    points: [{ p: [76, 87], n: 'Prompt' }, { p: [242, 87], n: 'Send' }, ...els.map(([[x, y, w, h]], i) => ({ p: [x + w / 2, y + h / 2], n: `Block ${i + 1}` }))],
  };
}

export default { id: "agent", name: "Agent", width: 320, height: 320, kind: "icon", offset: [0, -3], scrub: 5, label: "A prompt bar over a layout.", gesture: "The prompt is sent and the layout builds from its wireframe.", make: agent };

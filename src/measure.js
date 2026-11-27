/*
 * Every number on a figure is measured. A dimension's label is a template ("Ø140", "R26", "45°"):
 * the engine replaces its number with the length, radius or angle of the dimension itself,
 * keeping the template's decimals. A label can never disagree with the line it sits on.
 */
export const measure = m =>
  m.t === 'h' ? Math.abs(m.x2 - m.x1)
  : m.t === 'v' ? Math.abs(m.y2 - m.y1)
  : m.t === 'al' ? Math.hypot(m.b[0] - m.a[0], m.b[1] - m.a[1])
  : m.t === 'r' ? m.r
  : m.t === 'a' ? Math.abs(m.a1 - m.a0)
  : null;

export const trueLabel = m => {
  const v = measure(m), l = m.label == null ? '' : String(m.label);
  if (v === null || l === '') return l;
  return l.replace(/\d+(\.\d+)?/, n => v.toFixed((n.split('.')[1] || '').length));
};

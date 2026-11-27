// Injected before any page script runs. Records inline-style and class mutations with
// timestamps so we can measure durations/easings of JS-driven animations (e.g. bundled GSAP)
// without access to the library's globals. Read-only: it never changes the page.
(() => {
  const MAX_EVENTS = 60000;
  const ids = new WeakMap();
  const meta = [];
  const events = [];
  let nextId = 0;
  const describe = (el) => {
    const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 3).join('.') : '';
    const data = [...el.attributes].filter((a) => a.name.startsWith('data-')).map((a) => a.name).slice(0, 2).join(',');
    const text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${cls ? '.' + cls : ''}${data ? '[' + data + ']' : ''}${text ? ' "' + text + '"' : ''}`;
  };
  const idOf = (el) => {
    let id = ids.get(el);
    if (id === undefined) {
      id = nextId++;
      ids.set(el, id);
      meta[id] = describe(el);
    }
    return id;
  };
  window.__motion = { events, meta, mark: [], t0: performance.now() };
  const obs = new MutationObserver((muts) => {
    const t = Math.round(performance.now());
    for (const m of muts) {
      if (events.length >= MAX_EVENTS) return;
      const el = m.target;
      if (!(el instanceof Element)) continue;
      if (el === document.documentElement && m.attributeName === 'style') continue; // theme vars churn
      const v = m.attributeName === 'style' ? el.getAttribute('style') || '' : 'class:' + (el.getAttribute('class') || '');
      events.push([t, idOf(el), v.slice(0, 400)]);
    }
  });
  obs.observe(document, { attributes: true, attributeFilter: ['style', 'class'], subtree: true });
  window.__motionMark = (label) => window.__motion.mark.push([Math.round(performance.now()), label]);
})();

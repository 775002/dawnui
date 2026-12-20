/* DawnUI — the components page: all components in one grid, filtered by type, set, behaviour and search.
   Filters live in the URL (?type=sliders&set=07&mode=hands&q=dial), so any view can be linked to. */
(() => {
  const G = Gallery;
  const grid = document.getElementById('grid');
  const bar = document.querySelector('.hp-bar');
  const q = document.getElementById('q');

  // ---------- state, from the URL ----------
  const P = new URLSearchParams(location.search);
  const MODES = {
    hands: { en: 'Hands-on', zh: '可上手', test: e => e.hands },
    auto: { en: 'Plays by itself', zh: '自动播放', test: e => !e.hands },
  };
  const collection = G.publicId(P.get('set'));
  const state = {
    type: G.typeOf[P.get('type')] ? P.get('type') : null,
    set: G.sets.some(s => s.id === collection) ? collection : null,
    mode: MODES[P.get('mode')] ? P.get('mode') : null,
    q: P.get('q') || '',
  };
  q.value = state.q;

  // ---------- the grid: every component, built lazily as it nears the screen ----------
  let shown = [];
  const onOpen = e => G.open(shown, e);
  // Full-row components get a single position in both the DOM and the viewer.
  const ordered = [...G.entries].sort((a,b) => Number(!!b.it.wide) - Number(!!a.it.wide));
  ordered.forEach(e => {
    grid.append(G.makeItem(e, { onOpen }));
    e.text = [e.it.en, e.it.en.replace(/ /g, ''), e.it.zh, e.it.searchAliases || '', e.it.dEn, e.it.dZh, e.set.name.en, e.set.name.zh, e.sourceName.en, e.sourceName.zh, G.typeOf[e.type].en, G.typeOf[e.type].zh]
      .join(' ').toLowerCase();
  });
  G.fitGrid(grid);
  const featured = ordered.find(e => e.it.wide)?.el;

  // ---------- the filter list ----------
  const n = test => G.entries.filter(test).length;
  const fbtn = (html, count, data) => {
    const b = $('button', 'hp-fbtn', `<span>${html}</span><small>${count}</small>`);
    Object.assign(b.dataset, data);
    return b;
  };
  document.getElementById('allCount').textContent = G.entries.length;
  G.types.forEach(t => document.getElementById('fType').append(fbtn(T(t.en, t.zh), n(e => e.type === t.key), { type: t.key })));
  G.sets.forEach(s => document.getElementById('fSet').append(
    fbtn(`<span class="hp-sno">${G.setNo(s)}</span>${T(s.name.en, s.name.zh)}`, s.items.length, { set: s.id })));
  Object.entries(MODES).forEach(([k, m]) => document.getElementById('fMode').append(fbtn(T(m.en, m.zh), n(m.test), { mode: k })));

  document.querySelector('.hp-side').addEventListener('click', ev => {
    const b = ev.target.closest('.hp-fbtn');
    if (!b) return;
    if ('all' in b.dataset) Object.assign(state, { type: null, set: null, mode: null });
    for (const k of ['type', 'set', 'mode']) if (b.dataset[k]) state[k] = state[k] === b.dataset[k] ? null : b.dataset[k];
    apply(true);
  });
  q.addEventListener('input', () => { state.q = q.value; apply(); });
  addEventListener('keydown', ev => {
    if (ev.key === '/' && !Z.open && !ev.target.closest('input, textarea, [contenteditable]')) { ev.preventDefault(); q.focus(); }
    else if (ev.key === 'Escape' && ev.target === q && q.value) { q.value = ''; state.q = ''; apply(); }
  });

  // ---------- active filters as chips ----------
  const x = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  document.getElementById('chips').addEventListener('click', ev => {
    const c = ev.target.closest('.hp-chip');
    if (!c) return;
    if (c.dataset.k === 'q') { q.value = ''; state.q = ''; } else state[c.dataset.k] = null;
    apply();
  });
  document.getElementById('clear').addEventListener('click', () => {
    Object.assign(state, { type: null, set: null, mode: null, q: '' });
    q.value = '';
    apply();
  });

  // ---------- apply ----------
  function apply(toTop) {
    const words = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const axis = state.set && words.length === 1
      ? G.sets.find(s => s.id === state.set).items
          .find(it => it.axis?.some(label => label.toLowerCase() === words[0]))?.axis
      : null;
    const ok = e => (!state.type || e.type === state.type) && (!state.set || e.set.id === state.set)
      && (!state.mode || MODES[state.mode].test(e))
      && (axis ? e.it.axis === axis : words.every(w => e.text.includes(w)));
    shown = ordered.filter(ok);
    G.entries.forEach(e => (e.el.hidden = !ok(e)));

    document.querySelectorAll('.hp-fbtn').forEach(b => {
      const on = 'all' in b.dataset ? !state.type && !state.set && !state.mode
        : ['type', 'set', 'mode'].some(k => b.dataset[k] && state[k] === b.dataset[k]);
      b.setAttribute('aria-pressed', on);
    });

    const k = shown.length;
    document.getElementById('count').innerHTML = T(`${k} component${k === 1 ? '' : 's'}`, `${k} 个组件`);
    const chips = [];
    if (state.type) { const t = G.typeOf[state.type]; chips.push(['type', T(t.en, t.zh)]); }
    if (state.set) { const s = G.sets.find(s => s.id === state.set); chips.push(['set', `${G.setNo(s)} ${T(s.name.en, s.name.zh)}`]); }
    if (state.mode) chips.push(['mode', T(MODES[state.mode].en, MODES[state.mode].zh)]);
    if (state.q.trim()) chips.push(['q', `“${esc(state.q.trim())}”`]);
    document.getElementById('chips').innerHTML = chips.map(([key, html]) => `<button class="hp-chip" data-k="${key}">${html}${x}</button>`).join('');
    document.getElementById('clear').hidden = !chips.length;
    // Keep the filter controls above search results and reuse the same live preview.
    if (featured) {
      if (!chips.length && featured.parentNode === grid) bar.before(featured);
      if (chips.length && featured.parentNode !== grid) grid.prepend(featured);
    }
    document.getElementById('empty').hidden = k > 0;

    const p = new URLSearchParams();
    for (const key of ['type', 'set', 'mode']) if (state[key]) p.set(key, state[key]);
    if (state.q.trim()) p.set('q', state.q.trim());
    history.replaceState(null, '', p.size ? '?' + p : location.pathname);
    if (toTop && scrollY > grid.offsetTop) scrollTo({ top: 0 });
  }

  // the search box's placeholder follows the language
  const ph = () => (q.placeholder = q.dataset[LANG === 'zh' ? 'phZh' : 'phEn']);
  document.addEventListener('langchange', ph);

  apply();
  G.boot();
  // The set filters form a horizontal rail on phones. Keep deep links visible.
  const rail = document.getElementById('fSet');
  function revealSet() {
    const active = rail.querySelector('[aria-pressed=true]');
    if (!active || rail.scrollWidth <= rail.clientWidth) return;
    const left = active.getBoundingClientRect().left - rail.getBoundingClientRect().left;
    rail.scrollLeft += left - (rail.clientWidth - active.offsetWidth) / 2;
  }
  new ResizeObserver(revealSet).observe(rail);
  document.addEventListener('langchange', revealSet);
})();

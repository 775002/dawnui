/* DawnUI — the Works page: the videos and articles I post, filterable by platform (kept in ?p=) and
   sortable by their numbers (kept in ?sort=). The list is site/works-data.js. A card opens the post on
   its platform, unless the entry has a video of its own. */
(() => {
  /* the platforms the page lists */
  const PLATFORMS = [
    { key: 'douyin', en: 'Douyin', zh: '抖音' },
    { key: 'wechat', en: 'WeChat Official Account', zh: '微信公众号' },
  ];
  /* The numbers a card shows, and so the ones the list can be ordered by, largest first.
     The icons are the library's own (core.js), except the speech bubble, which it does not have. */
  const BUBBLE = '<path d="M4.5 5.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.6l-3.9 3.2a.6.6 0 0 1-1-.5z"/>';
  const NUMBERS = [
    { key: 'likes', en: 'Likes', zh: '点赞', icon: icon('heart', 12, { sw: 2.1 }) },
    { key: 'saves', en: 'Saves', zh: '收藏', icon: icon('bookmark', 12, { sw: 2.1 }) },
    { key: 'comments', en: 'Comments', zh: '评论', icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BUBBLE}</svg>` },
  ];
  /* WeChat articles have no numbers on the page and take no part in the numeric sorts: their
     cards are dated only, and the WeChat view is always newest first. */
  const numbersFor = w => (w.platform === 'wechat' ? [] : NUMBERS);
  /* the side offers those numbers to sort by, largest first; newest is the one that is not a number */
  const SORTS = [
    { key: 'newest', en: 'Newest', zh: '最新' },
    { key: 'likes', en: 'Likes', zh: '点赞' },
    { key: 'saves', en: 'Saves', zh: '收藏' },
    { key: 'comments', en: 'Comments', zh: '评论' },
  ];
  const DEFAULT_SORT = 'newest';
  const nameOf = Object.fromEntries(PLATFORMS.map(p => [p.key, p]));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RESERVED = 6;

  const side = document.getElementById('fPlat');
  const sortSide = document.getElementById('fSort');
  const grid = document.getElementById('grid');
  const count = document.getElementById('count');
  const allBtn = document.querySelector('[data-all]');
  const params = new URLSearchParams(location.search);
  let plat = params.get('p');
  if (!nameOf[plat]) plat = null;
  let sort = params.get('sort');
  if (!SORTS.some(s => s.key === sort)) sort = DEFAULT_SORT;

  const ALL = WORKS.filter(w => !w.hidden);
  const title = w => ({ en: w.title.en || w.title.zh, zh: w.title.zh });
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const locale = () => (LANG === 'zh' ? 'zh-CN' : 'en-US');
  const exact = n => Number(n || 0).toLocaleString(locale());
  /* 144802 reads as 14.5万 in 中文 and as 145K in English; under ten thousand it is written in full */
  const short = n => (n >= 10000
    ? new Intl.NumberFormat(locale(), { notation: 'compact', maximumFractionDigits: 1 }).format(n)
    : exact(n));
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* after the date: how long a video runs, or that the post is a gallery */
  const extra = w => (w.kind === 'images' ? T('Gallery', '图文') : w.duration ? T('Length ', '时长 ') + clock(w.duration) : '');
  /* each number says what it counts, and its exact value, on hover and to a screen reader */
  const stat = (m, n) => {
    const label = `${L(m.en, m.zh)} ${exact(n)}`;
    return `<span class="hp-vid-stat" title="${esc(label)}" aria-label="${esc(label)}">${m.icon}${short(n)}</span>`;
  };

  const n = key => ALL.filter(w => !key || w.platform === key).length;
  document.getElementById('allCount').textContent = ALL.length;
  PLATFORMS.forEach(p => {
    const b = document.createElement('button');
    b.className = 'hp-fbtn';
    b.dataset.plat = p.key;
    b.innerHTML = `${T(p.en, p.zh)}<small>${n(p.key)}</small>`;
    side.appendChild(b);
  });
  SORTS.forEach(s => {
    const b = document.createElement('button');
    b.className = 'hp-fbtn';
    b.dataset.sort = s.key;
    b.innerHTML = `<span>${T(s.en, s.zh)}</span>`;
    sortSide.appendChild(b);
  });

  /* ---------- cards: built once, so sorting and filtering only move them ---------- */
  const cards = new Map();
  function cardEl(w) {
    let el = cards.get(w.id);
    if (!el) {
      const p = nameOf[w.platform] || { en: w.platform, zh: w.platform };
      const t = title(w), name = L(t.en, t.zh), nums = numbersFor(w);
      el = $('a', 'hp-vid', `<span class="hp-vid-media"><img src="../${esc(w.poster)}" alt="" loading="lazy" decoding="async"></span>
        <span class="hp-vid-meta"><b>${T(t.en, t.zh)}</b>
        <small><span class="hp-vid-plat">${T(p.en, p.zh)} · </span>${esc(w.date)}${extra(w) ? ' · ' + extra(w) : ''}</small>
        ${nums.length ? `<span class="hp-vid-stats">${nums.map(m => stat(m, w[m.key])).join('')}</span>` : ''}</span>`);
      Object.assign(el, { href: w.url, target: '_blank', rel: 'noopener', title: name });
      el.setAttribute('aria-label', name);
      el.dataset.id = w.id;
      el.dataset.plat = w.platform;
      cards.set(w.id, el);
    }
    return el;
  }
  const slot = `<div class="hp-vid-slot"><span class="hp-vid-media"><i>${T('Coming soon', '即将上线')}</i></span></div>`;

  /* largest first; two works with the same number keep the order of the next ones down.
     WeChat articles have no numbers, so they take no part in that ranking: they follow the
     ranked works, newest first, and are always date-ordered within the WeChat view. */
  function ordered(list) {
    const articles = list.filter(w => w.platform === 'wechat').sort((a, b) => b.date.localeCompare(a.date));
    const rest = list.filter(w => w.platform !== 'wechat');
    if (sort === 'newest') return [...rest, ...articles].sort((a, b) => b.date.localeCompare(a.date));
    rest.sort((a, b) => (b[sort] || 0) - (a[sort] || 0) || b.date.localeCompare(a.date));
    return [...rest, ...articles];
  }
  /* FLIP: a card that moved glides from where it was to where it is now */
  function glide(before) {
    for (const el of grid.children) {
      const was = before.get(el.dataset.id);
      if (!was) continue;
      const now = el.getBoundingClientRect();
      const dx = was.left - now.left, dy = was.top - now.top;
      if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
  }

  /* when the numbers were read: the day is in the list file */
  function note() {
    const when = typeof WORKS_UPDATED === 'string' ? WORKS_UPDATED : '';
    document.getElementById('dataNote').innerHTML = when
      ? T(`Numbers as of ${when}.`, `数据更新于 ${when}。`)
      : T('The numbers are those of the day the archive was taken.', '数据是归档那天的快照。');
  }

  function render(animate) {
    if (plat === 'wechat' && sort !== 'newest') sort = 'newest'; // articles are dated only
    const before = animate && !reduced()
      ? new Map([...grid.children].map(el => [el.dataset.id, el.getBoundingClientRect()]))
      : null;
    const list = ordered(ALL.filter(w => !plat || w.platform === plat));
    if (list.length) grid.replaceChildren(...list.map(cardEl));
    else grid.innerHTML = ALL.length ? '' : slot.repeat(RESERVED);
    if (plat) grid.dataset.plat = plat; else delete grid.dataset.plat;
    document.getElementById('empty').hidden = !(ALL.length && !list.length);
    document.getElementById('reserved').hidden = ALL.length > 0;
    count.innerHTML = T(`${list.length} ${list.length === 1 ? 'work' : 'works'}`, `${list.length} 个作品`);
    note();
    allBtn.setAttribute('aria-pressed', !plat);
    side.querySelectorAll('[data-plat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.plat === plat));
    sortSide.querySelectorAll('[data-sort]').forEach(b => {
      const s = SORTS.find(x => x.key === b.dataset.sort);
      b.hidden = plat === 'wechat' && s.key !== 'newest'; // no numeric sorts for articles
      b.firstElementChild.innerHTML = T(s.en, s.zh);
      b.setAttribute('aria-pressed', b.dataset.sort === sort);
    });
    const p = new URLSearchParams();
    if (plat) p.set('p', plat);
    if (sort !== DEFAULT_SORT) p.set('sort', sort);
    history.replaceState(null, '', p.size ? '?' + p : location.pathname);
    if (before) glide(before);
  }
  allBtn.addEventListener('click', () => { plat = null; render(false); });
  side.addEventListener('click', e => { const b = e.target.closest('[data-plat]'); if (b) { plat = b.dataset.plat; render(false); } });
  sortSide.addEventListener('click', e => { const b = e.target.closest('[data-sort]'); if (b) { sort = b.dataset.sort; render(true); } });
  /* the labels, and how the numbers are written, follow the language */
  document.addEventListener('langchange', () => { cards.clear(); render(false); });
  render(false);
  applyLang(LANG);
})();

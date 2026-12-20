/* <ai-table-answer> — AI Moments 33 · Table Answer 表格回答.
   When the answer is a comparison, it should be a table you can use. Rows stream in one by one; tap a header to
   sort (tap again to flip the order) and the rows glide to their new places; Export gives you the table as CSV.
   API: stream(cols[{key, label, num}], rows[{…}]) → Promise, sort(key), exportCsv(), reset(); events 'sort', 'export'.
   Attribute lang="en|zh". Self-contained. */
class AiTableAnswer extends HTMLElement {
  static usage = 'await el.stream([{key: "name", label: "Hotel"}, {key: "price", label: "¥ / night", num: true}], rows); el.sort("price");';
  static notes = [
    ['<b>Rows arrive one by one:</b> you can start reading the first while the rest are still coming.', '<b>逐行到达：</b>其余行还在生成时，就能开始看第一行。'],
    ['<b>Sort by tapping a header:</b> rows glide to their new places (FLIP), so you can follow one row as it moves.', '<b>点表头排序：</b>每行平滑移动到新位置（FLIP），能盯住某一行看它去了哪。'],
    ['<b>Take it with you:</b> Export makes a CSV of exactly what you see, in the order you sorted it.', '<b>直接带走：</b>导出的 CSV 就是你看到的内容，顺序也和你排的一样。'],
  ];
  static snippet = `// sort with FLIP: measure every row, reorder, then play each from where it was
const before = new Map(rows.map(r => [r, r.getBoundingClientRect().top]));
body.append(...sorted);
for (const r of rows) {
  const dy = (before.get(r) - r.getBoundingClientRect().top) / scale;
  if (dy) r.animate([{transform: \`translateY(\${dy}px)\`}, {transform: 'none'}], {duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)'});
}

// numbers compare as numbers, words as words (in the reader's language)
const cmp = col.num ? (a, b) => a - b : new Intl.Collator(lang).compare;

// export what you see, quoted properly
const csv = [cols, ...data].map(r => r.map(v => \`"\${String(v).replace(/"/g, '""')}"\`).join(',')).join('\\n');`;

  static words = {
    en: {exp: 'Export CSV', ready: n => `CSV ready · ${n} rows`, rows: n => `${n} rows`, writing: 'Building the table…'},
    zh: {exp: '导出 CSV', ready: n => `CSV 已生成 · ${n} 行`, rows: n => `${n} 行`, writing: '正在生成表格……'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .tbl { border-radius: 12px; background: #1e1e1e; box-shadow: inset 0 0 0 1px #2c2c2c; overflow: hidden; font-size: 12.5px; }
      .hd, .r { display: grid; grid-template-columns: var(--cols); align-items: center; padding: 0 10px; }
      .hd { height: 30px; border-bottom: 1px solid #2c2c2c; }
      .hd button { all: unset; cursor: pointer; font-size: 11.5px; color: #8a8a8a; display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
      .hd button.num, .r .num { justify-self: end; text-align: right; }
      .hd button:hover, .hd button.on { color: #f2f2f2; }
      .hd button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; border-radius: 3px; }
      .hd button i { width: 0; height: 0; border: 3.5px solid transparent; opacity: 0; }
      .hd button.on i { opacity: 1; }
      .hd button.on.up i { border-bottom-color: currentColor; transform: translateY(-2px); }
      .hd button.on.dn i { border-top-color: currentColor; transform: translateY(2px); }
      .body { position: relative; }
      .r { height: 28px; border-bottom: 1px solid #242424; background: #1e1e1e; }
      .r:last-child { border-bottom: 0; }
      .r span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
      .r span:first-child { font-weight: 600; }
      .r.new { animation: in .35s cubic-bezier(.2,.8,.2,1); }
      @keyframes in { from { opacity: 0; transform: translateY(-6px); } }
      .r.hi { background: #2a2a2a; }
      .foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; color: #8a8a8a; }
      .ex { font: inherit; font-size: 12.5px; height: 28px; padding: 0 12px; border-radius: 14px; border: 0; cursor: pointer; color: #111; background: #f2f2f2; font-weight: 600; }
      .ex:disabled { opacity: .35; cursor: default; } .ex:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host([exported]) .foot span { color: #e8e8e8; }
      @media (prefers-reduced-motion: reduce) { .r.new { animation: none; } }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 12px 14px; gap: 10px; }
      :host([compact]) .tbl { font-size: 15px; border-radius: 14px; }
      :host([compact]) .hd { height: 34px; } :host([compact]) .hd button { font-size: 13px; }
      :host([compact]) .r { height: 32px; } :host([compact]) .body .r:nth-child(n+5) { display: none; }
      :host([compact]) .c1 { display: none; }
      :host([compact]) .foot span { display: none; } :host([compact]) .foot { justify-content: flex-end; }
      :host([compact]) .ex { height: 36px; font-size: 15px; border-radius: 18px; padding: 0 16px; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
    </style>
    <div class="card">
      <div class="tbl" data-x="FLIP sort"><div class="hd" role="row"></div><div class="body" role="rowgroup"></div></div>
      <div class="foot"><span></span><button class="ex" data-x="CSV of what you see"></button></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {tbl: $('.tbl'), hd: $('.hd'), body: $('.body'), note: $('.foot span'), ex: $('.ex')};
    this.$.hd.addEventListener('click', e => { const b = e.target.closest('button'); if (b) this.sort(b.dataset.k); });
    this.$.ex.addEventListener('click', e => this.exportCsv(e.isTrusted));
    this.cols = []; this.data = []; this.gen = 0; this.by = null; this.sortDirection = 1;
  }
  get w() { return AiTableAnswer.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }

  reset() {
    this.gen++; this.cols = []; this.data = []; this.by = null; this.sortDirection = 1; this.removeAttribute('exported');
    this.$.hd.replaceChildren(); this.$.body.replaceChildren(); this.setAttribute('state', 'idle'); this.paint();
  }
  /** headers first, then the rows one by one */
  async stream(cols, rows) {
    this.reset(); const gen = this.gen; this.cols = cols; this.setAttribute('state', 'writing');
    this.$.tbl.style.setProperty('--cols', cols.map(c => c.w || (c.num ? '0.8fr' : '1.3fr')).join(' '));
    this.$.hd.innerHTML = cols.map((c, i) => `<button data-k="${c.key}" class="c${i}${c.num ? ' num' : ''}"><span></span><i></i></button>`).join('');
    this.paint();
    for (const row of rows) {
      await new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 420)); if (gen !== this.gen) return;
      const el = document.createElement('div'); el.className = 'r new'; el.setAttribute('role', 'row');
      el.innerHTML = cols.map((c, i) => `<span class="c${i}${c.num ? ' num' : ''}"></span>`).join('');
      cols.forEach((c, i) => { el.children[i].textContent = c.fmt ? c.fmt(row[c.key]) : row[c.key]; });
      this.$.body.append(el); this.data.push({row, el}); this.paint();
    }
    this.setAttribute('state', 'done'); this.paint();
  }
  /** sort by a column; tap again to flip; rows glide (FLIP) */
  sort(key) {
    const col = this.cols.find(c => c.key === key); if (!col || this.getAttribute('state') !== 'done') return;
    this.sortDirection = this.by === key ? -this.sortDirection : 1; this.by = key;
    const coll = new Intl.Collator(this.getAttribute('lang') === 'zh' ? 'zh' : 'en');
    const cmp = col.num ? (a, b) => a - b : coll.compare;
    const B = this.$.body, k = B.getBoundingClientRect().height / B.offsetHeight || 1;
    const before = new Map(this.data.map(d => [d.el, d.el.getBoundingClientRect().top]));
    this.data.sort((a, b) => cmp(a.row[key], b.row[key]) * this.sortDirection);
    this.data.forEach(d => d.el.classList.remove('new'));
    B.append(...this.data.map(d => d.el));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (const d of this.data) {
      const dy = (before.get(d.el) - d.el.getBoundingClientRect().top) / k;
      if (Math.abs(dy) > 0.5) d.el.animate([{transform: `translateY(${dy}px)`, background: '#2a2a2a'}, {transform: 'none', background: '#1e1e1e'}], {duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)'});
    }
    this.paint();
    this.dispatchEvent(new CustomEvent('sort', {detail: {key, dir: this.sortDirection}, bubbles: true, composed: true}));
  }
  csv() {
    const q = v => `"${String(v).replace(/"/g, '""')}"`;
    const zh = this.getAttribute('lang') === 'zh', lab = c => (Array.isArray(c.label) ? c.label[zh ? 1 : 0] : c.label);
    return [this.cols.map(c => q(lab(c))), ...this.data.map(d => this.cols.map(c => q(d.row[c.key])))].map(r => r.join(',')).join('\n');
  }
  /** a real click downloads the file; either way the page hears 'export' */
  exportCsv(download = true) {
    if (!this.data.length) return;
    const text = this.csv();
    if (download) {
      const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(new Blob(['﻿' + text], {type: 'text/csv'})), download: 'table.csv'});
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }
    this.setAttribute('exported', ''); this.paint();
    this.dispatchEvent(new CustomEvent('export', {detail: {csv: text}, bubbles: true, composed: true}));
  }
  paint() {
    if (!this.$) return;
    const w = this.w, zh = this.getAttribute('lang') === 'zh', st = this.getAttribute('state');
    [...this.$.hd.children].forEach(b => {
      const c = this.cols.find(x => x.key === b.dataset.k);
      b.firstChild.textContent = Array.isArray(c.label) ? c.label[zh ? 1 : 0] : c.label;
      b.classList.toggle('on', this.by === c.key); b.classList.toggle('up', this.by === c.key && this.sortDirection > 0); b.classList.toggle('dn', this.by === c.key && this.sortDirection < 0);
    });
    this.$.note.textContent = this.hasAttribute('exported') ? w.ready(this.data.length) : st === 'writing' ? w.writing : this.data.length ? w.rows(this.data.length) : '';
    this.$.ex.textContent = w.exp; this.$.ex.disabled = st !== 'done';
  }
}
customElements.define('ai-table-answer', AiTableAnswer);

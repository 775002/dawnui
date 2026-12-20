/* <ai-file-drop> — AI Moments 04 · File Drop 拖入文件.
   Drop files for the AI to read. Each one shows two honest stages, not one: the upload (a real progress bar), then
   the reading, and finally a line saying what it understood ("18 pages · 4 tables"). Real files dropped on it work
   too; until your app answers, they're shown as read with their size.
   el.add({name, size, summary}); el.read(name, summary); event 'files' {files}. Attribute lang="en|zh". */
class AiFileDrop extends HTMLElement {
  static usage = 'el.addEventListener("files", e => upload(e.detail.files)); el.add({name, size}); … el.read(name, "18 pages · 4 tables")';
  static notes = [
    ['<b>Two stages, honestly:</b> uploading and reading are different waits, so they look different.', '<b>两个阶段，如实呈现：</b>上传和阅读是两种等待，所以样子也不同。'],
    ['<b>Ends with what it understood:</b> a summary line, so you know the AI actually read it.', '<b>结尾说明读懂了什么：</b>一行摘要，让你知道它真的读了。'],
    ['<b>A real drop target:</b> dragover lights the zone; dropped files raise a "files" event.', '<b>真正的拖放区：</b>拖到上方时高亮；放下的文件会发出 files 事件。'],
  ];
  static snippet = `// a real drop zone
zone.addEventListener('dragover', e => { e.preventDefault(); this.toggleAttribute('over', true); });
zone.addEventListener('drop', e => {
  e.preventDefault(); this.toggleAttribute('over', false);
  const files = [...e.dataTransfer.files];
  files.forEach(f => this.add({name: f.name, size: f.size}));
  this.dispatchEvent(new CustomEvent('files', {detail: {files}}));
});

// stage 1: upload — a real bar; stage 2: reading — a shimmer, because its length is unknown
row.dataset.stage = 'reading';   // .row[data-stage=reading] .bar { animation: shimmer 1.2s infinite }

// stage 3: say what was understood
row.querySelector('.sum').textContent = summary;   // "18 pages · 4 tables"`;
  static words = {
    en: {drop: 'Drop files here', or: 'PDF, sheets, images · up to 20 MB', up: 'Uploading', rd: 'Reading', ok: 'Read'},
    zh: {drop: '把文件拖到这里', or: 'PDF、表格、图片 · 最大 20 MB', up: '上传中', rd: '阅读中', ok: '已读'},
  };
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .zone { border-radius: 12px; border: 1.5px dashed #3e3e3e; display: grid; place-items: center; text-align: center; padding: 10px; gap: 2px; transition: border-color .2s, background .2s, padding .3s; }
      :host([over]) .zone { border-color: #f2f2f2; background: rgba(255,255,255,.05); }
      :host([has]) .zone { padding: 5px; }
      .zone b { font-size: 13px; font-weight: 600; } .zone small { font-size: 11.5px; color: #7a7a7a; }
      :host([has]) .zone small { display: none; }
      .list { display: grid; gap: 7px; }
      .row { display: grid; grid-template-columns: 26px 1fr auto; grid-template-rows: auto auto; column-gap: 10px; row-gap: 4px; align-items: center; padding: 8px 10px; border-radius: 10px; background: #202020; box-shadow: inset 0 0 0 1px #2c2c2c; }
      .ic { grid-row: span 2; width: 26px; height: 32px; border-radius: 4px; display: grid; place-items: end center; padding-bottom: 3px; box-sizing: border-box; font-size: 8px; font-weight: 800; color: #fff; }
      .nm { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .st { font-size: 11.5px; color: #8a8a8a; font-variant-numeric: tabular-nums; }
      .bar { grid-column: 2 / 4; height: 3px; border-radius: 2px; background: #2e2e2e; overflow: hidden; position: relative; }
      .bar i { position: absolute; inset: 0; background: #f2f2f2; transform-origin: 0 50%; transform: scaleX(0); transition: transform .15s; }
      .row[data-stage=reading] .bar i { transform: none; background: linear-gradient(90deg, transparent, #f2f2f2, transparent); background-size: 40% 100%; background-repeat: no-repeat; animation: sh 1.1s linear infinite; }
      @keyframes sh { from { background-position: -40% 0; } to { background-position: 140% 0; } }
      .sum { grid-column: 2 / 4; font-size: 12px; color: #cfcfcf; display: none; }
      .row[data-stage=done] .bar { display: none; } .row[data-stage=done] .sum { display: block; }
      .row[data-stage=done] .st { color: #e6e6e6; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { gap: 12px; }
      :host([compact]) .zone { padding: 12px; } :host([compact]) .zone b { font-size: 17px; } :host([compact]) .zone small { display: none; }
      :host([compact]) .row { grid-template-columns: 34px 1fr auto; column-gap: 12px; row-gap: 6px; }
      :host([compact]) .ic { width: 34px; height: 42px; font-size: 10px; }
      :host([compact]) .nm { font-size: 17px; } :host([compact]) .st { font-size: 14px; } :host([compact]) .sum { font-size: 15px; }
      :host([compact]) .bar { height: 5px; }
    </style>
    <div class="card"><div class="zone" data-x="real drop target"><b></b><small></small></div><div class="list" data-x="upload → read → summary"></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {zone: $('.zone'), b: $('.zone b'), sm: $('.zone small'), list: $('.list')};
    const z = this.$.zone;
    z.addEventListener('dragover', e => { e.preventDefault(); this.toggleAttribute('over', true); });
    z.addEventListener('dragleave', () => this.toggleAttribute('over', false));
    z.addEventListener('drop', e => {
      e.preventDefault(); this.toggleAttribute('over', false);
      const files = [...(e.dataTransfer?.files || [])];
      files.forEach(f => this.add({name: f.name, size: f.size}));
      this.dispatchEvent(new CustomEvent('files', {detail: {files}, bubbles: true, composed: true}));
    });
    this.rows = new Map();
  }
  get w() { return AiFileDrop.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  attributeChangedCallback() { this.paint(); }
  connectedCallback() { this.paint(); }
  size(n) { return n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.round(n / 1e3)} KB`; }
  kind(name) { const e = name.split('.').pop().toLowerCase(); return {pdf: ['PDF', '#7a7a7a'], xlsx: ['XLS', '#717171'], csv: ['CSV', '#717171'], png: ['IMG', '#7d7d7d'], jpg: ['IMG', '#7d7d7d'], docx: ['DOC', '#707070']}[e] || ['FILE', '#5a5a5a']; }
  /** add a file: it uploads (over `ms`), then reads until read() — or reads for a moment on its own */
  add({name, size, summary, ms = 1400}) {
    this.toggleAttribute('has', true);
    const [k, col] = this.kind(name), r = document.createElement('div'); r.className = 'row'; r.dataset.stage = 'up';
    r.innerHTML = `<span class="ic" style="background:${col}">${k}</span><span class="nm"></span><span class="st"></span><span class="bar"><i></i></span><span class="sum"></span>`;
    r.querySelector('.nm').textContent = name; this.$.list.append(r);
    r.animate([{opacity: 0, transform: 'translateY(-8px)'}, {opacity: 1, transform: 'none'}], {duration: 300, easing: 'cubic-bezier(.2,1.2,.3,1)'});
    const it = {r, name, size, p: 0}; this.rows.set(name, it); this.paint();
    const t0 = performance.now(), tick = () => {
      if (!r.isConnected) return;
      it.p = Math.min(1, (performance.now() - t0) / ms); r.querySelector('.bar i').style.transform = `scaleX(${it.p})`; this.paint();
      if (it.p < 1) requestAnimationFrame(tick);
      else { r.dataset.stage = 'reading'; this.paint(); if (summary) setTimeout(() => this.read(name, summary), 1300); else setTimeout(() => this.read(name, this.size(size)), 1300); }
    };
    requestAnimationFrame(tick);
    while (this.$.list.children.length > 3) this.$.list.firstElementChild.remove();
  }
  read(name, summary) {
    const it = this.rows.get(name); if (!it) return;
    it.r.dataset.stage = 'done'; it.r.querySelector('.sum').textContent = summary; this.paint();
    it.r.querySelector('.sum').animate([{opacity: 0, transform: 'translateY(3px)'}, {opacity: 1, transform: 'none'}], 280);
  }
  reset() { this.$.list.replaceChildren(); this.rows.clear(); this.toggleAttribute('has', false); }
  paint() {
    if (!this.$) return; const w = this.w;
    this.$.b.textContent = w.drop; this.$.sm.textContent = w.or;
    this.rows.forEach(it => {
      const st = it.r.dataset.stage;
      it.r.querySelector('.st').textContent = st === 'up' ? `${w.up} ${Math.round(it.p * 100)}%` : st === 'reading' ? `${w.rd}…` : `${w.ok} · ${this.size(it.size)}`;
    });
  }
}
customElements.define('ai-file-drop', AiFileDrop);

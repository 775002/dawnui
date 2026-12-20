/* <ai-answer-branches> — AI Moments 29 · Answer Branches 回答分支.
   Regenerating shouldn't throw the old answer away. Each version is kept (1 / 3), each has a one-word label of
   how it differs ("Shorter", "With prices"), and when you move between versions the words that changed light up
   for a moment, so you can see what's new without reading both.
   API: versions([{text, tag}]), add({text, tag}) → Promise (streams in), go(i), reset(); event 'change'.
   Attribute lang="en|zh". Self-contained. */
class AiAnswerBranches extends HTMLElement {
  static usage = 'el.versions([{text: "…", tag: "First"}]); await el.add({text: "…", tag: "Shorter"}); el.go(0);';
  static notes = [
    ['<b>Every version kept:</b> regenerating adds a version (2 / 3) instead of replacing the one you had.', '<b>每个版本都保留：</b>重新生成是新增一个版本（2/3），不会覆盖原来的回答。'],
    ['<b>Changed words light up:</b> moving between versions highlights what is new, with a word-level diff.', '<b>改动的词会亮起：</b>在版本之间切换时，按词比对并高亮新增内容。'],
    ['<b>Height on a spring:</b> versions of different length change the box smoothly, never with a jump.', '<b>高度走弹簧：</b>长短不同的版本切换时，框体平滑伸缩，不会跳动。'],
  ];
  static snippet = `// word-level diff: the longest common subsequence; everything else is "new"
const lcs = (a, b) => {
  const d = Array.from({length: a.length + 1}, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const same = new Set(); let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { same.add(j); i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++;
  }
  return same;                         // indexes in b that were already in a
};

// the box follows its content's height on a spring
box.animate([{height: from + 'px'}, {height: to + 'px'}], spring);`;

  static spring(k = 220, d = 26) {
    let x = 0, v = 0, t = 0; const pts = [0];
    while (t < 2) {
      for (let i = 0; i < 4; i++) { v += (-k * (x - 1) - d * v) / 240; x += v / 240; t += 1 / 240; }
      pts.push(+x.toFixed(4));
      if (Math.abs(x - 1) < 1e-3 && Math.abs(v) < 1e-2) break;
    }
    return {easing: `linear(${pts.join(', ')})`, duration: Math.round(t * 1000)};
  }
  static words = {
    en: {regen: 'Regenerate', prev: 'Previous version', next: 'Next version', writing: 'Writing a new version…', changed: n => `${n} words changed`},
    zh: {regen: '重新生成', prev: '上一个版本', next: '下一个版本', writing: '正在写新版本……', changed: n => `${n} 处改动`},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 10px; }
      .box { overflow: hidden; border-radius: 12px; background: #202020; box-shadow: inset 0 0 0 1px #2c2c2c; }
      .txt { padding: 10px 12px; font-size: 13.5px; line-height: 21px; color: #dadada; }
      .txt mark { background: none; color: inherit; border-radius: 3px; animation: new 2.4s ease-out; }
      @keyframes new { 0%, 30% { background: rgba(213,213,213,.3); color: #f5f5f5; } 100% { background: transparent; } }
      .caret { display: inline-block; width: 7px; height: 14px; margin-left: 2px; vertical-align: -2px; background: #e8e8e8; border-radius: 1px; animation: blink 1s steps(1) infinite; }
      @keyframes blink { 50% { opacity: 0; } }
      .bar { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #9a9a9a; }
      .pg { display: inline-flex; align-items: center; gap: 2px; font-variant-numeric: tabular-nums; color: #d8d8d8; }
      .pg button { all: unset; width: 24px; height: 24px; border-radius: 12px; display: grid; place-items: center; cursor: pointer; }
      .pg button::before { content: ''; width: 6px; height: 6px; border: solid currentColor; border-width: 0 0 1.6px 1.6px; transform: translateX(1.5px) rotate(45deg); }
      .pg button.nx::before { transform: translateX(-1.5px) rotate(-135deg); }
      .pg button:hover { background: #2a2a2a; } .pg button:disabled { opacity: .25; cursor: default; background: none; }
      .pg button:focus-visible { outline: 2px solid #c6c6c6; }
      .tag { height: 20px; padding: 0 8px; border-radius: 10px; background: #2a2a2a; color: #d0d0d0; display: inline-flex; align-items: center; font-size: 11.5px; white-space: nowrap; }
      .diff { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #9f9f9f; font-size: 11.5px; }
      .re { font: inherit; font-size: 12px; height: 26px; padding: 0 11px 0 9px; border-radius: 13px; border: 0; cursor: pointer; color: #e8e8e8; background: #2c2c2c; display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
      .re::before { content: '↻'; font-size: 13px; }
      .re:disabled { opacity: .4; cursor: default; } .re:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      @media (prefers-reduced-motion: reduce) { .txt mark, .caret { animation: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) .box[data-x] { overflow: visible; }
      :host([xray]) .pg button::before { content: ''; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .txt { font-size: 16px; line-height: 25px; padding: 12px 14px; }
      :host([compact]) .bar { font-size: 15px; gap: 8px; } :host([compact]) .diff { display: none; }
      :host([compact]) .pg button { width: 30px; height: 30px; } :host([compact]) .tag { height: 26px; font-size: 14px; padding: 0 10px; border-radius: 13px; }
      :host([compact]) .re { margin-left: auto; height: 34px; font-size: 15px; border-radius: 17px; padding: 0 14px 0 12px; }
    </style>
    <div class="card">
      <div class="box" data-x="height · spring"><div class="txt" data-x="LCS diff"></div></div>
      <div class="bar"><span class="pg" data-x="versions kept"><button class="pv"></button><span class="no">0 / 0</span><button class="nx"></button></span><span class="tag"></span><span class="diff"></span><button class="re"></button></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {box: $('.box'), txt: $('.txt'), pv: $('.pv'), nx: $('.nx'), no: $('.no'), tag: $('.tag'), diff: $('.diff'), re: $('.re')};
    this.$.pv.addEventListener('click', () => this.go(this.cur - 1));
    this.$.nx.addEventListener('click', () => this.go(this.cur + 1));
    this.$.re.addEventListener('click', () => this.dispatchEvent(new CustomEvent('regenerate', {bubbles: true, composed: true})));
    this.list = []; this.cur = -1; this.gen = 0;
  }
  get w() { return AiAnswerBranches.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }

  static tokens(t) { return /[　-鿿]/.test(t) ? [...t] : t.match(/\S+|\s+/g) || []; }
  static same(a, b) {
    const d = Array.from({length: a.length + 1}, () => new Uint16Array(b.length + 1));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    const s = new Set(); let i = 0, j = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { s.add(j); i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
    return s;
  }

  reset() { this.gen++; this.list = []; this.cur = -1; this.changed = 0; this.$.txt.replaceChildren(); this.$.box.style.height = ''; this.$.box.style.transition = ''; this.setAttribute('state', 'idle'); this.paint(); }
  versions(list) { this.reset(); this.list = list.map(v => ({...v})); this.setAttribute('state', 'ready'); this.show(this.list.length - 1, -1); }
  /** a new version streams in at the end */
  async add(v) {
    const gen = this.gen, from = this.cur; this.list.push({...v}); this.cur = this.list.length - 1;
    this.setAttribute('state', 'writing'); this.paint();
    const T = this.$.txt, still = matchMedia('(prefers-reduced-motion: reduce)').matches, toks = AiAnswerBranches.tokens(v.text);
    const prev = from >= 0 ? AiAnswerBranches.tokens(this.list[from].text) : [], keep = AiAnswerBranches.same(prev, toks);
    // hold the old height while the new version writes itself; grow only if it needs more room
    const B = this.$.box; B.style.height = `${B.offsetHeight}px`; B.style.transition = still ? '' : 'height .18s ease-out';
    const caret = document.createElement('i'); caret.className = 'caret'; T.replaceChildren(caret);
    for (let j = 0; j < toks.length; j++) {
      caret.before(this.piece(toks[j], !keep.has(j) && /\S/.test(toks[j]) && from >= 0));
      if (B.scrollHeight > B.offsetHeight) B.style.height = `${B.scrollHeight}px`;
      if (!still && /\S/.test(toks[j])) { await new Promise(r => setTimeout(r, 55)); if (gen !== this.gen) return; }
    }
    caret.remove(); B.style.transition = '';
    this.height(() => {});                                      // settle to the new text's own height
    this.changed = toks.filter((t, j) => !keep.has(j) && /\S/.test(t)).length;
    this.setAttribute('state', 'ready'); this.paint();
  }
  piece(t, isNew) { if (!isNew) return document.createTextNode(t); const m = document.createElement('mark'); m.textContent = t; return m; }
  go(i) {
    if (this.getAttribute('state') !== 'ready' || i < 0 || i >= this.list.length || i === this.cur) return;
    this.show(i, this.cur);
    this.dispatchEvent(new CustomEvent('change', {detail: {index: i}, bubbles: true, composed: true}));
  }
  /** show version i; light the words that differ from the version we came from */
  show(i, from) {
    this.cur = i;
    const toks = AiAnswerBranches.tokens(this.list[i].text), prev = from >= 0 ? AiAnswerBranches.tokens(this.list[from].text) : null;
    const keep = prev ? AiAnswerBranches.same(prev, toks) : null;
    this.height(() => {
      this.$.txt.replaceChildren(...toks.map((t, j) => this.piece(t, keep && !keep.has(j) && /\S/.test(t))));
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.$.txt.animate([{opacity: 0, transform: `translateX(${from > i ? -10 : 10}px)`}, {opacity: 1, transform: 'none'}], {duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)'});
    });
    this.changed = keep ? toks.filter((t, j) => !keep.has(j) && /\S/.test(t)).length : 0;
    this.paint();
  }
  height(change) {
    const B = this.$.box, a = B.offsetHeight; change(); B.style.height = 'auto'; const b = B.offsetHeight;
    if (a && Math.abs(a - b) > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) B.animate([{height: `${a}px`}, {height: `${b}px`}], AiAnswerBranches.spring());
  }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state'), v = this.list[this.cur], n = this.list.length;
    this.$.no.textContent = `${n ? this.cur + 1 : 0} / ${n}`;
    this.$.pv.disabled = st !== 'ready' || this.cur <= 0; this.$.nx.disabled = st !== 'ready' || this.cur >= n - 1;
    this.$.pv.setAttribute('aria-label', w.prev); this.$.nx.setAttribute('aria-label', w.next);
    this.$.tag.textContent = v?.tag || ''; this.$.tag.style.display = v?.tag ? '' : 'none';
    this.$.diff.textContent = st === 'writing' ? w.writing : this.changed ? w.changed(this.changed) : '';
    this.$.re.textContent = w.regen; this.$.re.disabled = st !== 'ready';
  }
}
customElements.define('ai-answer-branches', AiAnswerBranches);

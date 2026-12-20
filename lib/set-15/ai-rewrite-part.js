/* <ai-rewrite-part> — AI Moments 30 · Rewrite a Part 局部重写.
   When one sentence is wrong, you shouldn't have to regenerate the whole answer. Tap a sentence (or select text
   inside it): a small bar offers Shorter, Simpler, Warmer. Only that sentence is rewritten, in place, while the
   rest stays exactly as it was; Undo puts it back.
   API: load(sentences[]), select(i), rewrite(i, text) → Promise, undo(), reset(); events 'select' {index, how},
   'rewrite'. Attribute lang="en|zh". Self-contained. */
class AiRewritePart extends HTMLElement {
  static usage = 'el.load(["Kyoto is quiet in December.", …]); el.addEventListener("select", async e => el.rewrite(e.detail.index, await ask(e.detail.how)));';
  static notes = [
    ['<b>Only the part you point at:</b> one sentence is rewritten; everything around it stays word for word.', '<b>只改你指的那部分：</b>只重写一句，前后的内容一字不动。'],
    ['<b>The bar comes to the sentence:</b> it floats just above what you picked, with three common asks.', '<b>工具条跟着句子走：</b>浮在你选中的句子上方，提供三种常用改法。'],
    ['<b>Undo is always one tap:</b> the old sentence is kept until you move on.', '<b>撤销只需一点：</b>在你继续之前，原句一直保留着。'],
  ];
  static snippet = `// a sentence is a span; picking one floats the bar above its first line
const r = span.getClientRects()[0], box = text.getBoundingClientRect(), k = box.width / text.offsetWidth;
bar.style.left = clamp((r.left - box.left) / k, 0, text.offsetWidth - bar.offsetWidth) + 'px';
bar.style.top  = (r.top - box.top) / k - bar.offsetHeight - 6 + 'px';

// rewrite in place: old words fade out, new ones type in, the rest never moves
span.classList.add('busy');                        // a soft shimmer while it thinks
this.undoStack.push({i, text: span.textContent});
for (const w of words(text)) { span.append(w); await tick(); }

// a real text selection inside a sentence picks that sentence too
document.addEventListener('selectionchange', () => { … });`;

  static words = {
    en: {how: ['Shorter', 'Simpler', 'Warmer'], undo: 'Undo', hint: 'Tap a sentence to rewrite just that part', did: 'Rewrote 1 sentence · the rest is unchanged'},
    zh: {how: ['更短', '更易懂', '更亲切'], undo: '撤销', hint: '点一句话，只改写这一部分', did: '改写了 1 句 · 其余内容不变'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 14px 16px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 10px; }
      .txt { position: relative; margin-top: 22px; font-size: 13.5px; line-height: 22px; color: #d4d4d4; }
      .s { cursor: pointer; border-radius: 4px; transition: background .2s, color .2s; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
      .s:hover { background: rgba(255,255,255,.05); }
      .s.on { background: rgba(198,198,198,.16); color: #fff; }
      .s.busy { background: linear-gradient(90deg, rgba(198,198,198,.1), rgba(198,198,198,.28), rgba(198,198,198,.1)) 0 0 / 200% 100%; animation: sh 1s linear infinite; color: #a0a0a0; }
      @keyframes sh { to { background-position: -200% 0; } }
      .s.new { color: #f2f2f2; background: rgba(213,213,213,.14); }
      .s:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 1px; }
      .bar { position: absolute; z-index: 2; display: none; gap: 2px; padding: 3px; border-radius: 10px; background: #2d2d2d; box-shadow: 0 6px 18px rgba(0,0,0,.5), inset 0 0 0 1px #404040; }
      .bar.on { display: flex; animation: pop .2s cubic-bezier(.2,.8,.2,1); }
      @keyframes pop { from { opacity: 0; transform: translateY(4px); } }
      .bar button { all: unset; height: 24px; padding: 0 9px; border-radius: 7px; font-size: 12px; color: #e8e8e8; cursor: pointer; white-space: nowrap; }
      .bar button:hover, .bar button:focus-visible { background: #3d3d3d; }
      .foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; color: #7e7e7e; min-height: 28px; }
      .undo { font: inherit; font-size: 12px; height: 26px; padding: 0 12px; border-radius: 13px; border: 0; cursor: pointer; color: #e8e8e8; background: #2c2c2c; display: none; }
      :host([undo]) .undo { display: inline-block; } .undo:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host([undo]) .foot span { color: #b7b7b7; }
      @media (prefers-reduced-motion: reduce) { .s.busy, .bar.on { animation: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; }
      :host([xray]) .card::after { content: 'bar anchored to getClientRects()[0] · only one span changes'; position: absolute; left: 16px; top: 8px; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; }
      .card { position: relative; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .txt { font-size: 17px; line-height: 28px; margin-top: 30px; }
      :host([compact]) .bar button { height: 32px; font-size: 15px; padding: 0 11px; border-radius: 9px; }
      :host([compact]) .foot span { display: none; } :host([compact]) .foot { justify-content: flex-end; }
      :host([compact]) .undo { height: 34px; font-size: 15px; border-radius: 17px; padding: 0 16px; }
    </style>
    <div class="card">
      <div class="txt" data-x><div class="bar" role="toolbar"></div></div>
      <div class="foot"><span></span><button class="undo"></button></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {txt: $('.txt'), bar: $('.bar'), hint: $('.foot span'), undo: $('.undo')};
    this.$.txt.addEventListener('click', e => {
      const b = e.target.closest('.bar button'); if (b) { this.ask(+b.dataset.k); return; }
      const s = e.target.closest('.s'); this.select(s ? +s.dataset.i : -1);
    });
    this.$.txt.addEventListener('keydown', e => { const s = e.target.closest('.s'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); this.select(+s.dataset.i); } if (e.key === 'Escape') this.select(-1); });
    this.$.undo.addEventListener('click', () => this.undo());
    this.sel = () => {                                          // a real selection inside one sentence picks it
      const s = this.shadowRoot.getSelection?.() || document.getSelection(); if (!s || s.isCollapsed || !s.anchorNode) return;
      const sp = (s.anchorNode.nodeType === 3 ? s.anchorNode.parentElement : s.anchorNode)?.closest?.('.s');
      if (sp && this.shadowRoot.contains(sp)) this.select(+sp.dataset.i);
    };
    this.list = []; this.cur = -1; this.gen = 0; this.stack = [];
  }
  get w() { return AiRewritePart.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); document.addEventListener('selectionchange', this.sel); }
  disconnectedCallback() { document.removeEventListener('selectionchange', this.sel); }
  attributeChangedCallback() { this.paint(); }
  get spans() { return [...this.$.txt.querySelectorAll('.s')]; }

  reset() {
    this.gen++; this.list = []; this.cur = -1; this.stack = []; this.removeAttribute('undo');
    this.spans.forEach(s => s.remove()); [...this.$.txt.childNodes].forEach(n => n.nodeType === 3 && n.remove());
    this.$.bar.classList.remove('on'); this.setAttribute('state', 'idle'); this.paint();
  }
  load(sentences) {
    this.reset(); this.list = [...sentences];
    sentences.forEach((t, i) => { const s = document.createElement('span'); s.className = 's'; s.dataset.i = i; s.tabIndex = 0; s.textContent = t; this.$.txt.append(s, ' '); });
    this.setAttribute('state', 'ready'); this.paint();
  }
  /** pick a sentence; the bar floats above its first line */
  select(i) {
    if (this.getAttribute('state') === 'busy') return;
    this.cur = i; this.spans.forEach(s => s.classList.toggle('on', +s.dataset.i === i));
    const B = this.$.bar, s = this.spans[i];
    if (!s) { B.classList.remove('on'); return; }
    B.classList.add('on');
    const T = this.$.txt, box = T.getBoundingClientRect(), k = box.width / T.offsetWidth || 1, r = s.getClientRects()[0];
    if (!r) return;                                  // not laid out (hidden)
    B.style.left = `${Math.max(0, Math.min(T.offsetWidth - B.offsetWidth, (r.left - box.left) / k))}px`;
    B.style.top = `${(r.top - box.top) / k - B.offsetHeight - 5}px`;
  }
  ask(k) {
    if (this.cur < 0) return;
    this.$.bar.classList.remove('on');
    this.dispatchEvent(new CustomEvent('select', {detail: {index: this.cur, how: AiRewritePart.words.en.how[k].toLowerCase(), label: this.w.how[k]}, bubbles: true, composed: true}));
  }
  /** rewrite only sentence i, in place */
  async rewrite(i, text) {
    const s = this.spans[i]; if (!s) return; const gen = this.gen;
    this.$.bar.classList.remove('on'); this.setAttribute('state', 'busy'); s.classList.add('busy');
    this.stack.push({i, text: this.list[i]});
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    await new Promise(r => setTimeout(r, still ? 0 : 900)); if (gen !== this.gen) return;
    s.classList.remove('busy', 'on'); s.classList.add('new'); s.textContent = '';
    const parts = /[　-鿿]/.test(text) ? [...text] : text.match(/\S+\s*/g) || [];
    for (const p of parts) { s.append(p); if (!still) { await new Promise(r => setTimeout(r, 55)); if (gen !== this.gen) return; } }
    this.list[i] = text; this.cur = -1; this.setAttribute('state', 'ready'); this.setAttribute('undo', ''); this.paint();
    this.dispatchEvent(new CustomEvent('rewrite', {detail: {index: i, text}, bubbles: true, composed: true}));
  }
  undo() {
    const last = this.stack.pop(); if (!last || this.getAttribute('state') !== 'ready') return;
    const s = this.spans[last.i]; s.textContent = last.text; s.classList.remove('new'); this.list[last.i] = last.text;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) s.animate([{background: 'rgba(255,255,255,.18)'}, {background: 'transparent'}], {duration: 700});
    this.toggleAttribute('undo', this.stack.length > 0); this.paint();
  }
  paint() {
    if (!this.$) return;
    const w = this.w;
    this.$.bar.innerHTML = w.how.map((h, k) => `<button data-k="${k}">${h}</button>`).join('');
    this.$.hint.textContent = this.hasAttribute('undo') ? w.did : this.getAttribute('state') === 'idle' ? '' : w.hint;
    this.$.undo.textContent = w.undo;
  }
}
customElements.define('ai-rewrite-part', AiRewritePart);

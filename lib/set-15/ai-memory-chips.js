/* <ai-memory-chips> — AI Moments 35 · Memory Chips 记忆卡片.
   When the AI decides to remember something about you, it says so, in your words, right where it happened:
   "Remembered: you prefer km". A ring counts down a short Undo; after that the memory lives in a list you can
   open any time, where each one can be forgotten with one tap.
   API: say(text), remember(text), undo(), open(), close(), forget(i), reset(); events 'remember', 'forget'.
   Attribute lang="en|zh". Self-contained. */
class AiMemoryChips extends HTMLElement {
  static usage = 'el.say("Use km, not miles"); el.remember("You prefer km"); el.addEventListener("forget", e => drop(e.detail.text));';
  static notes = [
    ['<b>Never remembers in secret:</b> each memory appears where it was made, in plain words.', '<b>不会偷偷记住：</b>每条记忆都在产生的地方出现，用大白话写明。'],
    ['<b>Undo while it’s fresh:</b> a ring runs down for five seconds; tap Undo and it was never kept.', '<b>趁新鲜可以撤回：</b>圆环倒数五秒，点「撤回」就当没记过。'],
    ['<b>One place to forget:</b> the memory list shows everything kept; forgetting one is a single tap.', '<b>集中管理，一点即忘：</b>记忆列表展示所有内容，忘掉某条只需点一下。'],
  ];
  static snippet = `// a new memory: a chip in the conversation, with a ring that runs out
const C = 2 * Math.PI * 8;
ring.style.strokeDasharray = C;
ring.animate([{strokeDashoffset: 0}, {strokeDashoffset: C}], {duration: 5000, fill: 'forwards'})
  .onfinish = () => this.keep(chip);                    // only now is it really kept

// forget: struck through, then folded away
row.classList.add('gone');
row.animate([{height: row.offsetHeight + 'px'}, {height: '0px'}], {duration: 300, delay: 350}).onfinish = () => row.remove();`;

  static words = {
    en: {mem: 'Remembered', undo: 'Undo', undone: 'Not remembered', list: n => `Memory · ${n}`, close: 'Done', forget: 'Forget', empty: 'Nothing remembered yet'},
    zh: {mem: '已记住', undo: '撤回', undone: '已撤回，不会记住', list: n => `记忆 · ${n}`, close: '完成', forget: '忘掉', empty: '还没有记住任何内容'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 10px; position: relative; overflow: hidden; }
      .top { display: flex; justify-content: flex-end; }
      .mbtn { all: unset; height: 26px; padding: 0 11px; border-radius: 13px; font-size: 12px; color: #d8d8d8; box-shadow: inset 0 0 0 1px #3a3a3a; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
      .mbtn::before { content: ''; width: 8px; height: 8px; border-radius: 2px; box-shadow: inset 0 0 0 1.4px currentColor; }
      .mbtn:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      .mbtn.bump { animation: bump .5s cubic-bezier(.3,1.6,.5,1); }
      @keyframes bump { 40% { transform: scale(1.12); } }
      .log { flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: flex-end; gap: 8px; }
      .u { align-self: flex-end; max-width: 80%; padding: 7px 12px; border-radius: 14px 14px 4px 14px; background: #2c2c2c; font-size: 13px; animation: in .35s cubic-bezier(.2,.8,.2,1); }
      .chip { align-self: flex-start; display: inline-flex; align-items: center; gap: 8px; height: 32px; padding: 0 6px 0 10px; border-radius: 16px; background: #202020; box-shadow: inset 0 0 0 1px #3a3a3a; font-size: 12.5px; animation: in .4s cubic-bezier(.2,.8,.2,1); max-width: 100%; box-sizing: border-box; }
      .chip b { font-weight: 600; white-space: nowrap; } .chip span { color: #cfcfcf; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
      .chip svg { width: 18px; height: 18px; flex: none; transform: rotate(-90deg); }
      .chip circle { fill: none; stroke-width: 2; } .chip .tr { stroke: #3a3a3a; } .chip .rg { stroke: #f2f2f2; }
      .chip button { all: unset; height: 22px; padding: 0 9px; border-radius: 11px; background: #f2f2f2; color: #111; font-size: 11.5px; font-weight: 600; cursor: pointer; white-space: nowrap; }
      .chip button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      .chip.kept svg, .chip.kept button { display: none; }
      .chip.undone { opacity: .5; } .chip.undone span { text-decoration: line-through; } .chip.undone svg, .chip.undone button { display: none; }
      @keyframes in { from { opacity: 0; transform: translateY(8px); } }
      .sheet { position: absolute; left: 0; right: 0; bottom: 0; padding: 12px 14px 14px; border-radius: 16px 16px 0 0; background: #222; box-shadow: 0 -10px 30px rgba(0,0,0,.5), inset 0 1px 0 #333;
        display: flex; flex-direction: column; gap: 6px; transform: translateY(105%); transition: transform .4s cubic-bezier(.2,.9,.2,1); }
      :host([open]) .sheet { transform: none; }
      .sh { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; color: #9a9a9a; }
      .sh button { all: unset; font-size: 12.5px; color: #f2f2f2; cursor: pointer; font-weight: 600; }
      ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; }
      li { display: flex; align-items: center; gap: 8px; height: 32px; font-size: 13px; overflow: hidden; border-top: 1px solid #2e2e2e; }
      li:first-child { border-top: 0; }
      li span { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color .3s; }
      li button { all: unset; height: 24px; padding: 0 10px; border-radius: 12px; font-size: 12px; color: #bdbdbd; box-shadow: inset 0 0 0 1px #3a3a3a; cursor: pointer; }
      li button:focus-visible, .sh button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      li.gone span { color: #5e5e5e; text-decoration: line-through; } li.gone button { visibility: hidden; }
      li.new span { font-weight: 600; }
      .none { font-size: 12.5px; color: #6e6e6e; padding: 6px 0; }
      @media (prefers-reduced-motion: reduce) { .u, .chip, .mbtn.bump { animation: none; } .sheet { transition: none; } }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; gap: 12px; }
      :host([compact]) .top { position: absolute; right: 14px; top: 8px; }
      :host([compact]) .mbtn { height: 30px; font-size: 14px; padding: 0 13px; border-radius: 15px; }
      :host([compact]) .u { font-size: 16px; padding: 9px 14px; }
      :host([compact]) .chip { height: 42px; font-size: 15px; padding: 0 7px 0 13px; border-radius: 21px; gap: 10px; }
      :host([compact]) .chip svg { width: 24px; height: 24px; }
      :host([compact]) .chip button { height: 30px; font-size: 14px; padding: 0 12px; border-radius: 15px; }
      :host([compact]) .sheet { padding: 14px 16px 16px; } :host([compact]) .sh, :host([compact]) .sh button { font-size: 15px; }
      :host([compact]) li { height: 40px; font-size: 15px; } :host([compact]) li button { height: 30px; font-size: 14px; border-radius: 15px; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
    </style>
    <div class="card">
      <div class="top"><button class="mbtn" data-x="all in one place"></button></div>
      <div class="log" data-x="said where it happened"></div>
      <div class="sheet" role="dialog"><div class="sh"><span></span><button class="cl"></button></div><ul></ul><div class="none"></div></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {mbtn: $('.mbtn'), log: $('.log'), sh: $('.sh span'), cl: $('.cl'), ul: $('ul'), none: $('.none')};
    this.$.mbtn.addEventListener('click', () => this.open());
    this.$.cl.addEventListener('click', () => this.close());
    this.$.ul.addEventListener('click', e => { const b = e.target.closest('button'); if (b) this.forget([...this.$.ul.children].indexOf(b.closest('li'))); });
    this.$.log.addEventListener('click', e => { if (e.target.closest('.chip button')) this.undo(); });
    this.items = []; this.pending = null;
  }
  get w() { return AiMemoryChips.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }

  reset(seed = []) {
    this.pending?.anim.cancel(); this.pending = null; this.removeAttribute('open');
    this.items = seed.map(text => ({text})); this.$.log.replaceChildren(); this.setAttribute('state', 'ready'); this.paint();
  }
  /** what the person said, for context */
  say(text) {
    const b = document.createElement('div'); b.className = 'u'; b.textContent = text; this.$.log.append(b);
    while (this.$.log.children.length > 3) this.$.log.firstElementChild.remove();
  }
  /** a new memory: shown where it was made, with a five-second undo */
  remember(text) {
    if (this.pending) this.keep();
    const c = document.createElement('div'); c.className = 'chip';
    c.innerHTML = '<svg viewBox="0 0 20 20"><circle class="tr" cx="10" cy="10" r="8"/><circle class="rg" cx="10" cy="10" r="8"/></svg><b></b><span></span><button></button>';
    c.querySelector('span').textContent = text; this.$.log.append(c);
    const rg = c.querySelector('.rg'), C = 2 * Math.PI * 8; rg.style.strokeDasharray = C;
    const anim = rg.animate([{strokeDashoffset: 0}, {strokeDashoffset: C}], {duration: 5000, fill: 'forwards'});
    this.pending = {text, chip: c, anim}; anim.onfinish = () => this.keep();
    this.paint();
  }
  keep() {
    const p = this.pending; if (!p) return; this.pending = null; p.anim.onfinish = null;
    p.chip.classList.add('kept'); this.items.unshift({text: p.text, fresh: true}); this.paint();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { this.$.mbtn.classList.remove('bump'); void this.$.mbtn.offsetWidth; this.$.mbtn.classList.add('bump'); }
    this.dispatchEvent(new CustomEvent('remember', {detail: {text: p.text}, bubbles: true, composed: true}));
  }
  undo() {
    const p = this.pending; if (!p) return; this.pending = null; p.anim.cancel();
    p.chip.classList.add('undone'); this.paint();
  }
  open() { this.toggleAttribute('open', true); this.paint(); }
  close() { this.removeAttribute('open'); this.items.forEach(i => (i.fresh = false)); this.paint(); }
  forget(i) {
    const it = this.items[i], li = this.$.ul.children[i]; if (!it || !li || li.classList.contains('gone')) return;
    li.classList.add('gone');
    const done = () => { this.items.splice(this.items.indexOf(it), 1); this.paint(); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) done();
    else li.animate([{height: `${li.offsetHeight}px`}, {height: '0px'}], {duration: 300, delay: 450, easing: 'ease-in', fill: 'forwards'}).onfinish = done;
    this.dispatchEvent(new CustomEvent('forget', {detail: {text: it.text}, bubbles: true, composed: true}));
  }
  paint() {
    if (!this.$) return;
    const w = this.w;
    this.$.mbtn.textContent = w.list(this.items.length);
    this.$.sh.textContent = w.list(this.items.length); this.$.cl.textContent = w.close;
    this.$.log.querySelectorAll('.chip').forEach(c => { c.querySelector('b').textContent = c.classList.contains('undone') ? w.undone : w.mem; c.querySelector('button').textContent = w.undo; });
    this.$.ul.replaceChildren(...this.items.map(it => {
      const li = document.createElement('li'); li.className = it.fresh ? 'new' : ''; li.innerHTML = '<span></span><button></button>';
      li.firstChild.textContent = it.text; li.lastChild.textContent = w.forget; return li;
    }));
    this.$.none.textContent = this.items.length ? '' : w.empty;
  }
}
customElements.define('ai-memory-chips', AiMemoryChips);

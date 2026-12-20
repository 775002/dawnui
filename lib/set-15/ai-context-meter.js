/* <ai-context-meter> — AI Moments 08 · Context Meter 上下文用量.
   An AI can only keep so much in mind. This shows how full it is, split by what's using it (instructions, files,
   the conversation), and — before anything is lost — which messages will be forgotten first: they fade and are
   marked. "Summarize older messages" folds them into one short note and gives the room back.
   el.parts = {system, files}; el.add(text, tokens); el.summarize(); el.limit; event 'summarize'. */
class AiContextMeter extends HTMLElement {
  static usage = 'el.limit = 8000; el.parts = {system: 600, files: 2400}; el.add("message", 420); el.addEventListener("summarize", …)';
  static notes = [
    ['<b>Says what will be forgotten, before it is:</b> the oldest messages fade and are marked first.', '<b>先说清会忘掉什么：</b>最早的消息先变淡并被标出。'],
    ['<b>Split by source:</b> instructions, files and conversation each take their own share of the bar.', '<b>按来源拆分：</b>指令、文件、对话各占一段。'],
    ['<b>A way out:</b> summarizing folds old messages into one note and the bar shrinks back.', '<b>留有出路：</b>把旧消息总结成一条，进度条随之缩回。'],
  ];
  static snippet = `// who will be forgotten first: walk from the oldest until it fits again
let over = used - this.limit * 0.9;
for (const m of this.msgs) { m.el.classList.toggle('fading', over > 0); over -= m.tokens; }

// three segments, one bar, each sized by its share
seg.style.flexBasis = (tokens / this.limit * 100) + '%';

// summarize: old messages fold into one note, the bar gives the room back
old.forEach(m => m.el.animate([{height: h + 'px'}, {height: 0, opacity: 0}], 260));`;
  static words = {
    en: {title: 'Memory', of: (a, b) => `${a}k of ${b}k`, sys: 'Instructions', files: 'Files', chat: 'Conversation', fade: 'will be forgotten first', sum: 'Summarize older messages', note: n => `Summary of ${n} earlier messages`},
    zh: {title: '记忆', of: (a, b) => `${a}k / ${b}k`, sys: '指令', files: '文件', chat: '对话', fade: '会最先被忘掉', sum: '总结较早的消息', note: n => `前 ${n} 条消息的摘要`},
  };
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .top { display: flex; justify-content: space-between; font-size: 12.5px; color: #9a9a9a; font-variant-numeric: tabular-nums; }
      .top b { color: #e6e6e6; font-weight: 600; } .top b.warn { color: #b6b6b6; }
      .bar { display: flex; height: 8px; border-radius: 4px; background: #262626; overflow: hidden; gap: 2px; }
      .bar i { flex: 0 0 0%; transition: flex-basis .5s cubic-bezier(.2,1.1,.3,1); }
      .bar .s { background: #6a6a6a; } .bar .f { background: #a8a8a8; } .bar .c { background: #f2f2f2; } .bar.warn .c { background: #b6b6b6; }
      .lg { display: flex; gap: 12px; font-size: 11px; color: #8a8a8a; } .lg span::before { content: ''; display: inline-block; width: 7px; height: 7px; border-radius: 2px; margin-right: 5px; background: var(--c); }
      .msgs { flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px; }
      .m { display: flex; align-items: center; gap: 8px; font-size: 12px; color: #cfcfcf; padding: 4px 8px; border-radius: 8px; background: #202020; transition: opacity .4s, background .3s; overflow: hidden; }
      .m span { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .m em { font-style: normal; font-size: 11px; color: #7a7a7a; font-variant-numeric: tabular-nums; }
      .m.fading { opacity: .45; background: repeating-linear-gradient(135deg, #202020 0 6px, #262626 6px 12px); }
      .m.fading::after { content: attr(data-fade); font-size: 10px; color: #b6b6b6; white-space: nowrap; }
      .m.note { background: #2a2a2a; color: #e6e6e6; } .m.note::before { content: '≡'; color: #9a9a9a; }
      button { font: inherit; font-size: 12.5px; height: 28px; border-radius: 14px; border: 0; cursor: pointer; background: #262626; color: #ececec; box-shadow: inset 0 0 0 1px #3a3a3a; transition: background .2s, color .2s; }
      :host([warn]) button { background: #f2f2f2; color: #111; box-shadow: none; }
      button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { gap: 12px; }
      :host([compact]) .top { font-size: 17px; } :host([compact]) .bar { height: 14px; border-radius: 7px; }
      :host([compact]) .lg { display: none; }
      :host([compact]) .m { font-size: 15px; padding: 7px 10px; } :host([compact]) .m em { font-size: 13px; }
      :host([compact]) .m:nth-last-child(n+4) { display: none; }
      :host([compact]) .m.fading::after { font-size: 12px; }
      :host([compact]) button { height: 40px; font-size: 16px; border-radius: 20px; }
    </style>
    <div class="card"><div class="top"><span class="t"></span><b class="u"></b></div>
      <div class="bar" data-x="split by source"><i class="s"></i><i class="f"></i><i class="c"></i></div>
      <div class="lg"><span class="ls" style="--c:#6a6a6a"></span><span class="lf" style="--c:#a8a8a8"></span><span class="lc" style="--c:#f2f2f2"></span></div>
      <div class="msgs" data-x="oldest fade first"></div><button data-x="gives room back"></button></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {t: $('.t'), u: $('.u'), bar: $('.bar'), s: $('.s'), f: $('.f'), c: $('.c'), ls: $('.ls'), lf: $('.lf'), lc: $('.lc'), msgs: $('.msgs'), btn: $('button')};
    this.$.btn.addEventListener('click', () => this.summarize());
    this.limit = 8000; this.parts = {system: 600, files: 2400}; this.msgs = [];
  }
  get w() { return AiContextMeter.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  attributeChangedCallback() { this.paint(); }
  connectedCallback() { this.paint(); }
  add(text, tokens) {
    const el = document.createElement('div'); el.className = 'm'; el.innerHTML = '<span></span><em></em>';
    el.firstChild.textContent = text; el.lastChild.textContent = `${(tokens / 1000).toFixed(1)}k`;
    this.$.msgs.append(el); this.msgs.push({el, tokens});
    el.animate([{opacity: 0, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none'}], 260);
    this.paint();
  }
  summarize() {
    const old = this.msgs.filter(m => m.el.classList.contains('fading')), keep = old.length ? old : this.msgs.slice(0, Math.max(0, this.msgs.length - 1));
    if (!keep.length) return;
    keep.forEach(m => { const h = m.el.offsetHeight; m.el.animate([{height: `${h}px`, opacity: 0.45}, {height: '0px', opacity: 0, paddingTop: 0, paddingBottom: 0}], {duration: 260}).onfinish = () => m.el.remove(); });
    const tokens = Math.round(keep.reduce((a, m) => a + m.tokens, 0) * 0.15);
    this.msgs = this.msgs.filter(m => !keep.includes(m));
    const n = document.createElement('div'); n.className = 'm note'; n.innerHTML = '<span></span><em></em>';
    n.firstChild.textContent = this.w.note(keep.length); n.lastChild.textContent = `${(tokens / 1000).toFixed(1)}k`;
    setTimeout(() => { this.$.msgs.prepend(n); n.animate([{opacity: 0}, {opacity: 1}], 300); }, 240);
    this.msgs.unshift({el: n, tokens, note: true});
    this.paint(); this.dispatchEvent(new CustomEvent('summarize', {bubbles: true, composed: true}));
  }
  reset() { this.msgs = []; this.$.msgs.replaceChildren(); this.paint(); }
  paint() {
    if (!this.$) return; const w = this.w, chat = this.msgs.reduce((a, m) => a + m.tokens, 0), used = this.parts.system + this.parts.files + chat, L = this.limit;
    this.$.t.textContent = w.title; this.$.u.textContent = w.of((used / 1000).toFixed(1), L / 1000);
    this.$.s.style.flexBasis = `${this.parts.system / L * 100}%`; this.$.f.style.flexBasis = `${this.parts.files / L * 100}%`; this.$.c.style.flexBasis = `${chat / L * 100}%`;
    const warn = used / L > 0.85; this.toggleAttribute('warn', warn); this.$.bar.classList.toggle('warn', warn); this.$.u.classList.toggle('warn', warn);
    let over = used - L * 0.85;                                            // the oldest go first, until it fits again
    this.msgs.forEach(m => { m.el.classList.toggle('fading', over > 0 && !m.note); m.el.dataset.fade = w.fade; if (!m.note) over -= m.tokens; });
    this.$.ls.textContent = w.sys; this.$.lf.textContent = w.files; this.$.lc.textContent = w.chat; this.$.btn.textContent = w.sum;
  }
}
customElements.define('ai-context-meter', AiContextMeter);

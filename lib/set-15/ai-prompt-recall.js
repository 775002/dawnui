/* <ai-prompt-recall> — AI Moments 11 · Prompt Recall 历史提问.
   Press ↑ in an empty box and your earlier prompts fan out above it, newest nearest; ↑ ↓ walk through them, Enter
   brings one back into the box to edit and resend, Esc puts them away. Like a terminal's history, but you can see
   where you are in it.
   el.history = ['…', …]; event 'recall' {text}. Attribute lang="en|zh". Self-contained. */
class AiPromptRecall extends HTMLElement {
  static usage = 'el.history = previousPrompts; el.addEventListener("recall", e => …)';
  static notes = [
    ['<b>↑ in an empty box:</b> history opens only when you aren\'t typing, so it never interrupts.', '<b>空输入框按 ↑：</b>只有在没在输入时才打开历史，不会打断你。'],
    ['<b>You can see where you are:</b> the cards fan out, newest nearest, the current one lifted.', '<b>知道自己在哪：</b>卡片展开，最新的最近，当前那张浮起。'],
    ['<b>Recall to edit, not resend:</b> Enter puts it back in the box with the caret at the end.', '<b>召回是为了修改：</b>回车只放回输入框，光标在末尾。'],
  ];
  static snippet = `// ↑ only opens history when the box is empty, so typing is never hijacked
if (e.key === 'ArrowUp' && (!input.value || this.open)) {
  e.preventDefault(); this.open = true; this.at = Math.min(this.at + 1, this.history.length - 1);
}

// fan the cards out: newest nearest, the current one lifted
cards.forEach((c, i) => {
  const d = i - this.at;
  c.style.transform = \`translateY(\${-i * 30}px) scale(\${1 - Math.abs(d) * 0.04})\`;
  c.classList.toggle('on', d === 0);
});`;
  static words = {
    en: {ph: 'Ask… (↑ for earlier prompts)', hint: '↑ ↓ to move · Enter to edit · Esc', hist: ['Summarize the Q3 report in five bullets', 'Find a 3-night hotel in Kyoto under ¥1,500', 'Translate this email into Japanese']},
    zh: {ph: '提问……（↑ 查看之前的提问）', hint: '↑ ↓ 切换 · 回车编辑 · Esc', hist: ['用五条要点总结 Q3 报告', '在京都找一家三晚 ¥1,500 以内的酒店', '把这封邮件翻译成日语']},
  };
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .stack { flex: 1; position: relative; }
      .h { position: absolute; left: 0; right: 0; bottom: 0; height: 30px; border-radius: 10px; background: #242424; box-shadow: inset 0 0 0 1px #333; padding: 0 12px; display: flex; align-items: center;
        font-size: 12.5px; color: #9a9a9a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: transform .35s cubic-bezier(.2,1.25,.3,1), opacity .25s, background .2s, color .2s; transform-origin: 50% 100%; cursor: pointer; }
      :host(:not([open])) .h { opacity: 0; transform: translateY(20px) scale(.95) !important; pointer-events: none; }
      .h.on { background: #f2f2f2; color: #111; box-shadow: 0 8px 18px rgba(0,0,0,.5); }
      .hint { font-size: 11px; color: #6e6e6e; height: 14px; opacity: 0; transition: opacity .2s; } :host([open]) .hint { opacity: 1; }
      .box { border-radius: 16px; background: #202020; box-shadow: inset 0 0 0 1px #333; padding: 0 12px; height: 40px; display: flex; align-items: center; }
      input { all: unset; flex: 1; min-width: 0; font: inherit; color: #f0f0f0; } input::placeholder { color: #6e6e6e; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .hint { display: none; }
      :host([compact]) .h { font-size: 15px; }
      :host([compact]) .box { height: 50px; border-radius: 25px; padding: 0 16px; } :host([compact]) .box input { font-size: 17px; }
    </style>
    <div class="card"><div class="stack" data-x="fan · current lifted"></div><div class="hint"></div><div class="box" data-x="↑ only when empty"><input></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {stack: $('.stack'), hint: $('.hint'), input: $('input')};
    this.at = -1;
    this.$.input.addEventListener('keydown', e => this.key(e));
  }
  get w() { return AiPromptRecall.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  get history() { return this._h || this.w.hist; }
  set history(h) { this._h = h; this.render(); }
  attributeChangedCallback() { this.render(); }
  connectedCallback() { this.render(); }
  render() {
    if (!this.$) return; const w = this.w;
    this.$.input.placeholder = w.ph; this.$.hint.textContent = w.hint;
    this.$.stack.innerHTML = '';
    [...this.history].reverse().forEach((t, i) => { const d = document.createElement('div'); d.className = 'h'; d.textContent = t; d.addEventListener('click', () => { this.at = i; this.pick(); }); this.$.stack.append(d); });
    this.lay();
  }
  key(e) {
    const n = this.history.length, open = this.hasAttribute('open');
    if (e.key === 'ArrowUp' && (!this.$.input.value || open)) { e.preventDefault(); this.toggleAttribute('open', true); this.at = Math.min(this.at + 1, n - 1); this.lay(); }
    else if (e.key === 'ArrowDown' && open) { e.preventDefault(); this.at = Math.max(this.at - 1, 0); this.lay(); }
    else if (e.key === 'Enter' && open) { e.preventDefault(); this.pick(); }
    else if (e.key === 'Escape' && open) { this.close(); }
  }
  /** fan out: newest nearest the box, the current one lifted */
  lay() {
    [...this.$.stack.children].forEach((c, i) => {
      const d = i - this.at;
      c.style.transform = `translateY(${-i * 34}px) scale(${(1 - Math.abs(d) * 0.04).toFixed(3)})`;
      c.style.zIndex = String(10 - Math.abs(d)); c.classList.toggle('on', d === 0);
    });
  }
  pick() {
    const t = [...this.history].reverse()[this.at]; if (t === undefined) return;
    this.$.input.value = t; this.close();
    this.$.input.animate([{color: '#c6c6c6'}, {color: '#f0f0f0'}], 700);
    this.dispatchEvent(new CustomEvent('recall', {detail: {text: t}, bubbles: true, composed: true}));
  }
  close() { this.removeAttribute('open'); this.at = -1; this.lay(); }
  /** demo / app hook: press a key in the box */
  press(key) { this.key(new KeyboardEvent('keydown', {key})); }
  reset() { this.$.input.value = ''; this.close(); }
}
customElements.define('ai-prompt-recall', AiPromptRecall);

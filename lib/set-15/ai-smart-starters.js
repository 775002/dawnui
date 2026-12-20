/* <ai-smart-starters> — AI Moments 07 · Smart Starters 智能开场.
   Suggestions that fit what you're looking at: open a report and they're about the report; open your calendar and
   they're about your week. Tapping one fills the box but never sends it, so you can change a word first — the send
   button simply lights up. When the context changes, the old suggestions leave and the new ones arrive one by one.
   el.contexts = [{id, label, starters: []}]; el.context = id; event 'fill' {text}. Attribute lang="en|zh". */
class AiSmartStarters extends HTMLElement {
  static usage = 'el.contexts = [{id: "pdf", label: "Q3-report.pdf", starters: ["Summarize…", …]}]; el.context = "pdf"';
  static notes = [
    ['<b>Fits what\'s on screen:</b> suggestions come from the current context, not a fixed list.', '<b>贴合眼前的内容：</b>建议来自当前上下文，而不是固定列表。'],
    ['<b>Fills, never sends:</b> a tap puts the text in the box so you can edit it; send just lights up.', '<b>只填入，不发送：</b>点一下把文字放进输入框，你还可以改；发送键只是亮起。'],
    ['<b>Changes gently:</b> old suggestions leave, new ones arrive one after another.', '<b>平滑切换：</b>旧建议离开，新建议依次到来。'],
  ];
  static snippet = `// a tap fills the box — it never sends
chip.addEventListener('click', () => {
  input.value = text; input.focus();
  input.setSelectionRange(text.length, text.length);   // caret at the end, ready to edit
  this.toggleAttribute('ready', true);                 // the send button lights up, nothing more
});

// a new context: the old chips leave, the new ones arrive one by one
old.forEach(c => c.animate([{opacity: 1}, {opacity: 0, transform: 'translateY(-6px)'}], 150));
fresh.forEach((c, i) => c.animate([{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}],
  {duration: 320, delay: 140 + i * 60, fill: 'backwards'}));`;
  static words = {
    en: {viewing: 'Looking at', ph: 'Ask about it…', ctx: [['pdf', 'Q3-report.pdf', ['Summarize the key numbers', 'What changed since Q2?', 'Draft an email to the team']], ['cal', 'Your week', ['What can I move to free Friday?', 'Find an hour for deep work', 'Summarize my meetings']]]},
    zh: {viewing: '正在看', ph: '就它提个问题……', ctx: [['pdf', 'Q3 报告.pdf', ['总结关键数字', '和 Q2 相比有什么变化？', '给团队写一封邮件']], ['cal', '你这一周', ['哪些安排能挪开，把周五空出来？', '找一小时专注工作', '总结我的会议']]]},
  };
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 9px; }
      .ctx { display: flex; gap: 6px; align-items: center; font-size: 12px; color: #8a8a8a; }
      .ctx button { font: inherit; font-size: 12px; height: 24px; padding: 0 10px; border-radius: 12px; border: 0; cursor: pointer; background: transparent; color: #9a9a9a; box-shadow: inset 0 0 0 1px #333; }
      .ctx button.on { background: #2e2e2e; color: #f2f2f2; box-shadow: inset 0 0 0 1px #4a4a4a; }
      .chips { flex: 1; display: flex; flex-direction: column; gap: 6px; align-items: flex-start; justify-content: flex-end; }
      .chip { font: inherit; font-size: 13px; text-align: left; padding: 6px 11px; border-radius: 12px; border: 0; cursor: pointer; background: #232323; color: #e6e6e6; box-shadow: inset 0 0 0 1px #343434; }
      .chip:hover { background: #2b2b2b; } .chip::before { content: '↗ '; color: #7a7a7a; }
      .box { border-radius: 16px; background: #202020; box-shadow: inset 0 0 0 1px #333; padding: 0 6px 0 12px; height: 40px; display: flex; align-items: center; gap: 8px; }
      input { all: unset; flex: 1; min-width: 0; font: inherit; color: #f0f0f0; } input::placeholder { color: #6e6e6e; }
      .go { width: 28px; height: 28px; border-radius: 50%; border: 0; background: #3a3a3a; color: #777; cursor: pointer; font-size: 15px; transition: background .25s, color .25s, transform .3s cubic-bezier(.2,1.6,.4,1); }
      :host([ready]) .go { background: #f2f2f2; color: #111; transform: scale(1.08); }
      button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { gap: 10px; }
      :host([compact]) .ctx { display: none; }
      :host([compact]) .chips { gap: 8px; }
      :host([compact]) .chip { font-size: 16px; padding: 9px 14px; border-radius: 16px; }
      :host([compact]) .chip:nth-child(n+4) { display: none; }
      :host([compact]) .box { height: 50px; border-radius: 25px; padding: 0 8px 0 16px; } :host([compact]) .box input { font-size: 17px; }
      :host([compact]) .go { width: 36px; height: 36px; font-size: 18px; }
    </style>
    <div class="card"><div class="ctx" data-x="context"></div><div class="chips" data-x="from what's on screen"></div>
      <div class="box"><input><button class="go" aria-label="Send" data-x="lights, never sends">↑</button></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {ctx: $('.ctx'), chips: $('.chips'), input: $('input'), go: $('.go')};
    this.$.input.addEventListener('input', () => this.toggleAttribute('ready', !!this.$.input.value.trim()));
    this._ctx = 'pdf';
  }
  get w() { return AiSmartStarters.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  get contexts() { return this._c || this.w.ctx.map(([id, label, starters]) => ({id, label, starters})); }
  set contexts(c) { this._c = c; this.render(); }
  get context() { return this._ctx; }
  set context(id) { if (id === this._ctx) return; this._ctx = id; this.chips(true); this.tabs(); }
  attributeChangedCallback() { this.render(); }
  connectedCallback() { this.render(); }
  render() { if (!this.$) return; this.$.input.placeholder = this.w.ph; this.tabs(); this.chips(false); }
  tabs() {
    this.$.ctx.innerHTML = `<span></span>`; this.$.ctx.firstChild.textContent = this.w.viewing;
    this.contexts.forEach(c => { const b = document.createElement('button'); b.textContent = c.label; b.className = c.id === this._ctx ? 'on' : ''; b.addEventListener('click', () => (this.context = c.id)); this.$.ctx.append(b); });
  }
  chips(anim) {
    const c = this.contexts.find(x => x.id === this._ctx) || this.contexts[0], box = this.$.chips;
    const old = [...box.children];
    old.forEach(o => { if (anim) o.animate([{opacity: 1}, {opacity: 0, transform: 'translateY(-6px)'}], 150).onfinish = () => o.remove(); else o.remove(); });
    c.starters.forEach((t, i) => {
      const b = document.createElement('button'); b.className = 'chip'; b.textContent = t; box.append(b);
      b.addEventListener('click', e => this.fill(t, e.isTrusted));
      if (anim) b.animate([{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 320, delay: 140 + i * 60, fill: 'backwards', easing: 'cubic-bezier(.2,1.2,.3,1)'});
    });
  }
  fill(text, focus = true) {
    const inp = this.$.input; inp.value = text;
    if (focus) { inp.focus({preventScroll: true}); inp.setSelectionRange(text.length, text.length); }   // a person tapped: caret at the end, ready to edit
    inp.animate([{color: '#c6c6c6'}, {color: '#f0f0f0'}], 700);
    this.toggleAttribute('ready', true);
    this.dispatchEvent(new CustomEvent('fill', {detail: {text}, bubbles: true, composed: true}));
  }
  reset() { this.$.input.value = ''; this.toggleAttribute('ready', false); this._ctx = 'pdf'; this.render(); }
}
customElements.define('ai-smart-starters', AiSmartStarters);

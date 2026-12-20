/* <ai-prompt-composer> — AI Moments 01 · Prompt Composer 输入框.
   The box you talk to an AI through. It grows with your text (up to four lines, then scrolls), Enter sends and
   Shift+Enter starts a new line, and what you send rises out of the box into the conversation. While the AI answers,
   the send button becomes Stop in the same place, so you never hunt for it.
   API: send(), reply(text), done(); events 'send' {text}, 'stop'. Attribute lang="en|zh". Self-contained. */
class AiPromptComposer extends HTMLElement {
  static usage = 'el.addEventListener("send", e => ask(e.detail.text)); … el.reply(answer); el.done();';
  static notes = [
    ['<b>Grows with you:</b> the box takes the height of its text, up to four lines, then scrolls.', '<b>随内容长高：</b>输入框跟随文字长高，最多四行，之后滚动。'],
    ['<b>Send and Stop share one place:</b> while it answers, the same button stops it.', '<b>发送与停止同一位置：</b>回答时，同一个按钮就是「停止」。'],
    ['<b>Enter sends, Shift+Enter breaks the line,</b> and typing in Chinese/Japanese is never cut short (isComposing).', '<b>回车发送，Shift+回车换行，</b>中文输入法选词时不会误发（isComposing）。'],
  ];
  static snippet = `// the box grows with its text, up to four lines
ta.style.height = 'auto';
ta.style.height = Math.min(ta.scrollHeight, LINE * 4) + 'px';

// Enter sends — but not while an input method is composing a word
ta.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); this.send(); }
});

// what you send rises out of the box (FLIP: start where the box is, end in the list)
const dy = box.getBoundingClientRect().top - bubble.getBoundingClientRect().top;
bubble.animate([{transform: \`translateY(\${dy}px)\`, opacity: .4}, {transform: 'none', opacity: 1}], spring);

// one button, two jobs
this.toggleAttribute('busy', true);   // send ↑ becomes stop ■`;
  static words = {
    en: {ph: 'Ask anything…', model: 'Swift', hint: 'Enter to send · Shift+Enter for a new line', stop: 'Stop', send: 'Send', stopped: 'Stopped'},
    zh: {ph: '想问点什么……', model: '迅捷', hint: '回车发送 · Shift+回车换行', stop: '停止', send: '发送', stopped: '已停止'},
  };
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.45 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .log { flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; gap: 6px; }
      .b { max-width: 82%; padding: 6px 10px; border-radius: 13px; font-size: 13px; }
      .b.u { align-self: flex-end; background: #2c2c2c; border-bottom-right-radius: 4px; }
      .b.a { align-self: flex-start; background: transparent; color: #cfcfcf; padding-left: 0; }
      .b.dots::after { content: '•••'; letter-spacing: 3px; animation: d 1s infinite; }
      @keyframes d { 50% { opacity: .3; } }
      .box { border-radius: 16px; background: #202020; box-shadow: inset 0 0 0 1px #333; padding: 8px 8px 8px 14px; display: flex; flex-direction: column; gap: 6px; transition: box-shadow .2s; }
      .box:focus-within { box-shadow: inset 0 0 0 1px #6a6a6a; }
      textarea { all: unset; display: block; width: 100%; resize: none; font: inherit; color: #f0f0f0; line-height: 20px; height: 20px; overflow-y: auto; transition: height .18s ease-out; white-space: pre-wrap; word-break: break-word; }
      textarea::placeholder { color: #6e6e6e; }
      .row { display: flex; align-items: center; gap: 8px; }
      .att { width: 26px; height: 26px; border-radius: 50%; border: 0; background: #2c2c2c; color: #cfcfcf; font-size: 16px; line-height: 26px; cursor: pointer; padding: 0; }
      .model { font-size: 12px; color: #9a9a9a; padding: 3px 8px; border-radius: 10px; background: #262626; }
      .hint { flex: 1; font-size: 11px; color: #6a6a6a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .go { width: 30px; height: 30px; border-radius: 50%; border: 0; cursor: pointer; display: grid; place-items: center; background: #f2f2f2; color: #111; position: relative; transition: background .2s, opacity .2s; }
      .go:disabled { opacity: .35; cursor: default; }
      /* one drawn arrow (send) that turns into a square (stop) */
      .go svg { width: 14px; height: 14px; overflow: visible; }
      .go path { fill: none; stroke: #111; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transition: opacity .2s; }
      .go rect { fill: #111; opacity: 0; transform: scale(.4); transform-origin: 7px 7px; transition: opacity .2s, transform .25s; }
      :host([busy]) .go path { opacity: 0; }
      :host([busy]) .go rect { opacity: 1; transform: none; }
      :host([busy]) .go::before { content: ''; position: absolute; inset: -3px; border-radius: 50%; border: 2px solid transparent; border-top-color: #f2f2f2; animation: s 1s linear infinite; }
      @keyframes s { to { transform: rotate(360deg); } }
      button:focus-visible, .att:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      /* compact: one moment for a small tile — the box and what you send, nothing else */
      :host([compact]) { font-size: 20px; }
      :host([compact]) .card { background: none; padding: 40px 14px 14px; gap: 12px; }
      :host([compact]) .b { font-size: 19px; padding: 8px 14px; border-radius: 18px; max-width: 92%; }
      :host([compact]) .b.a { display: none; }
      :host([compact]) .box { border-radius: 26px; padding: 10px 10px 10px 18px; flex-direction: row; align-items: flex-end; gap: 10px; }
      :host([compact]) textarea { line-height: 26px; height: 26px; flex: 1; }
      :host([compact]) .row { flex: none; }
      :host([compact]) .att, :host([compact]) .model, :host([compact]) .hint { display: none; }
      :host([compact]) .go { width: 40px; height: 40px; }
      :host([compact]) .go svg { width: 18px; height: 18px; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
    </style>
    <div class="card"><div class="log" data-x="sent text rises"></div>
      <div class="box" data-x="grows · 4 lines max"><textarea rows="1"></textarea>
        <div class="row"><button class="att" aria-label="Attach">+</button><span class="model"></span><span class="hint"></span><button class="go" data-x="send ↔ stop"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 12V2M2.5 6.5L7 2l4.5 4.5"/><rect x="2.5" y="2.5" width="9" height="9" rx="2"/></svg></button></div></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {log: $('.log'), box: $('.box'), ta: $('textarea'), go: $('.go'), model: $('.model'), hint: $('.hint')};
    this.$.ta.addEventListener('input', () => this.fit());
    this.$.ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); this.send(); } });
    this.$.go.addEventListener('click', () => (this.hasAttribute('busy') ? this.stop() : this.send()));
  }
  get w() { return AiPromptComposer.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  attributeChangedCallback() { this.paint(); }
  connectedCallback() { this.paint(); this.fit(); }
  get value() { return this.$.ta.value; }
  set value(v) { this.$.ta.value = v; this.fit(); }
  fit() {
    const ta = this.$.ta; ta.style.transition = 'none'; const was = ta.style.height; ta.style.height = 'auto';
    const lh = parseFloat(getComputedStyle(ta).lineHeight) || 20;           // up to 4 lines, then it scrolls
    const h = Math.min(ta.scrollHeight, lh * 4); ta.style.height = was; void ta.offsetHeight; ta.style.transition = ''; ta.style.height = `${Math.max(lh, h)}px`;
    this.$.go.disabled = !this.hasAttribute('busy') && !ta.value.trim();
  }
  bubble(text, cls) {
    const b = document.createElement('div'); b.className = `b ${cls}`; b.textContent = text; this.$.log.append(b);
    while (this.$.log.children.length > (this.hasAttribute("compact") ? 2 : 4)) this.$.log.firstElementChild.remove();
    return b;
  }
  send() {
    const text = this.$.ta.value.trim(); if (!text || this.hasAttribute('busy')) return;
    const b = this.bubble(text, 'u');
    const k = this.getBoundingClientRect().height / this.offsetHeight || 1;   // on-screen px per CSS px (the page may scale us)
    const dy = this.$.box.getBoundingClientRect().top - b.getBoundingClientRect().top;
    b.animate([{transform: `translateY(${dy / k}px) scale(.96)`, opacity: 0.4}, {transform: 'none', opacity: 1}], {duration: 420, easing: 'cubic-bezier(.2,1.2,.3,1)'});
    this.$.ta.value = ''; this.fit();
    this.toggleAttribute('busy', true); this.wait = this.bubble('', 'a dots'); this.fit();
    this.dispatchEvent(new CustomEvent('send', {detail: {text}, bubbles: true, composed: true}));
  }
  reply(text) { if (this.wait) { this.wait.className = 'b a'; this.wait.textContent = text; this.wait.animate([{opacity: 0}, {opacity: 1}], 260); this.wait = null; } else this.bubble(text, 'a'); }
  done() { this.toggleAttribute('busy', false); if (this.wait) { this.wait.remove(); this.wait = null; } this.fit(); }
  stop() { if (this.wait) { this.wait.className = 'b a'; this.wait.textContent = this.w.stopped; this.wait = null; } this.done(); this.dispatchEvent(new CustomEvent('stop', {bubbles: true, composed: true})); }
  reset() { this.$.log.replaceChildren(); this.$.ta.value = ''; this.toggleAttribute('busy', false); this.wait = null; this.fit(); }
  paint() { if (!this.$) return; const w = this.w; this.$.ta.placeholder = w.ph; this.$.model.textContent = w.model; this.$.hint.textContent = w.hint; this.$.go.setAttribute('aria-label', this.hasAttribute('busy') ? w.stop : w.send); }
}
customElements.define('ai-prompt-composer', AiPromptComposer);

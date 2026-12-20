/* <ai-streaming-answer> — AI Moments 25 · Streaming Answer 流式回答.
   An answer that arrives smoothly: each word fades in where it lands, the view glides to follow new lines instead of
   jumping, and if you scroll up to read, it stops following and a "↓ new text" pill counts what you're missing
   instead of yanking you back. Stop keeps everything written so far; Continue picks up where it left off.
   el.ask(question, blocks) — blocks: [{p: 'text'} | {li: ['…', '…']}]; stop(), resume(), reset(); events 'stop', 'done'.
   Attribute lang="en|zh". Self-contained. */
class AiStreamingAnswer extends HTMLElement {
  static usage = 'el.ask("Question?", [{p: "First paragraph."}, {li: ["one", "two"]}]); — or call el.push(text) yourself as tokens arrive.';
  static notes = [
    ['<b>Words fade in where they land:</b> new text never shifts what is already there.', '<b>文字原地淡入：</b>新内容不会推动已经显示的文字。'],
    ['<b>Follows gently, never yanks:</b> scroll up and it stops following; a pill counts the new words.', '<b>温和跟随，不强拉：</b>往上翻就不再跟随，用小标签提示新增了多少字。'],
    ['<b>Stop keeps the text:</b> what was written stays; Continue picks up mid-sentence.', '<b>停止保留内容：</b>已写出的留在原处，「继续」从断句处接着写。'],
  ];
  static snippet = `// each token is its own span, faded in where it lands (nothing else moves)
const span = document.createElement('span');
span.textContent = token; block.append(span);
span.animate([{opacity: 0, filter: 'blur(2px)'}, {opacity: 1, filter: 'none'}], 220);

// follow the newest line by gliding, not jumping
const target = sc.scrollHeight - sc.clientHeight;
if (this.follow) sc.scrollTop += (target - sc.scrollTop) * 0.2;   // every frame

// the reader scrolled up: stop following, count what they're missing
sc.addEventListener('wheel', e => { if (e.deltaY < 0) this.follow = false; });
pill.textContent = \`↓ \${missed} new words\`;`;

  static words = {
    en: {stop: 'Stop', cont: 'Continue', stopped: 'Stopped · kept what was written', copy: 'Copy', retry: 'Retry', copied: 'Copied ✓', newer: n => `↓ ${n} new words`},
    zh: {stop: '停止', cont: '继续', stopped: '已停止 · 已写的内容保留', copy: '复制', retry: '重试', copied: '已复制 ✓', newer: n => `↓ 新增 ${n} 字`},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.55 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; position: relative; }
      .sc { flex: 1; min-height: 0; overflow-y: auto; padding: 12px 16px 6px; scrollbar-width: thin; scrollbar-color: #333 transparent; }
      .q { margin: 0 0 10px auto; max-width: 78%; width: fit-content; background: #2a2a2a; border-radius: 14px 14px 4px 14px; padding: 7px 11px; font-size: 13px; color: #e6e6e6; }
      .a { display: grid; gap: 8px; }
      .a p { margin: 0; }
      .a ul { margin: 0; padding-left: 18px; display: grid; gap: 3px; }
      .a strong { font-weight: 650; }
      .caret { display: inline-block; width: 7px; height: 14px; margin-left: 2px; vertical-align: -2px; border-radius: 2px; background: #f2f2f2; animation: blink 1s steps(1) infinite; }
      @keyframes blink { 50% { opacity: .15; } }
      :host(:not([state=streaming])) .caret { display: none; }
      .pill { position: absolute; left: 50%; bottom: 48px; transform: translate(-50%, 10px); opacity: 0; pointer-events: none; transition: opacity .2s, transform .3s cubic-bezier(.2,1.4,.4,1);
        background: #f2f2f2; color: #111; font-size: 12px; font-weight: 600; height: 26px; padding: 0 12px; border-radius: 13px; border: 0; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,.5); }
      :host([missed]) .pill { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
      .foot { height: 42px; flex: none; display: flex; align-items: center; gap: 8px; padding: 0 14px; border-top: 1px solid #222; }
      .foot small { flex: 1; color: #8a8a8a; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      button { font: inherit; font-size: 13px; height: 28px; padding: 0 13px; border-radius: 14px; border: 0; cursor: pointer; background: #262626; color: #ececec; box-shadow: inset 0 0 0 1px #3a3a3a; white-space: nowrap; }
      button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      .stop::before { content: ''; display: inline-block; width: 8px; height: 8px; border-radius: 2px; background: currentColor; margin-right: 6px; vertical-align: 0; }
      :host(:not([state=streaming])) .stop, :host(:not([state=stopped])) .cont, :host(:not([state=done])) .after { display: none; }
      .after { display: flex; gap: 6px; }
      /* x-ray */
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: -2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 4px; top: 4px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) .a span.tk { box-shadow: inset 0 -1px 0 rgba(176,176,176,.45); }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { padding: 34px 0 0; }
      :host([compact]) .sc { padding: 6px 16px 6px; font-size: 16px; line-height: 1.5; }
      :host([compact]) .q { font-size: 15px; }
      :host([compact]) .foot { height: 48px; } :host([compact]) .foot small { display: none; }
      :host([compact]) .foot button { height: 34px; font-size: 15px; border-radius: 17px; }
      :host([compact]) .pill { font-size: 14px; bottom: 56px; }
    </style>
    <div class="card">
      <div class="sc" data-x="follow mode"><div class="q"></div><div class="a" data-x="tokens fade in"></div></div>
      <button class="pill" data-x="no yank"></button>
      <div class="foot"><small></small><button class="stop" data-x="keeps text"></button><button class="cont"></button><span class="after"><button class="cp"></button><button class="rt"></button></span></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {sc: $('.sc'), q: $('.q'), a: $('.a'), pill: $('.pill'), note: $('small'), stop: $('.stop'), cont: $('.cont'), cp: $('.cp'), rt: $('.rt')};
    this.$.stop.addEventListener('click', () => this.stop());
    this.$.cont.addEventListener('click', () => this.resume());
    this.$.pill.addEventListener('click', () => this.followAgain());
    this.$.cp.addEventListener('click', () => { navigator.clipboard?.writeText(this.$.a.innerText).catch(() => {}); this.flash = this.w.copied; this.paint(); setTimeout(() => { this.flash = ''; this.paint(); }, 1400); });
    this.$.rt.addEventListener('click', () => this.data && this.ask(this.data.q, this.data.blocks));
    // the reader takes over the scroll: stop following until they come back down
    this.$.sc.addEventListener('wheel', e => { if (e.deltaY < 0) this.unfollow(); else this.maybeRefollow(); }, {passive: true});
    this.$.sc.addEventListener('pointerdown', () => { this.dragging = true; });
    this.$.sc.addEventListener('scroll', () => { if (this.dragging) { if (this.atEnd()) this.followAgain(); else this.unfollow(); } }, {passive: true});
    addEventListener('pointerup', () => { this.dragging = false; });
    this.follow = true; this.missed = 0; this.queue = []; this.raf = 0; this.flash = '';
  }
  get w() { return AiStreamingAnswer.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  attributeChangedCallback() { this.paint(); }
  connectedCallback() { if (!this.hasAttribute('state')) this.setAttribute('state', 'idle'); this.paint(); this.loop(); }
  disconnectedCallback() { cancelAnimationFrame(this.raf); clearTimeout(this.tm); }

  /** split text into tokens: words for spaced languages, 1–3 characters for Chinese */
  tokens(text) {
    if (/[一-鿿]/.test(text)) { const out = []; let i = 0; while (i < text.length) { const n = 1 + ((i * 7) % 3); out.push(text.slice(i, i + n)); i += n; } return out; }
    return text.match(/\S+\s*/g) || [];
  }
  reset() {
    clearTimeout(this.tm); this.queue = []; this.data = null; this.follow = true; this.missed = 0; this.removeAttribute('missed');
    this.$.q.textContent = ''; this.$.a.replaceChildren(); this.$.sc.scrollTop = 0; this.setAttribute('state', 'idle'); this.paint();
  }
  ask(q, blocks) {
    this.reset(); this.data = {q, blocks};
    this.$.q.textContent = q;
    this.$.q.animate([{opacity: 0, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none'}], {duration: 260, easing: 'ease-out'});
    // queue every token with the block it belongs to
    blocks.forEach(b => {
      if (b.p) { const el = document.createElement('p'); this.queue.push({el, tks: this.tokens(b.p)}); }
      else if (b.li) { const ul = document.createElement('ul'); b.li.forEach(t => this.queue.push({el: document.createElement('li'), ul, tks: this.tokens(t)})); }
    });
    this.setAttribute('state', 'streaming'); this.paint();
    this.tm = setTimeout(() => this.next(), 500);
  }
  next() {
    if (this.getAttribute('state') !== 'streaming') return;
    const cur = this.queue[0];
    if (!cur) { this.setAttribute('state', 'done'); this.caret?.remove(); this.paint(); this.dispatchEvent(new CustomEvent('done', {bubbles: true, composed: true})); return; }
    if (!cur.el.isConnected) { if (cur.ul) { if (!cur.ul.isConnected) this.$.a.append(cur.ul); cur.ul.append(cur.el); } else this.$.a.append(cur.el); }
    const tk = cur.tks.shift();
    if (tk !== undefined) {
      const span = document.createElement('span'); span.className = 'tk'; span.textContent = tk; cur.el.append(span);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) span.animate([{opacity: 0, filter: 'blur(2px)'}, {opacity: 1, filter: 'none'}], 220);
      if (!this.caret) { this.caret = document.createElement('i'); this.caret.className = 'caret'; }
      cur.el.append(this.caret);
      if (!this.follow) { this.missed++; this.setAttribute('missed', ''); this.paint(); }
    }
    if (!cur.tks.length) this.queue.shift();
    const zh = this.getAttribute('lang') === 'zh', end = /[.。!！?？]\s*$/.test(tk || '');
    this.tm = setTimeout(() => this.next(), (zh ? 55 : 75) + (end ? 260 : 0) + ((tk || '').length > 6 ? 30 : 0));
  }
  stop() {
    if (this.getAttribute('state') !== 'streaming') return;
    clearTimeout(this.tm); this.setAttribute('state', 'stopped'); this.paint();
    this.dispatchEvent(new CustomEvent('stop', {bubbles: true, composed: true}));
  }
  resume() { if (this.getAttribute('state') !== 'stopped') return; this.setAttribute('state', 'streaming'); this.paint(); this.tm = setTimeout(() => this.next(), 250); }
  atEnd() { const s = this.$.sc; return s.scrollHeight - s.clientHeight - s.scrollTop < 12; }
  unfollow() { if (this.follow && this.getAttribute('state') === 'streaming') { this.follow = false; this.missed = 0; } }
  maybeRefollow() { if (!this.follow && this.atEnd()) this.followAgain(); }
  followAgain() { this.follow = true; this.missed = 0; this.removeAttribute('missed'); this.paint(); }
  /** demo / app hook: scroll as a reader would */
  readerScroll(dy) { if (dy < 0) this.unfollow(); this.$.sc.scrollBy({top: dy, behavior: 'smooth'}); }
  loop() {
    const s = this.$.sc, target = s.scrollHeight - s.clientHeight;
    if (this.follow && !this.dragging && target - s.scrollTop > 0.5) s.scrollTop += Math.max(0.5, (target - s.scrollTop) * 0.18);   // glide, don't jump
    this.raf = requestAnimationFrame(() => this.loop());
  }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state');
    this.$.stop.textContent = w.stop; this.$.cont.textContent = w.cont; this.$.cp.textContent = this.flash || w.copy; this.$.rt.textContent = w.retry;
    this.$.pill.textContent = w.newer(this.missed);
    this.$.note.textContent = st === 'stopped' ? w.stopped : '';
  }
}
customElements.define('ai-streaming-answer', AiStreamingAnswer);

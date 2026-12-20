/* <ai-feedback> — AI Moments 34 · Feedback 反馈.
   Feedback that goes somewhere. Under an answer, thumbs up or down; down opens a few reasons (one tap each, no
   essay), and when you send, the row folds into one line that says what will change: "Next answers will be
   shorter". Up is one tap and a quiet thank-you.
   API: rate(up), toggle(reason), send(), reset(); event 'feedback' {up, reasons}. Attribute lang="en|zh". Self-contained. */
class AiFeedback extends HTMLElement {
  static usage = 'el.answer = "…"; el.addEventListener("feedback", e => save(e.detail)); // {up: false, reasons: ["long"]}';
  static notes = [
    ['<b>Reasons, not a form:</b> a thumbs down opens four one-tap reasons; nothing to type.', '<b>给理由，不填表：</b>点踩后出现四个一点即选的理由，不用打字。'],
    ['<b>Says what will change:</b> the thank-you names the effect (“next answers will be shorter”).', '<b>说明会改变什么：</b>感谢语直接说出效果（「之后的回答会更简短」）。'],
    ['<b>Folds away:</b> once sent, the row becomes one quiet line and stays out of the way.', '<b>用完就收起：</b>发送后整行折叠成安静的一行，不再碍事。'],
  ];
  static snippet = `// each reason knows what it will change
const REASONS = {long: 'Next answers will be shorter', wrong: 'I’ll check facts more carefully', …};

// down opens the reasons; the row grows on a spring
this.setAttribute('state', 'why');
box.animate([{height: from + 'px'}, {height: box.scrollHeight + 'px'}], spring);

// send: fold into one line that names the effect
line.textContent = REASONS[picked[0]];
this.dispatchEvent(new CustomEvent('feedback', {detail: {up: false, reasons: picked}}));`;

  static spring(k = 260, d = 26) {
    let x = 0, v = 0, t = 0; const pts = [0];
    while (t < 2) {
      for (let i = 0; i < 4; i++) { v += (-k * (x - 1) - d * v) / 240; x += v / 240; t += 1 / 240; }
      pts.push(+x.toFixed(4));
      if (Math.abs(x - 1) < 1e-3 && Math.abs(v) < 1e-2) break;
    }
    return {easing: `linear(${pts.join(', ')})`, duration: Math.round(t * 1000)};
  }
  static words = {
    en: {ask: 'Was this helpful?', why: 'What went wrong?', send: 'Send', thanks: 'Thanks — glad it helped', up: 'Helpful', down: 'Not helpful',
      r: {long: ['Too long', 'Next answers will be shorter'], wrong: ['Wrong facts', 'I’ll check facts more carefully'], miss: ['Missed the point', 'I’ll answer the question first'], tone: ['Too formal', 'I’ll keep it plain']}},
    zh: {ask: '这个回答有帮助吗？', why: '哪里不对？', send: '发送', thanks: '谢谢，很高兴帮上忙', up: '有帮助', down: '没帮助',
      r: {long: ['太长了', '之后的回答会更简短'], wrong: ['事实有误', '之后会更仔细核对事实'], miss: ['没答到点上', '之后先直接回答问题'], tone: ['太正式', '之后会说得更口语']}},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 14px 16px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 10px; }
      .ans { font-size: 13.5px; line-height: 21px; color: #cfcfcf; }
      .box { overflow: hidden; border-radius: 14px; background: #202020; box-shadow: inset 0 0 0 1px #2c2c2c; }
      .row { display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 8px 0 14px; font-size: 13px; color: #a8a8a8; }
      .row span { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .th { all: unset; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; color: #bdbdbd; transition: background .2s, color .2s, transform .2s; }
      .th:hover { background: #2c2c2c; } .th:focus-visible { outline: 2px solid #c6c6c6; }
      .th svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linejoin: round; stroke-linecap: round; }
      .th.dn svg { transform: rotate(180deg); }
      .th.on { background: #f2f2f2; color: #111; }
      .th.on svg { fill: currentColor; }
      .why { display: none; padding: 0 12px 12px; flex-direction: column; gap: 10px; }
      :host([state=why]) .why { display: flex; }
      .chips { display: flex; flex-wrap: wrap; gap: 6px; }
      .chip { all: unset; height: 28px; padding: 0 11px; border-radius: 14px; font-size: 12.5px; cursor: pointer; color: #d8d8d8; box-shadow: inset 0 0 0 1px #3a3a3a; transition: background .2s, color .2s; }
      .chip[aria-pressed=true] { background: #f2f2f2; color: #111; box-shadow: none; }
      .chip:focus-visible, .send:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      .send { align-self: flex-end; font: inherit; font-size: 12.5px; font-weight: 600; height: 30px; padding: 0 16px; border-radius: 15px; border: 0; cursor: pointer; color: #111; background: #f2f2f2; }
      .send:disabled { opacity: .3; cursor: default; }
      .done { display: none; align-items: center; gap: 10px; height: 44px; padding: 0 14px; font-size: 13px; color: #e8e8e8; }
      .done i { width: 18px; height: 18px; border-radius: 50%; background: #f2f2f2; flex: none; position: relative; }
      .done i::after { content: ''; position: absolute; left: 6.5px; top: 3.5px; width: 3.5px; height: 7.5px; border: solid #111; border-width: 0 1.8px 1.8px 0; transform: rotate(45deg); }
      :host([state=sent]) .done { display: flex; animation: in .35s cubic-bezier(.2,.8,.2,1); }
      :host([state=sent]) .row { display: none; }
      @keyframes in { from { opacity: 0; transform: translateY(4px); } }
      @media (prefers-reduced-motion: reduce) { :host([state=sent]) .done { animation: none; } }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; gap: 12px; justify-content: flex-end; }
      :host([compact]) .ans { display: none; }
      :host([compact]) .row { height: 56px; font-size: 16px; padding: 0 10px 0 16px; }
      :host([compact]) .th { width: 42px; height: 42px; } :host([compact]) .th svg { width: 22px; height: 22px; }
      :host([compact]) .chip { height: 36px; font-size: 15px; padding: 0 14px; border-radius: 18px; }
      :host([compact]) .send { height: 38px; font-size: 15px; border-radius: 19px; padding: 0 20px; }
      :host([compact]) .done { height: 56px; font-size: 16px; } :host([compact]) .done i { width: 24px; height: 24px; }
      :host([compact]) .done i::after { left: 8.5px; top: 4.5px; width: 5px; height: 10px; border-width: 0 2.2px 2.2px 0; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
    </style>
    <div class="card">
      <div class="ans"></div>
      <div class="box" data-x="height · spring">
        <div class="row"><span></span><button class="th up"><svg viewBox="0 0 20 20"><path d="M6 9l3.4-6a1.8 1.8 0 0 1 3.2 1.4L11.8 8H16a1.6 1.6 0 0 1 1.6 1.9l-1.2 6A1.6 1.6 0 0 1 14.8 17H6zM2.5 9H6v8H2.5z"/></svg></button><button class="th dn"><svg viewBox="0 0 20 20"><path d="M6 9l3.4-6a1.8 1.8 0 0 1 3.2 1.4L11.8 8H16a1.6 1.6 0 0 1 1.6 1.9l-1.2 6A1.6 1.6 0 0 1 14.8 17H6zM2.5 9H6v8H2.5z"/></svg></button></div>
        <div class="why" data-x="one tap each"><div class="chips"></div><button class="send"></button></div>
        <div class="done" data-x="names the effect"><i></i><span></span></div>
      </div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {ans: $('.ans'), box: $('.box'), ask: $('.row span'), up: $('.th.up'), dn: $('.th.dn'), chips: $('.chips'), send: $('.send'), done: $('.done span')};
    this.$.up.addEventListener('click', () => this.rate(true));
    this.$.dn.addEventListener('click', () => this.rate(false));
    this.$.chips.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) this.toggle(c.dataset.k); });
    this.$.send.addEventListener('click', () => this.send());
    this.picked = []; this.text = '';
  }
  get w() { return AiFeedback.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  set answer(t) { this.text = t; this.paint(); }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }

  reset() { this.picked = []; this.vote = null; this.setAttribute('state', 'ask'); this.paint(); }
  grow(change) {
    const B = this.$.box, a = B.offsetHeight; change(); const b = B.offsetHeight;
    if (a !== b && !matchMedia('(prefers-reduced-motion: reduce)').matches) B.animate([{height: `${a}px`}, {height: `${b}px`}], AiFeedback.spring());
  }
  rate(up) {
    if (this.getAttribute('state') === 'sent') return;
    this.vote = up;
    if (up) { this.grow(() => { this.setAttribute('state', 'sent'); this.paint(); }); this.emit(); return; }
    this.grow(() => { this.setAttribute('state', 'why'); this.paint(); });
  }
  toggle(k) {
    if (this.getAttribute('state') !== 'why') return;
    this.picked = this.picked.includes(k) ? this.picked.filter(x => x !== k) : [...this.picked, k]; this.paint();
  }
  send() {
    if (this.getAttribute('state') !== 'why' || !this.picked.length) return;
    this.grow(() => { this.setAttribute('state', 'sent'); this.paint(); }); this.emit();
  }
  emit() { this.dispatchEvent(new CustomEvent('feedback', {detail: {up: this.vote, reasons: [...this.picked]}, bubbles: true, composed: true})); }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state');
    this.$.ans.textContent = this.text;
    this.$.ask.textContent = st === 'why' ? w.why : w.ask;
    this.$.up.classList.toggle('on', this.vote === true); this.$.dn.classList.toggle('on', this.vote === false);
    this.$.up.setAttribute('aria-label', w.up); this.$.dn.setAttribute('aria-label', w.down);
    if (this.$.chips.childElementCount !== 4) this.$.chips.innerHTML = Object.keys(w.r).map(k => `<button class="chip" data-k="${k}" aria-pressed="false"></button>`).join('');
    [...this.$.chips.children].forEach(c => { c.textContent = w.r[c.dataset.k][0]; c.setAttribute('aria-pressed', this.picked.includes(c.dataset.k)); });
    this.$.send.textContent = w.send; this.$.send.disabled = !this.picked.length;
    this.$.done.textContent = this.vote ? w.thanks : this.picked.length ? w.r[this.picked[0]][1] : '';
  }
}
customElements.define('ai-feedback', AiFeedback);

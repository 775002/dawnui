/* <ai-point-ask> — AI Moments 10 · Point & Ask 圈选提问.
   Ask about part of a picture, not all of it. Drag a box over the chart and everything outside it dims; a small
   question field appears beside the box, and the answer comes back pinned to the place you pointed at. Drag again
   to point somewhere else.
   el.answer(text) after the 'ask' event {box: {x, y, w, h} in 0–1 units, question}. Attribute lang="en|zh". */
class AiPointAsk extends HTMLElement {
  static usage = 'el.addEventListener("ask", e => send(imageCrop(e.detail.box), e.detail.question).then(a => el.answer(a)))';
  static notes = [
    ['<b>Point, then ask:</b> the box tells the AI exactly which part you mean (sent as 0–1 coordinates).', '<b>先圈再问：</b>框选范围告诉 AI 你指的是哪一块（以 0–1 坐标发送）。'],
    ['<b>Outside dims, inside stays sharp:</b> one mask with a hole, so your eye stays on the box.', '<b>框外变暗，框内清晰：</b>一层带洞的遮罩，让视线留在框里。'],
    ['<b>The answer stays where you pointed:</b> pinned to the box, not lost in a chat.', '<b>答案留在原处：</b>钉在框旁边，不会淹没在聊天记录里。'],
  ];
  static snippet = `// draw a box with the pointer
img.addEventListener('pointerdown', e => { this.a = pt(e); img.setPointerCapture(e.pointerId); });
img.addEventListener('pointermove', e => { if (this.a) this.box(this.a, pt(e)); });

// dim everything but the box: one mask with a rectangular hole
mask.style.clipPath = \`polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0,
  \${x}% \${y}%, \${x}% \${y + h}%, \${x + w}% \${y + h}%, \${x + w}% \${y}%, \${x}% \${y}%)\`;

// tell the app which part, in units that survive any image size
this.dispatchEvent(new CustomEvent('ask', {detail: {box: {x: x / 100, y: y / 100, w: w / 100, h: h / 100}, question}}));`;
  static words = {
    en: {hint: 'Drag a box over the chart', ph: 'Ask about this part…', title: 'Weekly sign-ups', days: ['M', 'T', 'W', 'T', 'F', 'S', 'S']},
    zh: {hint: '在图上拖出一个框', ph: '就这一块提问……', title: '每周注册数', days: ['一', '二', '三', '四', '五', '六', '日']},
  };
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 10px 12px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 6px; }
      .ttl { display: flex; justify-content: space-between; font-size: 12.5px; } .ttl small { color: #7a7a7a; font-size: 11.5px; }
      .img { position: relative; flex: 1; border-radius: 10px; background: #202020; overflow: visible; cursor: crosshair; touch-action: none; user-select: none; }
      .img svg { position: absolute; inset: 0; width: 100%; height: 100%; }
      .mask { position: absolute; inset: 0; border-radius: 10px; background: rgba(0,0,0,.55); opacity: 0; transition: opacity .2s; pointer-events: none; }
      :host([boxed]) .mask { opacity: 1; }
      .sel { position: absolute; border: 1.5px solid #f2f2f2; border-radius: 6px; box-shadow: 0 0 0 4px rgba(255,255,255,.12); display: none; pointer-events: none; }
      :host([boxed]) .sel, :host([drawing]) .sel { display: block; }
      .ask { position: absolute; width: 150px; display: none; flex-direction: column; gap: 5px; z-index: 2; }
      :host([boxed]) .ask { display: flex; }
      .ask input { all: unset; box-sizing: border-box; font: inherit; font-size: 12.5px; height: 30px; padding: 0 10px; border-radius: 10px; background: #f2f2f2; color: #111; box-shadow: 0 6px 16px rgba(0,0,0,.5); }
      .ask input::placeholder { color: #7a7a7a; }
      .ans { font-size: 12px; line-height: 1.35; padding: 7px 9px; border-radius: 10px; background: #262626; box-shadow: 0 6px 16px rgba(0,0,0,.5), inset 0 0 0 1px #3a3a3a; display: none; }
      :host([answered]) .ans { display: block; animation: up .3s cubic-bezier(.2,1.3,.3,1); } @keyframes up { from { opacity: 0; transform: translateY(6px); } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; }
      :host([xray]) .lab { display: block; } .lab { display: none; position: absolute; left: 6px; bottom: 6px; z-index: 4; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .ttl { display: none; }
      :host([compact]) .ask { width: 210px; gap: 7px; }
      :host([compact]) .ask input { font-size: 16px; height: 40px; border-radius: 20px; padding: 0 14px; }
      :host([compact]) .ans { font-size: 15px; padding: 9px 12px; border-radius: 12px; }
    </style>
    <div class="card"><div class="ttl"><b></b><small></small></div>
      <div class="img" data-x="pointer capture"><svg viewBox="0 0 270 150" preserveAspectRatio="none"></svg><div class="mask" data-x="mask with a hole"></div><div class="sel"></div>
        <div class="ask"><input><div class="ans"></div></div><span class="lab">box → {x, y, w, h} in 0–1</span></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {b: $('.ttl b'), sm: $('.ttl small'), img: $('.img'), svg: $('svg'), mask: $('.mask'), sel: $('.sel'), ask: $('.ask'), input: $('input'), ans: $('.ans')};
    const vals = [32, 38, 35, 41, 39, 44, 40, 46, 43, 88, 52, 49, 55, 53];   // a spike in week 10
    this.$.svg.innerHTML = vals.map((v, i) => `<rect x="${10 + i * 18.4}" y="${140 - v * 1.4}" width="12" height="${v * 1.4}" rx="2" fill="${i === 9 ? '#f2f2f2' : '#5a5a5a'}"/>`).join('') + '<line x1="6" x2="264" y1="140.5" y2="140.5" stroke="#3a3a3a"/>';
    const pt = e => { const r = this.$.img.getBoundingClientRect(); return {x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))}; };
    this.$.img.addEventListener('pointerdown', e => { if (e.target.closest('.ask')) return; this.a = pt(e); this.$.img.setPointerCapture?.(e.pointerId); this.start(); });
    this.$.img.addEventListener('pointermove', e => { if (this.a) this.drawTo(this.a, pt(e)); });
    this.$.img.addEventListener('pointerup', () => { if (this.a) { this.a = null; this.finish(); } });
    this.$.input.addEventListener('keydown', e => { if (e.key === 'Enter' && this.$.input.value.trim()) this.send(); });
  }
  get w() { return AiPointAsk.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  attributeChangedCallback() { this.paint(); }
  connectedCallback() { this.paint(); }
  start() { this.removeAttribute('boxed'); this.removeAttribute('answered'); this.toggleAttribute('drawing', true); this.$.input.value = ''; }
  /** a box between two points (0–1 units) */
  drawTo(a, b) {
    const x = Math.min(a.x, b.x) * 100, y = Math.min(a.y, b.y) * 100, w = Math.abs(a.x - b.x) * 100, h = Math.abs(a.y - b.y) * 100;
    this.boxv = {x, y, w, h};
    Object.assign(this.$.sel.style, {left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`});
    this.$.mask.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${x}% ${y}%, ${x}% ${y + h}%, ${x + w}% ${y + h}%, ${x + w}% ${y}%, ${x}% ${y}%)`;
  }
  finish() {
    this.removeAttribute('drawing'); const b = this.boxv; if (!b || b.w < 3 || b.h < 3) return;
    this.toggleAttribute('boxed', true);
    // put the question beside the box, where there's room — and never past the picture's edges
    const A = this.$.ask, W = A.parentElement.offsetWidth, aw = A.offsetWidth, x0 = b.x / 100 * W, x1 = (b.x + b.w) / 100 * W;
    const want = W - x1 - 8 >= aw ? x1 + 8 : x0 - 8 - aw;
    Object.assign(A.style, {left: `${Math.max(4, Math.min(W - aw - 4, want))}px`, right: 'auto'});
    this.$.ask.style.top = `${Math.min(b.y, 40)}%`;
  }
  send() {
    const b = this.boxv; this.dispatchEvent(new CustomEvent('ask', {detail: {box: {x: b.x / 100, y: b.y / 100, w: b.w / 100, h: b.h / 100}, question: this.$.input.value}, bubbles: true, composed: true}));
  }
  answer(text) { this.$.ans.textContent = text; this.removeAttribute('answered'); void this.offsetWidth; this.toggleAttribute('answered', true); }
  reset() { this.removeAttribute('boxed'); this.removeAttribute('answered'); this.removeAttribute('drawing'); this.$.input.value = ''; }
  paint() { if (!this.$) return; const w = this.w; this.$.b.textContent = w.title; this.$.sm.textContent = w.hint; this.$.input.placeholder = w.ph; }
}
customElements.define('ai-point-ask', AiPointAsk);

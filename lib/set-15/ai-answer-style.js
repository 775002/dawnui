/* <ai-answer-style> — AI Moments 12 · Answer Style 回答风格.
   Shape an answer without retyping the question: pick a length and a tone and the answer is previewed in the new
   style right where it was, with how many words it gained or lost. Nothing is replaced until you choose "Use this";
   "Keep original" brings the first version back.
   el.variants = {'short-plain': '…', …}; el.text (original); event 'apply' {length, tone}. Attribute lang="en|zh". */
class AiAnswerStyle extends HTMLElement {
  static usage = 'el.variants = {"short-plain": "…", "long-formal": "…"}; el.addEventListener("apply", e => …)';
  static notes = [
    ['<b>Preview in place:</b> the new version crossfades where the answer was, so you compare without scrolling.', '<b>原地预览：</b>新版本在原位置淡入，不用滚动就能对比。'],
    ['<b>The cost in words:</b> a badge says how much longer or shorter it got.', '<b>字数变化一目了然：</b>标签显示变长或变短了多少。'],
    ['<b>Nothing changes until you say so:</b> "Use this" applies, "Keep original" returns.', '<b>你说了才算：</b>「就用这个」才替换，「保留原文」可以回去。'],
  ];
  static snippet = `// crossfade the preview where the answer was — the box eases to the new height
const from = box.offsetHeight; text.textContent = next; const to = box.scrollHeight;
box.animate([{height: from + 'px'}, {height: to + 'px'}], {duration: 300, easing: 'ease-out'});
text.animate([{opacity: 0, filter: 'blur(2px)'}, {opacity: 1, filter: 'none'}], 260);

// how much it changed, in words (or characters for Chinese)
const delta = count(next) - count(original);
badge.textContent = delta > 0 ? \`+\${delta}\` : \`\${delta}\`;`;
  static words = {
    en: {len: ['Short', 'Medium', 'Long'], tone: ['Plain', 'Formal'], use: 'Use this', keep: 'Keep original', unit: 'words', orig: 'Original',
      v: {'short-plain': 'Go in December: fewer crowds, cheaper rooms, clear days. Book early.', 'short-formal': 'December is advisable: lower occupancy, reduced rates and stable weather. Early booking is recommended.',
        'medium-plain': 'Yes — December is a quiet month in Kyoto. Temples are calmer, rooms cost less, and the days are cold but clear. Book the flight soon, since prices rise from mid-November.',
        'medium-formal': 'December is a favourable time to visit Kyoto. Visitor numbers are lower, accommodation is less expensive and the weather is generally dry. Flights should be booked promptly, as fares increase from mid-November.',
        'long-plain': 'Yes, and it may be the best month. December is low season in Kyoto, so the famous temples are calm and rooms cost less. Days are cold (3–12 °C) but usually clear. One catch: many places close from 29 December to 3 January. Book the flight soon — prices start climbing in mid-November.',
        'long-formal': 'December is an excellent time to visit. As it falls within the low season, the principal temples are considerably less crowded and accommodation rates are reduced. Temperatures range from 3 to 12 °C, with little rainfall. Please note that many establishments close between 29 December and 3 January. Fares increase from mid-November, so early booking is advisable.'}},
    zh: {len: ['简短', '适中', '详细'], tone: ['口语', '正式'], use: '就用这个', keep: '保留原文', unit: '字', orig: '原文',
      v: {'short-plain': '十二月去：人少、便宜、天晴。早点订。', 'short-formal': '建议十二月前往：客流较少，价格较低，天气稳定。宜尽早预订。',
        'medium-plain': '值得。十二月京都是淡季，寺庙清静，住宿便宜，天气冷但晴朗。机票早点订，十一月中旬起会涨。',
        'medium-formal': '十二月是前往京都的合适时机。游客较少，住宿价格较低，天气总体干燥。建议尽早预订机票，十一月中旬起票价将上涨。',
        'long-plain': '值得，甚至可能是最好的月份。十二月是京都淡季，有名的寺庙都很清静，住宿也便宜。白天冷（3–12 °C）但一般是晴天。要注意：很多店 12 月 29 日到 1 月 3 日休息。机票早点订，十一月中旬就开始涨价。',
        'long-formal': '十二月是前往京都的理想时间。由于正值淡季，主要寺庙游客明显减少，住宿价格亦有所下降。气温在 3 至 12 °C 之间，降水较少。请注意，许多商户于 12 月 29 日至 1 月 3 日期间停业。票价自十一月中旬起上涨，建议尽早预订。'}},
  };
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .ctl { display: flex; gap: 8px; align-items: center; }
      .seg { display: flex; padding: 2px; border-radius: 10px; background: #232323; box-shadow: inset 0 0 0 1px #303030; }
      .seg button { font: inherit; font-size: 12px; height: 24px; padding: 0 9px; border: 0; border-radius: 8px; background: none; color: #9a9a9a; cursor: pointer; transition: background .2s, color .2s; }
      .seg button.on { background: #f2f2f2; color: #111; font-weight: 600; }
      .delta { margin-left: auto; font-size: 11.5px; color: #8a8a8a; font-variant-numeric: tabular-nums; min-width: 40px; text-align: right; }
      .delta.on { color: #f2f2f2; }
      .ans { flex: 1; min-height: 0; overflow: hidden; border-radius: 10px; background: #1f1f1f; box-shadow: inset 0 0 0 1px #2c2c2c; padding: 9px 11px; font-size: 13px; line-height: 1.5; color: #e0e0e0; position: relative; }
      .ans::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 22px; background: linear-gradient(transparent, #1f1f1f); pointer-events: none; }
      :host([preview]) .ans { box-shadow: inset 0 0 0 1px #6a6a6a; }
      .row { display: flex; gap: 8px; justify-content: flex-end; }
      .row button { font: inherit; font-size: 12.5px; height: 28px; padding: 0 12px; border-radius: 14px; border: 0; cursor: pointer; background: #262626; color: #ececec; box-shadow: inset 0 0 0 1px #3a3a3a; }
      .row .use { background: #f2f2f2; color: #111; box-shadow: none; font-weight: 600; }
      :host(:not([preview])) .row button { opacity: .35; pointer-events: none; }
      button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { gap: 12px; }
      :host([compact]) .st, :host([compact]) .delta, :host([compact]) .row { display: none; }
      :host([compact]) .seg { border-radius: 14px; padding: 3px; flex: 1; } :host([compact]) .seg button { font-size: 16px; height: 36px; flex: 1; border-radius: 11px; }
      :host([compact]) .ans { font-size: 16px; line-height: 1.5; padding: 12px 14px; }
    </style>
    <div class="card"><div class="ctl"><div class="seg sl"></div><div class="seg st"></div><span class="delta" data-x="change in words"></span></div>
      <div class="ans" data-x="preview in place"><span class="tx"></span></div>
      <div class="row" data-x="nothing until you choose"><button class="keep"></button><button class="use"></button></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {sl: $('.sl'), st: $('.st'), delta: $('.delta'), ans: $('.ans'), tx: $('.tx'), keep: $('.keep'), use: $('.use')};
    this.len = 1; this.tone = 0; this.base = [1, 0];
    this.$.keep.addEventListener('click', () => { [this.len, this.tone] = this.base; this.show(); this.removeAttribute('preview'); this.segs(); });
    this.$.use.addEventListener('click', () => { this.base = [this.len, this.tone]; this.removeAttribute('preview'); this.show(); this.dispatchEvent(new CustomEvent('apply', {detail: {length: this.len, tone: this.tone}, bubbles: true, composed: true})); });
  }
  get w() { return AiAnswerStyle.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  key(l = this.len, t = this.tone) { return `${['short', 'medium', 'long'][l]}-${['plain', 'formal'][t]}`; }
  count(s) { return this.getAttribute('lang') === 'zh' ? s.replace(/[\s，。、：；（）—·]/g, '').length : s.split(/\s+/).filter(Boolean).length; }
  attributeChangedCallback() { this.render(); }
  connectedCallback() { this.render(); }
  render() { if (!this.$) return; this.segs(); this.show(true); this.$.keep.textContent = this.w.keep; this.$.use.textContent = this.w.use; }
  segs() {
    const w = this.w, mk = (el, arr, cur, set) => { el.innerHTML = ''; arr.forEach((n, i) => { const b = document.createElement('button'); b.textContent = n; b.className = i === cur ? 'on' : ''; b.addEventListener('click', () => set(i)); el.append(b); }); };
    mk(this.$.sl, w.len, this.len, i => this.pick(i, this.tone)); mk(this.$.st, w.tone, this.tone, i => this.pick(this.len, i));
  }
  pick(l, t) { if (l === this.len && t === this.tone) return; this.len = l; this.tone = t; this.segs(); this.toggleAttribute('preview', l !== this.base[0] || t !== this.base[1]); this.show(); }
  show(quiet = false) {
    const w = this.w, next = w.v[this.key()], orig = w.v[this.key(...this.base)], box = this.$.ans;
    const from = box.offsetHeight; this.$.tx.textContent = next;
    if (!quiet) this.$.tx.animate([{opacity: 0, filter: 'blur(2px)'}, {opacity: 1, filter: 'none'}], 260);
    const d = this.count(next) - this.count(orig);
    this.$.delta.textContent = this.hasAttribute('preview') ? `${d > 0 ? '+' : ''}${d} ${w.unit}` : w.orig; this.$.delta.classList.toggle('on', this.hasAttribute('preview'));
    void from;
  }
  reset() { this.len = 1; this.tone = 0; this.base = [1, 0]; this.removeAttribute('preview'); this.render(); }
}
customElements.define('ai-answer-style', AiAnswerStyle);

/* <ai-generative-card> — AI Moments 31 · Generative Card 生成式卡片.
   Some answers are better as interface than as text. The card's shape appears first as a skeleton, and each
   field fills in as its data arrives — airline, times, the stop, the price — so you can read it before it's done.
   The result is real UI: it has an action you can take.
   API: stream(data) → Promise, fill(field, value), reset(); event 'action'. Fields: airline, flight, dep, depCode,
   arr, arrCode, via, dur, price, per, perks[], cta, more. Attribute lang="en|zh". Self-contained. */
class AiGenerativeCard extends HTMLElement {
  static usage = 'await el.stream({airline: "TAP", flight: "TP 1352", dep: "08:10", depCode: "LIS", arr: "13:55", arrCode: "KIX", via: "1 stop · HEL", dur: "19h 45m", price: "¥3,820", perks: ["23 kg bag"], cta: "Hold this fare"});';
  static notes = [
    ['<b>Shape first, then data:</b> the skeleton is the real layout, so nothing moves when the values arrive.', '<b>先有形状，再填数据：</b>骨架就是最终布局，数据到了也不会挪动位置。'],
    ['<b>Each field fills on its own:</b> a value lands with a short blur-in as soon as it’s known; you can read it early.', '<b>每个字段各自填入：</b>数据一到就带着轻微的模糊淡入落下，不用等全部完成。'],
    ['<b>Real UI, real action:</b> the finished card has a button, not a paragraph telling you what to click.', '<b>真正的界面，真正的操作：</b>完成后的卡片上有按钮，而不是一段告诉你去哪点的文字。'],
  ];
  static snippet = `// every field starts as a skeleton of the right size, in the final layout
<b class="f sk" data-f="price" style="--w: 52px"></b>

// a value arrives: the skeleton leaves, the text blurs in, the layout stays put
fill(field, value) {
  const el = this.q(field);
  el.classList.remove('sk');
  el.textContent = value;
  el.animate([{filter: 'blur(4px)', opacity: 0}, {filter: 'none', opacity: 1}], {duration: 380});
}
.sk { width: var(--w); color: transparent;
      background: linear-gradient(90deg, #2a2a2a 30%, #3a3a3a 50%, #2a2a2a 70%) 0 0 / 300% 100%;
      animation: shimmer 1.3s linear infinite; }`;

  static words = {
    en: {lead: 'Here’s the best fit for your dates:', per: 'return', held: 'Held for 20 minutes', idle: 'Ask for a flight to see a card'},
    zh: {lead: '按你的日期，最合适的是这一班：', per: '往返', held: '已为你保留 20 分钟', idle: '问一个航班，这里会出现卡片'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .lead { font-size: 13px; color: #cfcfcf; min-height: 18px; }
      .fc { border-radius: 14px; padding: 12px; background: #f3f3f3; color: #1b1b1b; display: flex; flex-direction: column; gap: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.35); }
      :host([state=idle]) .fc { display: none; }
      .r1 { display: flex; align-items: center; gap: 9px; }
      .logo { width: 30px; height: 30px; border-radius: 8px; flex: none; display: grid; place-items: center; font: 800 11px/1 system-ui, sans-serif; color: #fff; background: #1b1b1b; }
      .who { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
      .pr { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
      .f { display: inline-block; min-height: 1em; line-height: 1.15; border-radius: 4px; white-space: nowrap; }
      .who .a { font-size: 13px; font-weight: 700; } .who .n, .pr .p2, .mid .d { font-size: 11px; color: #6d6d6d; }
      .pr .p1 { font-size: 17px; font-weight: 800; font-variant-numeric: tabular-nums; }
      .r2 { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 10px; }
      .t { display: flex; flex-direction: column; gap: 2px; } .t.r { align-items: flex-end; }
      .t .tm { font-size: 16px; font-weight: 700; font-variant-numeric: tabular-nums; } .t .cd { font-size: 11px; color: #6d6d6d; letter-spacing: .04em; }
      .mid { display: flex; flex-direction: column; align-items: center; gap: 3px; min-width: 0; }
      .line { position: relative; width: 100%; height: 2px; background: #cccccc; border-radius: 1px; }
      .line i { position: absolute; top: -3px; width: 8px; height: 8px; border-radius: 50%; background: #f3f3f3; box-shadow: inset 0 0 0 2px #878787; left: calc(50% - 4px); transform: scale(0); transition: transform .3s cubic-bezier(.3,1.6,.5,1); }
      .line.on i { transform: scale(1); }
      .mid .v { font-size: 11px; color: #3b3b3b; font-weight: 600; }
      .r3 { display: flex; align-items: center; gap: 6px; }
      .perks { flex: 1; min-width: 0; display: flex; gap: 5px; overflow: hidden; }
      .perks span { height: 22px; padding: 0 8px; border-radius: 11px; background: #e2e2e2; font-size: 11px; display: inline-flex; align-items: center; white-space: nowrap; }
      .cta { font: inherit; font-size: 12px; font-weight: 700; height: 30px; padding: 0 14px; border-radius: 15px; border: 0; cursor: pointer; color: #fff; background: #1b1b1b; white-space: nowrap; }
      .cta:disabled { cursor: default; } .cta:focus-visible { outline: 2px solid #737373; outline-offset: 2px; }
      .cta.done { background: #535353; }
      .sk { width: var(--w, 40px); color: transparent !important; background: linear-gradient(90deg, #e0e0e0 30%, #efefef 50%, #e0e0e0 70%) 0 0 / 300% 100%; animation: shimmer 1.3s linear infinite; }
      .cta.sk { height: 30px; border-radius: 15px; }
      .perks .sk { height: 22px; border-radius: 11px; }
      @keyframes shimmer { from { background-position: 100% 0; } to { background-position: 0 0; } }
      .more { font-size: 12px; color: #c6c6c6; min-height: 17px; opacity: 0; transition: opacity .4s; }
      :host([state=done]) .more { opacity: 1; }
      @media (prefers-reduced-motion: reduce) { .sk { animation: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(113,113,113,.9); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { padding: 36px 10px 10px; }
      :host([compact]) .lead, :host([compact]) .more { display: none; }
      :host([compact]) .fc { padding: 14px; gap: 14px; border-radius: 18px; }
      :host([compact]) .logo { width: 38px; height: 38px; font-size: 13px; border-radius: 10px; }
      :host([compact]) .who .a { font-size: 17px; } :host([compact]) .who .n, :host([compact]) .pr .p2, :host([compact]) .mid .d, :host([compact]) .mid .v, :host([compact]) .t .cd { font-size: 13px; }
      :host([compact]) .pr .p1 { font-size: 22px; } :host([compact]) .t .tm { font-size: 21px; }
      :host([compact]) .perks span { height: 28px; font-size: 13px; padding: 0 10px; border-radius: 14px; } :host([compact]) .perks span:nth-child(n+2) { display: none; }
      :host([compact]) .cta { height: 38px; font-size: 15px; border-radius: 19px; padding: 0 16px; }
    </style>
    <div class="card">
      <div class="lead"></div>
      <div class="fc" data-x="skeleton = final layout">
        <div class="r1"><span class="logo f sk" data-f="logo" style="--w:30px"></span>
          <span class="who"><b class="f sk a" data-f="airline" style="--w:70px" data-x="blur-in"></b><span class="f sk n" data-f="flight" style="--w:48px"></span></span>
          <span class="pr"><b class="f sk p1" data-f="price" style="--w:58px"></b><span class="f sk p2" data-f="per" style="--w:34px"></span></span></div>
        <div class="r2"><span class="t"><b class="f sk tm" data-f="dep" style="--w:42px"></b><span class="f sk cd" data-f="depCode" style="--w:26px"></span></span>
          <span class="mid"><span class="f sk v" data-f="via" style="--w:72px"></span><span class="line"><i></i></span><span class="f sk d" data-f="dur" style="--w:44px"></span></span>
          <span class="t r"><b class="f sk tm" data-f="arr" style="--w:42px"></b><span class="f sk cd" data-f="arrCode" style="--w:26px"></span></span></div>
        <div class="r3"><span class="perks" data-f="perks"><span class="sk" style="--w:62px"></span><span class="sk" style="--w:54px"></span></span><button class="cta f sk" data-f="cta" style="--w:96px" disabled></button></div>
      </div>
      <div class="more"></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {lead: $('.lead'), more: $('.more'), line: $('.line'), cta: $('.cta')};
    this.shadowRoot.addEventListener('click', e => {
      const cta = e.target.closest('.cta'); if (!cta || cta.disabled) return;
      cta.classList.add('done'); cta.textContent = this.w.held; cta.disabled = true;
      this.dispatchEvent(new CustomEvent('action', {detail: {action: 'hold', data: this.data}, bubbles: true, composed: true}));
    });
    this.gen = 0; this.data = {};
    this.skel = this.shadowRoot.querySelector('.fc').innerHTML;
  }
  get w() { return AiGenerativeCard.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  q(f) { return this.shadowRoot.querySelector(`[data-f="${f}"]`); }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }

  reset() {
    this.gen++; this.data = {};
    this.shadowRoot.querySelector('.fc').innerHTML = this.skel;
    this.$.line = this.shadowRoot.querySelector('.line'); this.$.cta = this.q('cta'); this.more = '';
    this.setAttribute('state', 'idle'); this.paint();
  }
  /** one field's value arrives: the skeleton leaves, the value blurs in */
  fill(f, v) {
    const el = this.q(f); if (!el) return; this.data[f] = v;
    if (f === 'perks') el.replaceChildren(...v.map(t => Object.assign(document.createElement('span'), {textContent: t})));
    else el.textContent = v;
    el.classList.remove('sk');
    if (f === 'cta') el.disabled = false;
    if (f === 'via') this.$.line.classList.add('on');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{filter: 'blur(4px)', opacity: 0}, {filter: 'none', opacity: 1}], {duration: 380, easing: 'ease-out'});
  }
  /** the answer streams in as fields, in the order data usually arrives */
  async stream(d) {
    this.reset(); const gen = this.gen; this.setAttribute('state', 'loading'); this.paint();
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms));
    const order = [['logo', (d.airline || '?').slice(0, 3).toUpperCase()], ['airline', d.airline], ['flight', d.flight], ['dep', d.dep], ['depCode', d.depCode], ['arr', d.arr], ['arrCode', d.arrCode],
      ['via', d.via], ['dur', d.dur], ['price', d.price], ['per', d.per || this.w.per], ['perks', d.perks || []], ['cta', d.cta]];
    await wait(700); if (gen !== this.gen) return;
    for (const [f, v] of order) { if (v === undefined) continue; this.fill(f, v); await wait(f === 'flight' || f === 'arrCode' || f === 'dur' ? 380 : 170); if (gen !== this.gen) return; }
    this.more = d.more || ''; this.setAttribute('state', 'done'); this.paint();
  }
  paint() {
    if (!this.$) return;
    const st = this.getAttribute('state');
    this.$.lead.textContent = st === 'idle' ? this.w.idle : this.w.lead;
    this.$.more.textContent = this.more || '';
    if (this.data.per === undefined && this.q('per') && !this.q('per').classList.contains('sk')) this.q('per').textContent = this.w.per;
  }
}
customElements.define('ai-generative-card', AiGenerativeCard);

/* <ai-model-picker> — AI Moments 06 · Model Picker 模型选择.
   Choosing a model is choosing a trade-off, so show it: speed, depth and cost as dots on every option, the chosen
   one marked by a highlight that slides between rows, and a line below with what that choice means for one answer
   ("≈ 4 s · ¥0.02"). Arrow keys move the choice; it's a radio group underneath.
   el.models = [{id, name, desc, speed, depth, cost, secs, price}]; el.value; event 'change' {id}. */
class AiModelPicker extends HTMLElement {
  static usage = 'el.models = [{id, name, desc, speed: 1-5, depth: 1-5, cost: 1-5, secs, price}]; el.addEventListener("change", e => e.detail.id)';
  static notes = [
    ['<b>Trade-offs before choosing:</b> speed, depth and cost on every row, on the same scale.', '<b>先看取舍再选择：</b>每一行都用同一刻度显示速度、深度和成本。'],
    ['<b>What it means for one answer:</b> the estimate line rolls to the new time and price.', '<b>换算成一次回答：</b>底部的估算滚动到新的时间和价格。'],
    ['<b>A real radio group:</b> one tab stop, arrow keys move the choice, the highlight slides.', '<b>真正的单选组：</b>只占一个 Tab 位，方向键切换，高亮随之滑动。'],
  ];
  static snippet = `// one highlight, sliding to the chosen row
const r = row.offsetTop;
hl.animate([{transform: \`translateY(\${from}px)\`}, {transform: \`translateY(\${r}px)\`}], spring);

// a radio group: one tab stop, arrows move the choice
root.setAttribute('role', 'radiogroup');
row.setAttribute('role', 'radio'); row.setAttribute('aria-checked', String(id === this.value));
if (e.key === 'ArrowDown') this.select(next);

// the trade-off as five dots, on the same scale for every model
dots.innerHTML = [1, 2, 3, 4, 5].map(i => \`<i class="\${i <= m.speed ? 'on' : ''}"></i>\`).join('');`;
  static words = {
    en: {k: ['Speed', 'Depth', 'Cost'], est: (s, p) => `≈ ${s} s · ¥${p} per answer`, models: [['swift', 'Swift', 'Quick replies, everyday questions', 5, 2, 1, 2, '0.002'], ['balanced', 'Balanced', 'Good for most work', 3, 4, 2, 5, '0.01'], ['deep', 'Deep', 'Long problems, careful reasoning', 1, 5, 4, 20, '0.08']]},
    zh: {k: ['速度', '深度', '成本'], est: (s, p) => `约 ${s} 秒 · 每次回答 ¥${p}`, models: [['swift', '迅捷', '快速回复，日常问题', 5, 2, 1, 2, '0.002'], ['balanced', '均衡', '适合大多数工作', 3, 4, 2, 5, '0.01'], ['deep', '深思', '复杂问题，仔细推理', 1, 5, 4, 20, '0.08']]},
  };
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 12px 12px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .list { position: relative; display: grid; gap: 4px; outline: none; }
      .hl { position: absolute; left: 0; right: 0; top: 0; border-radius: 10px; background: #f2f2f2; transition: transform .35s cubic-bezier(.2,1.25,.3,1), height .2s; }
      .row { position: relative; display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; padding: 8px 10px; border-radius: 10px; cursor: pointer; transition: color .2s; }
      .row b { font-size: 14px; } .row small { grid-column: 1; font-size: 11.5px; color: #8a8a8a; transition: color .2s; }
      .row[aria-checked=true] { color: #111; } .row[aria-checked=true] small { color: #555; }
      .k { grid-row: 1 / 3; grid-column: 2; display: grid; gap: 3px; align-content: center; }
      .k div { display: flex; align-items: center; gap: 5px; font-size: 9.5px; color: #8a8a8a; justify-content: flex-end; }
      .row[aria-checked=true] .k div { color: #555; }
      .k i { width: 5px; height: 5px; border-radius: 50%; background: #3a3a3a; } .k i.on { background: #d8d8d8; }
      .row[aria-checked=true] .k i { background: #ccc; } .row[aria-checked=true] .k i.on { background: #111; }
      .est { margin-top: auto; font-size: 13px; color: #cfcfcf; font-variant-numeric: tabular-nums; height: 20px; overflow: hidden; position: relative; }
      .est span { position: absolute; left: 0; top: 0; }
      .list:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 3px; border-radius: 10px; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .list { gap: 6px; }
      :host([compact]) .row { padding: 12px 16px; }
      :host([compact]) .row b { font-size: 19px; } :host([compact]) .row small, :host([compact]) .k { display: none; }
      :host([compact]) .est { font-size: 16px; height: 24px; }
    </style>
    <div class="card"><div class="list" role="radiogroup" tabindex="0" data-x="radio group · sliding"><i class="hl"></i></div><div class="est" data-x="one answer, in time & money"><span></span></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {list: $('.list'), hl: $('.hl'), est: $('.est')};
    this.value = 'balanced';
    this.$.list.addEventListener('keydown', e => {
      const ids = this.models.map(m => m.id), i = ids.indexOf(this.value);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); this.select(ids[(i + 1) % ids.length]); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); this.select(ids[(i + ids.length - 1) % ids.length]); }
    });
  }
  get w() { return AiModelPicker.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  get models() { return this._m || this.w.models.map(([id, name, desc, speed, depth, cost, secs, price]) => ({id, name, desc, speed, depth, cost, secs, price})); }
  set models(m) { this._m = m; this.render(); }
  attributeChangedCallback() { this.render(); }
  connectedCallback() { this.render(); }
  render() {
    if (!this.$) return;
    [...this.$.list.querySelectorAll('.row')].forEach(r => r.remove());
    const w = this.w;
    this.models.forEach(m => {
      const r = document.createElement('div'); r.className = 'row'; r.setAttribute('role', 'radio'); r.dataset.id = m.id;
      r.innerHTML = `<b></b><small></small><span class="k">${[m.speed, m.depth, m.cost].map((v, j) => `<div>${w.k[j]} ${[1, 2, 3, 4, 5].map(i => `<i class="${i <= v ? 'on' : ''}"></i>`).join('')}</div>`).join('')}</span>`;
      r.querySelector('b').textContent = m.name; r.querySelector('small').textContent = m.desc;
      r.addEventListener('click', () => this.select(m.id));
      this.$.list.append(r);
    });
    this.select(this.value, true);
  }
  select(id, quiet = false) {
    const prev = this.value; this.value = id;
    const rows = [...this.$.list.querySelectorAll('.row')], r = rows.find(x => x.dataset.id === id); if (!r) return;
    rows.forEach(x => x.setAttribute('aria-checked', String(x === r)));
    this.$.hl.style.height = `${r.offsetHeight}px`; this.$.hl.style.transform = `translateY(${r.offsetTop}px)`;
    const m = this.models.find(x => x.id === id), est = this.$.est, old = est.lastElementChild, nu = document.createElement('span');
    nu.textContent = this.w.est(m.secs, m.price);
    if (old && old.textContent === nu.textContent) return;
    est.append(nu);
    if (old && !quiet) { const up = this.models.findIndex(x => x.id === id) > this.models.findIndex(x => x.id === prev) ? 1 : -1;
      nu.animate([{transform: `translateY(${up * 100}%)`, opacity: 0}, {transform: 'none', opacity: 1}], {duration: 300, easing: 'cubic-bezier(.2,1.2,.3,1)'});
      old.animate([{opacity: 1}, {transform: `translateY(${-up * 100}%)`, opacity: 0}], {duration: 200, fill: 'forwards'}).onfinish = () => old.remove(); }
    else if (old) old.remove();
    if (!quiet && prev !== id) this.dispatchEvent(new CustomEvent('change', {detail: {id}, bubbles: true, composed: true}));
  }
  reset() { this.select('balanced', true); }
}
customElements.define('ai-model-picker', AiModelPicker);

/* <ai-at-context> — AI Moments 03 · @ Context 引用上下文.
   Type "@" to bring a file or a person into the conversation. Each one becomes a chip above the box with a small
   bar for how much of the AI's memory it uses, and the meter at the top fills as you add them, so you can see the
   cost of context before you send. Remove a chip and the meter gives the room back.
   el.sources = [{id, name, kind, tokens}]; el.limit = 8000; event 'change' {ids}. Attribute lang="en|zh". */
class AiAtContext extends HTMLElement {
  static usage = 'el.sources = [{id, name, kind: "file"|"person", tokens}]; el.limit = 8000; el.addEventListener("change", e => e.detail.ids)';
  static notes = [
    ['<b>Context has a cost, and you see it:</b> every chip shows its share, the meter shows the total.', '<b>上下文有代价，而且看得见：</b>每个标签显示占比，顶部显示总量。'],
    ['<b>Chips, not hidden text:</b> what the AI will read sits above the box, removable in one tap.', '<b>用标签而不是隐藏文字：</b>AI 会读的内容就摆在输入框上方，一点即可移除。'],
    ['<b>The meter warns early:</b> past 80% it turns amber before anything is cut off.', '<b>提前提醒：</b>超过 80% 变成琥珀色，在被截断之前就提示。'],
  ];
  static snippet = `// the meter: everything you've added, against the model's limit
const used = this.picked.reduce((s, id) => s + this.byId(id).tokens, 0);
fill.style.transform = \`scaleX(\${Math.min(1, used / this.limit)}\`;
meter.classList.toggle('warn', used / this.limit > 0.8);

// each chip carries its own share of the memory
chip.style.setProperty('--share', tokens / this.limit);   // .chip i { width: calc(var(--share) * 100%) }

// "@" opens the picker; the text after it filters names
const m = input.value.match(/@(\\S*)$/);`;
  static words = {
    en: {ph: 'Type @ to add context', ctx: 'Context', of: (a, b) => `${a} of ${b} tokens`, src: [['q3', 'Q3-report.pdf', 'file', 2400], ['notes', 'Design notes', 'file', 900], ['mia', 'Mia Chen', 'person', 300], ['sheet', 'Budget 2027.xlsx', 'file', 4300]], k: n => `${(n / 1000).toFixed(1)}k`},
    zh: {ph: '输入 @ 添加上下文', ctx: '上下文', of: (a, b) => `${a} / ${b} tokens`, src: [['q3', 'Q3 报告.pdf', 'file', 2400], ['notes', '设计笔记', 'file', 900], ['mia', 'Mia Chen', 'person', 300], ['sheet', '2027 预算.xlsx', 'file', 4300]], k: n => `${(n / 1000).toFixed(1)}k`},
  };
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; position: relative; }
      .meter { display: grid; gap: 5px; }
      .meter .t { display: flex; justify-content: space-between; font-size: 12px; color: #9a9a9a; font-variant-numeric: tabular-nums; }
      .meter .bar { height: 6px; border-radius: 3px; background: #2a2a2a; overflow: hidden; }
      .meter .bar i { display: block; height: 100%; background: #f2f2f2; transform-origin: 0 50%; transform: scaleX(0); transition: transform .5s cubic-bezier(.2,1.2,.3,1), background .3s; }
      .meter.warn .bar i { background: #b6b6b6; } .meter.warn .t b { color: #b6b6b6; }
      .space { flex: 1; position: relative; }
      .menu { position: absolute; left: 0; right: 0; bottom: 0; list-style: none; margin: 0; padding: 5px; border-radius: 12px; background: #222; box-shadow: 0 10px 24px rgba(0,0,0,.55), inset 0 0 0 1px #333;
        transition: opacity .16s, transform .22s cubic-bezier(.2,1.3,.4,1); transform-origin: 50% 100%; }
      :host(:not([open])) .menu { opacity: 0; transform: translateY(6px) scale(.97); pointer-events: none; }
      .menu li { display: flex; align-items: center; gap: 9px; height: 28px; padding: 0 8px; border-radius: 8px; cursor: pointer; font-size: 13px; }
      .menu li[hidden] { display: none; }
      .menu li.on { background: #f2f2f2; color: #111; }
      .menu li em { margin-left: auto; font-style: normal; font-size: 11.5px; color: #8a8a8a; font-variant-numeric: tabular-nums; }
      .av { width: 18px; height: 18px; border-radius: 5px; background: #3a3a3a; flex: none; display: grid; place-items: center; font-size: 10px; color: #e6e6e6; }
      .av.person { border-radius: 50%; background: #bdbdbd; color: #111; font-weight: 700; }
      .chips { display: flex; flex-wrap: wrap; gap: 6px; min-height: 0; }
      .chip { display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 4px 0 6px; border-radius: 8px; background: #262626; box-shadow: inset 0 0 0 1px #363636; font-size: 12.5px; position: relative; overflow: hidden; }
      .chip i { position: absolute; left: 0; bottom: 0; height: 2px; width: calc(var(--share) * 100% * 3); max-width: 100%; background: #f2f2f2; opacity: .7; }
      .chip button { width: 18px; height: 18px; border-radius: 5px; border: 0; background: transparent; color: #8a8a8a; cursor: pointer; font-size: 14px; line-height: 18px; padding: 0; }
      .box { border-radius: 16px; background: #202020; box-shadow: inset 0 0 0 1px #333; padding: 0 12px; height: 40px; display: flex; align-items: center; }
      input { all: unset; flex: 1; font: inherit; color: #f0f0f0; } input::placeholder { color: #6e6e6e; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { gap: 10px; }
      :host([compact]) .meter .t { font-size: 16px; } :host([compact]) .meter .bar { height: 10px; border-radius: 5px; }
      :host([compact]) .menu li { height: 38px; font-size: 16px; } :host([compact]) .menu li em { font-size: 14px; }
      :host([compact]) .menu li:nth-child(n+4) { display: none; }
      :host([compact]) .av { width: 24px; height: 24px; font-size: 12px; }
      :host([compact]) .chip { height: 36px; font-size: 16px; border-radius: 10px; padding: 0 6px 0 8px; }
      :host([compact]) .chip button { width: 24px; height: 24px; font-size: 16px; }
      :host([compact]) .box { height: 50px; border-radius: 25px; padding: 0 16px; } :host([compact]) .box input { font-size: 18px; }
    </style>
    <div class="card"><div class="meter" data-x="total vs limit"><div class="t"><span class="l"></span><b></b></div><div class="bar"><i></i></div></div>
      <div class="space"><ul class="menu" role="listbox"></ul></div>
      <div class="chips" data-x="each shows its share"></div><div class="box"><input role="combobox" aria-expanded="false"></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {meter: $('.meter'), l: $('.meter .l'), b: $('.meter b'), fill: $('.bar i'), menu: $('.menu'), chips: $('.chips'), input: $('input')};
    this.picked = []; this.sel = 0; this.limit = 8000;
    this.$.input.addEventListener('input', () => this.update());
    this.$.input.addEventListener('keydown', e => {
      if (!this.hasAttribute('open')) return;
      const vis = [...this.$.menu.children].filter(li => !li.hidden);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); this.sel = (this.sel + (e.key === 'ArrowDown' ? 1 : vis.length - 1)) % Math.max(1, vis.length); this.update(); }
      if (e.key === 'Enter' && vis[this.sel]) { e.preventDefault(); this.pick(vis[this.sel].dataset.id); }
      if (e.key === 'Escape') { this.$.input.value = ''; this.update(); }
    });
  }
  get w() { return AiAtContext.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  get sources() { return this._src || this.w.src.map(([id, name, kind, tokens]) => ({id, name, kind, tokens})); }
  set sources(s) { this._src = s; this.render(); }
  byId(id) { return this.sources.find(s => s.id === id); }
  attributeChangedCallback() { this.render(); }
  connectedCallback() { this.render(); }
  render() {
    if (!this.$) return;
    this.$.input.placeholder = this.w.ph;
    this.$.menu.innerHTML = this.sources.map(s => `<li role="option" data-id="${s.id}"><span class="av ${s.kind}">${s.kind === 'person' ? s.name[0] : '▤'}</span><span></span><em>${this.w.k(s.tokens)}</em></li>`).join('');
    [...this.$.menu.children].forEach((li, i) => { li.children[1].textContent = this.sources[i].name; li.addEventListener('pointerdown', e => { e.preventDefault(); this.pick(li.dataset.id); }); });
    this.$.chips.replaceChildren(...this.picked.map(id => this.chip(id)));
    this.update(); this.meter();
  }
  chip(id) {
    const s = this.byId(id), c = document.createElement('span'); c.className = 'chip'; c.style.setProperty('--share', String(s.tokens / this.limit));
    c.innerHTML = `<span class="av ${s.kind}">${s.kind === 'person' ? s.name[0] : '▤'}</span><span></span><button aria-label="Remove">×</button><i></i>`;
    c.children[1].textContent = s.name; c.querySelector('button').addEventListener('click', () => this.remove(id)); c.dataset.id = id;
    return c;
  }
  update() {
    const m = this.$.input.value.match(/@(\S*)$/), q = m ? m[1].toLowerCase() : '';
    this.toggleAttribute('open', !!m); this.$.input.setAttribute('aria-expanded', String(!!m));
    let k = 0;
    [...this.$.menu.children].forEach(li => {
      const s = this.byId(li.dataset.id); li.hidden = !s.name.toLowerCase().includes(q) || this.picked.includes(s.id);
      li.classList.toggle('on', !li.hidden && k++ === this.sel);
    });
  }
  meter() {
    const used = this.picked.reduce((a, id) => a + this.byId(id).tokens, 0), r = used / this.limit;
    this.$.fill.style.transform = `scaleX(${Math.min(1, r)})`; this.$.meter.classList.toggle('warn', r > 0.8);
    this.$.l.textContent = this.w.ctx; this.$.b.textContent = this.w.of(used.toLocaleString('en-US'), this.limit.toLocaleString('en-US'));
  }
  pick(id) {
    if (this.picked.includes(id)) return;
    this.picked.push(id); this.$.input.value = this.$.input.value.replace(/@\S*$/, ''); this.sel = 0;
    const c = this.chip(id); this.$.chips.append(c);
    c.animate([{transform: 'translateY(10px) scale(.8)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 360, easing: 'cubic-bezier(.2,1.4,.4,1)'});
    this.update(); this.meter(); this.dispatchEvent(new CustomEvent('change', {detail: {ids: [...this.picked]}, bubbles: true, composed: true}));
  }
  remove(id) {
    this.picked = this.picked.filter(x => x !== id);
    const c = [...this.$.chips.children].find(x => x.dataset.id === id);
    if (c) c.animate([{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'scale(.8)'}], {duration: 180}).onfinish = () => c.remove();
    this.update(); this.meter(); this.dispatchEvent(new CustomEvent('change', {detail: {ids: [...this.picked]}, bubbles: true, composed: true}));
  }
  reset() { this.picked = []; this.$.input.value = ''; this.render(); }
}
customElements.define('ai-at-context', AiAtContext);

/* <ai-compare-answers> — AI Moments 36 · Compare Answers 答案对比.
   Two answers to the same question, written side by side at the same time, each labelled with what made it.
   When both are done, one question: which is better? The one you pick widens to take the space; the other folds
   to a thin edge you can still open, so nothing is thrown away.
   API: compare({a: {name, text}, b: {name, text}}) → Promise, pick('a' | 'b' | 'tie'), reset(); event 'pick'.
   Attribute lang="en|zh". Self-contained. */
class AiCompareAnswers extends HTMLElement {
  static usage = 'await el.compare({a: {name: "Model A", text: "…"}, b: {name: "Model B", text: "…"}}); el.addEventListener("pick", e => log(e.detail.side));';
  static notes = [
    ['<b>Same question, same moment:</b> both answers write at once, so neither gets the advantage of going first.', '<b>同一个问题，同时作答：</b>两个回答一起生成，谁也不占先写的便宜。'],
    ['<b>One clear question:</b> A, B or about the same, asked only once both are finished.', '<b>只问一个问题：</b>两边都写完后才问：A 好、B 好，还是差不多。'],
    ['<b>The pick takes the space:</b> the chosen answer widens (grid columns on a spring); the other folds to an edge you can reopen.', '<b>选中的占据空间：</b>被选中的回答变宽（网格列宽走弹簧）；另一个折成可以再打开的细边。'],
  ];
  static snippet = `// two columns that trade space: animate the grid's column sizes
grid.animate([{gridTemplateColumns: '1fr 1fr'}, {gridTemplateColumns: '1fr 28px'}], spring);

// both stream together, one word each per tick
for (let i = 0; i < Math.max(a.length, b.length); i++) {
  if (a[i]) colA.append(a[i]);
  if (b[i]) colB.append(b[i]);
  await tick();
}

// ask only when both are done
this.setAttribute('state', 'ask');`;

  static spring(k = 220, d = 26) {
    let x = 0, v = 0, t = 0; const pts = [0];
    while (t < 2) {
      for (let i = 0; i < 4; i++) { v += (-k * (x - 1) - d * v) / 240; x += v / 240; t += 1 / 240; }
      pts.push(+x.toFixed(4));
      if (Math.abs(x - 1) < 1e-3 && Math.abs(v) < 1e-2) break;
    }
    return {easing: `linear(${pts.join(', ')})`, duration: Math.round(t * 1000)};
  }
  static words = {
    en: {ask: 'Which is better?', a: 'A', b: 'B', tie: 'About the same', kept: s => `Kept ${s} · thanks`, same: 'Both kept · thanks', open: 'Open'},
    zh: {ask: '哪个更好？', a: 'A', b: 'B', tie: '差不多', kept: s => `保留了 ${s} · 谢谢`, same: '两个都保留 · 谢谢', open: '展开'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 10px; }
      .grid { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .col { min-width: 0; border-radius: 12px; background: #202020; box-shadow: inset 0 0 0 1px #2c2c2c; padding: 9px 10px; display: flex; flex-direction: column; gap: 6px; overflow: hidden; position: relative; cursor: default; transition: box-shadow .25s, opacity .25s; }
      .col header { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: #9a9a9a; white-space: nowrap; }
      .col header b { width: 18px; height: 18px; border-radius: 5px; display: grid; place-items: center; font-size: 11px; color: #111; background: #e8e8e8; flex: none; }
      .col[data-s=b] header b { background: #8a8a8a; }
      .col p { margin: 0; font-size: 12.5px; line-height: 18px; color: #d4d4d4; }
      .col.win { box-shadow: inset 0 0 0 1.5px #f2f2f2; }
      .col.lose { cursor: pointer; opacity: .55; padding: 9px 5px; }
      .col.lose p, .col.lose header span { display: none; }
      .col.lose::after { content: attr(data-open); position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) rotate(-90deg); font-size: 11px; color: #9a9a9a; white-space: nowrap; }
      .ask { display: flex; align-items: center; gap: 6px; min-height: 32px; font-size: 12.5px; color: #cfcfcf; }
      .ask span { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ask button { font: inherit; font-size: 12.5px; height: 30px; padding: 0 12px; border-radius: 15px; border: 0; cursor: pointer; color: #e8e8e8; background: #2c2c2c; white-space: nowrap; }
      .ask button.ab { min-width: 34px; font-weight: 700; background: #f2f2f2; color: #111; }
      .ask button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host(:not([state=ask])) .ask button { display: none; }
      :host([state=writing]) .ask { visibility: hidden; }
      .caret { display: inline-block; width: 6px; height: 12px; margin-left: 2px; vertical-align: -2px; background: #e8e8e8; border-radius: 1px; animation: blink 1s steps(1) infinite; }
      @keyframes blink { 50% { opacity: 0; } }
      @media (prefers-reduced-motion: reduce) { .caret { animation: none; } }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 12px 14px; gap: 12px; }
      :host([compact]) .col { padding: 10px 11px; border-radius: 14px; }
      :host([compact]) .col header { font-size: 13px; } :host([compact]) .col header span { display: none; }
      :host([compact]) .col header b { width: 24px; height: 24px; font-size: 14px; border-radius: 7px; }
      :host([compact]) .col p { font-size: 14px; line-height: 20px; }
      :host([compact]) .ask { font-size: 15px; min-height: 38px; }
      :host([compact]) .ask button { height: 38px; font-size: 15px; border-radius: 19px; padding: 0 14px; }
      :host([compact]) .ask button.ab { min-width: 44px; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
    </style>
    <div class="card">
      <div class="grid" data-x="columns on a spring"><div class="col" data-s="a"><header><b>A</b><span></span></header><p></p></div><div class="col" data-s="b"><header><b>B</b><span></span></header><p></p></div></div>
      <div class="ask" data-x="asked once both finish"><span></span><button class="ab" data-p="a"></button><button class="ab" data-p="b"></button><button data-p="tie"></button></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {grid: $('.grid'), cols: [...this.shadowRoot.querySelectorAll('.col')], ask: $('.ask span'), btns: [...this.shadowRoot.querySelectorAll('.ask button')]};
    this.$.btns.forEach(b => b.addEventListener('click', () => this.pick(b.dataset.p)));
    this.$.cols.forEach(c => c.addEventListener('click', () => { if (c.classList.contains('lose')) this.layout('1fr 1fr', () => c.classList.remove('lose')); }));
    this.gen = 0; this.data = null; this.side = null;
  }
  get w() { return AiCompareAnswers.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }

  reset() {
    this.gen++; this.data = null; this.side = null; this.$.grid.style.gridTemplateColumns = '';
    this.$.cols.forEach(c => { c.classList.remove('win', 'lose'); c.querySelector('p').replaceChildren(); });
    this.setAttribute('state', 'idle'); this.paint();
  }
  /** both answers write at the same time */
  async compare(d) {
    this.reset(); const gen = this.gen; this.data = d; this.setAttribute('state', 'writing'); this.paint();
    const split = t => (/[　-鿿]/.test(t) ? [...t] : t.match(/\S+\s*/g) || []);
    const A = split(d.a.text), B = split(d.b.text), [pa, pb] = this.$.cols.map(c => c.querySelector('p'));
    const ca = document.createElement('i'), cb = document.createElement('i'); ca.className = cb.className = 'caret'; pa.append(ca); pb.append(cb);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (let i = 0; i < Math.max(A.length, B.length); i++) {
      if (A[i]) ca.before(A[i]); else ca.remove();
      if (B[i]) cb.before(B[i]); else cb.remove();
      if (!still) { await new Promise(r => setTimeout(r, /[　-鿿]/.test(d.a.text) ? 45 : 85)); if (gen !== this.gen) return; }
    }
    ca.remove(); cb.remove(); this.setAttribute('state', 'ask'); this.paint();
  }
  layout(cols, change) {
    const G = this.$.grid, from = getComputedStyle(G).gridTemplateColumns;
    change(); G.style.gridTemplateColumns = cols; const to = getComputedStyle(G).gridTemplateColumns;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) G.animate([{gridTemplateColumns: from}, {gridTemplateColumns: to}], AiCompareAnswers.spring());
  }
  pick(side) {
    if (this.getAttribute('state') !== 'ask') return;
    this.side = side; this.setAttribute('state', 'picked');
    if (side === 'tie') this.paint();
    else this.layout(side === 'a' ? '1fr 30px' : '30px 1fr', () => this.$.cols.forEach(c => { c.classList.toggle('win', c.dataset.s === side); c.classList.toggle('lose', c.dataset.s !== side); }));
    this.paint();
    this.dispatchEvent(new CustomEvent('pick', {detail: {side}, bubbles: true, composed: true}));
  }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state');
    this.$.cols.forEach(c => { c.querySelector('header span').textContent = this.data?.[c.dataset.s]?.name || ''; c.dataset.open = w.open; });
    const [a, b, t] = this.$.btns; a.textContent = w.a; b.textContent = w.b; t.textContent = w.tie;
    this.$.ask.textContent = st === 'picked' ? (this.side === 'tie' ? w.same : w.kept(this.side.toUpperCase())) : w.ask;
  }
}
customElements.define('ai-compare-answers', AiCompareAnswers);

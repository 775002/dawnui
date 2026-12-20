/* <ai-needs-you> — AI Moments 24 · Needs You 等你决定.
   When the AI can't decide for you, it doesn't ask a vague "anything else?". It stops on the exact line that
   needs you, dims the rest, asks one clear question with the choices right there, and counts how many decisions
   are left. Your answer fills the line and it moves on.
   API: rows([{key, label, value}]), ask(key, question, options[]) → Promise<choice>, set(key, value),
   resume(text), reset(); event 'choose' {key, value}. Attribute lang="en|zh". Self-contained. */
class AiNeedsYou extends HTMLElement {
  static usage = 'el.rows([{key: "room", label: "Room", value: ""}, …]); const pick = await el.ask("room", "Twin or double?", ["Twin", "Double"]);';
  static notes = [
    ['<b>Points at the exact line:</b> the rest dims; the line that needs you gets a ring and the question sits under it.', '<b>指向具体的那一行：</b>其他内容变暗，需要你的那一行加上光圈，问题就在它下面。'],
    ['<b>Choices, not a blank box:</b> the likely answers are buttons, so deciding takes one tap.', '<b>给选项，不给空白框：</b>可能的答案直接做成按钮，一点就能决定。'],
    ['<b>Counts what’s left:</b> “1 of 2” in the banner, and the work goes on as soon as the last one is answered.', '<b>告诉你还剩几个：</b>横幅上写着「1/2」，回答完最后一个就继续工作。'],
  ];
  static snippet = `// spotlight: dim every row but the one that needs you
rows.forEach(r => r.classList.toggle('dim', r.dataset.key !== key));
row.classList.add('ask');
row.after(callout);                                         // the question sits right under its line

// ask returns a promise; the work waits on it
ask(key, question, options) {
  this.pending++;
  return new Promise(res => (this.answer = v => { this.set(key, v); res(v); }));
}

// the chosen value drops into the line
value.animate([{transform: 'translateY(-8px)', opacity: 0}, {transform: 'none', opacity: 1}], spring);`;

  static spring(k = 280, d = 24) {
    let x = 0, v = 0, t = 0; const pts = [0];
    while (t < 2) {
      for (let i = 0; i < 4; i++) { v += (-k * (x - 1) - d * v) / 240; x += v / 240; t += 1 / 240; }
      pts.push(+x.toFixed(4));
      if (Math.abs(x - 1) < 1e-3 && Math.abs(v) < 1e-2) break;
    }
    return {easing: `linear(${pts.join(', ')})`, duration: Math.round(t * 1000)};
  }
  static words = {
    en: {needs: (i, n) => `Needs you · ${i} of ${n}`, working: 'Working on your booking', go: 'Thanks · carrying on', open: '—'},
    zh: {needs: (i, n) => `需要你决定 · ${i}/${n}`, working: '正在处理你的预订', go: '谢谢 · 继续进行', open: '—'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .ban { height: 24px; border-radius: 12px; display: flex; align-items: center; gap: 7px; padding: 0 10px; font-size: 12px; font-weight: 600; background: #232323; color: #bdbdbd; align-self: flex-start; transition: background .3s, color .3s; }
      .ban i { width: 7px; height: 7px; border-radius: 50%; background: #8a8a8a; }
      :host([state=ask]) .ban { background: #bfbfbf; color: #151515; }
      :host([state=ask]) .ban i { background: #151515; animation: blink 1.2s ease-in-out infinite; }
      :host([state=go]) .ban { background: #252525; color: #d5d5d5; } :host([state=go]) .ban i { background: #d5d5d5; }
      @keyframes blink { 50% { opacity: .3; } }
      dl { margin: 0; display: flex; flex-direction: column; }
      .r { display: flex; align-items: center; gap: 10px; height: 22px; padding: 0 8px; border-radius: 7px; font-size: 12.5px; transition: opacity .3s, background .3s, box-shadow .3s; }
      .r dt { width: 72px; flex: none; color: #8a8a8a; }
      .r dd { margin: 0; flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 500; }
      .r dd:empty::before { content: attr(data-e); color: #555; }
      .r.dim { opacity: .3; }
      .r.ask { background: #242424; box-shadow: inset 0 0 0 1.5px #bfbfbf; }
      .r.ask dd::before { content: '?'; display: inline-grid; place-items: center; width: 15px; height: 15px; border-radius: 50%; background: #bfbfbf; color: #151515; font-size: 10px; font-weight: 800; }
      .r.tot { margin-top: 2px; border-top: 1px solid #2a2a2a; border-radius: 0; padding-top: 2px; }
      .r.tot dd { font-weight: 700; font-variant-numeric: tabular-nums; }
      .q { margin: 4px 0 6px 8px; padding: 8px 10px; border-radius: 10px; background: #212121; position: relative; display: flex; flex-direction: column; gap: 7px; }
      .q::before { content: ''; position: absolute; left: 18px; top: -5px; width: 10px; height: 10px; background: #212121; transform: rotate(45deg); }
      .q p { margin: 0; font-size: 12.5px; line-height: 17px; color: #e4e4e4; position: relative; }
      .q div { display: flex; gap: 6px; flex-wrap: wrap; position: relative; }
      button { font: inherit; font-size: 12px; height: 26px; padding: 0 11px; border-radius: 13px; border: 0; cursor: pointer; color: #151515; background: #e4e4e4; }
      button:hover { background: #f1f1f1; } button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      button small { color: #616161; margin-left: 4px; font-size: 11px; }
      @media (prefers-reduced-motion: reduce) { .ban i { animation: none; } .r { transition: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) .q[data-x]::before { width: auto; height: auto; transform: none; left: auto; top: -15px; background: #171717; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { padding: 36px 14px 14px; }
      :host([compact]) .ban { height: 30px; border-radius: 15px; font-size: 15px; padding: 0 14px; } :host([compact]) .ban i { width: 9px; height: 9px; }
      :host([compact]) .r { height: 30px; font-size: 16px; } :host([compact]) .r dt { width: 88px; }
      :host([compact]) dl > .r:nth-child(-n+2) { display: none; }
      :host([compact]) .q p { font-size: 15px; line-height: 20px; }
      :host([compact]) .q button { height: 34px; font-size: 15px; border-radius: 17px; padding: 0 14px; }
      :host([compact]) .q button small { font-size: 13px; }
    </style>
    <div class="card">
      <div class="ban" data-x="how many left"><i></i><span></span></div>
      <dl data-x="spotlight"></dl>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {ban: $('.ban span'), dl: $('dl')};
    this.data = []; this.queue = 0; this.done = 0;
  }
  get w() { return AiNeedsYou.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }
  row(key) { return this.data.find(r => r.key === key); }

  reset() {
    this.answer = null; this.data = []; this.queue = 0; this.done = 0; this.msg = '';
    this.$.dl.replaceChildren(); this.setAttribute('state', 'run'); this.paint();
  }
  /** the work, as labelled lines; the last one may be a total */
  rows(list, expect = 0) {
    this.reset(); this.queue = expect;
    this.data = list.map(r => {
      const el = document.createElement('div'); el.className = `r${r.total ? ' tot' : ''}`; el.innerHTML = '<dt></dt><dd></dd>';
      el.firstChild.textContent = r.label; el.lastChild.textContent = r.value || ''; el.lastChild.dataset.e = this.w.open;
      this.$.dl.append(el); return {...r, el};
    });
    this.paint();
  }
  /** stop on one line, dim the rest, ask with choices; resolves with the choice */
  ask(key, question, options) {
    const r = this.row(key); if (!r) return Promise.resolve(null);
    this.setAttribute('state', 'ask'); this.queue = Math.max(this.queue, this.done + 1);
    this.data.forEach(x => { x.el.classList.toggle('dim', x !== r); x.el.classList.toggle('ask', x === r); });
    const q = document.createElement('div'); q.className = 'q'; q.dataset.x = 'one question · choices';
    q.innerHTML = '<p></p><div></div>'; q.firstChild.textContent = question;
    for (const o of options) {
      const [label, hint] = Array.isArray(o) ? o : [o, ''];
      const b = document.createElement('button'); b.textContent = label; b.dataset.v = label;
      if (hint) { const s = document.createElement('small'); s.textContent = hint; b.append(s); }
      q.lastChild.append(b);
    }
    this.shadowRoot.querySelector('.q')?.remove();
    r.el.after(q);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) q.animate([{opacity: 0, transform: 'translateY(-6px)'}, {opacity: 1, transform: 'none'}], {duration: 280, easing: 'cubic-bezier(.2,.8,.2,1)'});
    this.paint();
    return new Promise(res => {
      this.answer = v => { this.answer = null; q.remove(); this.done++; this.set(key, v); this.dispatchEvent(new CustomEvent('choose', {detail: {key, value: v}, bubbles: true, composed: true})); res(v); };
      q.addEventListener('click', e => { const b = e.target.closest('button'); if (b && this.answer) this.answer(b.dataset.v); });
    });
  }
  /** fill a line; the value drops in */
  set(key, value) {
    const r = this.row(key); if (!r) return;
    r.value = value; const dd = r.el.lastChild; dd.textContent = value;
    r.el.classList.remove('ask');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) dd.animate([{transform: 'translateY(-8px)', opacity: 0}, {transform: 'none', opacity: 1}], AiNeedsYou.spring());
    if (this.getAttribute('state') === 'ask') { this.data.forEach(x => x.el.classList.remove('dim')); this.setAttribute('state', 'run'); }
    this.paint();
  }
  resume(text = '') { this.msg = text; this.setAttribute('state', 'go'); this.paint(); }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state');
    this.$.ban.textContent = st === 'ask' ? w.needs(this.done + 1, Math.max(this.queue, this.done + 1)) : st === 'go' ? (this.msg || w.go) : w.working;
    this.data.forEach(r => (r.el.lastChild.dataset.e = w.open));
  }
}
customElements.define('ai-needs-you', AiNeedsYou);

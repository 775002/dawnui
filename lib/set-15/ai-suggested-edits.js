/* <ai-suggested-edits> — AI Moments 28 · Suggested Edits 修改建议.
   The AI doesn't rewrite your text behind your back: each change is shown in place (old struck through, new
   beside it) and judged one at a time. The bar at the bottom says what the current change is and why; Accept
   and Reject move to the next one. Your text, your call.
   API: load(parts[string | {del, ins, why}]), select(i), accept(i), reject(i), acceptAll(), reset(); event 'change'.
   Attribute lang="en|zh". Self-contained. */
class AiSuggestedEdits extends HTMLElement {
  static usage = 'el.load(["We had a ", {del: "very big", ins: "large", why: "Shorter"}, " crowd."]); el.addEventListener("change", e => save(e.detail.text));';
  static notes = [
    ['<b>Changes in place:</b> old text struck through, new text beside it, so you read the edit in context.', '<b>原地显示修改：</b>旧文字划掉，新文字紧挨着，在上下文里看清每处改动。'],
    ['<b>One at a time, with a reason:</b> the bar says why (“shorter”, “clearer”) and moves on after each decision.', '<b>逐条决定，附带理由：</b>底栏说明原因（「更短」「更清楚」），决定后自动跳到下一条。'],
    ['<b>Nothing changes until you accept:</b> Reject puts your words back exactly; Accept all is there when you trust it.', '<b>你不点接受就不改：</b>拒绝会原样恢复你的文字；信得过时可以一键全部接受。'],
  ];
  static snippet = `// a suggestion is a <del> and an <ins> side by side, inside your own text
<span class="sg"><del>very big</del><ins>large</ins></span>

// accept: the old words fold away, the new ones become plain text
del.animate([{maxWidth: del.offsetWidth + 'px', opacity: 1}, {maxWidth: '0px', opacity: 0}], {duration: 260}).onfinish =
  () => sg.replaceWith(document.createTextNode(ins.textContent));

// after each decision, go to the next open one (wrapping around)
const next = open.find(j => j > i) ?? open[0];
this.select(next);`;

  static words = {
    en: {n: n => (n === 1 ? '1 suggestion' : `${n} suggestions`), all: 'Accept all', acc: 'Accept', rej: 'Reject', done: (a, r) => `Done · ${a} accepted, ${r} rejected`, none: 'No suggestions'},
    zh: {n: n => `${n} 条建议`, all: '全部接受', acc: '接受', rej: '拒绝', done: (a, r) => `完成 · 接受 ${a} 条，拒绝 ${r} 条`, none: '没有建议'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 9px; }
      .head { display: flex; align-items: center; justify-content: space-between; font-size: 12px; color: #9a9a9a; min-height: 24px; }
      .head button { height: 24px; font-size: 11.5px; }
      .txt { font-size: 13.5px; line-height: 22px; color: #d8d8d8; }
      .sg { border-radius: 4px; cursor: pointer; transition: box-shadow .2s, background .2s; padding: 1px 0; }
      .sg.on { background: rgba(198,198,198,.1); box-shadow: 0 0 0 1.5px #c6c6c6; }
      del { color: #b9b9b9; text-decoration-thickness: 1.5px; display: inline-block; white-space: nowrap; overflow: hidden; vertical-align: bottom; }
      ins { color: #d5d5d5; text-decoration: none; background: rgba(213,213,213,.12); border-radius: 3px; padding: 0 2px; margin-left: 2px; display: inline-block; white-space: nowrap; overflow: hidden; vertical-align: bottom; }
      .ok { color: #ededed; border-radius: 3px; animation: ok 1.2s ease-out; }
      @keyframes ok { from { background: rgba(213,213,213,.35); } to { background: transparent; } }
      .bar { margin-top: auto; display: flex; align-items: center; gap: 8px; padding: 8px 8px 8px 12px; border-radius: 12px; background: #222; box-shadow: inset 0 0 0 1px #303030; min-height: 44px; box-sizing: border-box; }
      .bar .ch { flex: 1; min-width: 0; display: flex; flex-direction: column; }
      .bar small { font-size: 10.5px; color: #8a8a8a; letter-spacing: .04em; text-transform: uppercase; }
      .bar b { font-size: 12.5px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .bar b s { color: #b9b9b9; } .bar b u { color: #d5d5d5; text-decoration: none; }
      button { font: inherit; font-size: 12px; height: 28px; padding: 0 11px; border-radius: 14px; border: 0; cursor: pointer; color: #e8e8e8; background: #333; white-space: nowrap; }
      button.p { background: #f2f2f2; color: #111; font-weight: 600; }
      button:focus-visible, .sg:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host([state=done]) .bar .acts, :host([state=done]) .head button, :host([state=idle]) .head button { display: none; }
      :host([state=done]) .bar { background: #1f1f1f; box-shadow: inset 0 0 0 1px #393939; color: #e3e3e3; font-size: 12.5px; }
      @media (prefers-reduced-motion: reduce) { .ok { animation: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .head { font-size: 15px; } :host([compact]) .head button { height: 30px; font-size: 14px; }
      :host([compact]) .txt { font-size: 17px; line-height: 28px; }
      :host([compact]) .bar small { display: none; } :host([compact]) .bar b { font-size: 15px; }
      :host([compact]) button { height: 36px; font-size: 15px; border-radius: 18px; padding: 0 14px; }
    </style>
    <div class="card">
      <div class="head"><span></span><button class="all"></button></div>
      <div class="txt" data-x="<del> + <ins> in place"></div>
      <div class="bar" data-x="one at a time"><div class="ch"><small></small><b></b></div><span class="acts"><button class="rej"></button> <button class="p acc"></button></span></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {n: $('.head span'), all: $('.all'), txt: $('.txt'), why: $('.bar small'), ch: $('.bar b'), acc: $('.acc'), rej: $('.rej'), acts: $('.acts')};
    this.$.acc.addEventListener('click', () => this.accept(this.cur));
    this.$.rej.addEventListener('click', () => this.reject(this.cur));
    this.$.all.addEventListener('click', () => this.acceptAll());
    this.$.txt.addEventListener('click', e => { const s = e.target.closest('.sg'); if (s) this.select(+s.dataset.i); });
    this.$.txt.addEventListener('keydown', e => { const s = e.target.closest('.sg'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); this.select(+s.dataset.i); } });
    this.items = []; this.cur = -1;
  }
  get w() { return AiSuggestedEdits.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }
  get open() { return this.items.filter(x => !x.state).map(x => x.i); }

  reset() { this.items = []; this.cur = -1; this.$.txt.replaceChildren(); this.setAttribute('state', 'idle'); this.paint(); }
  load(parts) {
    this.reset(); let k = 0;
    for (const p of parts) {
      if (typeof p === 'string') { this.$.txt.append(p); continue; }
      const s = document.createElement('span'); s.className = 'sg'; s.dataset.i = k; s.tabIndex = 0;
      s.innerHTML = '<del></del><ins></ins>'; s.firstChild.textContent = p.del || ''; s.lastChild.textContent = p.ins || '';
      if (!p.del) s.firstChild.remove(); if (!p.ins) s.lastChild.remove();
      this.$.txt.append(s); this.items.push({...p, i: k++, el: s, state: ''});
    }
    this.setAttribute('state', 'review'); this.select(0);
  }
  select(i) { if (!this.items[i] || this.items[i].state) return; this.cur = i; this.items.forEach(x => x.el.classList?.toggle('on', x.i === i)); this.paint(); }
  /** settle one suggestion, then move to the next open one */
  settle(i, keepNew) {
    const it = this.items[i]; if (!it || it.state) return;
    it.state = keepNew ? 'accepted' : 'rejected';
    const s = it.el, gone = keepNew ? s.querySelector('del') : s.querySelector('ins'), text = (keepNew ? it.ins : it.del) || '';
    const finish = () => { const t = document.createElement('span'); t.className = 'ok'; t.textContent = text; s.replaceWith(t); it.el = t; };
    if (gone && !matchMedia('(prefers-reduced-motion: reduce)').matches) gone.animate([{maxWidth: `${gone.offsetWidth}px`, opacity: 1}, {maxWidth: '0px', opacity: 0, marginLeft: '0px', paddingLeft: '0px', paddingRight: '0px'}], {duration: 260, easing: 'ease-in', fill: 'forwards'}).onfinish = finish;
    else finish();
    s.classList.remove('on');
    const open = this.open, next = open.find(j => j > i) ?? open[0];
    if (next === undefined) { this.cur = -1; this.setAttribute('state', 'done'); this.paint(); }
    else this.select(next);
    this.dispatchEvent(new CustomEvent('change', {detail: {index: i, accepted: keepNew}, bubbles: true, composed: true}));
  }
  accept(i) { this.settle(i, true); }
  reject(i) { this.settle(i, false); }
  acceptAll() { [...this.open].forEach(i => this.settle(i, true)); }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state'), it = this.items[this.cur];
    this.$.n.textContent = st === 'idle' ? '' : st === 'done' ? '' : w.n(this.open.length);
    this.$.all.textContent = w.all; this.$.acc.textContent = w.acc; this.$.rej.textContent = w.rej;
    this.$.why.textContent = it ? `${it.why || ''}` : ''; this.$.ch.replaceChildren();
    if (st === 'done') {
      const a = this.items.filter(x => x.state === 'accepted').length;
      this.$.ch.textContent = w.done(a, this.items.length - a);
    } else if (it) {
      const s = document.createElement('s'), u = document.createElement('u'); s.textContent = it.del || ''; u.textContent = it.ins || '';
      this.$.ch.append(s, it.del && it.ins ? ' → ' : '', u);
    } else this.$.ch.textContent = st === 'idle' ? w.none : '';
  }
}
customElements.define('ai-suggested-edits', AiSuggestedEdits);

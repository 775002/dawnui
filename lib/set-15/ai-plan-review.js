/* <ai-plan-review> — AI Moments 18 · Plan Review 计划审阅.
   Before a long task, the AI writes its plan and waits. You drag steps into a better order (or use Alt+↑ ↓),
   skip the ones you don't want, watch the time estimate change, and only then press Start.
   API: write(steps[{text, min}]) (streams in), move(from, to), skip(i), start(), reset(); event 'start' with the
   final order. Attribute lang="en|zh". Self-contained. */
class AiPlanReview extends HTMLElement {
  static usage = 'await el.write([{text: "Find flights", min: 2}, …]); el.addEventListener("start", e => run(e.detail.steps));';
  static notes = [
    ['<b>Nothing runs until you say so:</b> the plan is a draft you can change, and Start is yours to press.', '<b>你点开始之前什么都不做：</b>计划只是草稿，可以修改，「开始」由你来按。'],
    ['<b>Reorder by hand or by key:</b> drag the grip, or Alt+↑ ↓; the other steps make room on a spring.', '<b>拖动或按键调整顺序：</b>拖动把手，或按 Alt+↑ ↓；其他步骤顺着弹簧让出位置。'],
    ['<b>Skipping is visible:</b> a skipped step stays, struck through, and the estimate drops with it.', '<b>跳过也看得见：</b>被跳过的步骤仍留在原处并划掉，预计时间随之减少。'],
  ];
  static snippet = `// FLIP: measure, change the order, then play each row from where it was
const before = rows.map(r => r.getBoundingClientRect().top);
list.replaceChildren(...order.map(s => s.li));
rows.forEach((r, i) => {
  const dy = (before[i] - r.getBoundingClientRect().top) / scale;   // scale: the page may be zoomed
  if (dy) r.animate([{transform: \`translateY(\${dy}px)\`}, {transform: 'none'}], spring);
});

// while dragging, the others step aside by one row
others.forEach((r, j) => r.style.transform =
  j > from && j <= to ? \`translateY(\${-pitch}px)\` : j < from && j >= to ? \`translateY(\${pitch}px)\` : '');

// keyboard too
grip.addEventListener('keydown', e => { if (e.altKey && e.key === 'ArrowUp') this.move(i, i - 1); });`;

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
    en: {title: 'Here’s my plan', writing: 'Writing the plan…', skip: 'Skip', keep: 'Keep', about: m => `About ${m} min`,
      start: n => `Start · ${n} steps`, started: 'Started', hint: 'Drag to reorder', run: (i, n) => `Running step ${i} of ${n}`, grip: 'Move step'},
    zh: {title: '我的计划', writing: '正在写计划……', skip: '跳过', keep: '保留', about: m => `约 ${m} 分钟`,
      start: n => `开始 · ${n} 步`, started: '已开始', hint: '拖动调整顺序', run: (i, n) => `正在进行第 ${i}/${n} 步`, grip: '移动步骤'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .title { display: flex; justify-content: space-between; align-items: baseline; font-weight: 600; font-size: 13px; line-height: 18px; color: #cfcfcf; }
      .title small { font-weight: 400; font-size: 11.5px; color: #7a7a7a; }
      ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 2px; position: relative; }
      li { height: 26px; display: flex; align-items: center; gap: 8px; padding: 0 4px 0 2px; border-radius: 8px; background: #1b1b1b; position: relative; font-size: 13px; animation: in .35s cubic-bezier(.2,.8,.2,1) backwards; }
      @keyframes in { from { opacity: 0; transform: translateY(6px); } }
      li.lift { z-index: 2; background: #262626; box-shadow: 0 6px 18px rgba(0,0,0,.45), inset 0 0 0 1px #3a3a3a; }
      .grip { all: unset; width: 14px; height: 22px; display: grid; place-items: center; cursor: grab; border-radius: 4px; touch-action: none; }
      .grip::before { content: ''; width: 6px; height: 10px; background: radial-gradient(circle, #6e6e6e 1.1px, transparent 1.4px) 0 0 / 3px 3.4px; }
      .grip:focus-visible { outline: 2px solid #c6c6c6; }
      li.lift .grip { cursor: grabbing; }
      .no { width: 18px; height: 18px; border-radius: 50%; flex: none; display: grid; place-items: center; font-size: 10.5px; font-weight: 700; color: #111; background: #e8e8e8; font-variant-numeric: tabular-nums; transition: background .2s; }
      .tx { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color .2s; }
      .min { font-size: 11.5px; color: #7a7a7a; font-variant-numeric: tabular-nums; }
      .sk { all: unset; font-size: 11.5px; color: #8a8a8a; padding: 2px 6px; border-radius: 6px; cursor: pointer; }
      .sk:hover { color: #e0e0e0; background: #262626; } .sk:focus-visible { outline: 2px solid #c6c6c6; }
      li.off .tx { color: #5e5e5e; text-decoration: line-through; }
      li.off .no { background: #2a2a2a; color: #2a2a2a; }
      li.off .min { visibility: hidden; }
      li.now .no { box-shadow: 0 0 0 3px rgba(232,232,232,.2); animation: beat 1.2s ease-in-out infinite; }
      @keyframes beat { 50% { box-shadow: 0 0 0 5px rgba(232,232,232,0); } }
      :host([state=started]) .grip, :host([state=started]) .sk { visibility: hidden; }
      .foot { margin-top: auto; display: flex; align-items: center; gap: 10px; }
      .foot small { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 12px; color: #8a8a8a; font-variant-numeric: tabular-nums; }
      .go { font: inherit; font-size: 13px; font-weight: 600; color: #111; background: #f2f2f2; border: 0; border-radius: 15px; height: 30px; padding: 0 16px; cursor: pointer; transition: opacity .2s; }
      .go:hover { background: #fff; } .go:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      .go:disabled { opacity: .35; cursor: default; }
      :host([state=started]) .go { background: #2a2a2a; color: #cfcfcf; }
      @media (prefers-reduced-motion: reduce) { li, li.now .no { animation: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) .grip[data-x]::before { width: auto; height: auto; background: #171717; left: 0; right: auto; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .title { display: none; }
      :host([compact]) ol { gap: 3px; }
      :host([compact]) li { height: 30px; font-size: 16px; gap: 10px; }
      :host([compact]) .no { width: 22px; height: 22px; font-size: 12px; }
      :host([compact]) .min { display: none; } :host([compact]) .sk { font-size: 14px; }
      :host([compact]) .foot small { display: none; } :host([compact]) .foot { justify-content: flex-end; }
      :host([compact]) .go { height: 40px; font-size: 16px; border-radius: 20px; padding: 0 20px; }
    </style>
    <div class="card">
      <div class="title"><span></span><small></small></div>
      <ol data-x="FLIP · spring"></ol>
      <div class="foot"><small data-x="estimate"></small><button class="go" data-x="you start it"></button></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {title: $('.title span'), hint: $('.title small'), ol: $('ol'), est: $('.foot small'), go: $('.go')};
    this.$.go.addEventListener('click', () => this.start());
    this.$.ol.addEventListener('click', e => { const b = e.target.closest('.sk'); if (b) this.skip(this.steps.findIndex(s => s.li === b.closest('li'))); });
    this.$.ol.addEventListener('keydown', e => {
      const g = e.target.closest('.grip'); if (!g || !e.altKey || !/^Arrow(Up|Down)$/.test(e.key)) return;
      e.preventDefault(); const i = this.steps.findIndex(s => s.li === g.closest('li'));
      this.move(i, i + (e.key === 'ArrowUp' ? -1 : 1)); g.focus();
    });
    this.$.ol.addEventListener('pointerdown', e => this.drag(e));
    this.steps = []; this.gen = 0;
  }
  get w() { return AiPlanReview.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }

  reset() {
    this.gen++; this.steps = []; this.cur = -1; this.$.ol.replaceChildren();
    this.setAttribute('state', 'idle'); this.paint();
  }
  /** the plan arrives one step at a time */
  async write(steps) {
    this.reset(); const gen = this.gen; this.setAttribute('state', 'writing'); this.paint();
    for (const s of steps) {
      await new Promise(r => setTimeout(r, 380)); if (gen !== this.gen) return;
      const li = document.createElement('li');
      li.innerHTML = `<button class="grip" aria-label=""></button><span class="no"></span><span class="tx"></span><span class="min"></span><button class="sk"></button>`;
      if (!this.steps.length) { li.querySelector('.grip').dataset.x = 'drag · Alt+↑↓'; li.querySelector('.sk').dataset.x = 'skip, not delete'; }
      li.querySelector('.tx').textContent = s.text;
      this.steps.push({...s, li, off: false}); this.$.ol.append(li); this.paint();
    }
    this.setAttribute('state', 'review'); this.paint();
  }
  get active() { return this.steps.filter(s => !s.off); }
  skip(i) { const s = this.steps[i]; if (!s || this.getAttribute('state') !== 'review') return; s.off = !s.off; this.paint(); }
  /** reorder with FLIP: measure, change the DOM, play every row from where it was */
  move(from, to, lifted) {
    const S = this.steps; if (this.getAttribute('state') !== 'review' || from === to || to < 0 || to >= S.length || !S[from]) return;
    const rows = S.map(s => s.li), before = new Map(rows.map(r => [r, r.getBoundingClientRect().top])), k = this.scale();
    const [s] = S.splice(from, 1); S.splice(to, 0, s);
    rows.forEach(r => { r.style.transition = 'none'; r.style.transform = ''; });
    this.$.ol.replaceChildren(...S.map(x => x.li)); this.paint();
    const sp = AiPlanReview.spring(), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const r of rows) {
      const dy = (before.get(r) - r.getBoundingClientRect().top) / k;
      if (Math.abs(dy) > 0.5 && !still) r.animate([{transform: `translateY(${dy}px)`}, {transform: 'none'}], sp);
    }
    s.li.classList.add('lift'); setTimeout(() => s.li.classList.remove('lift'), lifted ? 0 : sp.duration);
  }
  scale() { const r = this.$.ol; return r.getBoundingClientRect().height / r.offsetHeight || 1; }
  drag(e) {
    const g = e.target.closest('.grip'); if (!g || this.getAttribute('state') !== 'review') return;
    const li = g.closest('li'), from = this.steps.findIndex(s => s.li === li), pitch = li.offsetHeight + 2, k = this.scale(), y0 = e.clientY;
    let to = from; g.setPointerCapture(e.pointerId); li.classList.add('lift');
    const others = this.steps.map(s => s.li);
    const mv = ev => {
      const dy = (ev.clientY - y0) / k; li.style.transition = 'none'; li.style.transform = `translateY(${dy}px)`;
      to = Math.max(0, Math.min(this.steps.length - 1, from + Math.round(dy / pitch)));
      others.forEach((r, j) => { if (r === li) return; r.style.transition = 'transform .2s cubic-bezier(.2,.8,.2,1)';
        r.style.transform = j > from && j <= to ? `translateY(${-pitch}px)` : j < from && j >= to ? `translateY(${pitch}px)` : ''; });
    };
    const up = () => {
      g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up);
      if (to === from) { li.animate([{transform: li.style.transform}, {transform: 'none'}], AiPlanReview.spring()); li.style.transform = ''; li.classList.remove('lift'); others.forEach(r => (r.style.transform = '')); }
      else this.move(from, to, true);
    };
    g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
  }
  start() {
    if (this.getAttribute('state') !== 'review' || !this.active.length) return;
    this.setAttribute('state', 'started'); this.cur = 0; this.paint();
    this.dispatchEvent(new CustomEvent('start', {detail: {steps: this.active.map(({text, min}) => ({text, min}))}, bubbles: true, composed: true}));
  }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state'), act = this.active;
    this.$.title.textContent = st === 'writing' ? w.writing : st === 'idle' ? '' : w.title;
    let n = 0;
    for (const s of this.steps) {
      const L = s.li; L.classList.toggle('off', s.off);
      L.classList.toggle('now', st === 'started' && act[this.cur] === s);
      L.querySelector('.no').textContent = s.off ? '' : ++n;
      L.querySelector('.min').textContent = this.getAttribute('lang') === 'zh' ? `${s.min} 分` : `${s.min}m`;
      L.querySelector('.sk').textContent = s.off ? w.keep : w.skip;
      L.querySelector('.grip').setAttribute('aria-label', w.grip);
    }
    const mins = act.reduce((a, s) => a + (s.min || 0), 0);
    this.$.hint.textContent = st === 'review' ? w.hint : '';
    this.$.est.textContent = st === 'started' ? w.run(this.cur + 1, act.length) : this.steps.length ? w.about(mins) : '';
    this.$.go.textContent = st === 'started' ? w.started : w.start(act.length);
    this.$.go.disabled = st !== 'review' && st !== 'started';
  }
}
customElements.define('ai-plan-review', AiPlanReview);

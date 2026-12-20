/* <ai-background-job> — AI Moments 21 · Background Job 后台任务.
   A long job shouldn't hold you hostage. "Run in background" shrinks the panel into a small pill with a progress
   ring, and you keep working on your page. When the job is done the pill taps you once — a small bounce and a
   ring of light — and opens on click.
   API: start({title, total}), progress(n), minimize(), expand(), finish(), reset(); events 'open', 'stop'.
   Attribute lang="en|zh". Self-contained. */
class AiBackgroundJob extends HTMLElement {
  static usage = 'el.start({title: "Making your slide deck", total: 12}); el.progress(4); el.minimize(); … el.finish(); el.addEventListener("open", …)';
  static notes = [
    ['<b>You get your page back:</b> the job shrinks to a pill and your work stays editable underneath.', '<b>页面还给你：</b>任务缩成小药丸，下面的内容照常可以编辑。'],
    ['<b>Progress stays in the corner:</b> a ring and a count (4/12), never a modal.', '<b>进度留在角落：</b>一个圆环加计数（4/12），不弹窗打断。'],
    ['<b>One quiet tap when done:</b> a single bounce and a ring of light, then it waits for you.', '<b>完成时轻轻提醒一次：</b>弹一下、亮一圈光，然后安静等你。'],
  ];
  static snippet = `// one box that morphs: animate its size, cross-fade the two contents
const from = [job.offsetWidth, job.offsetHeight];
this.toggleAttribute('mini', true);
const to = [job.offsetWidth, job.offsetHeight];
job.animate([{width: from[0] + 'px', height: from[1] + 'px'}, {width: to[0] + 'px', height: to[1] + 'px'}], spring);

// progress as a ring: one circle, dash length = progress
ring.style.strokeDashoffset = C * (1 - done / total);   // C = 2πr

// done: tap once, then wait
pill.animate([{transform: 'scale(1)'}, {transform: 'scale(1.12)'}, {transform: 'scale(1)'}], {duration: 500});
glow.animate([{boxShadow: '0 0 0 0 rgba(198,198,198,.6)'}, {boxShadow: '0 0 0 12px rgba(198,198,198,0)'}], {duration: 900});`;

  static spring(k = 240, d = 26) {
    let x = 0, v = 0, t = 0; const pts = [0];
    while (t < 2) {
      for (let i = 0; i < 4; i++) { v += (-k * (x - 1) - d * v) / 240; x += v / 240; t += 1 / 240; }
      pts.push(+x.toFixed(4));
      if (Math.abs(x - 1) < 1e-3 && Math.abs(v) < 1e-2) break;
    }
    return {easing: `linear(${pts.join(', ')})`, duration: Math.round(t * 1000)};
  }
  static words = {
    en: {doc: 'Trip ideas', docPh: 'Keep writing while it works…', bg: 'Run in background', stop: 'Stop', of: (n, t) => `${n} of ${t}`,
      left: s => (s < 60 ? `about ${Math.max(5, Math.round(s / 5) * 5)} s left` : `about ${Math.round(s / 60)} min left`), ready: 'Ready', open: 'Open', doneTitle: t => `${t} — done`},
    zh: {doc: '旅行想法', docPh: '它在工作时，你可以继续写……', bg: '转到后台', stop: '停止', of: (n, t) => `第 ${n}/${t} 项`,
      left: s => (s < 60 ? `还需约 ${Math.max(5, Math.round(s / 5) * 5)} 秒` : `还需约 ${Math.round(s / 60)} 分钟`), ready: '好了', open: '打开', doneTitle: t => `${t}：已完成`},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; position: relative; background: linear-gradient(180deg, #1b1b1b, #141414); overflow: hidden; }
      .doc { position: absolute; inset: 0; padding: 14px 16px; display: flex; flex-direction: column; gap: 6px; transition: filter .35s, opacity .35s; }
      :host([state=run]:not([mini])) .doc { filter: blur(1.5px); opacity: .45; pointer-events: none; }
      .doc b { font-size: 15px; font-weight: 700; }
      textarea { flex: 1; resize: none; font: inherit; font-size: 13px; line-height: 20px; color: #d8d8d8; background: none; border: 0; outline: 0; padding: 0; }
      textarea::placeholder { color: #5e5e5e; }
      .job { position: absolute; right: 10px; bottom: 10px; width: 280px; height: 106px; box-sizing: border-box; border-radius: 14px; background: #262626; box-shadow: 0 8px 28px rgba(0,0,0,.5), inset 0 0 0 1px #3a3a3a; overflow: hidden; }
      :host([state=idle]) .job { display: none; }
      :host([mini]) .job { width: 76px; height: 32px; border-radius: 16px; cursor: pointer; }
      :host([mini][state=done]) .job { width: 112px; }
      .full, .pill { position: absolute; inset: 0; transition: opacity .2s; }
      .full { padding: 12px 14px; display: flex; flex-direction: column; gap: 6px; width: 280px; box-sizing: border-box; }
      :host([mini]) .full { opacity: 0; pointer-events: none; }
      .pill { display: flex; align-items: center; gap: 7px; padding: 0 10px 0 7px; opacity: 0; pointer-events: none; font-size: 12px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
      :host([mini]) .pill { opacity: 1; pointer-events: auto; transition-delay: .12s; }
      .pill svg { width: 20px; height: 20px; flex: none; transform: rotate(-90deg); }
      .pill circle { fill: none; stroke-width: 2.5; }
      .pill .tr { stroke: #3c3c3c; } .pill .rg { stroke: #c6c6c6; stroke-linecap: round; transition: stroke-dashoffset .5s cubic-bezier(.2,.8,.2,1); }
      :host([state=done]) .pill .rg { stroke: #d5d5d5; }
      .t1 { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .t2 { font-size: 11.5px; color: #9a9a9a; font-variant-numeric: tabular-nums; }
      .bar { height: 3px; border-radius: 2px; background: #3a3a3a; overflow: hidden; }
      .bar i { display: block; height: 100%; background: #c6c6c6; transform-origin: left; transform: scaleX(0); transition: transform .5s cubic-bezier(.2,.8,.2,1); }
      .row { display: flex; gap: 6px; justify-content: flex-end; margin-top: 2px; }
      button { font: inherit; font-size: 12px; height: 24px; padding: 0 11px; border-radius: 12px; border: 0; cursor: pointer; color: #e8e8e8; background: #333; }
      button.p { background: #f2f2f2; color: #111; font-weight: 600; }
      button:focus-visible, .job:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host([state=done]) .stop { display: none; }
      @media (prefers-reduced-motion: reduce) { .full, .pill, .doc, .bar i, .pill .rg { transition: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; }
      :host([xray]) .card::after { content: attr(data-xl); position: absolute; left: 16px; top: 38px; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: pre; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { background: none; }
      :host([compact]) .doc { padding: 40px 16px 14px; gap: 8px; } :host([compact]) .doc b { font-size: 20px; }
      :host([compact]) textarea { font-size: 17px; line-height: 26px; }
      :host([compact]) .job { width: 300px; height: 128px; border-radius: 18px; }
      :host([compact]) .full { width: 300px; padding: 14px 16px; gap: 8px; }
      :host([compact]) .t1 { font-size: 17px; } :host([compact]) .t2 { font-size: 14px; } :host([compact]) .bar { height: 5px; }
      :host([compact]) .full button { height: 32px; font-size: 15px; padding: 0 14px; border-radius: 16px; }
      :host([compact][mini]) .job { width: 110px; height: 44px; border-radius: 22px; }
      :host([compact][mini][state=done]) .job { width: 168px; }
      :host([compact]) .pill { font-size: 16px; gap: 9px; padding: 0 14px 0 9px; } :host([compact]) .pill svg { width: 26px; height: 26px; }
    </style>
    <div class="card">
      <div class="doc" data-x><b></b><textarea></textarea></div>
      <div class="job" data-x tabindex="-1">
        <div class="full"><div class="t1"></div><div class="t2"></div><div class="bar"><i></i></div>
          <div class="row"><button class="stop"></button><button class="p bg"></button></div></div>
        <div class="pill"><svg viewBox="0 0 20 20"><circle class="tr" cx="10" cy="10" r="7.5"/><circle class="rg" cx="10" cy="10" r="7.5"/></svg><span></span></div>
      </div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {card: $('.card'), doc: $('.doc b'), ta: $('textarea'), job: $('.job'), t1: $('.t1'), t2: $('.t2'), bar: $('.bar i'),
      stop: $('.stop'), bg: $('.bg'), rg: $('.rg'), pl: $('.pill span')};
    this.C = 2 * Math.PI * 7.5; this.$.rg.style.strokeDasharray = this.C;
    this.$.bg.addEventListener('click', e => (this.getAttribute('state') === 'done' ? this.open() : this.minimize(e.isTrusted)));
    this.$.stop.addEventListener('click', () => { this.dispatchEvent(new CustomEvent('stop', {bubbles: true, composed: true})); this.reset(); });
    this.$.job.addEventListener('click', e => { if (this.hasAttribute('mini') && !e.target.closest('button')) (this.getAttribute('state') === 'done' ? this.open() : this.expand()); });
    this.n = 0; this.total = 1;
  }
  get w() { return AiBackgroundJob.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }

  reset() {
    this.removeAttribute('mini'); this.setAttribute('state', 'idle'); this.n = 0; this.title = ''; this.$.ta.value = '';
    this.$.job.getAnimations({subtree: true}).forEach(a => a.cancel()); this.paint();
  }
  start({title = '', total = 10} = {}) { this.reset(); this.title = title; this.total = total; this.t0 = performance.now(); this.setAttribute('state', 'run'); this.paint(); }
  progress(n) { if (this.getAttribute('state') !== 'run') return; this.n = Math.min(n, this.total); this.paint(); }
  /** morph the panel into the pill (or back): animate its size, cross-fade the contents */
  morph(mini) {
    const J = this.$.job, a = [J.offsetWidth, J.offsetHeight];
    this.toggleAttribute('mini', mini);
    const b = [J.offsetWidth, J.offsetHeight];
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) J.animate([{width: `${a[0]}px`, height: `${a[1]}px`, borderRadius: mini ? '14px' : '16px'}, {width: `${b[0]}px`, height: `${b[1]}px`, borderRadius: mini ? '16px' : '14px'}], AiBackgroundJob.spring());
    this.paint();
  }
  minimize(focus = false) { if (this.getAttribute('state') !== 'idle' && !this.hasAttribute('mini')) { this.morph(true); if (focus) this.$.ta.focus({preventScroll: true}); } }   // a real click hands the caret back to your page
  expand() { if (this.hasAttribute('mini')) this.morph(false); }
  finish() {
    if (this.getAttribute('state') !== 'run') return;
    this.n = this.total; this.setAttribute('state', 'done');
    if (this.hasAttribute('mini')) {
      const J = this.$.job, a = J.offsetWidth; this.paint(); const b = J.offsetWidth;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        J.animate([{width: `${a}px`}, {width: `${b}px`}], AiBackgroundJob.spring());
        J.animate([{transform: 'scale(1)'}, {transform: 'scale(1.12)', offset: .35}, {transform: 'scale(1)'}], {duration: 520, easing: 'ease-out', delay: 120});
        J.animate([{boxShadow: '0 0 0 0 rgba(213,213,213,.7), inset 0 0 0 1px #3a3a3a'}, {boxShadow: '0 0 0 14px rgba(213,213,213,0), inset 0 0 0 1px #3a3a3a'}], {duration: 1000, delay: 120});
      }
    }
    this.paint();
  }
  open() { this.dispatchEvent(new CustomEvent('open', {bubbles: true, composed: true})); this.expand(); }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state'), p = this.n / this.total;
    this.$.doc.textContent = w.doc; this.$.ta.placeholder = w.docPh;
    this.$.t1.textContent = st === 'done' ? w.doneTitle(this.title) : this.title;
    const el = (performance.now() - (this.t0 || 0)) / 1000, left = this.n ? el / this.n * (this.total - this.n) : 0;
    this.$.t2.textContent = st === 'done' ? w.of(this.total, this.total) : `${w.of(this.n, this.total)}${this.n ? ` · ${w.left(left)}` : ''}`;
    this.$.bar.style.transform = `scaleX(${p})`;
    this.$.rg.style.strokeDashoffset = this.C * (1 - p);
    this.$.pl.textContent = st === 'done' ? `${w.ready} · ${w.open}` : `${this.n}/${this.total}`;
    this.$.stop.textContent = w.stop; this.$.bg.textContent = st === 'done' ? w.open : w.bg;
    this.$.job.setAttribute('role', this.hasAttribute('mini') ? 'button' : 'group');
    this.$.job.dataset.x = ''; this.$.card.dataset.xl = 'size morph · ring = stroke-dashoffset\nyour page stays live';
  }
}
customElements.define('ai-background-job', AiBackgroundJob);

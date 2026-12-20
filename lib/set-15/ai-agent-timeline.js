/* <ai-agent-timeline> — AI Moments 14 · Agent Timeline 任务时间线.
   The whole plan is visible before anything runs. A rail fills as each step finishes; a step that fails says why
   and retries in place ("try 2 of 3") instead of starting over; when the job is done the timeline folds into one
   line of dots — one per step, a ring on any step that needed a retry — that opens again on tap.
   API: plan(steps, title), next(), fail(reason), retry(), finish(), toggle(), reset(); event 'retry'.
   Attribute lang="en|zh". Self-contained. */
class AiAgentTimeline extends HTMLElement {
  static usage = 'el.plan(["Find flights", "Hold a seat", …], "Booking your trip"); el.next(); el.fail("Site timed out"); el.retry(); … el.finish();';
  static notes = [
    ['<b>The plan comes first:</b> every step is listed, greyed, before the first one runs, so you know how long this is.', '<b>先看到全部计划：</b>第一步开始之前，所有步骤都以灰色列出，你知道这件事有多长。'],
    ['<b>Failure is a state, not an ending:</b> the step says why, retries in place and counts its tries.', '<b>失败只是一种状态：</b>步骤说明原因，在原地重试，并记下第几次尝试。'],
    ['<b>Folds when done:</b> one line of dots keeps the shape of the job, with a ring where a retry happened.', '<b>完成后折叠：</b>一行圆点保留任务的形状，重试过的步骤带一个圆环。'],
  ];
  static snippet = `// the rail is one line whose height travels to the current step, on a spring
const li = this.steps[this.cur].li;
fill.style.transition = \`height \${s.duration}ms \${s.easing}\`;   // s = spring() → CSS linear()
fill.style.height = li.offsetTop + li.offsetHeight / 2 + 'px';

// a failed step keeps its place; a retry counts up instead of starting the job again
fail(reason) { step.state = 'fail'; step.note = reason; }
retry()      { step.tries++; step.state = 'run'; this.dispatchEvent(new CustomEvent('retry', …)); }

// done: the list folds to nothing and a row of dots keeps the job's shape
list.animate([{height: from + 'px'}, {height: '0px'}], spring);
dots.innerHTML = steps.map(s => \`<i class="\${s.tries > 1 ? 'r' : ''}"></i>\`).join('');`;

  static spring(k = 230, d = 24) {
    let x = 0, v = 0, t = 0; const pts = [0];
    while (t < 2) {
      for (let i = 0; i < 4; i++) { v += (-k * (x - 1) - d * v) / 240; x += v / 240; t += 1 / 240; }
      pts.push(+x.toFixed(4));
      if (Math.abs(x - 1) < 1e-3 && Math.abs(v) < 1e-2) break;
    }
    return {easing: `linear(${pts.join(', ')})`, duration: Math.round(t * 1000)};
  }
  static words = {
    en: {ready: 'No job yet', now: 'now', tryN: (a, m) => `retrying · try ${a} of ${m}`, steps: n => `${n} steps`,
      retries: r => (r === 1 ? '1 retry' : `${r} retries`), hide: 'Hide steps'},
    zh: {ready: '还没有任务', now: '进行中', tryN: (a, m) => `重试中 · 第 ${a}/${m} 次`, steps: n => `${n} 步`,
      retries: r => `重试 ${r} 次`, hide: '收起步骤'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 14px 16px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 10px; }
      .head { display: flex; align-items: baseline; gap: 10px; }
      .title { flex: 1; min-width: 0; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .time { font-variant-numeric: tabular-nums; color: #9a9a9a; font-size: 13px; }
      .wrap { position: relative; overflow: hidden; }
      .rail, .fill { position: absolute; left: 7px; top: 0; width: 2px; border-radius: 1px; }
      .rail { bottom: 0; background: #2c2c2c; }
      .fill { height: 0; background: #e8e8e8; }
      ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 3px; position: relative; z-index: 1; }
      li { display: flex; align-items: center; gap: 12px; min-height: 22px; font-size: 13px; color: #6f6f6f; transition: color .3s; animation: in .4s backwards; }
      @keyframes in { from { opacity: 0; transform: translateX(-6px); } }
      li i { width: 16px; height: 16px; border-radius: 50%; flex: none; position: relative; background: #181818; box-shadow: inset 0 0 0 1.5px #3c3c3c; transition: background .3s, box-shadow .3s; }
      li span { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      li em { font-style: normal; font-size: 12px; color: #7a7a7a; font-variant-numeric: tabular-nums; white-space: nowrap; }
      li.run { color: #f2f2f2; }
      li.run i { box-shadow: inset 0 0 0 1.5px #f2f2f2; }
      li.run i::after { content: ''; position: absolute; inset: 4px; border-radius: 50%; background: #f2f2f2; animation: beat 1.1s ease-in-out infinite; }
      @keyframes beat { 50% { transform: scale(.55); opacity: .6; } }
      li.ok { color: #b4b4b4; }
      li.ok i { background: #e8e8e8; box-shadow: none; }
      li.ok i::after { content: ''; position: absolute; left: 5.5px; top: 3px; width: 3.5px; height: 7px; border: solid #151515; border-width: 0 1.8px 1.8px 0; transform: rotate(45deg); }
      li.ok.r i { box-shadow: 0 0 0 2px #141414, 0 0 0 3.5px #bfbfbf; }
      li.fail { color: #c9c9c9; }
      li.fail i { background: #272727; box-shadow: inset 0 0 0 1.5px #adadad; }
      li.fail i::before, li.fail i::after { content: ''; position: absolute; left: 7px; top: 4px; width: 1.8px; height: 8px; background: #adadad; transform: rotate(45deg); }
      li.fail i::after { transform: rotate(-45deg); }
      li.fail em { color: #b9b9b9; }
      li.run.r em { color: #bfbfbf; }
      li.run.r i::after { animation: none; inset: -1.5px; background: none; border: 1.5px solid transparent; border-top-color: #bfbfbf; animation: spin .9s linear infinite; }
      @keyframes spin { to { transform: rotate(360deg); } }
      @media (prefers-reduced-motion: reduce) { li, li.run i::after { animation: none !important; } }
      .sum { display: none; margin-top: auto; align-self: flex-start; align-items: center; gap: 10px; font: inherit; font-size: 13px; color: #cfcfcf; background: #222; border: 0; border-radius: 15px; height: 30px; padding: 0 14px; cursor: pointer; box-shadow: inset 0 0 0 1px #343434; }
      .sum:hover { background: #2a2a2a; } .sum:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host([state=done]) .sum { display: inline-flex; }
      .dots { display: inline-flex; gap: 5px; }
      .dots i { width: 7px; height: 7px; border-radius: 50%; background: #e8e8e8; }
      .dots i.r { box-shadow: 0 0 0 1.5px #1e1e1e, 0 0 0 3px #bfbfbf; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) .wrap[data-x] { overflow: visible; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .head { display: none; }
      :host([compact]) ol { gap: 4px; }
      :host([compact]) li { min-height: 30px; font-size: 16px; gap: 14px; }
      :host([compact]) li i { width: 20px; height: 20px; }
      :host([compact]) .rail, :host([compact]) .fill { left: 9px; }
      :host([compact]) li em { font-size: 13px; }
      :host([compact]) li.ok i::after { left: 7px; top: 4px; width: 4.5px; height: 9px; }
      :host([compact]) li.fail i::before, :host([compact]) li.fail i::after { left: 9px; top: 5px; height: 10px; width: 2px; }
      :host([compact]) .sum { font-size: 16px; height: 40px; border-radius: 20px; padding: 0 18px; }
      :host([compact]) .dots i { width: 10px; height: 10px; }
    </style>
    <div class="card">
      <div class="head"><b class="title" data-x="whole plan first"></b><span class="time" data-x="tabular-nums">0:00</span></div>
      <div class="wrap" data-x="rail · spring"><i class="rail"></i><i class="fill"></i><ol></ol></div>
      <button class="sum" data-x="fold · dots"><span class="dots"></span><span class="txt"></span></button>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {title: $('.title'), time: $('.time'), wrap: $('.wrap'), fill: $('.fill'), ol: $('ol'), sum: $('.sum'), dots: $('.dots'), txt: $('.txt')};
    this.$.sum.addEventListener('click', () => this.toggle());
    this.steps = []; this.cur = -1; this.raf = 0; this.max = 3;
  }
  get w() { return AiAgentTimeline.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  get step() { return this.steps[this.cur]; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  disconnectedCallback() { cancelAnimationFrame(this.raf); }
  attributeChangedCallback() { this.paint(); }

  fmt(ms) { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  secs(ms) { const v = (ms / 1000).toFixed(1); return this.getAttribute('lang') === 'zh' ? `${v} 秒` : `${v}s`; }

  reset() {
    cancelAnimationFrame(this.raf);
    this.steps = []; this.cur = -1; this.label = '';
    this.setAttribute('state', 'idle'); this.removeAttribute('open');
    this.$.ol.replaceChildren(); this.$.wrap.style.height = ''; this.$.fill.style.transition = 'none'; this.$.fill.style.height = '0';
    this.$.time.textContent = '0:00'; this.paint();
  }
  /** lay out every step, greyed, before anything runs */
  plan(steps, title = '') {
    this.reset(); this.label = title;
    this.steps = steps.map((text, i) => {
      const li = document.createElement('li'); li.innerHTML = '<i></i><span></span><em></em>';
      li.querySelector('span').textContent = text; li.style.animationDelay = `${i * 70}ms`;
      return {text, li, state: 'wait', tries: 1, note: ''};
    });
    this.$.ol.append(...this.steps.map(s => s.li));
    this.setAttribute('state', 'planned'); this.paint();
  }
  /** finish the current step (if any) and start the next */
  next() {
    if (!this.steps.length) return;
    const now = performance.now();
    if (this.cur < 0) { this.t0 = now; this.setAttribute('state', 'running'); this.tick(); }
    else if (this.step) { this.step.state = 'ok'; this.step.note = this.secs(now - this.step.at); }
    if (this.cur < this.steps.length - 1) { this.cur++; Object.assign(this.step, {state: 'run', at: now, note: ''}); }
    this.paint(); this.rail();
  }
  fail(reason = '') { if (!this.step) return; this.step.state = 'fail'; this.step.note = reason; this.paint(); }
  retry() {
    const s = this.step; if (!s || s.state !== 'fail' || s.tries >= this.max) return;
    s.tries++; s.state = 'run'; s.note = '';
    this.paint();
    this.dispatchEvent(new CustomEvent('retry', {detail: {step: this.cur, tries: s.tries}, bubbles: true, composed: true}));
  }
  /** the last step ends; the list folds into a line of dots */
  finish() {
    if (this.getAttribute('state') !== 'running') return;
    const now = performance.now();
    if (this.step && this.step.state === 'run') { this.step.state = 'ok'; this.step.note = this.secs(now - this.step.at); }
    cancelAnimationFrame(this.raf); this.total = now - this.t0;
    this.setAttribute('state', 'done'); this.paint(); this.rail(); this.fold(false);
  }
  toggle() { const open = !this.hasAttribute('open'); this.toggleAttribute('open', open); this.fold(open); this.paint(); }

  fold(open) {
    const W = this.$.wrap, from = W.getBoundingClientRect().height;
    W.style.height = 'auto'; const to = open ? W.scrollHeight : 0; W.style.height = `${to}px`;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    W.animate([{height: `${from}px`}, {height: `${to}px`}], AiAgentTimeline.spring());
  }
  rail() {
    const s = this.step, F = this.$.fill; if (!s) return;
    const sp = AiAgentTimeline.spring(170, 22), li = s.li;
    F.style.transition = `height ${sp.duration}ms ${sp.easing}`;
    const all = this.steps.every(x => x.state === 'ok');
    F.style.height = `${all ? li.offsetTop + li.offsetHeight : li.offsetTop + li.offsetHeight / 2}px`;
  }
  tick() { this.$.time.textContent = this.fmt(performance.now() - this.t0); this.raf = requestAnimationFrame(() => this.tick()); }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state');
    this.$.title.textContent = this.label || w.ready;
    for (const s of this.steps) {
      s.li.className = s.state + (s.tries > 1 ? ' r' : '');
      s.li.querySelector('em').textContent = s.state === 'run' ? (s.tries > 1 ? w.tryN(s.tries, this.max) : w.now) : s.note;
    }
    if (st === 'done') {
      const r = this.steps.reduce((a, s) => a + s.tries - 1, 0);
      this.$.dots.innerHTML = this.steps.map(s => `<i class="${s.tries > 1 ? 'r' : ''}"></i>`).join('');
      this.$.txt.textContent = this.hasAttribute('open') ? w.hide : [w.steps(this.steps.length), r ? w.retries(r) : '', this.secs(this.total)].filter(Boolean).join(' · ');
      this.$.time.textContent = this.fmt(this.total);
    }
  }
}
customElements.define('ai-agent-timeline', AiAgentTimeline);

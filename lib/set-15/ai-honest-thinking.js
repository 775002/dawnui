/* <ai-honest-thinking> — AI Moments 13 · Honest Thinking 真实思考.
   Instead of a bare spinner: what the AI is doing right now, what it has done (each step with its own time), how long
   it has taken, and a Stop that keeps the work so far. When it finishes, it folds into one line ("Thought for 18 s ·
   4 steps") that opens again on tap.
   API: start(), step(text), done(), stop(), reset(); event 'stop'. Attribute lang="en|zh". Self-contained. */
class AiHonestThinking extends HTMLElement {
  static usage = 'el.start(); el.step("Searching flights"); … el.done(); — listen for the "stop" event to cancel your work.';
  static notes = [
    ['<b>Never a bare spinner:</b> the current step rolls in, each finished step keeps its own time.', '<b>不只是转圈：</b>当前步骤滚动出现，完成的步骤各自记下用时。'],
    ['<b>Height on a spring:</b> the list never jumps; a CSS linear() easing is generated from stiffness and damping.', '<b>高度走弹簧：</b>列表不会跳动；CSS linear() 缓动由刚度和阻尼算出。'],
    ['<b>Stop keeps the work:</b> stopping marks the step, keeps the rest and fires a "stop" event.', '<b>停止保留成果：</b>停下时标记当前步骤，保留已完成的部分，并发出 stop 事件。'],
  ];
  static snippet = `// a spring as a CSS easing: sample the motion, hand it to linear()
static spring(k = 230, d = 24) {
  let x = 0, v = 0, t = 0; const pts = [0];
  while (t < 2) {
    for (let i = 0; i < 4; i++) { v += (-k * (x - 1) - d * v) / 240; x += v / 240; t += 1 / 240; }
    pts.push(+x.toFixed(4));
    if (Math.abs(x - 1) < 1e-3 && Math.abs(v) < 1e-2) break;
  }
  return {easing: \`linear(\${pts})\`, duration: t * 1000};
}

// the list grows to its new height instead of jumping
const from = list.offsetHeight; list.append(li); const to = list.scrollHeight;
list.animate([{height: from + 'px'}, {height: to + 'px'}], AiHonestThinking.spring());

// the current step rolls up; the old one leaves upward
now.animate([{transform: 'translateY(60%)', opacity: 0}, {transform: 'none', opacity: 1}], spring);

// time is always visible, in tabular figures so it doesn't wobble
time.textContent = fmt(performance.now() - t0);   // font-variant-numeric: tabular-nums`;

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
    en: {stop: 'Stop', working: 'Working', thought: (t, n) => `Thought for ${t} · ${n} steps`, stopped: n => `Stopped · ${n} steps kept`, ready: 'Ready when you are', show: n => `Show ${n} steps`, hide: 'Hide steps'},
    zh: {stop: '停止', working: '进行中', thought: (t, n) => `思考了 ${t} · ${n} 步`, stopped: n => `已停止 · 保留 ${n} 步`, ready: '随时可以开始', show: n => `查看 ${n} 个步骤`, hide: '收起步骤'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 16px 18px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 12px; }
      .head { display: flex; align-items: center; gap: 10px; min-height: 26px; position: relative; }
      .orb { width: 20px; height: 20px; border-radius: 50%; flex: none; position: relative; box-shadow: inset 0 0 0 2px #2e2e2e; }
      .orb i { position: absolute; inset: 0; border-radius: 50%; border: 2px solid transparent; border-top-color: #f2f2f2; animation: spin 1s linear infinite; }
      :host([state=done]) .orb i, :host([state=stopped]) .orb i, :host(:not([state])) .orb i, :host([state=idle]) .orb i { animation: none; border-color: transparent; }
      :host([state=done]) .orb { background: #f2f2f2; box-shadow: none; }
      :host([state=done]) .orb::after { content: ''; position: absolute; left: 6px; top: 4px; width: 5px; height: 9px; border: solid #111; border-width: 0 2px 2px 0; transform: rotate(45deg); }
      :host([state=stopped]) .orb { box-shadow: inset 0 0 0 2px #6a6a6a; }
      :host([state=stopped]) .orb::after { content: ''; position: absolute; left: 6px; top: 6px; width: 8px; height: 8px; border-radius: 1.5px; background: #8a8a8a; }
      @keyframes spin { to { transform: rotate(360deg); } }
      @media (prefers-reduced-motion: reduce) { .orb i { animation-duration: 3s; } }
      .now { flex: 1; min-width: 0; height: 20px; position: relative; overflow: hidden; font-weight: 600; }
      .now span { position: absolute; left: 0; right: 0; top: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 20px; }
      .time { font-variant-numeric: tabular-nums; color: #9a9a9a; font-size: 13px; }
      .list { margin: 0; padding: 0; list-style: none; overflow: hidden; display: grid; gap: 7px; }
      .list li { display: flex; align-items: center; gap: 10px; font-size: 13px; color: #a8a8a8; }
      .list li b { width: 14px; height: 14px; border-radius: 50%; flex: none; position: relative; box-shadow: inset 0 0 0 1.5px #4a4a4a; }
      .list li.live { color: #f0f0f0; }
      .list li.live b { box-shadow: none; background: radial-gradient(circle, #f2f2f2 0 3px, transparent 3.5px); }
      .list li.live b::after { content: ''; position: absolute; inset: -3px; border-radius: 50%; box-shadow: 0 0 0 1.5px rgba(255,255,255,.5); animation: pulse 1.2s ease-out infinite; }
      @keyframes pulse { from { transform: scale(.6); opacity: 1; } to { transform: scale(1.4); opacity: 0; } }
      .list li.ok b { background: #3a3a3a; box-shadow: none; }
      .list li.ok b::after { content: ''; position: absolute; left: 5px; top: 2.5px; width: 3px; height: 6.5px; border: solid #f0f0f0; border-width: 0 1.6px 1.6px 0; transform: rotate(45deg); }
      .list li.cut { color: #6a6a6a; text-decoration: line-through; }
      .list li span { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .list li em { font-style: normal; font-variant-numeric: tabular-nums; color: #6e6e6e; font-size: 12px; }
      .foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; }
      .foot small { color: #7a7a7a; font-size: 12px; }
      button { font: inherit; font-size: 13px; color: #f0f0f0; background: #262626; border: 0; border-radius: 15px; height: 30px; padding: 0 16px; cursor: pointer;
        box-shadow: inset 0 0 0 1px #3a3a3a; display: inline-flex; align-items: center; gap: 7px; }
      button::before { content: ''; width: 9px; height: 9px; border-radius: 2px; background: currentColor; }
      button:hover { background: #2e2e2e; } button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host(:not([state=working])) .stop { visibility: hidden; }
      .sum { display: none; align-items: center; gap: 6px; color: #bdbdbd; font-size: 13px; cursor: pointer; background: none; box-shadow: none; padding: 0; height: auto; }
      .sum::before { display: none; }
      .sum::after { content: ''; width: 6px; height: 6px; border: solid #8a8a8a; border-width: 0 1.5px 1.5px 0; transform: rotate(45deg) translateY(-2px); transition: transform .25s; }
      :host([open]) .sum::after { transform: rotate(-135deg); }
      :host([state=done]) .sum { display: inline-flex; }
      /* compact: one moment for a small tile — what it is doing now, and for how long */
      :host([compact]) .card { background: none; padding: 34px 16px 14px; gap: 10px; align-items: center; }
      :host([compact]) .head { flex-direction: column; gap: 12px; width: 100%; }
      :host([compact]) .orb { width: 46px; height: 46px; box-shadow: inset 0 0 0 3px #2e2e2e; }
      :host([compact]) .orb i { border-width: 3px; }
      :host([compact][state=done]) .orb::after { left: 16px; top: 10px; width: 9px; height: 18px; border-width: 0 3px 3px 0; }
      :host([compact][state=stopped]) .orb::after { left: 15px; top: 15px; width: 16px; height: 16px; border-radius: 3px; }
      :host([compact]) .now { width: 100%; height: 30px; flex: none; font-size: 21px; text-align: center; }
      :host([compact]) .now span { line-height: 30px; }
      :host([compact]) .time { font-size: 17px; }
      :host([compact]) .list, :host([compact]) .foot small { display: none; }
      :host([compact]) .foot { justify-content: center; width: 100%; }
      :host([compact]) .foot button { height: 40px; font-size: 17px; padding: 0 20px; border-radius: 20px; }
      :host([compact]) .sum { font-size: 17px; }
      /* x-ray: outline the parts and name the technique */
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) button[data-x]::before { width: auto; height: auto; background: #171717; }
    </style>
    <div class="card">
      <div class="head" data-x="state + elapsed"><span class="orb"><i></i></span><div class="now" data-x="roll · spring"><span></span></div><span class="time" data-x="tabular-nums">0:00</span></div>
      <ol class="list" data-x="height · spring"></ol>
      <div class="foot"><button class="sum"></button><small></small><button class="stop" data-x="keeps work"></button></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {now: $('.now'), time: $('.time'), list: $('.list'), stopBtn: $('.stop'), sum: $('.sum'), hint: $('small')};
    this.$.stopBtn.addEventListener('click', () => this.stop());
    this.$.sum.addEventListener('click', () => this.toggle());
    this.steps = []; this.t0 = 0; this.raf = 0;
  }
  get w() { return AiHonestThinking.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  disconnectedCallback() { cancelAnimationFrame(this.raf); }
  attributeChangedCallback() { this.paint(); }

  fmt(ms) { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  secs(ms) { const v = ms < 10000 ? (ms / 1000).toFixed(1) : String(Math.round(ms / 1000)); return this.getAttribute('lang') === 'zh' ? `${v} 秒` : `${v}s`; }

  reset() {
    cancelAnimationFrame(this.raf);
    this.steps = []; this.setAttribute('state', 'idle'); this.removeAttribute('open');
    this.$.list.replaceChildren(); this.$.list.style.height = '';
    this.head = () => this.w.ready; this.roll(this.head()); this.$.time.textContent = '0:00'; this.paint();
  }
  start() {
    this.reset(); this.setAttribute('state', 'working'); this.t0 = performance.now();
    const tick = () => { this.$.time.textContent = this.fmt(performance.now() - this.t0); this.raf = requestAnimationFrame(tick); };
    tick(); this.paint();
  }
  /** a new step: the previous one is finished, with its own time */
  step(text) {
    if (this.getAttribute('state') !== 'working') this.start();
    const now = performance.now(), prev = this.steps[this.steps.length - 1];
    if (prev) { prev.li.className = 'ok'; prev.li.querySelector('em').textContent = this.secs(now - prev.at); }
    const li = document.createElement('li'); li.className = 'live';
    li.innerHTML = '<b></b><span></span><em></em>'; li.querySelector('span').textContent = text;
    this.grow(() => this.$.list.append(li));
    this.steps.push({li, at: now, text});
    this.head = () => text; this.roll(text); this.paint();
  }
  done() {
    if (this.getAttribute('state') !== 'working') return;
    const now = performance.now(), last = this.steps[this.steps.length - 1];
    if (last) { last.li.className = 'ok'; last.li.querySelector('em').textContent = this.secs(now - last.at); }
    cancelAnimationFrame(this.raf);
    this.total = now - this.t0; this.setAttribute('state', 'done');
    this.head = () => this.w.thought(this.secs(this.total), this.steps.length); this.roll(this.head());
    this.grow(() => {}, 0);                                    // fold the list into the summary line
    this.paint();
  }
  stop() {
    if (this.getAttribute('state') !== 'working') return;
    cancelAnimationFrame(this.raf);
    const last = this.steps[this.steps.length - 1];
    if (last) { last.li.className = 'cut'; last.li.querySelector('em').textContent = ''; }
    this.setAttribute('state', 'stopped');
    const kept = this.steps.length - (last ? 1 : 0); this.head = () => this.w.stopped(kept); this.roll(this.head());
    this.paint();
    this.dispatchEvent(new CustomEvent('stop', {bubbles: true, composed: true}));
  }
  toggle() {
    const open = !this.hasAttribute('open'); this.toggleAttribute('open', open);
    this.grow(() => {}, open ? null : 0);
    this.paint();
  }
  /** change the list, then let its height travel there on a spring */
  grow(change, to = null) {
    const L = this.$.list, from = L.getBoundingClientRect().height;
    change();
    L.style.height = 'auto';
    const target = to === null ? L.scrollHeight : to;
    L.style.height = `${target}px`;
    if (Math.abs(target - from) < 0.5 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    L.animate([{height: `${from}px`}, {height: `${target}px`}], AiHonestThinking.spring());
  }
  /** the line in the header rolls to new text */
  roll(text) {
    const box = this.$.now, old = box.lastElementChild, nu = document.createElement('span');
    nu.textContent = text; box.append(nu);
    const s = AiHonestThinking.spring(320, 26);
    nu.animate([{transform: 'translateY(70%)', opacity: 0}, {transform: 'none', opacity: 1}], s);
    if (old) old.animate([{transform: 'none', opacity: 1}, {transform: 'translateY(-70%)', opacity: 0}], {duration: 180, easing: 'ease-in', fill: 'forwards'}).onfinish = () => old.remove();
  }
  paint() {
    if (!this.$) return;
    const st = this.getAttribute('state');
    const cur = this.$.now.lastElementChild; if (cur && this.head && cur.textContent !== this.head()) cur.textContent = this.head();   // a language change
    this.$.stopBtn.textContent = this.w.stop;
    this.$.sum.textContent = st === 'done' ? (this.hasAttribute('open') ? this.w.hide : this.w.show(this.steps.length)) : '';
    this.$.hint.textContent = st === 'working' ? `${this.w.working} · ${this.steps.length}` : '';
  }
}
customElements.define('ai-honest-thinking', AiHonestThinking);

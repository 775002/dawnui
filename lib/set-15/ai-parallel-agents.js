/* <ai-parallel-agents> — AI Moments 19 · Parallel Agents 并行任务.
   Several helpers work at once, each in its own lane with its own step, progress and stop button. As each one
   finishes, its result waits in the lane; when the last is done, the results travel down and merge into one
   answer, so you can see where every part came from.
   API: run(lanes[{name, steps[], result, ms}]), cancel(i), reset(); event 'merge' {results}.
   Attribute lang="en|zh". Self-contained. */
class AiParallelAgents extends HTMLElement {
  static usage = 'el.run([{name: "Flights", steps: ["Searching 3 airlines", …], result: "¥3,800 · 1 stop", ms: 4000}, …]); el.addEventListener("merge", e => …)';
  static notes = [
    ['<b>One lane per helper:</b> each shows its own current step and progress, so a slow one is easy to spot.', '<b>每个助手一条通道：</b>各自显示当前步骤和进度，慢的那个一眼就能看出。'],
    ['<b>Stop one, keep the rest:</b> cancelling a lane leaves the others running and merges without it.', '<b>停一个，其余照常：</b>取消一条通道，其他继续运行，合并时略过它。'],
    ['<b>Results travel to the answer:</b> each result moves (FLIP) from its lane into the merged card.', '<b>结果走进答案：</b>每个结果从自己的通道移动（FLIP）到合并后的卡片里。'],
  ];
  static snippet = `// each lane runs on its own clock; the step label follows its progress
const p = Math.min(1, (now - lane.t0) / lane.ms);
bar.style.transform = \`scaleX(\${p})\`;
label.textContent = lane.steps[Math.min(lane.steps.length - 1, Math.floor(p * lane.steps.length))];

// merge: FLIP every result chip from its lane into the answer
const first = chip.getBoundingClientRect();
merged.append(chip);
const last = chip.getBoundingClientRect();
chip.animate([{transform: \`translate(\${(first.left - last.left) / k}px, \${(first.top - last.top) / k}px)\`},
              {transform: 'none'}], {...spring, delay: i * 90});`;

  static spring(k = 200, d = 22) {
    let x = 0, v = 0, t = 0; const pts = [0];
    while (t < 2) {
      for (let i = 0; i < 4; i++) { v += (-k * (x - 1) - d * v) / 240; x += v / 240; t += 1 / 240; }
      pts.push(+x.toFixed(4));
      if (Math.abs(x - 1) < 1e-3 && Math.abs(v) < 1e-2) break;
    }
    return {easing: `linear(${pts.join(', ')})`, duration: Math.round(t * 1000)};
  }
  static words = {
    en: {working: n => (n === 1 ? '1 helper working' : `${n} helpers working`), idle: 'Waiting for a task', merging: 'Merging results…', merged: n => `One answer from ${n} helpers`,
      stopped: 'Stopped', stop: 'Stop this helper', done: 'Done'},
    zh: {working: n => `${n} 个助手同时进行`, idle: '等待任务', merging: '正在合并结果……', merged: n => `${n} 个助手合成一个答案`,
      stopped: '已停止', stop: '停止这个助手', done: '完成'},
  };
  static hues = ['#c6c6c6', '#d5d5d5', '#bfbfbf', '#c7c7c7'];
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .head { display: flex; justify-content: space-between; align-items: baseline; font-size: 13px; line-height: 18px; }
      .head b { font-weight: 600; } .head span { color: #8a8a8a; font-size: 12px; font-variant-numeric: tabular-nums; }
      .lanes { display: grid; gap: 6px; }
      .lane { display: grid; grid-template-columns: 24px 1fr auto; column-gap: 10px; align-items: center; height: 40px; padding: 0 8px 0 8px; border-radius: 10px; background: #1f1f1f; box-shadow: inset 0 0 0 1px #2a2a2a; position: relative; overflow: hidden; transition: height .45s cubic-bezier(.2,.8,.2,1), opacity .3s; }
      :host([state=merging]) .lane, :host([state=done]) .lane { height: 26px; }
      .bd { width: 24px; height: 24px; border-radius: 7px; display: grid; place-items: center; font: 700 11px/1 system-ui, sans-serif; color: #111; transition: transform .3s; }
      :host([state=merging]) .bd, :host([state=done]) .bd { transform: scale(.75); }
      .tx { min-width: 0; display: flex; flex-direction: column; }
      .tx b { font-size: 13px; font-weight: 600; line-height: 17px; }
      .tx small { font-size: 11.5px; color: #8e8e8e; line-height: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: opacity .25s; }
      :host([state=merging]) .tx small, :host([state=done]) .tx small { display: none; }
      .bar { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: #2a2a2a; }
      .bar i { position: absolute; inset: 0; transform-origin: left; transform: scaleX(0); }
      .rt { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: #a8a8a8; font-variant-numeric: tabular-nums; }
      .chip { height: 20px; padding: 0 8px; border-radius: 10px; background: #2a2a2a; color: #e8e8e8; font-size: 11.5px; display: inline-flex; align-items: center; white-space: nowrap; gap: 5px; }
      .chip::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--h); }
      .x { all: unset; width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; }
      .x::before, .x::after { content: ''; grid-area: 1 / 1; width: 9px; height: 1.5px; background: #8a8a8a; transform: rotate(45deg); }
      .x::after { transform: rotate(-45deg); }
      .x:hover { background: #2e2e2e; } .x:focus-visible { outline: 2px solid #c6c6c6; }
      .lane.off { opacity: .45; } .lane.off .tx b { text-decoration: line-through; }
      .lane.ok .pc { display: none; }
      .merge { margin-top: auto; border-radius: 12px; padding: 8px; background: #232323; box-shadow: inset 0 0 0 1px #343434; display: none; flex-direction: column; gap: 7px; }
      :host([state=merging]) .merge, :host([state=done]) .merge { display: flex; animation: up .4s cubic-bezier(.2,.8,.2,1); }
      @keyframes up { from { opacity: 0; transform: translateY(10px); } }
      .merge div { display: flex; flex-wrap: wrap; gap: 5px; }
      @media (prefers-reduced-motion: reduce) { .lane, .merge { transition: none; animation: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) .x[data-x]::before { width: auto; height: auto; background: #171717; transform: none; grid-area: auto; }
      :host([xray]) .lane { overflow: visible; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .head { font-size: 15px; } :host([compact]) .head span { font-size: 13px; }
      :host([compact]) .lane { height: 52px; grid-template-columns: 32px 1fr auto; column-gap: 12px; }
      :host([compact][state=merging]) .lane, :host([compact][state=done]) .lane { height: 34px; }
      :host([compact]) .bd { width: 32px; height: 32px; font-size: 14px; border-radius: 9px; }
      :host([compact]) .tx b { font-size: 16px; line-height: 20px; } :host([compact]) .tx small { font-size: 13px; line-height: 17px; }
      :host([compact]) .rt { font-size: 14px; } :host([compact]) .bar { height: 3px; }
      :host([compact]) .chip { height: 26px; font-size: 14px; padding: 0 10px; border-radius: 13px; }
      :host([compact]) .x { width: 26px; height: 26px; }
    </style>
    <div class="card">
      <div class="head"><b></b><span></span></div>
      <div class="lanes" data-x="one clock per lane"></div>
      <div class="merge" data-x="FLIP into one"><div></div></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {title: $('.head b'), time: $('.head span'), lanes: $('.lanes'), merge: $('.merge'), md: $('.merge div')};
    this.$.lanes.addEventListener('click', e => { const x = e.target.closest('.x'); if (x) this.cancel([...this.$.lanes.children].indexOf(x.closest('.lane'))); });
    this.lanes = []; this.raf = 0;
  }
  get w() { return AiParallelAgents.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  disconnectedCallback() { cancelAnimationFrame(this.raf); }
  attributeChangedCallback() { this.paint(); }

  reset() {
    cancelAnimationFrame(this.raf); clearTimeout(this.mt);
    this.lanes = []; this.$.lanes.replaceChildren(); this.$.md.replaceChildren();
    this.setAttribute('state', 'idle'); this.paint();
  }
  run(lanes) {
    this.reset(); this.setAttribute('state', 'working'); this.t0 = performance.now();
    this.lanes = lanes.map((l, i) => {
      const el = document.createElement('div'); el.className = 'lane';
      const h = AiParallelAgents.hues[i % AiParallelAgents.hues.length];
      el.innerHTML = `<span class="bd" style="background:${h}"></span><span class="tx"><b></b><small></small></span><span class="rt"><span class="pc"></span><button class="x"></button></span><span class="bar"><i style="background:${h}"></i></span>`;
      el.querySelector('.bd').textContent = (l.name || '?')[0];
      if (!i) { el.querySelector('.x').dataset.x = 'stop one'; el.querySelector('.bar').dataset.x = 'scaleX'; }
      this.$.lanes.append(el);
      return {...l, el, h, state: 'run', p: 0};
    });
    this.tick(); this.paint();
  }
  cancel(i) {
    const l = this.lanes[i]; if (!l || l.state !== 'run') return;
    l.state = 'off'; this.paint(); this.check();
  }
  tick() {
    const now = performance.now();
    for (const l of this.lanes) {
      if (l.state !== 'run') continue;
      l.p = Math.min(1, (now - this.t0) / l.ms);
      if (l.p >= 1) { l.state = 'ok'; this.paint(); this.check(); }
    }
    this.lanes.forEach(l => { l.el.querySelector('.bar i').style.transform = `scaleX(${l.p})`; if (l.state === 'run') { l.el.querySelector('.pc').textContent = `${Math.round(l.p * 100)}%`; l.el.querySelector('small').textContent = l.steps[Math.min(l.steps.length - 1, Math.floor(l.p * l.steps.length))]; } });
    this.$.time.textContent = this.secs(now - this.t0);
    if (this.getAttribute('state') === 'working') this.raf = requestAnimationFrame(() => this.tick());
  }
  check() {
    if (this.getAttribute('state') !== 'working' || this.lanes.some(l => l.state === 'run')) return;
    this.setAttribute('state', 'merging'); this.paint();
    this.mt = setTimeout(() => this.merge(), 380);
  }
  /** FLIP each finished lane's result chip into the answer */
  merge() {
    const k = this.$.lanes.getBoundingClientRect().height / this.$.lanes.offsetHeight || 1, sp = AiParallelAgents.spring(), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ok = this.lanes.filter(l => l.state === 'ok');
    ok.forEach((l, i) => {
      const chip = l.el.querySelector('.chip'); if (!chip) return;
      const a = chip.getBoundingClientRect(); this.$.md.append(chip); const b = chip.getBoundingClientRect();
      if (!still) chip.animate([{transform: `translate(${(a.left - b.left) / k}px, ${(a.top - b.top) / k}px)`}, {transform: 'none'}], {...sp, delay: i * 90, fill: 'backwards'});
    });
    this.setAttribute('state', 'done'); this.paint();
    this.dispatchEvent(new CustomEvent('merge', {detail: {results: ok.map(l => l.result)}, bubbles: true, composed: true}));
  }
  secs(ms) { const v = (ms / 1000).toFixed(1); return this.getAttribute('lang') === 'zh' ? `${v} 秒` : `${v}s`; }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state'), ok = this.lanes.filter(l => l.state === 'ok');
    this.$.title.textContent = st === 'idle' ? w.idle : st === 'merging' ? w.merging : st === 'done' ? w.merged(ok.length) : w.working(this.lanes.filter(l => l.state === 'run').length);
    if (st === 'idle') this.$.time.textContent = '';
    for (const l of this.lanes) {
      const E = l.el; E.className = `lane ${l.state}`;
      E.querySelector('.tx b').textContent = l.name;
      E.querySelector('.x').setAttribute('aria-label', w.stop);
      E.querySelector('.x').style.display = l.state === 'run' ? '' : 'none';
      if (l.state === 'off') { E.querySelector('small').textContent = w.stopped; E.querySelector('.pc').textContent = ''; }
      if (l.state === 'ok' && !l.chipped) {
        l.chipped = true; E.querySelector('small').textContent = w.done;
        const c = document.createElement('span'); c.className = 'chip'; c.style.setProperty('--h', l.h); c.textContent = l.result;
        E.querySelector('.rt').prepend(c);
        c.animate([{opacity: 0, transform: 'scale(.8)'}, {opacity: 1, transform: 'none'}], {duration: 260, easing: 'cubic-bezier(.3,1.4,.5,1)'});
      }
    }
  }
}
customElements.define('ai-parallel-agents', AiParallelAgents);

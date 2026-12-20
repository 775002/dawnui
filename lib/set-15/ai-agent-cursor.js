/* <ai-agent-cursor> — AI Moments 17 · Agent Cursor 代理光标.
   When an agent works a web page for you, you should see its hand. Its own pointer (marked "AI", never mistaken
   for yours) glides to each target, every click leaves a numbered mark, and a caption says what it is doing.
   "Take over" stops it at once and gives the page back to you.
   API: await click(name, say), await type(name, text, say), say(text), takeOver(), handBack(), reset();
   targets: from, to, d1, d2, d3, go, r1, r2. Events 'takeover', 'handback'. Attribute lang="en|zh". Self-contained. */
class AiAgentCursor extends HTMLElement {
  static usage = 'await el.type("to", "Kyoto", "Typing the destination"); await el.click("go", "Searching"); — listen for "takeover".';
  static notes = [
    ['<b>Its hand, not yours:</b> a separate pointer with an "AI" tag, so you never wonder who moved.', '<b>是它的手，不是你的：</b>独立的指针带「AI」标签，不会分不清是谁在动。'],
    ['<b>Every click leaves a mark:</b> a ripple, then a small number stays where it clicked, in order.', '<b>每次点击都留痕：</b>先有波纹，再在点击处按顺序留下一个小数字。'],
    ['<b>One tap to take over:</b> the agent stops mid-move, the pointer fades and the page is yours.', '<b>一点就接管：</b>代理在移动途中停下，指针淡出，页面交还给你。'],
  ];
  static snippet = `// move in layout pixels (offsetLeft/Top), so it stays right when the page is zoomed or scaled
const at = t => [t.offsetLeft + t.offsetWidth / 2, t.offsetTop + t.offsetHeight / 2];
const [x, y] = at(target);
await cursor.animate([{transform: from}, {transform: \`translate(\${x}px, \${y}px)\`}],
  {duration: 650, easing: 'cubic-bezier(.3,.1,.2,1)', fill: 'forwards'}).finished;

// every click: a ripple, and a numbered mark that stays
const mark = Object.assign(document.createElement('i'), {className: 'mark', textContent: ++this.clicks});
mark.style.translate = \`\${x}px \${y}px\`;

// taking over cancels the run: every await checks it is still the same run
takeOver() { this.gen++; this.setAttribute('state', 'paused'); }`;

  static words = {
    en: {who: 'AI is using this page', paused: 'Paused · you’re in control', done: 'Done · your turn', take: 'Take over', back: 'Hand back',
      url: 'rail.example/search', from: 'From', to: 'To', fromV: 'Tokyo', days: ['Fri 12', 'Sat 13', 'Sun 14'], go: 'Search trains',
      res: [['Nozomi 7', '08:00 → 10:15', '¥14,170'], ['Hikari 503', '08:33 → 11:14', '¥13,850']]},
    zh: {who: 'AI 正在使用这个页面', paused: '已暂停 · 由你操作', done: '完成 · 轮到你了', take: '接管', back: '交还',
      url: 'rail.example/search', from: '出发', to: '到达', fromV: '东京', days: ['周五 12', '周六 13', '周日 14'], go: '搜索车次',
      res: [['希望 7 号', '08:00 → 10:15', '¥14,170'], ['光 503 号', '08:33 → 11:14', '¥13,850']]},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 10px 12px 12px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .top { display: flex; align-items: center; gap: 8px; font-size: 12px; color: #bdbdbd; min-height: 26px; }
      .dot { width: 8px; height: 8px; border-radius: 50%; background: #b5b5b5; box-shadow: 0 0 0 3px rgba(181,181,181,.2); animation: glow 1.6s ease-in-out infinite; }
      @keyframes glow { 50% { box-shadow: 0 0 0 6px rgba(181,181,181,0); } }
      :host([state=paused]) .dot, :host([state=done]) .dot, :host([state=idle]) .dot { animation: none; background: #6a6a6a; box-shadow: none; }
      .who b { display: inline-grid; place-items: center; width: 16px; height: 16px; border-radius: 50%; background: #7b7b7b; color: #fff; font-size: 9.5px; margin-right: 2px; vertical-align: 1px; }
      .who { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .take { font: inherit; font-size: 12px; font-weight: 600; color: #111; background: #f2f2f2; border: 0; border-radius: 13px; height: 26px; padding: 0 12px; cursor: pointer; }
      .take:hover { background: #fff; } .take:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      :host([state=done]) .take, :host([state=idle]) .take { visibility: hidden; }
      .frame { flex: 1; min-height: 0; border-radius: 10px; background: #f3f3f3; color: #1d1d1d; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 0 0 1px #2e2e2e; transition: box-shadow .3s; }
      :host([state=working]) .frame { box-shadow: 0 0 0 1.5px #b5b5b5, 0 0 18px rgba(181,181,181,.18); }
      .url { height: 20px; flex: none; display: flex; align-items: center; gap: 6px; padding: 0 10px; background: #e3e3e3; font: 10.5px/1 ui-monospace, Menlo, Consolas, monospace; color: #6a6a6a; }
      .url::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #c6c6c6; box-shadow: 9px 0 #c6c6c6, 18px 0 #c6c6c6; margin-right: 22px; }
      .page { position: relative; flex: 1; padding: 8px 10px; display: flex; flex-direction: column; gap: 5px; font-size: 12px; }
      .f { display: flex; gap: 6px; }
      .in { flex: 1; height: 24px; border-radius: 6px; background: #fff; box-shadow: inset 0 0 0 1px #d3d3d3; display: flex; align-items: center; gap: 5px; padding: 0 7px; min-width: 0; }
      .in small { color: #878787; font-size: 10.5px; } .in span { font-weight: 600; white-space: nowrap; }
      .in.focus { box-shadow: inset 0 0 0 1.5px #7b7b7b; }
      .in.focus span::after { content: ''; display: inline-block; width: 1px; height: 12px; background: #1d1d1d; vertical-align: -2px; margin-left: 1px; animation: blink 1s steps(1) infinite; }
      @keyframes blink { 50% { opacity: 0; } }
      .chip { height: 22px; padding: 0 9px; border-radius: 11px; background: #fff; box-shadow: inset 0 0 0 1px #d3d3d3; display: inline-flex; align-items: center; font-size: 11px; transition: background .2s, color .2s; }
      .chip.on { background: #1d1d1d; color: #fff; box-shadow: none; }
      .go { height: 26px; border-radius: 7px; background: #1d1d1d; color: #fff; font-weight: 600; font-size: 12px; display: grid; place-items: center; }
      .res { display: grid; gap: 4px; }
      .res div { display: flex; gap: 8px; align-items: center; height: 21px; padding: 0 8px; border-radius: 6px; background: #fff; box-shadow: inset 0 0 0 1px #dddddd; font-size: 11px; animation: rise .35s cubic-bezier(.2,.8,.2,1) backwards; }
      .res div b { flex: 1; } .res div.pick { box-shadow: inset 0 0 0 1.5px #7b7b7b; background: #f0f0f0; }
      @keyframes rise { from { opacity: 0; transform: translateY(6px); } }
      .cur { position: absolute; left: 0; top: 0; width: 0; height: 0; z-index: 4; pointer-events: none; transition: opacity .3s; }
      .cur svg { position: absolute; left: -2px; top: -2px; width: 16px; height: 20px; filter: drop-shadow(0 1px 2px rgba(0,0,0,.35)); }
      .cur em { position: absolute; left: 12px; top: 14px; font: 700 9px/14px system-ui, sans-serif; font-style: normal; color: #fff; background: #7b7b7b; padding: 0 5px; border-radius: 7px; }
      :host([state=paused]) .cur, :host([state=idle]) .cur { opacity: 0; }
      .mark { position: absolute; left: -7px; top: -7px; width: 14px; height: 14px; border-radius: 50%; background: #7b7b7b; color: #fff; font: 700 8.5px/14px system-ui, sans-serif; font-style: normal; text-align: center; z-index: 3; pointer-events: none; opacity: .85; }
      .ripple { position: absolute; left: -14px; top: -14px; width: 28px; height: 28px; border-radius: 50%; border: 2px solid #7b7b7b; z-index: 3; pointer-events: none; }
      @media (prefers-reduced-motion: reduce) { .dot, .res div { animation: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 6; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) .cur[data-x] { position: absolute; outline: none; }
      :host([xray]) .cur[data-x]::before { top: 30px; left: 0; right: auto; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { padding: 36px 10px 10px; }
      :host([compact]) .top { font-size: 15px; min-height: 32px; } :host([compact]) .who b { width: 20px; height: 20px; font-size: 12px; }
      :host([compact]) .take { font-size: 14px; height: 32px; padding: 0 14px; border-radius: 16px; }
    </style>
    <div class="card">
      <div class="top"><i class="dot"></i><span class="who" data-x="says each step"></span><button class="take" data-x="stop now"></button></div>
      <div class="frame"><div class="url"></div><div class="page">
        <div class="f"><div class="in" data-n="from"><small></small><span></span></div><div class="in" data-n="to"><small></small><span></span></div></div>
        <div class="f days"></div>
        <div class="go" data-n="go"></div>
        <div class="res"></div>
        <div class="cur" data-x="its own pointer"><svg viewBox="0 0 16 20"><path d="M2 2l11.5 9.2-5.2.6 3 6.2-2.4 1.1-3-6.3L2 16.5z" fill="#7b7b7b" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg><em>AI</em></div>
      </div></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {who: $('.who'), take: $('.take'), url: $('.url'), page: $('.page'), days: $('.days'), go: $('.go'), res: $('.res'), cur: $('.cur')};
    this.$.take.addEventListener('click', () => (this.getAttribute('state') === 'paused' ? this.handBack() : this.takeOver()));
    this.gen = 0; this.clicks = 0; this.pos = [150, 60];
  }
  get w() { return AiAgentCursor.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }
  q(name) { return this.shadowRoot.querySelector(`[data-n="${name}"]`); }

  reset() {
    this.gen++; this.clicks = 0; this.toVal = ''; this.day = -1; this.found = false; this.pick = -1; this.step = '';
    this.setAttribute('state', 'idle');
    this.shadowRoot.querySelectorAll('.mark, .ripple').forEach(m => m.remove());
    this.pos = [150, 60]; this.$.cur.getAnimations().forEach(a => a.cancel()); this.$.cur.style.transform = `translate(${this.pos[0]}px, ${this.pos[1]}px)`;
    this.paint();
  }
  /** a wait that ends early (false) if the person took over or the run was reset */
  sleep(ms, gen) { return new Promise(res => setTimeout(() => res(gen === this.gen), ms)); }
  async move(t, gen) {
    if (this.getAttribute('state') === 'idle') this.setAttribute('state', 'working');
    const x = t.offsetLeft + Math.min(t.offsetWidth / 2, 46), y = t.offsetTop + t.offsetHeight / 2;
    const [fx, fy] = this.pos, dist = Math.hypot(x - fx, y - fy);
    const a = this.$.cur.animate([{transform: `translate(${fx}px, ${fy}px)`}, {transform: `translate(${x}px, ${y}px)`}],
      {duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380 + dist * 1.6, easing: 'cubic-bezier(.3,.1,.2,1)', fill: 'forwards'});
    await a.finished.catch(() => {});
    if (gen !== this.gen) return false;
    this.pos = [x, y]; a.cancel(); this.$.cur.style.transform = `translate(${x}px, ${y}px)`;
    return true;
  }
  tapAt() {
    const [x, y] = this.pos, P = this.$.page;
    const r = document.createElement('i'); r.className = 'ripple'; r.style.translate = `${x}px ${y}px`; P.append(r);
    r.animate([{transform: 'scale(.3)', opacity: 1}, {transform: 'scale(1.4)', opacity: 0}], {duration: 520, easing: 'ease-out', fill: 'forwards'}).onfinish = () => r.remove();
    const m = document.createElement('i'); m.className = 'mark'; m.textContent = ++this.clicks; m.style.translate = `${x + 9}px ${y - 9}px`; P.append(m);
    m.animate([{transform: 'scale(0)'}, {transform: 'scale(1)'}], {duration: 300, easing: 'cubic-bezier(.3,1.6,.5,1)', delay: 160, fill: 'backwards'});
  }
  say(text) { this.step = text; this.stepNo = this.clicks + 1; this.paint(); }
  async click(name, text = '') {
    const gen = this.gen, t = this.q(name); if (!t || this.getAttribute('state') === 'paused') return false;
    if (text) this.say(text);
    if (!(await this.move(t, gen))) return false;
    this.tapAt(); await this.sleep(140, gen); if (gen !== this.gen) return false;
    if (name[0] === 'd') this.day = +name[1] - 1;
    if (name === 'go') this.found = true;
    if (name[0] === 'r') this.pick = +name[1] - 1;
    this.paint();
    return this.sleep(420, gen);
  }
  async type(name, text, say = '') {
    const gen = this.gen;
    if (!(await this.click(name, say))) return false;
    this.focus = name; this.paint();
    for (const ch of text) { this.toVal += ch; this.paint(); if (!(await this.sleep(90, gen))) return false; }
    this.focus = ''; this.paint();
    return this.sleep(250, gen);
  }
  finish(text) { this.step = text || ''; this.setAttribute('state', 'done'); this.paint(); }
  takeOver() {
    if (this.getAttribute('state') !== 'working') return;
    this.gen++; this.$.cur.getAnimations().forEach(a => a.pause());
    this.setAttribute('state', 'paused'); this.step = ''; this.paint();
    this.dispatchEvent(new CustomEvent('takeover', {bubbles: true, composed: true}));
  }
  handBack() {
    if (this.getAttribute('state') !== 'paused') return;
    this.setAttribute('state', 'working'); this.paint();
    this.dispatchEvent(new CustomEvent('handback', {bubbles: true, composed: true}));
  }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state');
    // the step it is on is said in the top bar, numbered like the marks it leaves
    const say = this.step && st !== 'paused';
    this.$.who.innerHTML = say && st !== 'done' ? `<b>${this.stepNo}</b> ` : '';
    this.$.who.append(say ? this.step : st === 'paused' ? w.paused : st === 'done' ? w.done : w.who);
    this.$.take.textContent = st === 'paused' ? w.back : w.take;
    this.$.url.textContent = w.url;
    const f = this.q('from'), t = this.q('to');
    f.querySelector('small').textContent = w.from; f.querySelector('span').textContent = w.fromV;
    t.querySelector('small').textContent = w.to; t.querySelector('span').textContent = this.toVal;
    t.classList.toggle('focus', this.focus === 'to');
    // update in place: a target is never rebuilt while the pointer is on its way to it
    if (!this.$.days.childElementCount) this.$.days.innerHTML = w.days.map((d, i) => `<span class="chip" data-n="d${i + 1}"></span>`).join('');
    [...this.$.days.children].forEach((c, i) => { c.textContent = w.days[i]; c.classList.toggle('on', i === this.day); });
    this.$.go.textContent = w.go;
    if (!this.found) this.$.res.replaceChildren();
    else if (!this.$.res.childElementCount) this.$.res.innerHTML = w.res.map((r, i) => `<div data-n="r${i + 1}" style="animation-delay:${i * 90}ms"><b></b><span></span><span></span></div>`).join('');
    [...this.$.res.children].forEach((row, i) => { row.classList.toggle('pick', i === this.pick); [...row.children].forEach((c, j) => (c.textContent = w.res[i][j])); });
  }
}
customElements.define('ai-agent-cursor', AiAgentCursor);

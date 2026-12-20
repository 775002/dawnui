/* <ai-redirect> — AI Moments 20 · Redirect 中途改向.
   You don't have to wait for a wrong answer to finish. Type a new instruction while it works: it pauses at once,
   marks the point where you spoke, crosses out the steps that no longer fit, slides in the new ones, and carries
   on. Finished work is kept.
   API: plan(steps, title), advance(), redirect(text), replan(steps), reset(); event 'redirect' {text}.
   Attribute lang="en|zh". Self-contained. */
class AiRedirect extends HTMLElement {
  static usage = 'el.plan(["Search hotels", …], "Finding a hotel"); el.addEventListener("redirect", e => el.replan(newSteps(e.detail.text)));';
  static notes = [
    ['<b>Speak any time:</b> a new instruction pauses the work at once; nothing finished is thrown away.', '<b>随时开口：</b>新的指示让工作立即暂停，已经完成的部分不会丢。'],
    ['<b>The plan shows the change:</b> where you spoke is marked, dropped steps are crossed out, new ones are tagged.', '<b>计划里看得见改动：</b>标出你插话的位置，划掉不再需要的步骤，新步骤带标记。'],
    ['<b>Matched by text:</b> steps that survive the re-plan keep their place, so the list doesn’t reshuffle.', '<b>按内容比对：</b>重新规划后仍保留的步骤不动位置，列表不会整个重排。'],
  ];
  static snippet = `// re-plan: done steps stay, the rest is compared by text with the new plan
const keep = new Set(next);
for (const s of pending) if (!keep.has(s.text)) drop(s);          // crossed out, then folds to 0
for (const t of next) if (!pending.some(s => s.text === t)) add(t, {fresh: true});   // slides in, tagged "new"

// a row folds away without making the list jump
row.animate([{height: '22px', opacity: 1}, {height: '0px', opacity: 0}],
  {duration: 380, delay: 500, easing: 'cubic-bezier(.4,0,.2,1)'}).onfinish = () => row.remove();

// the moment you spoke stays in the plan
list.insertBefore(marker('↳ ' + text), firstPending);`;

  static words = {
    en: {working: 'Working', paused: 'Paused · re-planning', updated: 'Plan updated', idle: 'No task yet', ph: 'Change course…', send: 'Send', fresh: 'new', you: 'You'},
    zh: {working: '进行中', paused: '已暂停 · 重新规划', updated: '计划已更新', idle: '还没有任务', ph: '改个方向……', send: '发送', fresh: '新', you: '你'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .head { display: flex; align-items: baseline; gap: 8px; font-size: 13px; line-height: 18px; }
      .head b { flex: 1; min-width: 0; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .st { font-size: 11.5px; color: #8a8a8a; white-space: nowrap; }
      :host([state=paused]) .st { color: #bfbfbf; }
      ol { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; overflow: hidden; }
      li { height: 22px; flex: none; display: flex; align-items: center; gap: 9px; font-size: 12.5px; color: #7a7a7a; overflow: hidden; }
      li i { width: 12px; height: 12px; border-radius: 50%; flex: none; box-shadow: inset 0 0 0 1.5px #444; position: relative; }
      li span { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      li.ok { color: #a8a8a8; } li.ok i { background: #d8d8d8; box-shadow: none; }
      li.ok i::after { content: ''; position: absolute; left: 4px; top: 2px; width: 2.5px; height: 5.5px; border: solid #151515; border-width: 0 1.5px 1.5px 0; transform: rotate(45deg); }
      li.run { color: #f2f2f2; } li.run i { box-shadow: inset 0 0 0 1.5px #f2f2f2; }
      li.run i::after { content: ''; position: absolute; inset: 3px; border-radius: 50%; background: #f2f2f2; animation: beat 1.1s ease-in-out infinite; }
      :host([state=paused]) li.run i::after { animation: none; inset: 3px 3.5px; border-radius: 0; background: linear-gradient(90deg, #bfbfbf 0 35%, transparent 35% 65%, #bfbfbf 65%); }
      @keyframes beat { 50% { transform: scale(.5); opacity: .6; } }
      li.drop span { text-decoration: line-through; color: #5a5a5a; } li.drop i { box-shadow: inset 0 0 0 1.5px #3a3a3a; }
      li em { font-style: normal; font-size: 10px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: #111; background: #c6c6c6; border-radius: 5px; padding: 0 5px; line-height: 15px; }
      li.you { color: #c6c6c6; font-size: 12px; padding-left: 2px; }
      li.you span { font-style: italic; }
      .bar { margin-top: auto; display: flex; align-items: center; gap: 6px; height: 34px; padding: 0 4px 0 12px; border-radius: 17px; background: #222; box-shadow: inset 0 0 0 1px #343434; transition: box-shadow .2s; }
      .bar:focus-within { box-shadow: inset 0 0 0 1.5px #c6c6c6; }
      input { flex: 1; min-width: 0; font: inherit; font-size: 13px; color: #f0f0f0; background: none; border: 0; outline: 0; }
      input::placeholder { color: #6e6e6e; }
      .go { width: 26px; height: 26px; border-radius: 50%; border: 0; background: #f2f2f2; cursor: pointer; display: grid; place-items: center; transition: opacity .2s, transform .2s; }
      .go::before { content: ''; width: 7px; height: 7px; border: solid #111; border-width: 2px 2px 0 0; transform: translateY(1.5px) rotate(-45deg); }
      .go:disabled { opacity: .25; cursor: default; } .go:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      @media (prefers-reduced-motion: reduce) { li.run i::after { animation: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) .go[data-x]::before { width: auto; height: auto; border: 0; transform: none; }
      :host([xray]) ol[data-x] { overflow: visible; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .head { display: none; }
      :host([compact]) li { height: 26px; font-size: 15px; gap: 11px; } :host([compact]) li i { width: 15px; height: 15px; }
      :host([compact]) li em { font-size: 11px; line-height: 17px; }
      :host([compact]) li.you { font-size: 14px; }
      :host([compact]) .bar { height: 48px; border-radius: 24px; padding: 0 6px 0 16px; } :host([compact]) input { font-size: 16px; }
      :host([compact]) .go { width: 36px; height: 36px; }
    </style>
    <div class="card">
      <div class="head"><b></b><span class="st"></span></div>
      <ol data-x="diff by text"></ol>
      <div class="bar" data-x="pauses at once"><input><button class="go"></button></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {title: $('.head b'), st: $('.st'), ol: $('ol'), input: $('input'), go: $('.go')};
    this.$.input.addEventListener('input', () => this.paint());
    this.$.input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); this.redirect(this.$.input.value); } });
    this.$.go.addEventListener('click', () => this.redirect(this.$.input.value));
    this.steps = [];
  }
  get w() { return AiRedirect.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }

  reset() {
    this.steps = []; this.label = ''; this.updated = false; this.$.ol.replaceChildren(); this.$.input.value = '';
    this.setAttribute('state', 'idle'); this.paint();
  }
  row(text, cls = '') {
    const li = document.createElement('li'); li.className = cls; li.innerHTML = '<i></i><span></span>';
    li.querySelector('span').textContent = text; return li;
  }
  plan(steps, title = '') {
    this.reset(); this.label = title;
    this.steps = steps.map((text, i) => ({text, state: i ? 'wait' : 'run', li: this.row(text, i ? '' : 'run')}));
    this.$.ol.append(...this.steps.map(s => s.li));
    this.setAttribute('state', 'working'); this.paint();
  }
  get cur() { return this.steps.findIndex(s => s.state === 'run'); }
  advance() {
    if (this.getAttribute('state') === 'paused') return;
    const i = this.cur; if (i < 0) return;
    this.steps[i].state = 'ok'; if (this.steps[i + 1]) this.steps[i + 1].state = 'run';
    this.paint();
  }
  /** a new instruction: stop where we are and mark the moment */
  redirect(text) {
    text = (text || '').trim(); if (!text || this.getAttribute('state') === 'idle') return;
    this.$.input.value = ''; this.setAttribute('state', 'paused');
    const at = this.steps.find(s => s.state !== 'ok');
    const you = this.row(`${this.w.you}: “${text}”`, 'you'); you.querySelector('i').remove(); you.prepend('↳');
    this.$.ol.insertBefore(you, at ? at.li : null); this.grow(you);
    this.paint();
    this.dispatchEvent(new CustomEvent('redirect', {detail: {text}, bubbles: true, composed: true}));
  }
  /** apply the new plan: compare by text, drop what no longer fits, slide in what's new */
  replan(next) {
    const done = this.steps.filter(s => s.state === 'ok'), pending = this.steps.filter(s => s.state !== 'ok');
    const keep = new Set(next), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const s of pending) if (!keep.has(s.text)) {
      s.li.className = 'drop';
      const a = s.li.animate([{height: '22px', opacity: 1}, {height: '0px', opacity: 0}], {duration: still ? 0 : 380, delay: still ? 0 : 600, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards'});
      a.onfinish = () => s.li.remove();
    }
    const out = [...done], anchor = pending.find(s => keep.has(s.text));
    for (const t of next) {
      const old = pending.find(s => s.text === t);
      if (old) { old.state = 'wait'; out.push(old); continue; }
      const s = {text: t, state: 'wait', fresh: true, li: this.row(t)};
      this.$.ol.insertBefore(s.li, anchor ? anchor.li : null); this.grow(s.li, 700); out.push(s);
    }
    this.steps = out; const first = out.find(s => s.state !== 'ok'); if (first) first.state = 'run';
    this.setAttribute('state', 'working'); this.updated = true; this.paint();
  }
  grow(li, delay = 0) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    li.animate([{height: '0px', opacity: 0, transform: 'translateX(-8px)'}, {height: '22px', opacity: 1, transform: 'none'}], {duration: 420, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards'});
  }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state');
    this.$.title.textContent = this.label || w.idle;
    this.$.st.textContent = st === 'paused' ? w.paused : st === 'working' ? (this.updated ? w.updated : w.working) : '';
    for (const s of this.steps) {
      if (s.li.classList.contains('drop')) continue;
      s.li.className = s.state === 'wait' ? '' : s.state;
      let tag = s.li.querySelector('em');
      if (s.fresh && !tag) { tag = document.createElement('em'); s.li.append(tag); }
      if (tag) tag.textContent = w.fresh;
    }
    this.$.input.placeholder = w.ph; this.$.go.setAttribute('aria-label', w.send);
    this.$.go.disabled = !this.$.input.value.trim();
  }
}
customElements.define('ai-redirect', AiRedirect);

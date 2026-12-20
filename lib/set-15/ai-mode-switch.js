/* <ai-mode-switch> — AI Moments 09 · Mode Switch 模式切换.
   Ask, Plan or Act: three modes that differ in what the AI is allowed to do, so the switch shows exactly that. Pick a
   mode and its list of permissions updates in place — each line flips between allowed, asks first and not allowed —
   so nobody turns on "Act" without seeing that it can now send email.
   el.value = 'ask'|'plan'|'act'; event 'change' {mode}. Attribute lang="en|zh". Self-contained. */
class AiModeSwitch extends HTMLElement {
  static usage = 'el.value = "plan"; el.addEventListener("change", e => setAgentMode(e.detail.mode))';
  static notes = [
    ['<b>The switch shows its consequences:</b> every mode lists what it may and may not do.', '<b>开关说明后果：</b>每个模式都列出能做和不能做的事。'],
    ['<b>Three answers, not two:</b> allowed, asks first, or not allowed — each with its own mark.', '<b>三种答案，不只两种：</b>允许、先问你、不允许，各有标记。'],
    ['<b>Only what changed moves:</b> lines that flip get a short highlight; the rest stay still.', '<b>只动变化的部分：</b>发生变化的行短暂高亮，其余不动。'],
  ];
  static snippet = `// each permission has three possible answers per mode
const RULES = {read: ['yes', 'yes', 'yes'], plan: ['no', 'yes', 'yes'], edit: ['no', 'no', 'ask'], send: ['no', 'no', 'ask']};

// switching mode: only the lines whose answer changed are highlighted
for (const [k, row] of Object.entries(rows)) {
  const now = RULES[k][mode];
  if (row.dataset.v !== now) row.animate([{background: '#353535'}, {background: 'transparent'}], 700);
  row.dataset.v = now;   // [data-v=ask] shows "asks first", [data-v=no] is struck through
}`;
  static words = {
    en: {modes: ['Ask', 'Plan', 'Act'], desc: ['Answers questions. Changes nothing.', 'Writes a plan and waits for your go.', 'Does the work. Asks before anything final.'],
      rows: [['read', 'Read your files'], ['web', 'Search the web'], ['plan', 'Write a step-by-step plan'], ['edit', 'Edit documents'], ['send', 'Send email or messages']], v: {yes: 'Allowed', ask: 'Asks first', no: 'Not allowed'}},
    zh: {modes: ['提问', '计划', '执行'], desc: ['只回答问题，不做任何改动。', '先写计划，等你同意再动手。', '直接去做，最终操作前先问你。'],
      rows: [['read', '读取你的文件'], ['web', '上网搜索'], ['plan', '写出分步计划'], ['edit', '修改文档'], ['send', '发送邮件或消息']], v: {yes: '允许', ask: '先问你', no: '不允许'}},
  };
  static RULES = {read: ['yes', 'yes', 'yes'], web: ['yes', 'yes', 'yes'], plan: ['no', 'yes', 'yes'], edit: ['no', 'no', 'ask'], send: ['no', 'no', 'ask']};
  static get observedAttributes() { return ['lang']; }
  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .seg { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); padding: 3px; border-radius: 12px; background: #232323; box-shadow: inset 0 0 0 1px #303030; }
      .pill { position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 3); border-radius: 9px; background: #f2f2f2; transition: transform .38s cubic-bezier(.2,1.3,.3,1); }
      .seg button { position: relative; font: inherit; font-size: 13px; font-weight: 600; height: 30px; border: 0; background: none; color: #9a9a9a; cursor: pointer; border-radius: 9px; transition: color .25s; }
      .seg button[aria-checked=true] { color: #111; }
      .seg button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 1px; }
      .d { font-size: 12.5px; color: #bdbdbd; min-height: 18px; }
      .rows { display: grid; gap: 2px; }
      .r { display: flex; align-items: center; gap: 9px; font-size: 12.5px; padding: 3px 6px; border-radius: 6px; }
      .r b { width: 16px; height: 16px; border-radius: 50%; flex: none; display: grid; place-items: center; font-size: 10px; font-weight: 800; transition: background .25s, color .25s; }
      .r span { flex: 1; } .r em { font-style: normal; font-size: 11px; color: #8a8a8a; }
      .r[data-v=yes] b { background: #e6e6e6; color: #111; } .r[data-v=yes] b::after { content: '✓'; }
      .r[data-v=ask] b { background: #b6b6b6; color: #111; } .r[data-v=ask] b::after { content: '?'; } .r[data-v=ask] em { color: #b6b6b6; }
      .r[data-v=no] b { box-shadow: inset 0 0 0 1.5px #4a4a4a; color: #6a6a6a; } .r[data-v=no] b::after { content: '–'; } .r[data-v=no] span { color: #6e6e6e; text-decoration: line-through; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; pointer-events: none; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .card { gap: 12px; }
      :host([compact]) .seg { border-radius: 16px; padding: 4px; } :host([compact]) .pill { top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / 3); border-radius: 12px; }
      :host([compact]) .seg button { font-size: 18px; height: 44px; }
      :host([compact]) .d { font-size: 15px; }
      :host([compact]) .r { font-size: 16px; padding: 4px 6px; gap: 12px; } :host([compact]) .r b { width: 22px; height: 22px; font-size: 13px; }
      :host([compact]) .r em { display: none; } :host([compact]) .r:nth-child(n+4) { display: none; }
    </style>
    <div class="card"><div class="seg" role="radiogroup" data-x="radio group"><i class="pill"></i></div><div class="d"></div><div class="rows" data-x="allowed · asks · not"></div></div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {seg: $('.seg'), pill: $('.pill'), d: $('.d'), rows: $('.rows')};
    this.mode = 0;
    this.$.seg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') this.set((this.mode + 1) % 3, true); if (e.key === 'ArrowLeft') this.set((this.mode + 2) % 3, true); });
  }
  get w() { return AiModeSwitch.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  get value() { return ['ask', 'plan', 'act'][this.mode]; }
  set value(v) { this.set(['ask', 'plan', 'act'].indexOf(v)); }
  attributeChangedCallback() { this.render(); }
  connectedCallback() { this.render(); }
  render() {
    if (!this.$) return; const w = this.w;
    [...this.$.seg.querySelectorAll('button')].forEach(b => b.remove());
    w.modes.forEach((m, i) => { const b = document.createElement('button'); b.setAttribute('role', 'radio'); b.textContent = m; b.addEventListener('click', () => this.set(i)); this.$.seg.append(b); });
    this.$.rows.innerHTML = w.rows.map(([k]) => `<div class="r" data-k="${k}"><b></b><span></span><em></em></div>`).join('');
    [...this.$.rows.children].forEach((r, i) => { r.querySelector('span').textContent = w.rows[i][1]; });
    this.set(this.mode, false, true);
  }
  set(i, focus = false, quiet = false) {
    if (i < 0) return;
    const changed = i !== this.mode; this.mode = i; const w = this.w;
    const btns = [...this.$.seg.querySelectorAll('button')];
    btns.forEach((b, j) => { b.setAttribute('aria-checked', String(j === i)); b.tabIndex = j === i ? 0 : -1; });
    if (focus) btns[i].focus();
    this.$.pill.style.transform = `translateX(${i * 100}%)`;
    this.$.d.textContent = w.desc[i];
    [...this.$.rows.children].forEach(r => {
      const v = AiModeSwitch.RULES[r.dataset.k][i];
      if (!quiet && r.dataset.v && r.dataset.v !== v) r.animate([{background: 'rgba(255,255,255,.12)'}, {background: 'rgba(255,255,255,0)'}], 800);   // only what changed lights up
      r.dataset.v = v; r.querySelector('em').textContent = w.v[v];
    });
    if (changed && !quiet) this.dispatchEvent(new CustomEvent('change', {detail: {mode: this.value}, bubbles: true, composed: true}));
  }
  reset() { this.set(0, false, true); }
}
customElements.define('ai-mode-switch', AiModeSwitch);

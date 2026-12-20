/* <ai-approval-gate> — AI Moments 16 · Approval Gate 执行确认.
   An agent about to do something that can't be taken back (send, spend, delete) stops and asks, showing exactly
   what will happen and to whom. Deny holds focus first, so Enter never acts by accident. Allow once runs it with
   real progress (7 / 12), then leaves a short undo window; Deny folds the gate into one calm line.
   Set el.request = {agent, title, who, count, names[], subject, body, file, warning}; event 'decision' {allow, always}.
   Attribute lang="en|zh". Self-contained. */
class AiApprovalGate extends HTMLElement {
  static usage = 'el.request = {agent, title, who, count, names, subject, body, file, warning}; el.addEventListener("decision", e => e.detail.allow …)';
  static notes = [
    ['<b>Says exactly what will happen:</b> who, what, and what can\'t be undone, before anything runs.', '<b>说清会发生什么：</b>发给谁、发什么、哪些无法撤回，执行前全部摆出来。'],
    ['<b>Safe by default:</b> Deny comes first and takes focus when the gate opens; Escape denies. Enter never sends by accident.', '<b>默认安全：</b>「拒绝」排在前面，弹出时获得焦点；Esc 即拒绝，回车不会误发。'],
    ['<b>Honest progress, then undo:</b> it counts real items (7 / 12) and keeps a 10-second undo.', '<b>真实进度与撤回：</b>按实际条目计数（7 / 12），之后保留 10 秒撤回。'],
  ];
  static snippet = `// safe by default: when the gate opens, focus lands on Deny, never on the action
if (this.hasAttribute('autofocus')) this.$.deny.focus({preventScroll: true});
// and Escape means no
root.addEventListener('keydown', e => { if (e.key === 'Escape') this.decide(false); });

// progress counts real items, not a fake bar
for (let i = 1; i <= req.count; i++) {
  await this.wait(140);
  bar.style.transform = \`scaleX(\${i / req.count})\`;
  label.textContent = this.w.sending(i, req.count);   // "Sending… 7 / 12"
}

// a short undo window: a ring that runs out
ring.animate([{strokeDashoffset: 0}, {strokeDashoffset: C}], {duration: 10000, fill: 'forwards'});

// tell the app what was decided — the gate never acts on its own
this.dispatchEvent(new CustomEvent('decision', {detail: {allow, always}, bubbles: true, composed: true}));`;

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
    en: {deny: 'Deny', allow: 'Allow once', always: who => `Always for ${who}`, sending: (i, n) => `Sending… ${i} / ${n}`, sent: n => `Sent to ${n} people`,
      undo: 'Undo', window: 'You can undo for 10 seconds', undone: 'Undone · nothing was delivered', late: 'Delivered · can\'t undo now', denied: 'Not sent · I\'ll ask what to do instead', ask: 'Ask again', more: n => `+${n} more`},
    zh: {deny: '拒绝', allow: '允许这一次', always: who => `总是允许${who}`, sending: (i, n) => `正在发送… ${i} / ${n}`, sent: n => `已发给 ${n} 人`,
      undo: '撤回', window: '10 秒内可以撤回', undone: '已撤回 · 没有送达任何人', late: '已送达 · 无法再撤回', denied: '没有发送 · 我会问你接下来怎么做', ask: '重新询问', more: n => `另 ${n} 人`},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 6px; overflow: hidden; }
      .agent { display: flex; align-items: center; gap: 7px; font-size: 12px; color: #9a9a9a; }
      .agent i { width: 16px; height: 16px; border-radius: 5px; background: linear-gradient(135deg, #f2f2f2, #9a9a9a); }
      h3 { margin: 0; font-size: 16px; line-height: 1.25; font-weight: 650; }
      .pv { border-radius: 10px; background: #202020; box-shadow: inset 0 0 0 1px #2c2c2c; padding: 8px 11px; display: grid; gap: 5px; }
      .who { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: #cfcfcf; cursor: pointer; }
      .stack { display: flex; }
      .stack b { width: 20px; height: 20px; border-radius: 50%; margin-right: -6px; box-shadow: 0 0 0 2px #202020; display: grid; place-items: center; font-size: 10px; color: #151515; font-weight: 700; }
      .names { font-size: 12px; color: #9a9a9a; max-height: 0; overflow: hidden; transition: max-height .3s; }
      :host([names]) .names { max-height: 18px; white-space: nowrap; text-overflow: ellipsis; }
      :host([names]) .subj { display: none; }   /* the names take the subject's place: the height never changes */
      .subj { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .body { display: none; font-size: 12.5px; color: #9a9a9a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      :host([size=tall]) .body { display: block; }
      .file { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: #cfcfcf; background: #2a2a2a; border-radius: 6px; padding: 3px 8px; justify-self: start; }
      .file::before { content: ''; width: 9px; height: 11px; border-radius: 1.5px; background: #878787; }
      .warn { font-size: 12px; color: #b6b6b6; display: flex; gap: 6px; align-items: center; }
      .warn::before { content: '!'; width: 14px; height: 14px; border-radius: 50%; background: #b6b6b6; color: #151515; font-weight: 800; font-size: 10px; display: grid; place-items: center; }
      .row { margin-top: auto; display: flex; align-items: center; gap: 8px; min-height: 32px; }
      .always { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #9a9a9a; cursor: pointer; flex: 1; min-width: 0; white-space: nowrap; }
      .always span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
      .always i { width: 13px; height: 13px; border-radius: 3.5px; box-shadow: inset 0 0 0 1.5px #5a5a5a; flex: none; position: relative; }
      :host([always]) .always i { background: #f2f2f2; box-shadow: none; }
      :host([always]) .always i::after { content: ''; position: absolute; left: 4px; top: 1.5px; width: 3px; height: 6.5px; border: solid #111; border-width: 0 1.6px 1.6px 0; transform: rotate(45deg); }
      button { font: inherit; font-size: 13px; height: 32px; padding: 0 14px; border-radius: 16px; border: 0; cursor: pointer; white-space: nowrap; }
      .deny { background: transparent; color: #e6e6e6; box-shadow: inset 0 0 0 1px #4a4a4a; }
      .ok { background: #f2f2f2; color: #111; font-weight: 600; }
      button:focus-visible { outline: 2px solid #c6c6c6; outline-offset: 2px; }
      .prog { flex: 1; display: none; align-items: center; gap: 10px; font-size: 13px; color: #cfcfcf; font-variant-numeric: tabular-nums; }
      .prog .bar { flex: 1; height: 4px; border-radius: 2px; background: #2e2e2e; overflow: hidden; }
      .prog .bar i { display: block; height: 100%; background: #f2f2f2; transform-origin: 0 50%; transform: scaleX(0); transition: transform .12s; }
      .undo { display: none; align-items: center; gap: 8px; }
      .undo svg { width: 18px; height: 18px; transform: rotate(-90deg); }
      .msg { flex: 1; font-size: 13px; color: #cfcfcf; display: none; }
      :host([phase=sending]) .prog, :host([phase=sent]) .msg, :host([phase=sent]) .undo, :host([phase=delivered]) .msg, :host([phase=undone]) .msg, :host([phase=denied]) .msg { display: flex; }
      :host(:not([phase=ask])) .always, :host(:not([phase=ask])) .deny, :host(:not([phase=ask])) .ok { display: none; }
      :host([phase=denied]) .ask2 { display: inline-flex; }
      .ask2 { display: none; background: #262626; color: #e6e6e6; box-shadow: inset 0 0 0 1px #3a3a3a; }
      :host([phase=denied]) .pv, :host([phase=denied]) .warn { opacity: .35; }
      :host([phase=sent]) h3::after, :host([phase=delivered]) h3::after { content: ' ✓'; }
      /* compact: one moment for a small tile — who it goes to, the question, and the two answers */
      :host([compact]) .card { background: none; padding: 40px 16px 14px; gap: 12px; }
      :host([compact]) .agent, :host([compact]) .names, :host([compact]) .subj, :host([compact]) .body, :host([compact]) .file, :host([compact]) .warn, :host([compact]) .always, :host([compact]) .wt { display: none; }
      :host([compact]) .pv { background: none; box-shadow: none; padding: 0; order: -1; }
      :host([compact]) .stack b { width: 34px; height: 34px; font-size: 15px; margin-right: -9px; box-shadow: 0 0 0 3px #141414; }
      :host([compact]) h3 { font-size: 21px; line-height: 1.25; }
      :host([compact]) .row { gap: 10px; min-height: 44px; }
      :host([compact]) button { height: 44px; font-size: 18px; padding: 0 20px; border-radius: 22px; flex: 1; }
      :host([compact]) .prog, :host([compact]) .msg { font-size: 18px; }
      :host([compact]) .prog .bar { height: 6px; border-radius: 3px; }
      :host([compact]) .undo button { flex: none; }
      /* x-ray */
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::after { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
    </style>
    <div class="card">
      <div class="agent"><i></i><span class="ag"></span></div>
      <h3 data-x="what will happen"></h3>
      <div class="pv" data-x="exact preview">
        <div class="who"><span class="stack"></span><span class="wt"></span></div>
        <div class="names"></div>
        <div class="subj"></div><div class="body"></div><span class="file"></span>
      </div>
      <div class="warn" data-x="consequence stated"></div>
      <div class="row">
        <label class="always"><i></i><span></span></label>
        <button class="deny" data-x="focus starts here"></button><button class="ok"></button>
        <div class="prog" data-x="counts real items"><span class="pt"></span><span class="bar"><i></i></span></div>
        <div class="msg"></div>
        <div class="undo" data-x="undo window"><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="#3a3a3a" stroke-width="2"/><circle class="rg" cx="10" cy="10" r="8" fill="none" stroke="#f2f2f2" stroke-width="2"/></svg><button class="un"></button></div>
        <button class="ask2"></button>
      </div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {ag: $('.ag'), h: $('h3'), stack: $('.stack'), wt: $('.wt'), who: $('.who'), names: $('.names'), subj: $('.subj'), body: $('.body'), file: $('.file'), warn: $('.warn'),
      always: $('.always'), alwaysT: $('.always span'), deny: $('.deny'), ok: $('.ok'), pt: $('.pt'), bar: $('.bar i'), msg: $('.msg'), un: $('.un'), rg: $('.rg'), ask2: $('.ask2'), card: $('.card')};
    this.$.deny.addEventListener('click', () => this.decide(false));
    this.$.ok.addEventListener('click', () => this.decide(true));
    this.$.always.addEventListener('click', () => this.toggleAttribute('always'));
    this.$.who.addEventListener('click', () => this.toggleAttribute('names'));
    this.$.un.addEventListener('click', () => this.undo());
    this.$.ask2.addEventListener('click', () => this.reset());
    this.shadowRoot.addEventListener('keydown', e => { if (e.key === 'Escape' && this.getAttribute('phase') === 'ask') this.decide(false); });
    this.req = null; this.run = 0;
  }
  get w() { return AiApprovalGate.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  set request(r) { this.req = r; this.reset(); }
  get request() { return this.req; }
  attributeChangedCallback() { this.paint(); }
  connectedCallback() { if (!this.hasAttribute('phase')) this.setAttribute('phase', 'ask'); this.paint(); }
  wait(ms, run) { return new Promise((res, rej) => setTimeout(() => (run === this.run ? res() : rej('stale')), ms)); }

  reset() {
    this.run++; this.setAttribute('phase', 'ask'); this.removeAttribute('always'); this.removeAttribute('names');
    this.$.bar.style.transform = 'scaleX(0)'; this.$.rg.getAnimations().forEach(a => a.cancel()); this.paint();
    this.$.card.animate([{transform: 'translateY(8px)', opacity: 0}, {transform: 'none', opacity: 1}], AiApprovalGate.spring(260, 24));
    if (this.hasAttribute('autofocus')) queueMicrotask(() => this.$.deny.focus({preventScroll: true}));   // when the gate opens in an app: the safe choice has focus
  }
  async decide(allow) {
    if (this.getAttribute('phase') !== 'ask' || !this.req) return;
    const always = this.hasAttribute('always'), run = this.run, n = this.req.count;
    this.dispatchEvent(new CustomEvent('decision', {detail: {allow, always}, bubbles: true, composed: true}));
    if (!allow) { this.setAttribute('phase', 'denied'); this.msg = () => this.w.denied; this.paint(); return; }
    this.setAttribute('phase', 'sending');
    try {
      for (let i = 1; i <= n; i++) { await this.wait(140, run); this.$.bar.style.transform = `scaleX(${i / n})`; this.sent = i; this.paint(); }
      await this.wait(200, run);
      this.setAttribute('phase', 'sent'); this.msg = () => this.w.window; this.paint();
      const C = 2 * Math.PI * 8; this.$.rg.style.strokeDasharray = `${C}`;
      this.$.rg.animate([{strokeDashoffset: 0}, {strokeDashoffset: C}], {duration: 10000, fill: 'forwards'});
      await this.wait(10000, run);
      this.setAttribute('phase', 'delivered'); this.msg = () => this.w.late; this.paint();
    } catch { /* superseded */ }
  }
  undo() {
    if (this.getAttribute('phase') !== 'sent') return;
    this.run++; this.setAttribute('phase', 'undone'); this.msg = () => this.w.undone; this.paint();
  }
  paint() {
    if (!this.$) return;
    const w = this.w, r = this.req, ph = this.getAttribute('phase');
    this.$.deny.textContent = w.deny; this.$.ok.textContent = w.allow; this.$.un.textContent = w.undo; this.$.ask2.textContent = w.ask;
    if (!r) return;
    this.$.ag.textContent = r.agent; this.$.h.textContent = ph === 'sent' || ph === 'delivered' ? w.sent(r.count) : r.title;
    this.$.wt.textContent = `${r.who} · ${r.count}`;
    if (this.$.stack.childElementCount !== 3) {
      const tint = ['#cbcbcb', '#bdbdbd', '#d3d3d3'];
      this.$.stack.innerHTML = r.names.slice(0, 3).map((n, i) => `<b style="background:${tint[i]}">${n[0]}</b>`).join('');
    }
    this.$.names.textContent = `${r.names.join(', ')}${r.count > r.names.length ? `, ${w.more(r.count - r.names.length)}` : ''}`;
    this.$.subj.textContent = r.subject; this.$.body.textContent = r.body; this.$.file.textContent = r.file; this.$.warn.textContent = r.warning;
    this.$.alwaysT.textContent = w.always(r.who);
    this.$.pt.textContent = w.sending(this.sent || 0, r.count);
    this.$.msg.textContent = this.msg ? this.msg() : '';
  }
}
customElements.define('ai-approval-gate', AiApprovalGate);

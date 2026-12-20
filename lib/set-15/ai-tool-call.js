/* <ai-tool-call> — AI Moments 15 · Tool Call 工具调用.
   Each tool the AI uses gets one honest row: what it called, with what (the exact query), how long it took and
   what came back ("8 results" and the sources' marks). Tap a row and it opens the raw request and response, so
   nothing is hidden behind a summary.
   API: call({kind, label, done, detail, count, sources, raw: {request, response}}) → index, finish(i), open(i),
   reset(). Event 'open'. Attribute lang="en|zh". Self-contained. */
class AiToolCall extends HTMLElement {
  static usage = 'const i = el.call({kind: "search", label: "Searching the web", done: "Searched the web", detail: "ryokan gion", count: "8 results", raw}); … el.finish(i);';
  static notes = [
    ['<b>Shows what it did, exactly:</b> the tool, the query word for word, the time it took and how much came back.', '<b>如实展示做了什么：</b>用了哪个工具、原样的查询词、用了多久、拿回了多少。'],
    ['<b>Raw data one tap away:</b> the request and response open in place, coloured but untouched.', '<b>原始数据一点即见：</b>请求和返回在原处展开，只上色，不改动。'],
    ['<b>Calm while it waits:</b> a light sweep over the label and a running time, no bouncing dots.', '<b>等待时很安静：</b>标签上一道淡淡的光，加上计时，没有跳动的圆点。'],
  ];
  static snippet = `// colour JSON without a library: escape it, then wrap keys, strings and numbers
const hl = obj => JSON.stringify(obj, null, 2)
  .replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]))
  .replace(/("(?:\\\\.|[^"\\\\])*")(\\s*:)?|\\b(-?\\d+(?:\\.\\d+)?|true|false|null)\\b/g,
    (m, str, colon, lit) => str ? \`<i class="\${colon ? 'k' : 's'}">\${str}</i>\${colon || ''}\` : \`<i class="n">\${lit}</i>\`);

// the running label: a light that sweeps through the text itself
.run b { background: linear-gradient(90deg, #777 40%, #fff 50%, #777 60%) 0 0 / 300% 100%;
         -webkit-background-clip: text; color: transparent; animation: sweep 1.6s linear infinite; }

// one row open at a time; the others shrink to a line so the raw data has room
row.classList.toggle('open', i === this.openIdx);`;

  static words = {
    en: {request: 'request', response: 'response', idle: 'No tools used yet'},
    zh: {request: '请求', response: '返回', idle: '还没有调用工具'},
  };
  static icons = {
    search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>',
    web: '<circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2 2 2.6 4 2.6 6S10 12 8 14M8 2C6 4 5.4 6 5.4 8S6 12 8 14"/>',
    weather: '<path d="M4.5 12.5h7a3 3 0 0 0 .3-6A4 4 0 0 0 4.2 7.6 2.5 2.5 0 0 0 4.5 12.5z"/>',
    calendar: '<rect x="2.5" y="3.5" width="11" height="10" rx="2"/><path d="M2.5 7h11M5.5 2v3M10.5 2v3"/>',
    code: '<path d="M6 4L2 8l4 4M10 4l4 4-4 4"/>',
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; }
      ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px; }
      li { border-radius: 12px; background: #1f1f1f; box-shadow: inset 0 0 0 1px #2c2c2c; overflow: hidden; animation: in .45s cubic-bezier(.2,.8,.2,1) backwards; }
      @keyframes in { from { opacity: 0; transform: translateY(8px); } }
      .row { all: unset; box-sizing: border-box; width: 100%; display: grid; grid-template-columns: 26px 1fr auto; column-gap: 10px; align-items: center; padding: 8px 10px; cursor: pointer; }
      .row:focus-visible { outline: 2px solid #c6c6c6; outline-offset: -2px; border-radius: 12px; }
      .ic { grid-row: span 2; width: 26px; height: 26px; border-radius: 8px; background: #2a2a2a; display: grid; place-items: center; position: relative; }
      .ic svg { width: 14px; height: 14px; fill: none; stroke: #d8d8d8; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
      .run .ic::after { content: ''; position: absolute; inset: -2px; border-radius: 10px; border: 1.5px solid transparent; border-top-color: #e8e8e8; border-right-color: #e8e8e8; animation: spin 1s linear infinite; }
      @keyframes spin { to { transform: rotate(360deg); } }
      b { font-weight: 600; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .run b { background: linear-gradient(90deg, #7a7a7a 40%, #fff 50%, #7a7a7a 60%) 0 0 / 300% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: sweep 1.6s linear infinite; }
      @keyframes sweep { from { background-position: 100% 0; } to { background-position: 0 0; } }
      @media (prefers-reduced-motion: reduce) { .run b, .run .ic::after, li { animation: none; } .run b { color: #cfcfcf; } }
      .d { font: 11.5px/1.3 ui-monospace, Menlo, Consolas, monospace; color: #8c8c8c; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .r { justify-self: end; display: flex; align-items: center; gap: 7px; font-size: 12px; color: #a8a8a8; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .src { display: inline-flex; }
      .src i { width: 14px; height: 14px; border-radius: 50%; margin-left: -4px; box-shadow: 0 0 0 1.5px #1f1f1f; font: 700 8px/14px system-ui, sans-serif; color: #111; text-align: center; font-style: normal; }
      .chev { width: 6px; height: 6px; border: solid #777; border-width: 0 1.5px 1.5px 0; transform: rotate(-45deg); transition: transform .25s; }
      li.open .chev { transform: rotate(45deg) translate(-2px, -1px); }
      .run .chev, .run .src { display: none; }
      .r2 { color: #7a7a7a; font-size: 11.5px; }
      :host([opened]) li:not(.open) .r2 { display: none; }
      :host([opened]) li:not(.open) .d { display: none; }
      :host([opened]) li:not(.open) .row { padding-top: 6px; padding-bottom: 6px; }
      :host([opened]) li:not(.open) .ic { grid-row: auto; }
      .raw { height: 0; overflow: hidden; }
      li.open .raw { height: auto; }
      pre { margin: 0 10px 10px; padding: 8px 10px; max-height: 70px; overflow: auto; scrollbar-width: none; border-radius: 8px; background: #121212; box-shadow: inset 0 0 0 1px #262626;
        font: 11px/15px ui-monospace, Menlo, Consolas, monospace; color: #9a9a9a; white-space: pre-wrap; word-break: break-word; }
      pre::-webkit-scrollbar { display: none; }
      pre u { text-decoration: none; display: block; color: #6c6c6c; font-size: 10px; letter-spacing: .06em; text-transform: uppercase; margin-top: 6px; }
      pre u:first-child { margin-top: 0; }
      pre .k { color: #c6c6c6; font-style: normal; } pre .s { color: #d5d5d5; font-style: normal; } pre .n { color: #bfbfbf; font-style: normal; }
      .idle { margin: auto; color: #6a6a6a; font-size: 13px; }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) li { overflow: visible; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) ul { gap: 8px; }
      :host([compact]) .row { grid-template-columns: 32px 1fr auto; column-gap: 12px; padding: 10px 12px; }
      :host([compact]) .ic { width: 32px; height: 32px; } :host([compact]) .ic svg { width: 17px; height: 17px; }
      :host([compact]) b { font-size: 16px; } :host([compact]) .r { font-size: 14px; }
      :host([compact]) .d, :host([compact]) .r2 { display: none; } :host([compact]) .ic { grid-row: auto; }
      :host([compact]) pre { font-size: 12.5px; line-height: 17px; max-height: 88px; }
    </style>
    <div class="card"><ul></ul><span class="idle"></span></div>`;
    this.$ = {ul: this.shadowRoot.querySelector('ul'), idle: this.shadowRoot.querySelector('.idle')};
    this.$.ul.addEventListener('click', e => {
      const row = e.target.closest('.row'); if (!row) return;
      const i = [...this.$.ul.children].indexOf(row.parentElement);
      this.open(this.openIdx === i ? -1 : i);
    });
    this.calls = []; this.openIdx = -1; this.raf = 0;
  }
  get w() { return AiToolCall.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  connectedCallback() { if (!this.calls.length) this.reset(); }
  disconnectedCallback() { cancelAnimationFrame(this.raf); }
  attributeChangedCallback() { this.paint(); }

  static hl(obj) {
    return JSON.stringify(obj, null, 2)
      .replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]))
      .replace(/("(?:\\.|[^"\\])*")(\s*:)?|\b(-?\d+(?:\.\d+)?|true|false|null)\b/g,
        (m, str, colon, lit) => (str ? `<i class="${colon ? 'k' : 's'}">${str}</i>${colon || ''}` : `<i class="n">${lit}</i>`));
  }

  reset() {
    cancelAnimationFrame(this.raf);
    this.calls = []; this.openIdx = -1; this.removeAttribute('opened');
    this.$.ul.replaceChildren(); this.paint();
  }
  /** a tool starts: a row appears in its running state */
  call(spec) {
    const li = document.createElement('li'); li.className = 'run';
    li.innerHTML = `<button class="row" aria-expanded="false"><span class="ic"><svg viewBox="0 0 16 16">${AiToolCall.icons[spec.kind] || AiToolCall.icons.code}</svg></span>
      <b></b><span class="r"><span class="n"></span><i class="chev"></i></span><span class="d"></span><span class="r r2"><span class="src"></span><span class="t"></span></span></button><div class="raw"><pre></pre></div>`;
    if (!this.calls.length) { li.querySelector('.ic').dataset.x = 'tool'; li.querySelector('b').dataset.x = 'sweep · text clip'; li.querySelector('.d').dataset.x = 'exact query'; }
    this.$.ul.append(li);
    this.calls.push({...spec, li, t0: performance.now(), ms: 0, state: 'run'});
    this.loop(); this.paint();
    return this.calls.length - 1;
  }
  /** it came back: count, sources, and the raw data behind the row */
  finish(i) {
    const c = this.calls[i]; if (!c || c.state !== 'run') return;
    c.state = 'done'; c.ms = performance.now() - c.t0; c.li.className = '';
    c.li.querySelector('.src').innerHTML = (c.sources || []).map(([l, bg]) => `<i style="background:${bg}">${l}</i>`).join('');
    this.paint();
  }
  open(i) {
    const c = this.calls[i];
    if (c && c.state !== 'done') return;
    this.openIdx = c ? i : -1; this.toggleAttribute('opened', !!c);
    this.calls.forEach((x, j) => { x.li.classList.toggle('open', j === this.openIdx); x.li.querySelector('.row').setAttribute('aria-expanded', j === this.openIdx); });
    if (c) {
      const raw = c.li.querySelector('.raw'), to = raw.scrollHeight;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) raw.animate([{height: '0px', opacity: 0}, {height: `${to}px`, opacity: 1}], {duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)'});
      this.dispatchEvent(new CustomEvent('open', {detail: {index: i}, bubbles: true, composed: true}));
    }
    this.paint();
  }
  loop() {
    cancelAnimationFrame(this.raf);
    const live = this.calls.filter(c => c.state === 'run');
    live.forEach(c => { c.li.querySelector('.t').textContent = this.secs(performance.now() - c.t0); });
    if (live.length) this.raf = requestAnimationFrame(() => this.loop());
  }
  secs(ms) { const v = (ms / 1000).toFixed(1); return this.getAttribute('lang') === 'zh' ? `${v} 秒` : `${v}s`; }
  paint() {
    if (!this.$) return;
    this.$.idle.textContent = this.calls.length ? '' : this.w.idle;
    for (const c of this.calls) {
      const done = c.state === 'done';
      c.li.querySelector('b').textContent = done ? c.done || c.label : c.label;
      c.li.querySelector('.d').textContent = c.detail || '';
      if (done) { c.li.querySelector('.t').textContent = this.secs(c.ms); c.li.querySelector('.n').textContent = c.count || ''; }
      const raw = c.raw || {};
      c.li.querySelector('pre').innerHTML = `<u>→ ${this.w.request}</u>${AiToolCall.hl(raw.request ?? {})}<u>← ${this.w.response}</u>${AiToolCall.hl(raw.response ?? {})}`;
    }
  }
}
customElements.define('ai-tool-call', AiToolCall);

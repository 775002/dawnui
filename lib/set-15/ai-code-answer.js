/* <ai-code-answer> — AI Moments 32 · Code Answer 代码回答.
   Code from an AI should be easy to trust and easy to use. Lines stream in already coloured, with numbers;
   point at (or tap) any line and a plain-language note says what it does; Copy and Run sit on the block itself,
   and the output opens right under the code.
   API: write(lines[{code, why}], {file, lang}) → Promise, explain(i), run(output), copy(), reset(); events
   'run', 'copy'. The component never runs code itself: listen for 'run' and call run(output). Self-contained. */
class AiCodeAnswer extends HTMLElement {
  static usage = 'await el.write([{code: "const total = nights * price;", why: "Multiplies nights by the room price"}], {file: "trip.js"}); el.addEventListener("run", () => el.run(result));';
  static notes = [
    ['<b>Every line explains itself:</b> point at a line (or tap it) and a short note says what it does.', '<b>每一行都能自我解释：</b>指向（或点一下）某一行，就有一句话说明它做了什么。'],
    ['<b>Copy and Run on the block:</b> Copy confirms in place; Run asks the page to run it and shows the output under the code.', '<b>复制和运行就在代码块上：</b>复制后原地确认；运行交给页面执行，输出显示在代码下方。'],
    ['<b>Coloured as it streams:</b> a tiny tokenizer colours each line as it arrives, with no library.', '<b>边输出边上色：</b>一个很小的分词器在每行到达时上色，不依赖任何库。'],
  ];
  static snippet = `// a tiny tokenizer: comments, strings, keywords, numbers — escaped first
const hl = src => src.replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]))
  .replace(/(\\/\\/.*$)|('(?:[^'\\\\]|\\\\.)*'|"(?:[^"\\\\]|\\\\.)*"|\`(?:[^\`\\\\]|\\\\.)*\`)|\\b(const|let|return|for|of|if|new|await)\\b|\\b(\\d[\\d_.]*)\\b/g,
    (m, com, str, kw, num) => \`<i class="\${com ? 'c' : str ? 's' : kw ? 'k' : 'n'}">\${m}</i>\`);

// copy: the button itself says it worked
await navigator.clipboard.writeText(code);
copyBtn.dataset.state = 'done'; setTimeout(() => delete copyBtn.dataset.state, 1600);

// the component never evals: it asks the page, and shows what comes back
this.dispatchEvent(new CustomEvent('run', {detail: {code}}));`;

  static words = {
    en: {copy: 'Copy', copied: 'Copied', run: 'Run', running: 'Running…', line: n => `Line ${n}`, hint: 'Point at a line to see what it does', out: 'Output'},
    zh: {copy: '复制', copied: '已复制', run: '运行', running: '运行中……', line: n => `第 ${n} 行`, hint: '指向某一行，查看它的作用', out: '输出'},
  };
  static get observedAttributes() { return ['lang']; }

  constructor() {
    super();
    this.attachShadow({mode: 'open'}).innerHTML = `<style>
      :host { display: block; font: 14px/1.4 var(--font, system-ui, sans-serif); color: #ececec; }
      .card { height: 100%; box-sizing: border-box; padding: 12px 14px; background: linear-gradient(180deg, #1b1b1b, #141414); display: flex; flex-direction: column; gap: 8px; }
      .blk { position: relative; border-radius: 12px; background: #0f0f0f; box-shadow: inset 0 0 0 1px #2a2a2a; overflow: hidden; display: flex; flex-direction: column; }
      .hd { display: flex; align-items: center; gap: 6px; height: 30px; padding: 0 6px 0 12px; border-bottom: 1px solid #222; font-size: 11.5px; color: #8a8a8a; }
      .hd span { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-family: ui-monospace, Menlo, Consolas, monospace; }
      .hd button { all: unset; height: 22px; padding: 0 8px; border-radius: 6px; font-size: 11.5px; color: #d8d8d8; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }
      .hd button:hover, .hd button:focus-visible { background: #242424; }
      .hd button:disabled { opacity: .35; cursor: default; background: none; }
      .run::before { content: ''; border-style: solid; border-width: 4px 0 4px 6px; border-color: transparent transparent transparent currentColor; }
      .cp[data-state=done] { color: #d5d5d5; }
      .cp[data-state=done]::before { content: ''; width: 3px; height: 6px; border: solid currentColor; border-width: 0 1.5px 1.5px 0; transform: rotate(45deg) translateY(-1px); }
      ol { margin: 0; padding: 6px 0; list-style: none; counter-reset: ln; font: 11.5px/17px ui-monospace, Menlo, Consolas, monospace; min-height: 85px; }
      li { counter-increment: ln; display: flex; padding-right: 10px; cursor: pointer; white-space: pre; animation: in .25s ease-out backwards; }
      li::before { content: counter(ln); width: 26px; flex: none; text-align: right; padding-right: 10px; color: #4a4a4a; }
      li:hover, li.on { background: rgba(198,198,198,.08); } li.on::before { color: #c6c6c6; }
      li code { font: inherit; color: #d4d4d4; overflow: hidden; text-overflow: ellipsis; }
      @keyframes in { from { opacity: 0; transform: translateX(-4px); } }
      i { font-style: normal; } .k { color: #bcbcbc; } .s { color: #d5d5d5; } .n { color: #bfbfbf; } .c { color: #6a6a6a; }
      .out { border-top: 1px solid #222; padding: 7px 12px; font: 11.5px/16px ui-monospace, Menlo, Consolas, monospace; color: #d5d5d5; display: none; gap: 8px; }
      .out small { font: 10px/16px system-ui, sans-serif; letter-spacing: .06em; text-transform: uppercase; color: #6a6a6a; }
      :host([ran]) .out { display: flex; animation: in .3s ease-out; }
      .why { min-height: 34px; box-sizing: border-box; padding: 6px 10px; border-radius: 10px; background: #202020; font-size: 12px; line-height: 16px; color: #9a9a9a; display: flex; gap: 8px; align-items: baseline; }
      .why b { color: #c6c6c6; font-weight: 600; white-space: nowrap; font-size: 11.5px; }
      :host([explaining]) .why { color: #e0e0e0; }
      @media (prefers-reduced-motion: reduce) { li, :host([ran]) .out { animation: none; } }
      :host([xray]) [data-x] { outline: 1px dashed rgba(176,176,176,.85); outline-offset: 2px; position: relative; }
      :host([xray]) [data-x]::before { content: attr(data-x); position: absolute; right: 0; top: -15px; z-index: 3; font: 10px/14px ui-monospace, Menlo, Consolas, monospace; color: #c6c6c6; background: #171717; padding: 0 4px; border-radius: 3px; white-space: nowrap; }
      :host([xray]) .blk { overflow: visible; }
      /* compact: the board tile — one clear moment, larger parts, few words */
      :host([compact]) .card { background: none; padding: 40px 14px 14px; }
      :host([compact]) .hd { height: 38px; font-size: 13px; } :host([compact]) .hd button { height: 28px; font-size: 14px; padding: 0 10px; }
      :host([compact]) ol { font-size: 14px; line-height: 21px; } :host([compact]) li::before { width: 28px; }
      :host([compact]) .out { font-size: 14px; } :host([compact]) .why { font-size: 14px; line-height: 19px; }
    </style>
    <div class="card">
      <div class="blk"><div class="hd"><span></span><button class="run" data-x="page runs it"></button><button class="cp" data-x="says it worked"></button></div>
        <ol data-x="tokenizer · no library"></ol><div class="out"><small></small><span></span></div></div>
      <div class="why" data-x="line → plain words"><b></b><span></span></div>
    </div>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this.$ = {file: $('.hd span'), run: $('.run'), cp: $('.cp'), ol: $('ol'), outL: $('.out small'), out: $('.out span'), whyN: $('.why b'), why: $('.why span')};
    this.$.ol.addEventListener('pointerover', e => { const li = e.target.closest('li'); if (li && e.pointerType !== 'touch') this.explain(+li.dataset.i); });
    this.$.ol.addEventListener('click', e => { const li = e.target.closest('li'); if (li) this.explain(+li.dataset.i); });
    this.$.run.addEventListener('click', () => { if (this.getAttribute('state') !== 'done') return; this.setAttribute('state', 'running'); this.paint(); this.dispatchEvent(new CustomEvent('run', {detail: {code: this.code}, bubbles: true, composed: true})); });
    this.$.cp.addEventListener('click', e => this.copy(e.isTrusted));
    this.lines = []; this.cur = -1; this.gen = 0;
  }
  get w() { return AiCodeAnswer.words[this.getAttribute('lang') === 'zh' ? 'zh' : 'en']; }
  get code() { return this.lines.map(l => l.code).join('\n'); }
  connectedCallback() { if (!this.hasAttribute('state')) this.reset(); }
  attributeChangedCallback() { this.paint(); }

  static hl(src) {
    return src.replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]))
      .replace(/(\/\/.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)|\b(const|let|var|return|function|for|of|if|else|new|await|async)\b|\b(\d[\d_.]*)\b/g,
        (m, com, str, kw) => `<i class="${com ? 'c' : str ? 's' : kw ? 'k' : 'n'}">${m}</i>`);
  }
  reset() {
    this.gen++; this.lines = []; this.cur = -1; this.file = ''; this.output = '';
    this.removeAttribute('ran'); this.removeAttribute('explaining'); delete this.$.cp.dataset.state;
    this.$.ol.replaceChildren(); this.setAttribute('state', 'idle'); this.paint();
  }
  /** lines stream in, already coloured */
  async write(lines, {file = '', lang = ''} = {}) {
    this.reset(); const gen = this.gen; this.file = [file, lang].filter(Boolean).join(' · '); this.setAttribute('state', 'writing'); this.paint();
    for (const l of lines) {
      const li = document.createElement('li'); li.dataset.i = this.lines.length; li.innerHTML = `<code>${AiCodeAnswer.hl(l.code)}</code>`;
      this.$.ol.append(li); this.lines.push(l);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { await new Promise(r => setTimeout(r, 120 + l.code.length * 9)); if (gen !== this.gen) return; }
    }
    this.setAttribute('state', 'done'); this.paint();
  }
  explain(i) {
    if (!this.lines[i]) return; this.cur = i; this.setAttribute('explaining', '');
    [...this.$.ol.children].forEach((li, j) => li.classList.toggle('on', j === i)); this.paint();
  }
  /** show what the page's run produced */
  run(output) { this.output = output; this.setAttribute('ran', ''); this.setAttribute('state', 'done'); this.paint(); }
  async copy(real = true) {
    if (!this.lines.length) return;
    if (real) { try { await navigator.clipboard.writeText(this.code); } catch { /* the button still says what happened below */ } }
    this.$.cp.dataset.state = 'done'; this.paint();
    clearTimeout(this.ct); this.ct = setTimeout(() => { delete this.$.cp.dataset.state; this.paint(); }, 1600);
    this.dispatchEvent(new CustomEvent('copy', {detail: {code: this.code}, bubbles: true, composed: true}));
  }
  paint() {
    if (!this.$) return;
    const w = this.w, st = this.getAttribute('state'), l = this.lines[this.cur];
    this.$.file.textContent = this.file;
    this.$.run.textContent = st === 'running' ? w.running : w.run; this.$.run.disabled = st !== 'done';
    this.$.cp.textContent = this.$.cp.dataset.state === 'done' ? w.copied : w.copy; this.$.cp.disabled = !this.lines.length;
    this.$.outL.textContent = w.out; this.$.out.textContent = this.output;
    this.$.whyN.textContent = l ? w.line(this.cur + 1) : ''; this.$.why.textContent = l ? l.why || '' : st === 'idle' ? '' : w.hint;
  }
}
customElements.define('ai-code-answer', AiCodeAnswer);
